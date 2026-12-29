import type { HtmlPracticeDef } from './types'

/**
 * Practice Exercises & Code Challenges for Batches 5–7 nested chapters:
 * block-inline, div, classes, id, iframes, javascript, file-paths, head,
 * layout, responsive, computercode, semantics, style-guide, entities, symbols.
 */
export const PRACTICE_B5_07: Record<string, HtmlPracticeDef> = {
  'block-inline': {
    shortTitleBn: 'ব্লক ও ইনলাইন',
    shortTitleEn: 'Block & Inline',
    exercise: {
      promptBn: `নিচের বাক্যে একটি \`<div>\` অযথাই লাইন ভেঙে দিচ্ছে! সঠিক ইনলাইন ট্যাগ \`<span>\` দিয়ে এক লাইনে নিয়ে এসো এবং নিচের দুটি বক্স ব্লক-ই রাখো।`,
      promptEn: `Fix the awkward mid-sentence line break caused by using \`<div>\` instead of an inline \`<span>\`.`,
      starterCode: `<div style="font-family: sans-serif;">
  <!-- <div> ব্যবহার করায় "জরুরি" শব্দটি পরের লাইনে নেমে গেছে; একে <span> বানাও -->
  <p>
    আজকের ক্লাসটি সবার জন্য <div style="color: #22C55E; font-weight: bold;">খুবই জরুরি</div> — সময়মতো যোগ দিও।
  </p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <p>
    আজকের ক্লাসটি সবার জন্য <span style="color: #22C55E; font-weight: bold;">খুবই জরুরি</span> — সময়মতো যোগ দিও।
  </p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন HTML ট্যাগটি জন্মগতভাবে পুরো প্রস্থ (full width) দখল করে এবং পরের কন্টেন্টকে নতুন লাইনে নামিয়ে দেয়?',
          questionEn: 'Which element is block-level by default, claiming the full row width and starting on a new line?',
          explanationBn: '<div> এবং <p> ব্লক-লেভেল এলিমেন্ট; <span>, <a>, <strong> ইনলাইন এলিমেন্ট।',
          explanationEn: '<div> is a block-level container, whereas <span>, <a>, and <strong> stay inline.',
          options: [
            { textBn: '<div>', textEn: '<div>', isCorrect: true },
            { textBn: '<span>', textEn: '<span>', isCorrect: false },
            { textBn: '<strong>', textEn: '<strong>', isCorrect: false },
            { textBn: '<a>', textEn: '<a>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'একটি প্যারাগ্রাফের (<p>) ভেতরে কি <div> রাখা বৈধ এবং ভালো অভ্যাস?',
          questionEn: 'Is it valid HTML to nest a block-level <div> inside an inline/phrasing <p> tag?',
          explanationBn: 'না! <p>-এর ভেতর শুধু ইনলাইন/ফ্রেজিং কন্টেন্ট থাকতে পারে—ভেতরে <div> রাখলে ব্রাউজার স্বয়ংক্রিয়ভাবে <p> বন্ধ করে দেয়।',
          explanationEn: 'No—browsers automatically close <p> as soon as they encounter a block element like <div>.',
          options: [
            { textBn: 'না, <p>-এর ভেতরে শুধু <span>-এর মতো ইনলাইন এলিমেন্ট বসা উচিত', textEn: 'No, place only inline elements like <span> inside <p>', isCorrect: true },
            { textBn: 'হ্যাঁ, সবসময় <p>-এর ভেতরে <div> রাখা বাধ্যতামূলক', textEn: 'Yes, <div> belongs inside every <p>', isCorrect: false },
            { textBn: 'শুধু ফুটারে রাখা যায়', textEn: 'Only valid inside footers', isCorrect: false },
            { textBn: '<span> কখনো <p>-এর ভেতর বসে না', textEn: '<span> is forbidden inside <p>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **স্ট্যাটাস কার্ড** বানাও যেখানে ব্লক কার্ড (\`<div>\`) ও ইনলাইন হাইলাইট ব্যাজ (\`<span>\`) একসাথে সুন্দরভাবে বসবে।`,
      briefEn: `Build a **Release Status Banner** combining block containers (\`<div>\`) with inline highlight tokens (\`<span>\`).`,
      tasksBn: [
        'মূল কার্ডটি বানাও ব্লক এলিমেন্ট `<div>` দিয়ে।',
        'একই `<p>` লাইনের ভেতরে `<span>` দিয়ে `"LIVE"` ব্যাজ এবং ডানপাশে ভার্সন নম্বর রঙিন করো।',
        'কোনো ইনলাইন ট্যাগের ভেতরে ভুল করে `<div>` ঢোকাবে না।',
      ],
      tasksEn: [
        'Wrap the banner in a block `<div>`.',
        'Highlight a `"LIVE"` status word and version number inline using `<span>` inside one `<p>`.',
        'Never nest a block element inside `<p>` or `<span>`.',
      ],
      starterCode: `<div style="font-family: sans-serif; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;">
  <!-- এখানে ব্লক ও ইনলাইন সাজাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;">
  <h3 style="margin: 0 0 6px;">সার্ভার স্ট্যাটাস</h3>
  <p style="margin: 0;">
    অবস্থা: <span style="background: #22C55E; color: #050806; padding: 2px 8px; border-radius: 4px; font-weight: bold;">LIVE</span>
    — ভার্সন <span style="color: #22C55E; font-family: monospace;">v2.4.0</span> সচল আছে।
  </p>
</div>`,
      hintBn: 'পুরো বক্স সাজাতে <div>, আর এক লাইনের ভেতরে শব্দের রং বা ব্যাকগ্রাউন্ড বদলাতে <span> সেরা।',
      hintEn: 'Use <div> for structural blocks and <span> for inline text styling within a sentence.',
    },
  },

  div: {
    shortTitleBn: 'ডিভ (Div)',
    shortTitleEn: 'Div',
    exercise: {
      promptBn: `নিচের ৩টি প্রাইসিং কলাম এক সারিতে (পাশাপাশি) বসাতে প্যারেন্ট \`<div>\`-এ \`display: flex; gap: 12px;\` যোগ করো।`,
      promptEn: `Align the three \`<div>\` cards side-by-side by adding Flexbox (\`display: flex; gap: 12px;\`) to the parent container.`,
      starterCode: `<!-- নিচের প্যারেন্ট div-এ display: flex; gap: 12px; যোগ করো -->
<div style="font-family: sans-serif;">
  <div style="flex: 1; padding: 12px; border: 1px solid #22C55E; border-radius: 8px;">বেসিক</div>
  <div style="flex: 1; padding: 12px; border: 1px solid #22C55E; border-radius: 8px;">প্রো</div>
  <div style="flex: 1; padding: 12px; border: 1px solid #22C55E; border-radius: 8px;">টিম</div>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; display: flex; gap: 12px; flex-wrap: wrap;">
  <div style="flex: 1; min-width: 120px; padding: 12px; border: 1px solid #22C55E; border-radius: 8px;"><strong>বেসিক</strong><br>ফ্রি</div>
  <div style="flex: 1; min-width: 120px; padding: 12px; border: 1px solid #22C55E; border-radius: 8px;"><strong>প্রো</strong><br>৳৪৯৯</div>
  <div style="flex: 1; min-width: 120px; padding: 12px; border: 1px solid #22C55E; border-radius: 8px;"><strong>টিম</strong><br>৳৯৯৯</div>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাস্তব প্রজেক্টে `<div>` ট্যাগের মূল কাজ কী?',
          questionEn: 'What is the primary purpose of the <div> element in HTML?',
          explanationBn: '<div> হলো একটি সাধারণ কন্টেইনার—একাধিক এলিমেন্টকে একসাথে গ্রুপিং করে CSS দিয়ে সাজানো বা লেআউট বানানোর জন্য ব্যবহৃত হয়।',
          explanationEn: '<div> acts as a generic grouping container so CSS Flexbox/Grid or styling can target related elements together.',
          options: [
            { textBn: 'অন্যান্য HTML এলিমেন্টকে একসাথে গ্রুপিং করে লেআউট/স্টাইল দেওয়া', textEn: 'Grouping elements together as a layout/styling container', isCorrect: true },
            { textBn: 'স্বয়ংক্রিয়ভাবে ছবি লোড করা', textEn: 'Loading images automatically', isCorrect: false },
            { textBn: 'লিংক তৈরি করা', textEn: 'Creating hyperlinks', isCorrect: false },
            { textBn: 'পেজের SEO টাইটেল সেট করা', textEn: 'Setting the page SEO title', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'একটি `<div>`-কে পেজের মাঝখানে আনতে (horizontally center) নির্দিষ্ট `width` দেওয়ার পর কোন CSS রুল ব্যবহার করা হয়?',
          questionEn: 'Once a <div> has a fixed width, which CSS margin property centers it horizontally inside its parent?',
          explanationBn: 'width: 300px এবং margin: auto দিলে ব্রাউজার ডান ও বাম দিকে সমান জায়গা ভাগ করে মাঝখানে বসিয়ে দেয়।',
          explanationEn: 'Setting margin: auto on a fixed-width block splits left/right space evenly.',
          options: [
            { textBn: 'margin: auto;', textEn: 'margin: auto;', isCorrect: true },
            { textBn: 'padding: center;', textEn: 'padding: center;', isCorrect: false },
            { textBn: 'div-align: center;', textEn: 'div-align: center;', isCorrect: false },
            { textBn: 'float: middle;', textEn: 'float: middle;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **মাঝখানে সারিবদ্ধ (Centered) ২-কলাম প্রোফাইল কার্ড** তৈরি করো Flexbox এবং একটি centred র‍্যাপার \`<div>\` দিয়ে।`,
      briefEn: `Build a **Centered 2-Card Layout** using a centered \`margin: auto\` wrapper \`<div>\` and Flexbox.`,
      tasksBn: [
        'বাইরের র‍্যাপার `<div>`-এ `max-width: 500px; margin: 0 auto;` বসাও।',
        'ভেতরের ফ্লেক্স কন্টেইনারে `display: flex; gap: 12px;` দাও।',
        'প্রতিটি চাইল্ড কার্ডে সমান `flex: 1;` ও পরিষ্কার প্যাডিং দাও।',
      ],
      tasksEn: [
        'Center the outer `<div>` wrapper using `max-width: 500px; margin: 0 auto;`.',
        'Place two child cards inside a `display: flex; gap: 12px;` row.',
        'Give both cards `flex: 1` and consistent padding.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <!-- এখানে র‍্যাপার ও ২-কলাম কার্ড বানাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 500px; margin: 0 auto;">
  <div style="display: flex; gap: 12px; flex-wrap: wrap;">
    <div style="flex: 1; min-width: 180px; border: 1px solid #22C55E; padding: 14px; border-radius: 10px;">
      <h4 style="margin: 0 0 6px; color: #22C55E;">মডিউল ১</h4>
      <p style="margin: 0; font-size: 13px;">HTML কাঠামো ও ফ্লেক্স গ্রুপিং</p>
    </div>
    <div style="flex: 1; min-width: 180px; border: 1px solid #22C55E; padding: 14px; border-radius: 10px;">
      <h4 style="margin: 0 0 6px; color: #22C55E;">মডিউল ২</h4>
      <p style="margin: 0; font-size: 13px;">রেসপন্সিভ কার্ড ও ফর্ম</p>
    </div>
  </div>
</div>`,
      hintBn: 'flex-wrap: wrap ও min-width: 180px যোগ করলে মোবাইল স্ক্রিনে কার্ডগুলো ভেঙে চমৎকার নিচে নেমে আসবে।',
      hintEn: 'Adding flex-wrap: wrap + min-width keeps columns side-by-side on desktop and stacked on narrow screens.',
    },
  },

  classes: {
    shortTitleBn: 'ক্লাসেস (Classes)',
    shortTitleEn: 'Classes',
    exercise: {
      promptBn: `নিচের কার্ডগুলোতে \`.badge\` এবং \`.badge-pro\` (মাল্টিপল ক্লাস) ব্যবহার করে একইসাথে সাধারণ স্টাইল ও বাড়তি রঙ যোগ করো।`,
      promptEn: `Apply reusable CSS classes (\`.note\` and \`.note.important\`) inside \`<style>\` to differentiate two notice cards.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; }
    .note { padding: 12px; border-radius: 8px; border: 1px solid #94a3b8; margin-bottom: 10px; }
    /* নিচে .urgent ক্লাস লিখে বর্ডার রং #22C55E ও bold ফন্ট দাও */
  </style>
</head>
<body>
  <div class="note">সাধারণ নোটিশ</div>
  <!-- এই div-এ "note" এবং "urgent" দুইটা ক্লাস একসাথে বসাও -->
  <div class="note">গুরুত্বপূর্ণ আপডেট!</div>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; }
    .note { padding: 12px; border-radius: 8px; border: 1px solid #94a3b8; margin-bottom: 10px; }
    .urgent { border-color: #22C55E; background: rgba(34, 197, 94, 0.12); font-weight: bold; }
  </style>
</head>
<body>
  <div class="note">সাধারণ নোটিশ</div>
  <div class="note urgent">গুরুত্বপূর্ণ আপডেট!</div>
</body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি HTML এলিমেন্টে একসাথে দুটি CSS ক্লাস (যেমন `btn` এবং `primary`) যোগ করার সঠিক নিয়ম কী?',
          questionEn: 'How do you apply multiple CSS classes to a single HTML element?',
          explanationBn: 'একই class অ্যাট্রিবিউটের ভেতর স্পেস দিয়ে আলাদা করে একাধিক ক্লাস লেখা হয়: class="btn primary"।',
          explanationEn: 'Separate multiple class names with a space inside one class attribute: class="btn primary".',
          options: [
            { textBn: 'class="btn primary"', textEn: 'class="btn primary"', isCorrect: true },
            { textBn: 'class="btn, primary"', textEn: 'class="btn, primary"', isCorrect: false },
            { textBn: 'class="btn" class="primary"', textEn: 'class="btn" class="primary"', isCorrect: false },
            { textBn: 'classes="btn+primary"', textEn: 'classes="btn+primary"', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: '`<style>` ট্যাগের ভেতর `class="city"` থাকা এলিমেন্টগুলোকে সিলেক্ট করতে কী লিখতে হয়?',
          questionEn: 'Which CSS selector inside <style> targets all elements with class="city"?',
          explanationBn: 'ক্লাস সিলেক্ট করতে নামের আগে ডট (.) বসে (.city), আর আইডি সিলেক্ট করতে হ্যাশ (#) বসে।',
          explanationEn: 'CSS class selectors start with a period (.city), whereas ID selectors start with #.',
          options: [
            { textBn: '.city { ... }', textEn: '.city { ... }', isCorrect: true },
            { textBn: '#city { ... }', textEn: '#city { ... }', isCorrect: false },
            { textBn: 'city { ... }', textEn: 'city { ... }', isCorrect: false },
            { textBn: '@city { ... }', textEn: '@city { ... }', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **বাটন সিস্টেম** তৈরি করো, যেখানে বেস \`.btn\` ক্লাসের সাথে \`.btn-primary\` এবং \`.btn-outline\` মডিফায়ার ক্লাস থাকবে।`,
      briefEn: `Build a **Reusable Button System** with a shared \`.btn\` base class plus \`.btn-primary\` and \`.btn-outline\` variants.`,
      tasksBn: [
        '`.btn` ক্লাসে সাধারণ `padding`, `border-radius`, `font-weight` ও `cursor: pointer` রাখো।',
        '`.btn-primary` ক্লাসে `#22C55E` ব্যাকগ্রাউন্ড ও `.btn-outline` ক্লাসে শুধু বর্ডার রাখো।',
        'কমপক্ষে ২টি বাটনে `class="btn ..."` ব্যবহার করো এবং ছোট্ট JS দিয়ে সব `.btn` গণনা করো (ঐচ্ছিক)।',
      ],
      tasksEn: [
        'Define shared button sizing and typography in `.btn`.',
        'Create `.btn-primary` (solid green) and `.btn-outline` (bordered) modifiers.',
        'Render buttons using multi-class syntax like `class="btn btn-primary"`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; }
    /* .btn, .btn-primary, .btn-outline লিখো */
  </style>
</head>
<body>
  <button class="btn btn-primary">সেভ করো</button>
  <button class="btn btn-outline">বাতিল</button>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; }
    .btn {
      padding: 9px 16px;
      border-radius: 8px;
      font-weight: bold;
      font-size: 14px;
      cursor: pointer;
      margin-right: 8px;
    }
    .btn-primary {
      background: #22C55E;
      color: #050806;
      border: 1px solid #22C55E;
    }
    .btn-outline {
      background: transparent;
      color: #22C55E;
      border: 1px solid #22C55E;
    }
  </style>
</head>
<body>
  <button class="btn btn-primary">সেভ করো</button>
  <button class="btn btn-outline">বাতিল</button>
</body>
</html>`,
      hintBn: 'বেস ক্লাস (.btn) সবার গঠন ঠিক করে, আর দ্বিতীয় ক্লাস (.btn-primary) শুধু রং পরিবর্তন করে—এটাই মডার্ন CSS ডিজাইন প্যাটার্ন!',
      hintEn: 'Let .btn handle shared sizing/spacing while .btn-primary and .btn-outline swap only colors.',
    },
  },

  id: {
    shortTitleBn: 'আইডি (Id)',
    shortTitleEn: 'Id',
    exercise: {
      promptBn: `নিচের কোডে দুটি আলাদা হেডিংয়ে ভুল করে একই \`id="banner"\` দেওয়া হয়েছে। ইউনিক ID ঠিক করে CSS \`#\` ও JavaScript \`getElementById\` চালিয়ে দেখো।`,
      promptEn: `Fix the duplicate \`id\` bug below so each section has a unique \`id\` and JavaScript updates \`#status-msg\`.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    #main-header { color: #22C55E; font-family: sans-serif; }
  </style>
</head>
<body style="font-family: sans-serif;">
  <h2 id="main-header">ড্যাশবোর্ড</h2>
  <!-- নিচে ডুপ্লিকেট id="main-header" বদলে id="status-msg" দাও -->
  <p id="main-header">অপেক্ষা করছে...</p>

  <button type="button" onclick="document.getElementById('status-msg').textContent = 'প্রোফাইল ভেরিফাইড!'">
    স্ট্যাটাস আপডেট করো
  </button>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    #main-header { color: #22C55E; }
  </style>
</head>
<body style="font-family: sans-serif;">
  <h2 id="main-header">ড্যাশবোর্ড</h2>
  <p id="status-msg">অপেক্ষা করছে...</p>

  <button type="button" onclick="document.getElementById('status-msg').textContent = 'প্রোফাইল ভেরিফাইড!'">
    স্ট্যাটাস আপডেট করো
  </button>
</body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একই HTML পেজের ভেতর একটি নির্দিষ্ট `id` কয়টি এলিমেন্টে দেওয়া যায়?',
          questionEn: 'How many elements on the same HTML page are allowed to share the exact same id?',
          explanationBn: 'id হলো জাতীয় পরিচয়পত্রের মতো—এক পেজে প্রতিটি id অবশ্যই অনন্য (শুধু মাত্র ১টি এলিমেন্টে) হতে হবে।',
          explanationEn: 'Each id value must be strictly unique within a single page—never duplicated.',
          options: [
            { textBn: 'মাত্র ১টি এলিমেন্টে (অবশ্যই ইউনিক)', textEn: 'Strictly one unique element only', isCorrect: true },
            { textBn: 'যত খুশি তত এলিমেন্টে', textEn: 'As many elements as you like', isCorrect: false },
            { textBn: 'সর্বোচ্চ ২টিতে', textEn: 'Up to two elements', isCorrect: false },
            { textBn: 'শুধু লিস্টের ভেতর', textEn: 'Only inside lists', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'JavaScript দিয়ে \`id="score"\` এলিমেন্টটি খুঁজে বের করার সঠিক ফাংশন কোনটি?',
          questionEn: 'Which JavaScript DOM method selects the element with id="score"?',
          explanationBn: 'document.getElementById("score") সরাসরি ওই ইউনিক আইডির এলিমেন্টটিকে ফেরত দেয়।',
          explanationEn: 'document.getElementById("score") grabs the unique element matching that id.',
          options: [
            { textBn: 'document.getElementById("score")', textEn: 'document.getElementById("score")', isCorrect: true },
            { textBn: 'document.getElementByClass("score")', textEn: 'document.getElementByClass("score")', isCorrect: false },
            { textBn: 'document.findId("#score")', textEn: 'document.findId("#score")', isCorrect: false },
            { textBn: 'window.id("score")', textEn: 'window.id("score")', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **লাইভ কাউন্টার ও পেজ-বুকমার্ক অ্যাপ** তৈরি করো, যেখানে \`#count\` আইডি বাটন ক্লিকে আপডেট হবে এবং একটি \`#about\` বুকমার্ক লিংক থাকবে।`,
      briefEn: `Create a **Live Click Counter + Bookmark Section** using unique \`id\` hooks for both CSS \`#\` and \`getElementById\`.`,
      tasksBn: [
        '`<span id="count">0</span>` তৈরি করো এবং বাটনে ক্লিক করলে JavaScript দিয়ে মান ১ করে বাড়াও।',
        'নিচে একটি `<section id="rules">` অংশ রাখো এবং উপরে `<a href="#rules">` বুকমার্ক দাও।',
        'CSS-এ `#rules` সিলেক্টর দিয়ে আলাদা বর্ডার স্টাইল দাও।',
      ],
      tasksEn: [
        'Create `<span id="count">0</span>` and increment it via `document.getElementById("count")` on button click.',
        'Add an anchor `<a href="#rules">` jumping to `<section id="rules">`.',
        'Style `#rules` directly using the CSS `#` ID selector.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; }
    /* এখানে #rules স্টাইল লিখো */
  </style>
</head>
<body>
  <a href="#rules">নিয়মগুলো দেখো ↓</a>
  <p>ক্লিক সংখ্যা: <span id="count">0</span></p>
  <button type="button" id="add-btn">+১ বাড়াও</button>

  <section id="rules" style="margin-top: 60px;">
    <h3>আইডি ব্যবহারের নিয়ম</h3>
    <p>প্রতিটি id পেজে একদম ইউনিক হবে।</p>
  </section>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; }
    #rules {
      margin-top: 60px;
      padding: 12px;
      border: 1px dashed #22C55E;
      border-radius: 8px;
    }
  </style>
</head>
<body>
  <a href="#rules">নিয়মগুলো দেখো ↓</a>
  <p>ক্লিক সংখ্যা: <strong id="count">0</strong></p>
  <button type="button" onclick="var el=document.getElementById('count'); el.textContent = Number(el.textContent) + 1;" style="padding: 6px 12px; background: #22C55E; border: 0; border-radius: 6px; font-weight: bold; cursor: pointer;">
    +১ বাড়াও
  </button>

  <section id="rules">
    <h3>আইডি ব্যবহারের নিয়ম</h3>
    <p>প্রতিটি id পেজে একদম ইউনিক হতে হবে ও CSS-এ # দিয়ে লিখতে হয়।</p>
  </section>
</body>
</html>`,
      hintBn: 'Number(el.textContent) + 1 ব্যবহার করলে টেক্সট সংখ্যায় রূপান্তর হয়ে ঠিকমতো যোগ হবে।',
      hintEn: 'Convert textContent with Number(...) before adding 1 so "0" becomes 1 instead of "01".',
    },
  },

  iframes: {
    shortTitleBn: 'আইফ্রেম (Iframes)',
    shortTitleEn: 'Iframes',
    exercise: {
      promptBn: `নিচের \`<iframe>\`-এ অবশ্যই \`title\` অ্যাট্রিবিউট যোগ করো (Accessibility-র জন্য) এবং লিংক ক্লিক করে আইফ্রেমের ভেতর নতুন পেজ লোড করার \`target\` দাও।`,
      promptEn: `Add an accessible \`title\` to the \`<iframe>\` and connect the anchor \`target="preview-frame"\` so clicking switches the preview.`,
      starterCode: `<div style="font-family: sans-serif;">
  <p>
    <!-- নিচে target="preview-frame" যোগ করো -->
    <a href="data:text/html,<h2 style='font-family:sans-serif;color:%2322C55E;'>নতুন কন্টেন্ট লোড হয়েছে!</h2>">
      ফ্রেমে নতুন পেজ দেখাও
    </a>
  </p>

  <!-- নিচে name="preview-frame" এবং title অ্যাট্রিবিউট যোগ করো -->
  <iframe
    srcdoc="<p style='font-family:sans-serif;'>প্রাথমিক কন্টেন্ট — উপরের লিংকে ক্লিক করো!</p>"
    width="100%"
    height="120"
    style="border: 1px solid #22C55E; border-radius: 8px;"
  ></iframe>
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <p>
    <a
      href="data:text/html,<h2 style='font-family:sans-serif;color:%2322C55E;'>নতুন কন্টেন্ট লোড হয়েছে!</h2>"
      target="preview-frame"
      style="color: #22C55E; font-weight: bold;"
    >
      ফ্রেমে নতুন পেজ দেখাও →
    </a>
  </p>

  <iframe
    name="preview-frame"
    title="ইন্টারঅ্যাক্টিভ প্রিভিউ ফ্রেম"
    srcdoc="<p style='font-family:sans-serif;'>প্রাথমিক কন্টেন্ট — উপরের লিংকে ক্লিক করো!</p>"
    width="100%"
    height="120"
    style="border: 1px solid #22C55E; border-radius: 8px; background: white;"
  ></iframe>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'স্ক্রিন রিডার ও Accessibility-র জন্য প্রতিটি \`<iframe>\`-এ কোন অ্যাট্রিবিউট থাকা অত্যন্ত জরুরি?',
          questionEn: 'Which attribute is critical on every <iframe> so screen readers can announce what is embedded?',
          explanationBn: 'title="..." থাকলে দৃষ্টিপ্রতিবন্ধী ইউজাররা ফ্রেমে ঢোকার আগেই বুঝতে পারেন ভেতরে কী আছে (যেমন ভিডিও নাকি ম্যাপ)।',
          explanationEn: 'The title attribute gives screen readers a concise label describing the embedded frame.',
          options: [
            { textBn: 'title', textEn: 'title', isCorrect: true },
            { textBn: 'alt', textEn: 'alt', isCorrect: false },
            { textBn: 'placeholder', textEn: 'placeholder', isCorrect: false },
            { textBn: 'caption', textEn: 'caption', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'একটি `<a>` লিংক ক্লিক করলে লিংকটি যেন একটি নির্দিষ্ট `<iframe>`-এর ভেতরে খোলে, সেজন্য কী মেলাতে হয়?',
          questionEn: 'To open a clicked <a> link directly inside a specific <iframe>, which two attributes must match?',
          explanationBn: 'iframe-এর name="..." এবং লিংকের target="..." হুবহু এক হতে হবে।',
          explanationEn: 'Match the <a> tag\'s target attribute with the <iframe>\'s name attribute.',
          options: [
            { textBn: 'a-এর target এবং iframe-এর name', textEn: 'target on <a> matching name on <iframe>', isCorrect: true },
            { textBn: 'a-এর href এবং iframe-এর id', textEn: 'href on <a> matching id on <iframe>', isCorrect: false },
            { textBn: 'a-এর class এবং iframe-এর src', textEn: 'class on <a> matching src on <iframe>', isCorrect: false },
            { textBn: 'দুটোতেই একই title দেওয়া', textEn: 'Identical title attributes', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **মিনি ডকুমেন্টেশন সুইচার** বানাও, যেখানে ২টি লিংক থাকবে আর ক্লিক করলে মাঝখানের নিরাপদ (\`sandbox\`) \`<iframe>\`-এ আলাদা HTML কার্ড লোড হবে।`,
      briefEn: `Build a **2-Tab Frame Switcher** where two links swap inline HTML pages inside a titled \`<iframe>\`.`,
      tasksBn: [
        '`<iframe name="doc-view" title="..." srcdoc="...">` তৈরি করো।',
        '২টি লিংক দাও যাদের `target="doc-view"` থাকবে এবং ক্লিক করলে ফ্রেমের ভেতর আলাদা পেজ দেখাবে।',
        'CSS দিয়ে ডিফল্ট বর্ডার সরিয়ে `#22C55E` বর্ডার ও `border-radius: 10px` দাও।',
      ],
      tasksEn: [
        'Create an `<iframe>` with `name="doc-view"`, descriptive `title`, and initial `srcdoc`.',
        'Add two `<a target="doc-view">` buttons that swap the frame content.',
        'Remove the ugly default frame border and style with CSS `border-radius`.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <!-- ২টি ট্যাব লিংক + টার্গেট iframe সাজাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <p style="display: flex; gap: 12px;">
    <a href="data:text/html,<body style='font-family:sans-serif'><h3>পাতা ১: HTML বেসিক</h3><p>এটা প্রথম ডকুমেন্ট।</p></body>" target="doc-view" style="color: #22C55E; font-weight: bold;">ট্যাব ১</a>
    <a href="data:text/html,<body style='font-family:sans-serif'><h3>পাতা ২: আইফ্রেম</h3><p>টার্গেট ম্যাচ করায় ফ্রেম আপডেট হয়েছে!</p></body>" target="doc-view" style="color: #22C55E; font-weight: bold;">ট্যাব ২</a>
  </p>
  <iframe
    name="doc-view"
    title="ডকুমেন্ট সুইচার ভিউ"
    srcdoc="<body style='font-family:sans-serif'><h3>স্বাগতম</h3><p>উপরের যেকোনো ট্যাবে ক্লিক করো।</p></body>"
    style="width: 100%; height: 120px; border: 1px solid #22C55E; border-radius: 10px; background: #fff;"
  ></iframe>
</div>`,
      hintBn: 'ইন্টারনেট বা আলাদা ফাইল ছাড়াই টেস্ট করার জন্য data:text/html,... URL দারুণ কাজ করে!',
      hintEn: 'data:text/html,... URLs let you test frame navigation cleanly inside a single self-contained sandbox.',
    },
  },

  javascript: {
    shortTitleBn: 'জাভাস্ক্রিপ্ট',
    shortTitleEn: 'JavaScript',
    exercise: {
      promptBn: `নিচের \`<script>\` ব্লক সম্পূর্ণ করে বাটনে ক্লিক করলে যেন প্যারাগ্রাফের টেক্সট ও ব্যাকগ্রাউন্ড রং বদলে যায় তা ঠিক করো।`,
      promptEn: `Complete the \`changeTheme()\` function inside \`<script>\` so clicking the button updates the box text and colors.`,
      starterCode: `<div id="demo-box" style="font-family: sans-serif; padding: 14px; border: 1px solid #64748b; border-radius: 8px;">
  <p id="msg">থিম পরিবর্তন করতে নিচে ক্লিক করো।</p>
  <button type="button" onclick="activateNeon()">সবুজ থিম চালু করো</button>
</div>

<script>
  function activateNeon() {
    var box = document.getElementById('demo-box');
    var msg = document.getElementById('msg');
    // এখানে msg.textContent ও box.style.borderColor পরিবর্তন করো
  }
</script>`,
      solutionCode: `<div id="demo-box" style="font-family: sans-serif; padding: 14px; border: 1px solid #64748b; border-radius: 8px;">
  <p id="msg">থিম পরিবর্তন করতে নিচে ক্লিক করো।</p>
  <button type="button" onclick="activateNeon()" style="padding: 6px 12px; background: #22C55E; border: 0; border-radius: 6px; font-weight: bold; cursor: pointer;">
    সবুজ থিম চালু করো
  </button>
</div>

<script>
  function activateNeon() {
    var box = document.getElementById('demo-box');
    var msg = document.getElementById('msg');
    msg.textContent = 'জাভাস্ক্রিপ্ট সফলভাবে স্টাইল ও টেক্সট বদলেছে!';
    box.style.borderColor = '#22C55E';
    box.style.backgroundColor = 'rgba(34, 197, 94, 0.14)';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML পেজের ভেতর সরাসরি JavaScript কোড লেখার জন্য কোন ট্যাগ ব্যবহার করা হয়?',
          questionEn: 'Which HTML element embeds or loads executable client-side JavaScript?',
          explanationBn: '<script> ট্যাগের ভেতরে সরাসরি JS লেখা যায় অথবা src="app.js" দিয়ে বাইরের ফাইল লোড করা যায়।',
          explanationEn: 'The <script> tag either contains inline JavaScript or references an external script via src.',
          options: [
            { textBn: '<script>', textEn: '<script>', isCorrect: true },
            { textBn: '<javascript>', textEn: '<javascript>', isCorrect: false },
            { textBn: '<js>', textEn: '<js>', isCorrect: false },
            { textBn: '<code>', textEn: '<code>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোনো ভিজিটরের ব্রাউজারে JavaScript বন্ধ (disabled) থাকলে বিকল্প বার্তা দেখাতে কোন ট্যাগ কাজ করে?',
          questionEn: 'Which HTML tag renders fallback content only when JavaScript is disabled in the browser?',
          explanationBn: '<noscript>...</noscript> ভেতরের লেখা শুধু তখনই দেখা যায় যখন ব্রাউজার JS সমর্থন করে না বা বন্ধ থাকে।',
          explanationEn: '<noscript> acts as a fallback container shown strictly when scripting is unavailable or blocked.',
          options: [
            { textBn: '<noscript>', textEn: '<noscript>', isCorrect: true },
            { textBn: '<fallback>', textEn: '<fallback>', isCorrect: false },
            { textBn: '<nojs>', textEn: '<nojs>', isCorrect: false },
            { textBn: '<script-off>', textEn: '<script-off>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **ডার্ক/লাইট মিনি টগল কার্ড** বানাও, যেখানে বাটন চাপলে কার্ডের ব্যাকগ্রাউন্ড, টেক্সট কালার এবং বাটনের লেখা নিজেই অদলবদল হবে!`,
      briefEn: `Build a **Mini Card Theme Switcher** where clicking a button toggles dark vs. light inline styles cleanly via JS.`,
      tasksBn: [
        '`id="card"` ও একটি `<button id="toggle-btn">` তৈরি করো।',
        'JS ফাংশনে একটি `isDark` ভেরিয়েবল রেখে ক্লিক করলে `true/false` টগল করো।',
        '`style.backgroundColor`, `style.color` ও বাটনের টেক্সট পরিবর্তন করো এবং `<noscript>` ফলব্যাক রাখো।',
      ],
      tasksEn: [
        'Create `#card` and `#toggle-btn` elements.',
        'Track state with a boolean variable in `<script>` and flip styles on click.',
        'Include a polite `<noscript>` message for script-disabled browsers.',
      ],
      starterCode: `<div id="card" style="font-family: sans-serif; padding: 16px; border: 1px solid #22C55E; border-radius: 10px;">
  <h3>ইন্টারঅ্যাক্টিভ থিম কার্ড</h3>
  <p>নিচের বাটনে ক্লিক করে টগল করো।</p>
  <button type="button" id="toggle-btn" onclick="toggleCard()">থিম বদলাও</button>
</div>
<noscript>এই কার্ডটি টগল করতে JavaScript চালু রাখুন।</noscript>

<script>
  var inverted = false;
  function toggleCard() {
    // এখানে কার্ড ও বাটন আপডেট করো
  }
</script>`,
      solutionCode: `<div id="card" style="font-family: sans-serif; padding: 16px; border: 1px solid #22C55E; border-radius: 10px;">
  <h3>ইন্টারঅ্যাক্টিভ থিম কার্ড</h3>
  <p id="card-desc">বর্তমান মোড: ডিফল্ট</p>
  <button type="button" id="toggle-btn" onclick="toggleCard()" style="padding: 8px 14px; background: #22C55E; color: #050806; border: 0; border-radius: 6px; font-weight: bold; cursor: pointer;">
    হাই-কনট্রাস্ট চালু করো
  </button>
</div>
<noscript>এই ইন্টারঅ্যাক্টিভ ফিচারটির জন্য JavaScript প্রয়োজন।</noscript>

<script>
  var inverted = false;
  function toggleCard() {
    inverted = !inverted;
    var card = document.getElementById('card');
    var desc = document.getElementById('card-desc');
    var btn = document.getElementById('toggle-btn');
    card.style.backgroundColor = inverted ? '#050806' : '#ffffff';
    card.style.color = inverted ? '#4ADE80' : '#0f172a';
    desc.textContent = inverted ? 'বর্তমান মোড: ডার্ক অ্যাকসেন্ট' : 'বর্তমান মোড: লাইট';
    btn.textContent = inverted ? 'লাইটে ফিরে যাও' : 'হাই-কনট্রাস্ট চালু করো';
  }
</script>`,
      hintBn: 'ternary অপারেটর (condition ? valueA : valueB) ব্যবহার করলে টগল কোড মাত্র কয়েক লাইনে শেষ হয়।',
      hintEn: 'A boolean flip (inverted = !inverted) paired with ternary expressions keeps toggle logic tiny.',
    },
  },

  'file-paths': {
    shortTitleBn: 'ফাইল পাথ',
    shortTitleEn: 'File Paths',
    exercise: {
      promptBn: `নিচের ৩টি ফাইল পাথ পরিস্থিতিতে সঠিক রিলেটিভ/রুট-রিলেটিভ পাথ বসিয়ে কোড ঠিক করো।`,
      promptEn: `Fix all 3 HTML path references below to match the illustrated project folder tree.`,
      starterCode: `<div style="font-family: sans-serif; line-height: 1.8;">
  <p>ধরো ফাইলটি আছে <code>pages/about.html</code>-এ এবং ছবিগুলো <code>images/</code> ফোল্ডারে:</p>
  <pre style="background: #050806; color: #4ADE80; padding: 10px; border-radius: 8px;">project/
├── index.html
├── images/
│   └── logo.png
└── pages/
    └── about.html  &lt;-- তুমি এখানে আছো</pre>

  <ul>
    <li>১. এক ধাপ উপরে উঠে images/logo.png পেতে সঠিক পাথ দাও: <code>&lt;img src="___/images/logo.png"&gt;</code></li>
    <li>২. সব পেজ থেকে ডোমেইনের রুট ধরতে শুরুতে কী বসে? <code>href="___images/logo.png"</code></li>
    <li>৩. ভুল Windows ব্যাকস্ল্যাশ <code>images\\pic.jpg</code> ঠিক করে ওয়েব ফরম্যাটে লেখো: <code>___</code></li>
  </ul>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; line-height: 1.8;">
  <ul>
    <li>১. এক ধাপ উপরে যেতে <code>../</code> ব্যবহার হয় → <code>&lt;img src="../images/logo.png" alt="Logo"&gt;</code></li>
    <li>২. ডোমেইনের রুট থেকে শুরু করতে <code>/</code> বসে → <code>href="/images/logo.png"</code></li>
    <li>৩. ওয়েবে সবসময় ফরোয়ার্ড স্ল্যাশ বসে → <code>images/pic.jpg</code> (কখনো <code>\\</code> নয়)</li>
  </ul>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'যদি আপনার HTML ফাইল \`pages/about.html\` ফোল্ডারে থাকে, তবে রুট ফোল্ডারের \`images/hero.jpg\` ধরতে কোন রিলেটিভ পাথ লাগবে?',
          questionEn: 'If your HTML page sits at pages/about.html, which relative path reaches images/hero.jpg at the project root?',
          explanationBn: '../ মানে বর্তমান ফোল্ডার (pages/) থেকে এক ধাপ উপরে (root) যাওয়া, তারপর images/hero.jpg-তে ঢোকা।',
          explanationEn: '../ steps up one directory from pages/ to the project root, then enters images/hero.jpg.',
          options: [
            { textBn: '../images/hero.jpg', textEn: '../images/hero.jpg', isCorrect: true },
            { textBn: './images/hero.jpg', textEn: './images/hero.jpg', isCorrect: false },
            { textBn: 'images/hero.jpg', textEn: 'images/hero.jpg', isCorrect: false },
            { textBn: '.../images/hero.jpg', textEn: '.../images/hero.jpg', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'C:\\Users\\photo.jpg-এর মতো লোকাল কম্পিউটারের ড্রাইভ পাথ ওয়েবসাইটে দিলে কী সমস্যা হয়?',
          questionEn: 'Why should you NEVER hardcode local drive paths like C:\\Users\\Me\\pic.jpg in HTML?',
          explanationBn: 'অন্য কারো ফোন/কম্পিউটার বা লাইভ সার্ভার তোমার পিসির C: ড্রাইভ দেখতে পায় না—তাই ছবি সাথে সাথে ভেঙে যায়।',
          explanationEn: 'Visitors and web servers cannot access your private hard drive; always use web relative paths.',
          options: [
            { textBn: 'সার্ভার বা ভিজিটরের ডিভাইস তোমার পিসির C: ড্রাইভ পড়তে পারে না', textEn: 'Visitors and servers cannot access your local C: drive', isCorrect: true },
            { textBn: 'C: ড্রাইভ শুধু Firefox সাপোর্ট করে', textEn: 'Only Firefox allows C: drive paths', isCorrect: false },
            { textBn: 'ব্রাউজার ছবি সাদা-কালো করে দেয়', textEn: 'Browsers convert images to grayscale', isCorrect: false },
            { textBn: 'ফাইলের সাইজ দ্বিগুণ হয়', textEn: 'It doubles the image size', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি ছোট্ট **ন্যাভবার লিংক চেকার** তৈরি করো, যেখানে \`/\` (root-relative), \`./\`, এবং \`../\`—এই ৩টি পাথের কোনটি কোন ফোল্ডারে যায় তা সুন্দর টেবিলে সাজানো থাকবে।`,
      briefEn: `Create a crisp **File Path Reference Card** demonstrating root-relative (\`/\`), sibling (\`./\`), and parent-step (\`../\`) paths with clean links.`,
      tasksBn: [
        'রুট-রিলেটিভ (`/assets/style.css`), বর্তমান ফোল্ডার (`./contact.html`), এবং উপরের ফোল্ডার (`../index.html`) দেখিয়ে একটি ৩-সারির টেবিল বানাও।',
        'প্রতিটি উদাহরণে শুধুমাত্র `/` ফরোয়ার্ড স্ল্যাশ ব্যবহার করো।',
        'নিচে একটি সতর্কতা নোট দাও যেন কেউ `C:\\` ব্যবহার না করে।',
      ],
      tasksEn: [
        'Build a 3-row reference table comparing `/...`, `./...`, and `../...` paths.',
        'Use forward slashes `/` exclusively in every URL.',
        'Add a short rule reminder warning against local OS drive paths.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <h3>ওয়েব ফাইল পাথ চিটশিট</h3>
  <!-- এখানে টেবিল ও নোট সাজাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <h3>ওয়েব ফাইল পাথ চিটশিট</h3>
  <table style="border-collapse: collapse; width: 100%; border: 1px solid #22C55E;">
    <thead>
      <tr style="background: rgba(34, 197, 94, 0.15);">
        <th style="border: 1px solid #22C55E; padding: 8px; text-align: left;">পাথ</th>
        <th style="border: 1px solid #22C55E; padding: 8px; text-align: left;">অর্থ</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="border: 1px solid #22C55E; padding: 8px;"><code>/images/logo.png</code></td>
        <td style="border: 1px solid #22C55E; padding: 8px;">ডোমেইনের একদম রুট থেকে শুরু করে</td>
      </tr>
      <tr>
        <td style="border: 1px solid #22C55E; padding: 8px;"><code>./about.html</code></td>
        <td style="border: 1px solid #22C55E; padding: 8px;">বর্তমান ফোল্ডারের ভেতরের ফাইল</td>
      </tr>
      <tr>
        <td style="border: 1px solid #22C55E; padding: 8px;"><code>../index.html</code></td>
        <td style="border: 1px solid #22C55E; padding: 8px;">এক ধাপ উপরের ফোল্ডারে যাওয়া</td>
      </tr>
    </tbody>
  </table>
  <p style="font-size: 13px; margin-top: 10px;">মনে রাখো: ওয়েব পাথে সবসময় ফরোয়ার্ড স্ল্যাশ (<code>/</code>) দিতে হয়—কখনোই <code>C:\\</code> নয়।</p>
</div>`,
      hintBn: 'শুরুতে / মানে রুট, ./ মানে একই ফোল্ডার, আর ../ মানে এক ধাপ পেছনে বা উপরে।',
      hintEn: 'Leading / = domain root, ./ = current folder, ../ = one folder up.',
    },
  },

  head: {
    shortTitleBn: 'হেড (Head)',
    shortTitleEn: 'Head',
    exercise: {
      promptBn: `নিচের HTML পেজের \`<head>\` অংশে চারটি অত্যাবশ্যকীয় জিনিস (\`charset\`, \`viewport\`, \`title\`, \`description\`) বসানো নেই। সেগুলো যোগ করে সম্পূর্ণ করো।`,
      promptEn: `Fill in the missing essentials inside \`<head>\`: \`charset="UTF-8"\`, responsive \`viewport\`, \`<title>\`, and SEO \`description\`.`,
      starterCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <!-- ১. UTF-8 মেটা ট্যাগ যোগ করো -->
  <!-- ২. রেসপন্সিভ viewport মেটা ট্যাগ যোগ করো -->
  <!-- ৩. পেজের <title> দাও -->
  <!-- ৪. <meta name="description" content="..."> যোগ করো -->
</head>
<body style="font-family: sans-serif;">
  <h2>&lt;head&gt; কনফিগারেশন টেস্ট</h2>
  <p>সঠিক হেড মেটাডাটা ছাড়া বাংলা ফন্ট ভেঙে যেতে পারে ও মোবাইলে পেজ ছোট দেখায়।</p>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HTML Head গাইড — DevSchool</title>
  <meta name="description" content="UTF-8, viewport, title ও favicon দিয়ে প্রফেশনাল HTML head সেটআপ শিখুন।">
</head>
<body style="font-family: sans-serif;">
  <h2>&lt;head&gt; কনফিগারেশন সম্পন্ন!</h2>
  <p>এখন বাংলা ইউনিকোড, মোবাইল স্কেলিং ও Google সার্চ স্নিপেট—তিনটিই নিখুঁতভাবে কাজ করবে।</p>
</body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'মোবাইল ফোনে ওয়েবসাইট যেন জুম-আউট বা খুদে না দেখায়, সেজন্য `<head>`-এ কোন মেটা ট্যাগটি থাকা বাধ্যতামূলক?',
          questionEn: 'Which <meta> tag inside <head> prevents mobile browsers from shrinking the layout into a tiny zoomed-out desktop page?',
          explanationBn: '<meta name="viewport" content="width=device-width, initial-scale=1.0"> ডিভাইসের প্রকৃত প্রস্থ অনুযায়ী পেজকে স্কেল করে।',
          explanationEn: 'The viewport meta tag aligns layout width with the device screen width.',
          options: [
            { textBn: '<meta name="viewport" content="width=device-width, initial-scale=1.0">', textEn: '<meta name="viewport" content="width=device-width, initial-scale=1.0">', isCorrect: true },
            { textBn: '<meta name="mobile" content="responsive">', textEn: '<meta name="mobile" content="responsive">', isCorrect: false },
            { textBn: '<meta charset="mobile">', textEn: '<meta charset="mobile">', isCorrect: false },
            { textBn: '<viewport width="100%">', textEn: '<viewport width="100%">', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'প্রায় সব ওয়েব পেজে সবার প্রথম `<meta charset="UTF-8">` দেওয়া হয় কেন?',
          questionEn: 'Why should <meta charset="UTF-8"> be placed near the very top of <head>?',
          explanationBn: 'UTF-8 বাংলা, ইংরেজি, ইমোজি ও বিশ্বের প্রায় সব ভাষার অক্ষর সঠিকভাবে দেখাতে পারে—না থাকলে বাংলা লেখা ভেঙে অদ্ভুত চিহ্ন হতে পারে।',
          explanationEn: 'UTF-8 supports almost all world characters and emojis so non-ASCII text never turns into garbled symbols.',
          options: [
            { textBn: 'বাংলা, ইংরেজি ও ইমোজিসহ সব ইউনিকোড অক্ষর নির্ভুলভাবে দেখাতে', textEn: 'To render multilingual characters and emojis accurately without mojibake', isCorrect: true },
            { textBn: 'CSS ফাইল দ্রুত লোড করতে', textEn: 'To make CSS files download twice as fast', isCorrect: false },
            { textBn: 'সার্ভারের পাসওয়ার্ড এনক্রিপ্ট করতে', textEn: 'To encrypt server passwords', isCorrect: false },
            { textBn: 'ক্লিক অ্যানালিটিক্স চালু করতে', textEn: 'To enable click tracking', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি প্রোডাকশন-মানের **সোশ্যাল-শেয়ার রেডি \`<head>\` টেমপ্লেট** লেখো (UTF-8, Viewport, Description, Open Graph \`og:title\` ও Internal Style সহ)।`,
      briefEn: `Write a production-ready **SEO & Social-Ready \`<head>\` Template** with UTF-8, viewport, meta description, and Open Graph tags.`,
      tasksBn: [
        '`<meta charset="UTF-8">` ও `viewport` সবার আগে রাখো।',
        '`<title>` ও `<meta name="description">` যোগ করো।',
        'Facebook/WhatsApp-এ প্রিভিউ সুন্দর করতে `<meta property="og:title" content="...">` ও `<style>` যোগ করো।',
      ],
      tasksEn: [
        'Place `charset="UTF-8"` and responsive `viewport` first.',
        'Add `<title>` and `<meta name="description">`.',
        'Add an Open Graph `<meta property="og:title">` tag plus an internal `<style>` block.',
      ],
      starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- এখানে প্রোডাকশন head মেটাডাটা লেখো -->
</head>
<body style="font-family: sans-serif;">
  <main class="preview">
    <h1>পেজের মূল কন্টেন্ট</h1>
    <p>&lt;head&gt; মানুষের চোখে সরাসরি দেখা না গেলেও সার্চ ও শেয়ারিংয়ে সবচেয়ে বড় ভূমিকা রাখে।</p>
  </main>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ওয়েব ডেভেলপমেন্ট বুটক্যাম্প — DevSchool</title>
  <meta name="description" content="হাতে-কলমে HTML, CSS ও JavaScript শিখে নিজের প্রথম পোর্টফোলিও সাইট তৈরি করুন।">
  <meta property="og:title" content="ওয়েব ডেভেলপমেন্ট বুটক্যাম্প — DevSchool">
  <style>
    .preview { padding: 16px; border: 1px solid #22C55E; border-radius: 10px; }
  </style>
</head>
<body style="font-family: sans-serif;">
  <main class="preview">
    <h1>ওয়েব ডেভেলপমেন্ট বুটক্যাম্প</h1>
    <p>SEO ও Open Graph মেটা ট্যাগ সঠিকভাবে কনফিগার করা হয়েছে।</p>
  </main>
</body>
</html>`,
      hintBn: 'Open Graph ট্যাগে name-এর বদলে property="og:title" ব্যবহৃত হয়।',
      hintEn: 'Open Graph tags use property="og:title" rather than name="...".',
    },
  },

  layout: {
    shortTitleBn: 'লেআউট (Layout)',
    shortTitleEn: 'Layout',
    exercise: {
      promptBn: `নিচের ওয়েব পেজটি পুরোটাই \`<div class="header">\`, \`<div class="nav">\` দিয়ে ভরা। আধুনিক **Semantic Layout ট্যাগ** (\`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`) বসিয়ে কোড পরিষ্কার করো।`,
      promptEn: `Modernize this "div soup" wireframe by swapping generic \`<div>\` tags for \`<header>\`, \`<nav>\`, \`<main>\`, and \`<footer>\`.`,
      starterCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; overflow: hidden;">
  <div style="background: #050806; color: #4ADE80; padding: 12px;">DevSchool সাইট হেডার</div>
  <div style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">
    <a href="#home">হোম</a> | <a href="#docs">ডক্স</a>
  </div>
  <div style="padding: 14px;">
    <h3>মূল কন্টেন্ট</h3>
    <p>এই অংশটিকে main ট্যাগে রূপান্তর করো।</p>
  </div>
  <div style="padding: 10px 12px; font-size: 12px; opacity: 0.75;">© ২০২৬ DevSchool</div>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; overflow: hidden;">
  <header style="background: #050806; color: #4ADE80; padding: 12px; font-weight: bold;">
    DevSchool সাইট হেডার
  </header>
  <nav style="padding: 8px 12px; border-bottom: 1px solid rgba(34, 197, 94, 0.3);">
    <a href="#home">হোম</a> | <a href="#docs">ডক্স</a>
  </nav>
  <main style="padding: 14px;">
    <h3 style="margin-top: 0;">মূল কন্টেন্ট</h3>
    <p style="margin-bottom: 0;">সেমান্টিক ট্যাগ ব্যবহার করায় কোড পড়তে ও বুঝতে অনেক সহজ হলো!</p>
  </main>
  <footer style="padding: 10px 12px; font-size: 12px; opacity: 0.75; border-top: 1px solid rgba(34, 197, 94, 0.2);">
    © ২০২৬ DevSchool
  </footer>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'পেজের প্রধান ও অনন্য মূল বিষয়বস্তু (Sidebar বা Navbar বাদে) রাখার জন্য HTML5-এ কোন ট্যাগ ব্যবহার করা উচিত?',
          questionEn: 'Which semantic landmark wraps the primary, unique content of a page (excluding navbars and footers)?',
          explanationBn: '<main> প্রতি পেজে একবারই থাকা উচিত এবং এর ভেতর পেজের মূল বিষয়বস্তু থাকে।',
          explanationEn: '<main> encloses the primary page content (one visible <main> per page) and lets screen readers skip straight there.',
          options: [
            { textBn: '<main>', textEn: '<main>', isCorrect: true },
            { textBn: '<aside>', textEn: '<aside>', isCorrect: false },
            { textBn: '<nav>', textEn: '<nav>', isCorrect: false },
            { textBn: '<footer>', textEn: '<footer>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'সাইডবার বা সম্পর্কিত বাড়তি লিংক/নোট রাখার জন্য নিচের কোন লেআউট ট্যাগটি তৈরি?',
          questionEn: 'Which HTML5 landmark element is designed for sidebars or indirectly related notes?',
          explanationBn: '<aside> মূল লেখার পাশে থাকা সাইডবার, প্রমো বা সংক্ষিপ্ত নোট বোঝায়।',
          explanationEn: '<aside> marks supplementary content such as sidebars, callouts, or related links.',
          options: [
            { textBn: '<aside>', textEn: '<aside>', isCorrect: true },
            { textBn: '<nav>', textEn: '<nav>', isCorrect: false },
            { textBn: '<header>', textEn: '<header>', isCorrect: false },
            { textBn: '<figure>', textEn: '<figure>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি সম্পূর্ণ **২-কলাম ব্লগ পেজ ওয়্যারফ্রেম** (Header + Nav + Left Main Article + Right Aside Sidebar + Footer) বানাও Flexbox দিয়ে!`,
      briefEn: `Build a full **Semantic 2-Column Blog Layout** (\`<header>\`, \`<nav>\`, \`<main>\` + \`<aside>\` via Flexbox, and \`<footer>\`).`,
      tasksBn: [
        'উপরে `<header>` ও `<nav>` রাখো।',
        'মাঝখানের ফ্লেক্স বক্সে বামে `<main>` (`flex: 2`) ও ডানে `<aside>` (`flex: 1`) বসাও।',
        'সবার নিচে `<footer>` দিয়ে কপিরাইট যুক্ত করো।',
      ],
      tasksEn: [
        'Create `<header>` and `<nav>` at the top.',
        'Place `<main>` (`flex: 2`) alongside `<aside>` (`flex: 1`) inside a Flexbox wrapper.',
        'Close cleanly with `<footer>`.',
      ],
      starterCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; overflow: hidden;">
  <!-- এখানে সেমান্টিক লেআউট তৈরি করো -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; overflow: hidden;">
  <header style="background: #050806; color: #4ADE80; padding: 12px 16px;">
    <strong>DevSchool ব্লগ</strong>
  </header>
  <nav style="padding: 8px 16px; border-bottom: 1px solid rgba(34, 197, 94, 0.25); font-size: 13px;">
    <a href="#home">হোম</a> &middot; <a href="#html">HTML</a> &middot; <a href="#css">CSS</a>
  </nav>
  <div style="display: flex; gap: 12px; padding: 14px; flex-wrap: wrap;">
    <main style="flex: 2; min-width: 200px;">
      <article>
        <h3 style="margin-top: 0;">আধুনিক HTML লেআউট</h3>
        <p style="margin-bottom: 0;">Flexbox ও CSS Grid আর তার সাথে semantic ট্যাগ—এই জুটি আজকের ওয়েব ডিজাইনের মূল শক্তি।</p>
      </article>
    </main>
    <aside style="flex: 1; min-width: 140px; padding: 10px; background: rgba(34, 197, 94, 0.1); border-radius: 8px;">
      <strong style="font-size: 13px;">সম্পর্কিত টিপস</strong>
      <p style="font-size: 12px; margin: 6px 0 0;">লেআউট বানাতে কখনো &lt;table&gt; ব্যবহার কোরো না।</p>
    </aside>
  </div>
  <footer style="padding: 10px 16px; border-top: 1px solid rgba(34, 197, 94, 0.25); font-size: 12px;">
    &copy; ২০২৬ DevSchool
  </footer>
</div>`,
      hintBn: 'ফ্লেক্স র‍্যাপারে flex-wrap: wrap ও চাইল্ডে min-width দিলে ছোট মোবাইলেও <aside> সুন্দর করে নিচে চলে আসে।',
      hintEn: 'Combine flex-wrap: wrap with min-width so the <aside> drops below <main> on narrow viewports.',
    },
  },

  responsive: {
    shortTitleBn: 'রেসপন্সিভ',
    shortTitleEn: 'Responsive',
    exercise: {
      promptBn: `নিচের কার্ডে ফিক্সড \`width: 700px\` দেওয়া থাকায় মোবাইলে পেজ কেটে যাচ্ছে! \`max-width: 100%\` ও \`clamp()\` ফন্ট সাইজ দিয়ে রেসপন্সিভ করো।`,
      promptEn: `Fix the horizontal overflow below by replacing the rigid \`700px\` width with fluid \`max-width: 100%\` and \`clamp()\` typography.`,
      starterCode: `<div style="font-family: sans-serif; width: 700px; border: 2px solid #ef4444; padding: 16px; border-radius: 10px;">
  <h2 style="font-size: 36px; margin-top: 0;">আমি মোবাইলে স্ক্রল ভেঙে দেই!</h2>
  <p>ফিক্সড width: 700px বাদ দিয়ে width: 100%; max-width: 500px; এবং বক্সের কালার সবুজ (#22C55E) করে রেসপন্সিভ বানাও।</p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; width: 100%; max-width: 500px; border: 2px solid #22C55E; padding: 16px; border-radius: 10px;">
  <h2 style="font-size: clamp(1.25rem, 3vw, 2rem); margin-top: 0;">এখন আমি সব স্ক্রিনে ফিট করি!</h2>
  <p style="margin-bottom: 0;">width: 100% + max-width ব্যবহার করলে ছোট মোবাইল ও বড় মনিটর—দুটোতেই দারুণ দেখায়।</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ছবি যেন কখনো তার মূল প্যারেন্ট কন্টেইনার ছাড়িয়ে ডানে বের হয়ে না যায় (horizontal scroll না আসে), সেজন্য কোন CSS সবচেয়ে কার্যকর?',
          questionEn: 'Which CSS rule prevents an image from overflowing past its container width on mobile?',
          explanationBn: 'max-width: 100%; height: auto; দিলে ছবি ছোট স্ক্রিনে নিজের অনুপাত বজায় রেখে সংকুচিত হয়।',
          explanationEn: 'max-width: 100%; height: auto; scales images down smoothly without stretching or overflowing.',
          options: [
            { textBn: 'max-width: 100%; height: auto;', textEn: 'max-width: 100%; height: auto;', isCorrect: true },
            { textBn: 'min-width: 1200px;', textEn: 'min-width: 1200px;', isCorrect: false },
            { textBn: 'width: 1000px;', textEn: 'width: 1000px;', isCorrect: false },
            { textBn: 'overflow: visible;', textEn: 'overflow: visible;', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'CSS `@media (max-width: 600px)` রুল কখন কাজ করে?',
          questionEn: 'When does a CSS @media (max-width: 600px) query apply?',
          explanationBn: 'ব্রাউজারের প্রস্থ ৬০০px বা তার চেয়ে কম (অর্থাৎ মোবাইল/ছোট স্ক্রিন) হলে ভেতরের স্টাইলগুলো কার্যকর হয়।',
          explanationEn: 'Its rules activate whenever the browser viewport width is 600px or narrower.',
          options: [
            { textBn: 'স্ক্রিনের প্রস্থ ৬০০ পিক্সেল বা তার কম হলে', textEn: 'When the viewport width is 600px or narrower', isCorrect: true },
            { textBn: 'স্ক্রিনের প্রস্থ কমপক্ষে ৬০০ পিক্সেলের বেশি হলে', textEn: 'When the viewport width exceeds 600px', isCorrect: false },
            { textBn: 'শুধুমাত্র প্রিন্ট করার সময়', textEn: 'Only when printing a page', isCorrect: false },
            { textBn: 'যখন ইউজার ডার্ক মোড অন করে', textEn: 'Only in Dark Mode', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **মোবাইল-টু-ডেস্কটপ রেসপন্সিভ ৩-কার্ড গ্রিড** বানাও, যেখানে \`repeat(auto-fit, minmax(150px, 1fr))\` ও \`clamp()\` থাকবে—কোনো মিডিয়া কোয়েরি ছাড়াই!`,
      briefEn: `Build a **Zero-Media-Query Responsive 3-Card Grid** using CSS Grid \`auto-fit\` + \`minmax()\` and \`clamp()\` heading size.`,
      tasksBn: [
        'মূল কন্টেইনারে `display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px;` দাও।',
        'শিরোনামে ফিক্সড px নয়—`clamp(1.1rem, 2.5vw, 1.6rem)` ব্যবহার করো।',
        'কার্ডের প্রস্থ অনুযায়ী সুন্দর প্যাডিং ও বর্ডার রাখো।',
      ],
      tasksEn: [
        'Use `display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px;`.',
        'Use `clamp(1.1rem, 2.5vw, 1.6rem)` on the main heading.',
        'Include 3 evenly styled feature cards inside the grid.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <h2>রেসপন্সিভ গ্রিড</h2>
  <div>
    <div>কার্ড ১</div>
    <div>কার্ড ২</div>
    <div>কার্ড ৩</div>
  </div>
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <h2 style="font-size: clamp(1.1rem, 2.5vw, 1.6rem); margin-top: 0;">রেসপন্সিভ গ্রিড (Media Query ছাড়াই!)</h2>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px;">
    <div style="padding: 14px; border: 1px solid #22C55E; border-radius: 8px;"><strong>মোবাইল</strong><br>১ কলাম</div>
    <div style="padding: 14px; border: 1px solid #22C55E; border-radius: 8px;"><strong>ট্যাবলেট</strong><br>২ কলাম</div>
    <div style="padding: 14px; border: 1px solid #22C55E; border-radius: 8px;"><strong>ডেস্কটপ</strong><br>৩ কলাম</div>
  </div>
</div>`,
      hintBn: 'CSS Grid-এর repeat(auto-fit, minmax(140px, 1fr)) জায়গা থাকলে কার্ড পাশাপাশি বসায় আর স্ক্রিন ছোট হলে আপনাআপনি নিচে নামিয়ে দেয়।',
      hintEn: 'repeat(auto-fit, minmax(140px, 1fr)) automatically packs as many columns as fit without overflowing.',
    },
  },

  computercode: {
    shortTitleBn: 'কম্পিউটারকোড',
    shortTitleEn: 'Computercode',
    exercise: {
      promptBn: `নিচের ডকুমেন্টেশনে সঠিক কম্পিউটার কোড ট্যাগ (\`<kbd>\`, \`<code>\`, \`<samp>\`, \`<var>\`, \`<pre>\`) বসাও।`,
      promptEn: `Tag the shortcut key (\`<kbd>\`), CLI command (\`<code>\`), terminal reply (\`<samp>\`), and math variable (\`<var>\`) properly.`,
      starterCode: `<div style="font-family: sans-serif; line-height: 1.9;">
  <!-- ১. কিবোর্ড বাটনে kbd ট্যাগ দাও -->
  <p>কপি করতে চাপো: Ctrl + C</p>

  <!-- ২. ইনলাইন কোডে code এবং টার্মিনাল আউটপুটে samp দাও -->
  <p>কমান্ড চালাও: node index.js — উত্তর পাবে: Server running</p>

  <!-- ৩. সূত্রে x ও y কে var ট্যাগে রাখো -->
  <p>সূত্র: x + y = 10</p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; line-height: 1.9;">
  <p>কপি করতে চাপো: <kbd>Ctrl</kbd> + <kbd>C</kbd></p>
  <p>কমান্ড চালাও: <code>node index.js</code> — উত্তর পাবে: <samp style="color: #22C55E; font-weight: bold;">Server running</samp></p>
  <p>সূত্র: <var>x</var> + <var>y</var> = 10</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো প্রোগ্রাম বা টার্মিনাল রান করার পর স্ক্রিনে যে আউটপুট দেখায়, তা বোঝাতে কোন HTML ট্যাগ ব্যবহৃত হয়?',
          questionEn: 'Which tag marks sample output printed back by a computer program or terminal?',
          explanationBn: '<samp> (Sample output) প্রোগ্রামের আউটপুট বোঝায়, আর <kbd> বোঝায় ইউজারের কিবোর্ড ইনপুট।',
          explanationEn: '<samp> stands for sample output from a program, whereas <kbd> marks user keyboard input.',
          options: [
            { textBn: '<samp>', textEn: '<samp>', isCorrect: true },
            { textBn: '<kbd>', textEn: '<kbd>', isCorrect: false },
            { textBn: '<var>', textEn: '<var>', isCorrect: false },
            { textBn: '<output-text>', textEn: '<output-text>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'যদি কেউ লেখার ভেতরে \`<code><h1>Hi</h1></code>\` লেখে, তবে ব্রাউজার কী দেখাবে?',
          questionEn: 'If you write <code><h1>Hi</h1></code> unescaped inside HTML, what happens?',
          explanationBn: '<code> ভেতরের ট্যাগ প্রিন্ট হওয়া বন্ধ করে না! ব্রাউজার ওটাকে আসল <h1> হিসেবে রেন্ডার করবে—কোড হিসেবে দেখাতে &lt; এবং &gt; লিখতে হয়।',
          explanationEn: '<code> does not escape HTML parsing; the browser renders a real heading unless brackets are written as &lt; and &gt;.',
          options: [
            { textBn: 'আসল <h1> বড় শিরোনাম রেন্ডার হয়ে যাবে (&lt; &gt; দিয়ে লিখতে হবে)', textEn: 'It renders a real <h1> heading unless escaped with &lt; and &gt;', isCorrect: true },
            { textBn: 'হুবহু <h1>Hi</h1> কোড টেক্সট প্রিন্ট হবে', textEn: 'It safely prints literal <h1>Hi</h1> text', isCorrect: false },
            { textBn: 'পেজ ক্র্যাশ করবে', textEn: 'The page crashes', isCorrect: false },
            { textBn: 'কোড লাল রঙের হয়ে যাবে', textEn: 'Text turns red automatically', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **Git CLI মিনি হ্যান্ডবুক কার্ড** তৈরি করো, যেখানে স্টাইল করা \`<kbd>\` বাটন, \`<code>\`, \`<samp>\`, ও বহু লাইনের \`<pre><code>\` থাকবে।`,
      briefEn: `Build a **Developer CLI Reference Card** combining styled \`<kbd>\` keycaps, \`<code>\`, \`<samp>\`, and \`<pre><code>\`.`,
      tasksBn: [
        'কিবোর্ড শর্টকাটের (`Ctrl + Space`) জন্য বর্ডার ও প্যাডিং দিয়ে স্টাইলড `<kbd>` বানাও।',
        '১টি ইনলাইন `<code>` কমান্ড ও তার সবুজ `<samp>` আউটপুট দেখাও।',
        'নিচে `<pre><code>...</code></pre>` ব্লকে ২-৩ লাইনের কোড ও ভেতরে `&lt;h1&gt;` এস্কেপ করে দেখাও।',
      ],
      tasksEn: [
        'Style tactile `<kbd>` keycaps for a shortcut like `Ctrl + Space`.',
        'Show a command inside `<code>` paired with its `<samp>` terminal reply.',
        'Include a `<pre><code>` multi-line block showing literal `&lt;h1&gt;` tags.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <h3>Git ও HTML দ্রুত রেফারেন্স</h3>
  <!-- এখানে kbd, code, samp ও pre+code সাজাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; line-height: 1.8;">
  <h3 style="margin-top: 0;">ডেভ কুইক কার্ড</h3>
  <p>
    অটো-কমপ্লিট:
    <kbd style="background:#1e293b;color:#fff;padding:2px 6px;border-radius:4px;font-family:monospace;">Ctrl</kbd>
    +
    <kbd style="background:#1e293b;color:#fff;padding:2px 6px;border-radius:4px;font-family:monospace;">Space</kbd>
  </p>
  <p>বিল্ড চেক: <code>npm run build</code> → <samp style="color:#22C55E;font-weight:bold;">Compiled successfully</samp></p>
  <pre style="background:#050806;color:#4ADE80;padding:12px;border-radius:8px;overflow-x:auto;"><code>&lt;!-- নিরাপদ হেডিং --&gt;
&lt;h1&gt;হ্যালো বিশ্ব&lt;/h1&gt;</code></pre>
</div>`,
      hintBn: '<code> ভেতরে আসল ট্যাগ দেখাতে চাইলে প্রতিটি < বদলে &lt; আর > বদলে &gt; লিখো।',
      hintEn: 'Escape < to &lt; and > to &gt; inside <pre><code> when displaying HTML markup literally.',
    },
  },

  semantics: {
    shortTitleBn: 'সেমান্টিকস',
    shortTitleEn: 'Semantics',
    exercise: {
      promptBn: `নিচের ব্লগ পোস্ট ও প্রশ্ন-উত্তর অংশকে **Semantic HTML** ট্যাগ (\`<article>\`, \`<time>\`, \`<details>\`, \`<summary>\`) দিয়ে রূপান্তর করো।`,
      promptEn: `Upgrade the generic markup below with \`<article>\`, machine-readable \`<time datetime>\`, and a zero-JS \`<details>/<summary>\` toggle.`,
      starterCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; padding: 14px;">
  <h3 style="margin-top: 0;">নতুন HTML5 গাইড</h3>
  <!-- ১. তারিখটি <time datetime="2026-12-29"> ট্যাগে রাখো -->
  <p style="font-size: 12px;">প্রকাশিত: ২৯ ডিসেম্বর, ২০২৬</p>

  <!-- ২. নিচে <details> ও <summary> দিয়ে ক্লিক করে খোলা-বন্ধ করা যায় এমন FAQ বানাও -->
  <p><strong>প্রশ্ন:</strong> div আর section কি একই? <strong>উত্তর:</strong> না, section অর্থবহ অধ্যায় বোঝায়।</p>
</div>`,
      solutionCode: `<article style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; padding: 14px;">
  <h3 style="margin-top: 0;">নতুন HTML5 গাইড</h3>
  <p style="font-size: 12px; opacity: 0.8;">প্রকাশিত: <time datetime="2026-12-29">২৯ ডিসেম্বর, ২০২৬</time></p>

  <details style="background: rgba(34, 197, 94, 0.08); padding: 10px; border-radius: 8px;">
    <summary style="cursor: pointer; font-weight: bold;">div আর section কি একই? (ক্লিক করো)</summary>
    <p style="margin: 8px 0 0; font-size: 14px;">না—শিরোনামসহ থিম-ভিত্তিক অধ্যায়ের জন্য &lt;section&gt;, আর শুধুই স্টাইলিং বক্সের জন্য &lt;div&gt;।</p>
  </details>
</article>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ব্লগ পোস্ট, প্রোডাক্ট রিভিউ বা নিউজ কার্ড—যা নিজেই স্বয়ংসম্পূর্ণ এবং আলাদা করে শেয়ারযোগ্য, সেটার জন্য কোন ট্যাগ সঠিক?',
          questionEn: 'Which semantic container best wraps a standalone blog post or review card that makes sense on its own?',
          explanationBn: '<article> স্বয়ংসম্পূর্ণ ও স্বতন্ত্র কন্টেন্টের জন্য, আর <section> বড় পেজের ভেতরে সম্পর্কিত অধ্যায়ের জন্য।',
          explanationEn: '<article> represents independent, self-contained content, whereas <section> divides a document into thematic parts.',
          options: [
            { textBn: '<article>', textEn: '<article>', isCorrect: true },
            { textBn: '<span>', textEn: '<span>', isCorrect: false },
            { textBn: '<aside>', textEn: '<aside>', isCorrect: false },
            { textBn: '<details>', textEn: '<details>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: '`<time datetime="2026-12-29">আজ</time>` লেখায় `datetime` অ্যাট্রিবিউট দেওয়ার সুবিধা কী?',
          questionEn: 'Why include datetime="2026-12-29" on a <time> element when the visible text says "Today"?',
          explanationBn: 'মানুষ "আজ" পড়ে সহজে বুঝবে, আর সার্চ ইঞ্জিন ও ক্যালেন্ডার বট datetime থেকে নিখুঁত তারিখটি পড়ে নিতে পারবে।',
          explanationEn: 'Readers see friendly text while search engines and calendars parse the exact ISO timestamp.',
          options: [
            { textBn: 'মানুষ সহজ তারিখ পড়তে পারে আর সার্চ ইঞ্জিন নির্ভুল ISO তারিখ পায়', textEn: 'Humans read friendly text while machines read an exact ISO date', isCorrect: true },
            { textBn: 'ঘড়ির অ্যানিমেশন চালু হয়', textEn: 'Starts a live countdown clock', isCorrect: false },
            { textBn: 'লেখা বড় হাতের হয়ে যায়', textEn: 'Forces uppercase styling', isCorrect: false },
            { textBn: 'টাইমজোন লুকিয়ে রাখে', textEn: 'Hides the timezone from users', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **স্বয়ংসম্পূর্ণ জব পোস্ট কার্ড (\`<article>\`)** তৈরি করো যাতে হেডার, \`<time datetime>\`, বর্ণনা \`<section>\` এবং JavaScript ছাড়া ক্লিকেবল **আবেদনের নিয়ম (\`<details>\`)** থাকে।`,
      briefEn: `Build a semantic **Job Listing Card (\`<article>\`)** featuring a header, \`<time datetime>\`, a summary, and a zero-JS \`<details>/<summary>\` perks toggle.`,
      tasksBn: [
        'পুরো কার্ডটি `<article>` ট্যাগে রাখো।',
        'পোস্টের তারিখ `<time datetime="2026-12-29">` দিয়ে দেখাও।',
        'নিচে অন্তত ২টি ক্লিকেবল `<details><summary>` প্রশ্ন যোগ করো।',
      ],
      tasksEn: [
        'Wrap the listing in `<article>`.',
        'Mark the posting date with `<time datetime="2026-12-29">`.',
        'Add two native `<details>/<summary>` toggles with zero JavaScript.',
      ],
      starterCode: `<article style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; padding: 16px;">
  <!-- এখানে জব কার্ড সাজাও -->
</article>`,
      solutionCode: `<article style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; padding: 16px;">
  <header>
    <h3 style="margin: 0 0 4px; color: #22C55E;">জুনিয়র ফ্রন্টএন্ড ডেভেলপার</h3>
    <p style="margin: 0 0 12px; font-size: 12px; opacity: 0.75;">পোস্ট করা হয়েছে: <time datetime="2026-12-29">২৯ ডিসেম্বর, ২০২৬</time></p>
  </header>

  <section>
    <h4 style="margin: 0 0 6px;">কাজের বিবরণ</h4>
    <p style="margin: 0 0 12px;">পরিষ্কার HTML5 ও রেসপন্সিভ CSS লেআউট তৈরি।</p>
  </section>

  <details style="margin-bottom: 8px;">
    <summary style="cursor: pointer; font-weight: bold;">রিমোট কাজ করা যাবে?</summary>
    <p style="margin: 6px 0 0; font-size: 13px;">হ্যাঁ, ১০০% রিমোট ও ফ্লেক্সিবল সময়।</p>
  </details>
  <details>
    <summary style="cursor: pointer; font-weight: bold;">কীভাবে আবেদন করবো?</summary>
    <p style="margin: 6px 0 0; font-size: 13px;">তোমার পোর্টফোলিও লিংক পাঠিয়ে দাও।</p>
  </details>
</article>`,
      hintBn: '<details open> দিলে পেজ খোলার সাথে সাথে প্রথম প্রশ্নটি খোলা থাকবে!',
      hintEn: 'Add the boolean open attribute (<details open>) if you want one FAQ expanded initially.',
    },
  },

  'style-guide': {
    shortTitleBn: 'স্টাইল গাইড',
    shortTitleEn: 'Style Guide',
    exercise: {
      promptBn: `নিচের কোডটিতে ইচ্ছে করে ৬টি স্টাইল গাইডের নিয়ম ভাঙা হয়েছে (বড় হাতের ট্যাগ, কোটেশন নেই, অসমান স্পেস)। কোডটি ১০০% ক্লিন করে **Run** করো।`,
      promptEn: `Clean up every HTML style-guide violation below (uppercase tags, missing quotes, spaces around \`=\`, messy closing tags).`,
      starterCode: `<!-- নিচের অগোছালো লাইনগুলো পরিষ্কার lowercase ও ডাবল কোটেশনে সাজাও -->
<SECTION STYLE = "font-family: sans-serif; border: 1px solid #22C55E; padding: 14px; border-radius: 10px;">
  <H3 STYLE = margin-top:0;>ক্লিন কোড রিভিউ</H3>
  <P>ফাইলের নাম সবসময় ছোট হাতের <CODE>about-us.html</CODE> রাখা উচিত।
  <A HREF = #clean>আরও পড়ুন</A>
</SECTION>`,
      solutionCode: `<section style="font-family: sans-serif; border: 1px solid #22C55E; padding: 14px; border-radius: 10px;">
  <h3 style="margin-top: 0;">ক্লিন কোড রিভিউ</h3>
  <p>ফাইলের নাম সবসময় ছোট হাতের <code>about-us.html</code> রাখা উচিত।</p>
  <a href="#clean" style="color: #22C55E; font-weight: bold;">আরও পড়ুন</a>
</section>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাস্তব প্রজেক্টে HTML অ্যাট্রিবিউটে \`=\`-এর চারপাশে স্পেস দেওয়া এবং কোটেশন না দেওয়া কি ভালো অভ্যাস?',
          questionEn: 'Should you leave spaces around = or omit quotes on multi-word/clean attributes?',
          explanationBn: 'না! অ্যাট্রিবিউটে কখনো `=`-এর পাশে স্পেস দেবে না এবং সবসময় ডাবল কোটেশন রাখবে: class="btn-primary"।',
          explanationEn: 'Never—write class="btn-primary" cleanly with no spaces around = and consistent double quotes.',
          options: [
            { textBn: 'না, স্পেস ছাড়া সবসময় ডাবল কোটেশন দেওয়া উচিত (href="home.html")', textEn: 'No—avoid spaces around = and always quote values (href="home.html")', isCorrect: true },
            { textBn: 'হ্যাঁ, স্পেস দিলে কোড দ্রুত চলে', textEn: 'Yes, spaces around = speed up rendering', isCorrect: false },
            { textBn: 'কোটেশন না দেওয়াই আধুনিক নিয়ম', textEn: 'Omitting quotes is modern best practice', isCorrect: false },
            { textBn: 'সব অ্যাট্রিবিউট বড় হাতে লেখা উচিত', textEn: 'Always write attributes in UPPERCASE', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ছবি বা পেজের ফাইলের নাম \`My Photo.JPG\` রাখলে লাইভ Vercel বা Linux সার্ভারে কী সমস্যা দেখা দিতে পারে?',
          questionEn: 'What can break on Vercel or Linux servers if your image is named My Photo.JPG instead of my-photo.jpg?',
          explanationBn: 'Linux/Vercel সার্ভার ছোট-বড় হাত আলাদা ধরে (case-sensitive) এবং ফাইলের নামের স্পেস লিংক ভেঙে দিতে পারে।',
          explanationEn: 'Linux servers treat My Photo.JPG and my photo.jpg as completely different files, causing 404 errors.',
          options: [
            { textBn: 'Case-sensitivity-র কারণে 404 Not Found এরর আসতে পারে', textEn: 'Case-sensitivity and spaces can trigger 404 Not Found errors', isCorrect: true },
            { textBn: 'ছবির কালার নষ্ট হয়ে যাবে', textEn: 'Image colors wash out', isCorrect: false },
            { textBn: 'সার্ভার ফাইলটি অটো ডিলিট করবে', textEn: 'The server deletes uppercase files', isCorrect: false },
            { textBn: 'HTML ট্যাগ কাজ করবে না', textEn: 'HTML tags stop parsing', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `নিচের "ভয়ানক এলোমেলো HTML" ফাইলটিকে **৮টি গোল্ডেন রুল** মেনে পরিপাটি, ২-স্পেস ইনডেন্টেড প্রোডাকশন কোডে রিফ্যাক্টর করো!`,
      briefEn: `Refactor the messy legacy snippet below into clean, indented, lowercase, standards-compliant HTML5.`,
      tasksBn: [
        '`<!DOCTYPE html>`, `<html lang="bn">`, `<meta charset="UTF-8">` ও `viewport` যুক্ত করো।',
        'সব ট্যাগ ও অ্যাট্রিবিউট ছোট হাতে করো, সব প্যারাগ্রাফ/লিস্ট ক্লোজ করো এবং ২-স্পেস ইনডেন্টেশন ঠিক করো।',
        'লিংকের ফাইলের নাম `Contact Page.HTML` ঠিক করে `contact-page.html` করো।',
      ],
      tasksEn: [
        'Add `<!DOCTYPE html>`, `lang`, `UTF-8`, and `viewport`.',
        'Convert every tag and attribute to lowercase with proper closing tags and 2-space indents.',
        'Fix the filename link to lowercase hyphenated `contact-page.html`.',
      ],
      starterCode: `<HTML><HEAD><TITLE>আমার সাইট</TITLE></HEAD>
<BODY STYLE = "font-family: sans-serif;">
<DIV CLASS = box><H2>যোগাযোগ</H2>
<P>আমাদের টিমের সাথে কথা বলো।
<A HREF = "Contact Page.HTML">ক্লিক করো</A></DIV></BODY></HTML>`,
      solutionCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>যোগাযোগ — আমার সাইট</title>
</head>
<body style="font-family: sans-serif;">
  <section class="box" style="border: 1px solid #22C55E; padding: 14px; border-radius: 10px;">
    <h2 style="margin-top: 0;">যোগাযোগ</h2>
    <p>আমাদের টিমের সাথে কথা বলো।</p>
    <a href="contact-page.html" style="color: #22C55E; font-weight: bold;">ক্লিক করো</a>
  </section>
</body>
</html>`,
      hintBn: 'প্রতিটি নেস্টেড চাইল্ড এলিমেন্ট ২ স্পেস ডানে সরাও এবং কোনো ক্লোজিং ট্যাগ (</p>, </section>) বাদ দিও না।',
      hintEn: 'Indent each nested child by 2 spaces and explicitly close every <p> and container element.',
    },
  },

  entities: {
    shortTitleBn: 'এনটিটিজ',
    shortTitleEn: 'Entities',
    exercise: {
      promptBn: `নিচের বাক্যে \`<h1>\` এবং \`<a>\` ট্যাগ কোড হিসেবে দেখাতে গিয়ে ব্রাউজার আসল ট্যাগ বানিয়ে ফেলছে! Entity (\`&lt;\`, \`&gt;\`, \`&amp;\`, \`&nbsp;\`) দিয়ে ঠিক করো।`,
      promptEn: `Escape the reserved characters (\`<\`, \`>\`, \`&\`) using HTML entities and glue \`50 kg\` with \`&nbsp;\`.`,
      starterCode: `<div style="font-family: sans-serif; line-height: 1.9;">
  <!-- ১. <h1> লেখাটি যেন সত্যিকারের হেডিং না হয়ে স্ক্রিনে কোড হিসেবে প্রিন্ট হয় -->
  <p>প্রধান শিরোনামের ট্যাগ হলো: <code><h1>স্বাগতম</h1></code></p>

  <!-- ২. সঠিক entity দিয়ে & এবং " লিখো -->
  <p>কোম্পানির নাম: Tech &amp Code</p>

  <!-- ৩. 50 ও kg মাঝখানে &nbsp; বসাও যাতে একসাথে থাকে -->
  <p style="width: 110px; border: 1px dashed #22C55E; padding: 6px;">মোট ওজন হলো মাত্র 50 kg।</p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; line-height: 1.9;">
  <p>প্রধান শিরোনামের ট্যাগ হলো: <code>&lt;h1&gt;স্বাগতম&lt;/h1&gt;</code></p>
  <p>কোম্পানির নাম: Tech &amp; Code</p>
  <p style="width: 110px; border: 1px dashed #22C55E; padding: 6px;">মোট ওজন হলো মাত্র 50&nbsp;kg।</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML-এ দুটি শব্দকে একই লাইনে জুড়ে রাখতে (যেন লাইন ভেঙে আলাদা না হয়) কোন Entity ব্যবহার করা হয়?',
          questionEn: 'Which HTML entity inserts a non-breaking space so two words never split across lines?',
          explanationBn: '&nbsp; (Non-breaking space) শব্দ দুটিকে একসাথে ধরে রাখে—যেমন 50&nbsp;kg বা Mr.&nbsp;Karim।',
          explanationEn: '&nbsp; is a non-breaking space that prevents automatic line wrapping between two words.',
          options: [
            { textBn: '&nbsp;', textEn: '&nbsp;', isCorrect: true },
            { textBn: '&space;', textEn: '&space;', isCorrect: false },
            { textBn: '&amp;', textEn: '&amp;', isCorrect: false },
            { textBn: '&lt;', textEn: '&lt;', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'HTML Entity-র নামের ক্ষেত্রে কি বড় হাত ও ছোট হাতের অক্ষর আলাদাভাবে কাজ করে?',
          questionEn: 'Are HTML entity names case-sensitive?',
          explanationBn: 'হ্যাঁ! &lt; সঠিকভাবে < দেখায়, কিন্তু বড় হাতে &LT; লিখলে অনেক ব্রাউজারে তা ভেঙে যায়।',
          explanationEn: 'Yes—entity names are strictly case-sensitive (&lt; works, whereas &LT; fails).',
          options: [
            { textBn: 'হ্যাঁ, অবশ্যই ছোট-বড় হাত ঠিক রাখতে হয় (&lt; কাজ করে, &LT; নয়)', textEn: 'Yes, entity names are case-sensitive (&lt; works, &LT; breaks)', isCorrect: true },
            { textBn: 'না, যেকোনোভাবে লিখলেই চলে', textEn: 'No, casing never matters', isCorrect: false },
            { textBn: 'শুধু নম্বরের পর বড় হাত বসে', textEn: 'Only uppercase after numbers', isCorrect: false },
            { textBn: 'সব entity বড় হাতে লিখতে হয়', textEn: 'All entities must be UPPERCASE', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **HTML কোড টিপ কার্ড** তৈরি করো যা ব্রাউজারের ভেতর সুন্দরভাবে আস্ত একটা \`<a href="https://devschool.example.com">হোম</a>\` কোড লাইন প্রিন্ট করে দেখাবে এবং \`৳ 500\` সংখ্যাটি কখনোই ভাঙতে দেবে না!`,
      briefEn: `Create a **Code Snippet Tip Box** printing a literal \`<a href="...">\` HTML tag safely on screen alongside a non-breaking \`$29 USD\` price badge.`,
      tasksBn: [
        '`<code>` ব্লকের ভেতর `&lt;`, `&gt;`, ও `&quot;` ব্যবহার করে `<a href="index.html">হোম</a>` টেক্সট আকারে দেখাও।',
        'পাশের একটি সংকীর্ণ বক্সে (`width: 120px`) `৳&nbsp;৫০০` ও `১০০&nbsp;km/h` নন-ব্রেকিং স্পেস দিয়ে রাখো।',
        'সর্বত্র সঠিক lowercase entity নাম ব্যবহার করো।',
      ],
      tasksEn: [
        'Display a literal `<a href="index.html">Home</a>` tag inside `<code>` using `&lt;`, `&gt;`, and `&quot;`.',
        'Place `$29&nbsp;USD` inside a narrow 120px box so it stays glued together.',
        'Ensure every entity is properly lowercase with a trailing semicolon.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <!-- এখানে কোড প্রিন্ট কার্ড ও &nbsp; বক্স সাজাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; padding: 14px; border-radius: 10px; line-height: 1.8;">
  <p style="margin-top: 0;">
    লিংক লেখার উদাহরণ:
    <code style="background: #050806; color: #4ADE80; padding: 2px 6px; border-radius: 4px;">
      &lt;a href=&quot;index.html&quot;&gt;হোম&lt;/a&gt;
    </code>
  </p>
  <p style="width: 120px; border: 1px dashed #22C55E; padding: 6px; margin-bottom: 0;">
    অফার মূল্য মাত্র ৳&nbsp;৫০০ ও গতি ১০০&nbsp;km/h।
  </p>
</div>`,
      hintBn: 'যখন কোডের ভেতর HTML দেখাতে চাও, শুধু < এবং > বদলে &lt; ও &gt; দিলেই ব্রাউজার সেগুলোকে আর ট্যাগ হিসেবে এক্সিকিউট করবে না।',
      hintEn: 'Replacing < with &lt; and > with &gt; stops the HTML parser from executing tags inside documentation.',
    },
  },

  symbols: {
    shortTitleBn: 'সিম্বলস',
    shortTitleEn: 'Symbols',
    exercise: {
      promptBn: `নিচের ফুটার ও প্রাইস লিস্টে কপিরাইট (**©**), ট্রেডমার্ক (**™**), ইউরো (**€**) ও ডান তীর (**→**) বসানোর Entity কোডগুলো পূর্ণ করো।`,
      promptEn: `Replace the placeholders with valid HTML symbol entities for copyright, trademark, euro, checkmark, and right arrow.`,
      starterCode: `<div style="font-family: sans-serif; line-height: 1.9;">
  <p>মূল্য: [EURO]49 বা [POUND]39</p>
  <p>স্ট্যাটাস: [CHECKMARK] যাচাইকৃত | পরবর্তী ধাপ [RIGHT_ARROW]</p>
  <p style="font-size: 13px;">[COPYRIGHT] ২০২৬ DevSchool[TRADEMARK]</p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; line-height: 1.9;">
  <p>মূল্য: &euro;49 বা &pound;39 (&#2547;৫০০)</p>
  <p>স্ট্যাটাস: &#10003; যাচাইকৃত | পরবর্তী ধাপ &rarr;</p>
  <p style="font-size: 13px;">&copy; ২০২৬ DevSchool&trade;</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাইরের অজানা চিহ্ন যেমন টিক চিহ্ন (`✓` = `2713` hex) বা স্টার (`★`) হেক্স কোড দিয়ে লিখতে হলে শুরুতে কী বসাতে হয়?',
          questionEn: 'How do you write any hexadecimal Unicode symbol (like 2713 for ✓) in HTML?',
          explanationBn: 'হেক্সাডেসিমাল হলে অবশ্যই &#x দিয়ে শুরু করে শেষে সেমিকোলন (;) দিতে হয়—যেমন &#x2713;।',
          explanationEn: 'Always prefix hex character codes with &#x and finish with a semicolon: &#x2713;.',
          options: [
            { textBn: '&#x2713;', textEn: '&#x2713;', isCorrect: true },
            { textBn: '&hex2713;', textEn: '&hex2713;', isCorrect: false },
            { textBn: '&#2713x;', textEn: '&#2713x;', isCorrect: false },
            { textBn: '#x2713', textEn: '#x2713', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'রেজিস্টার্ড ট্রেডমার্ক চিহ্ন (®) ও ট্রেডমার্ক চিহ্ন (™)-এর সঠিক Entity জোড়া কোনটি?',
          questionEn: 'Which entity pair produces ® (Registered) and ™ (Trademark)?',
          explanationBn: '&reg; মানে ® এবং &trade; মানে ™ (আর কপিরাইট © হলো &copy;)।',
          explanationEn: '&reg; prints ® and &trade; prints ™, whereas &copy; prints ©.',
          options: [
            { textBn: '&reg; এবং &trade;', textEn: '&reg; and &trade;', isCorrect: true },
            { textBn: '&r; এবং &tm;', textEn: '&r; and &tm;', isCorrect: false },
            { textBn: '&copy; এবং &mark;', textEn: '&copy; and &mark;', isCorrect: false },
            { textBn: '&registered; এবং &trademark;', textEn: '&registered; and &trademark;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **সাশ্রয়ী প্রাইসিং ও ফুটার বার** তৈরি করো যেখানে কমপক্ষে ৬টি আলাদা HTML সিম্বল (Named, Decimal এবং Hex ফরম্যাটে) ব্যবহার হবে।`,
      briefEn: `Build a **Pricing Card & Footer Bar** combining at least 6 HTML symbols written via named entities, decimal numbers, and hex codes.`,
      tasksBn: [
        'মূল্যে `&euro;` এবং বাংলা টাকার চিহ্ন (`&#2547;` বা `&#x09F3;`) রাখো।',
        'ফিচার লিস্টে টিক চিহ্ন (`&#10003;` বা `&#x2713;`) ও তীর (`&rarr;`) বসাও।',
        'নিচে `&copy;`, `&trade;`, ও `&bull;` দিয়ে প্রফেশনাল ফুটার লেখো।',
      ],
      tasksEn: [
        'Show pricing with `&euro;` and `&pound;` (or `&#x09F3;`).',
        'Prefix feature items with checkmarks (`&#10003;`) and add a button arrow (`&rarr;`).',
        'Close with a footer line using `&copy;`, `&bull;`, and `&trade;`.',
      ],
      starterCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; padding: 16px; border-radius: 10px;">
  <!-- এখানে সিম্বল প্রাইসিং কার্ড সাজাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; padding: 16px; border-radius: 10px; line-height: 1.8;">
  <h3 style="margin-top: 0; color: #22C55E;">প্রো বান্ডেল &mdash; &#2547;৯৯৯ / &euro;12</h3>
  <p>&#10003; সব ফ্রি লেসন &nbsp;&bull;&nbsp; &#10003; সোর্স কোড &nbsp;&bull;&nbsp; &#x2713; লাইভ কুইজ</p>
  <a href="#join" style="display: inline-block; background: #22C55E; color: #050806; padding: 7px 14px; border-radius: 6px; text-decoration: none; font-weight: bold;">
    শুরু করো &rarr;
  </a>
  <p style="margin: 12px 0 0; font-size: 12px; opacity: 0.75;">
    &copy; ২০২৬ DevSchool&trade; &bull; ব্র্যান্ড&reg;
  </p>
</div>`,
      hintBn: '&#10003; আর &#x2713; দুটোই ✓ দেখায়—একটা দশমিক, অন্যটা হেক্সাডেসিমাল।',
      hintEn: 'Mix named entities (&rarr;, &copy;) with numeric Unicode codes (&#10003;, &#x2713;) cleanly.',
    },
  },
}
