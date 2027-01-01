import type { SassPracticeDef } from './types'

export const SASS_PRACTICE: Record<string, SassPracticeDef> = {
  introduction: {
    shortTitleBn: 'পরিচিতি',
    shortTitleEn: 'Introduction',
    exercise: {
      promptBn: 'SCSS কোডে একটি `$brand` কালার ভেরিয়েবল ও প্যারেন্ট সিলেক্টর `&:hover` ডিক্লেয়ার করে বাটন স্টাইল করো৷',
      promptEn: 'Declare a `$brand` color variable and an `&:hover` selector in SCSS to style an interactive button.',
      scssExample: `$brand: #cc6699;
.btn-sass {
  background: $brand;
  color: #fff;
  &:hover { background: darken($brand, 10%); }
}`,
      starterHtml: `<style>
  .btn-sass { background: #94a3b8; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
</style>
<button class="btn-sass">Click Me</button>`,
      solutionHtml: `<style>
  .btn-sass { background: #cc6699; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; transition: background .2s ease; }
  .btn-sass:hover { background: #b5457d; }
</style>
<button class="btn-sass">Sass Styled</button>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'SCSS ফাইলে প্যারেন্ট সিলেক্টর বোঝাতে কোন চিহ্ন ব্যবহার করা হয়?',
          questionEn: 'Which symbol represents the parent selector inside an SCSS block?',
          explanationBn: '`&` চিহ্নটি সরাসরি তার প্যারেন্ট সিলেক্টরকে নির্দেশ করে, যেমন `&:hover`৷',
          explanationEn: 'The ampersand `&` directly references the enclosing parent selector.',
          options: [
            { textBn: '&', textEn: '&', isCorrect: true },
            { textBn: '$', textEn: '$', isCorrect: false },
            { textBn: '@', textEn: '@', isCorrect: false },
            { textBn: '%', textEn: '%', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি SCSS স্টাইল কার্ড তৈরি করো যেখানে টাইটেল, প্যারাগ্রাফ ও একটি অ্যাক্টিভ ব্যাজ থাকবে৷',
      briefEn: 'Create an SCSS styled card featuring a title, descriptive paragraph, and an active status badge.',
      tasksBn: [
        'কার্ডের জন্য একটি প্যাডিং ও বর্ডার-রেডিয়াস সেট করো৷',
        'একটি সবুজ সফলতার ব্যাজ রাখো৷',
        'হোভার করলে কার্ডটি কিছুটা উপরে উঠবে৷',
      ],
      tasksEn: [
        'Set container padding and rounded corners.',
        'Include a green success status badge.',
        'Lift the card slightly on hover.',
      ],
      starterHtml: `<div class="card"><h3>Intro Card</h3><p>Practice SCSS nesting.</p></div>`,
      solutionHtml: `<style>
  .card { padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; transition: transform .2s ease; }
  .card:hover { transform: translateY(-4px); }
  .badge { display: inline-block; background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; }
</style>
<div class="card">
  <span class="badge">Active</span>
  <h3>Intro Card</h3>
  <p>Practice SCSS nesting.</p>
</div>`,
      hintBn: 'কার্ডে `transform: translateY(-4px)` এবং ব্যাজে হালকা সবুজ ব্যাকগ্রাউন্ড ব্যবহার করো৷',
      hintEn: 'Use `transform: translateY(-4px)` on hover and a soft green badge background.',
    },
  },

  'setup-compilation': {
    shortTitleBn: 'সেটআপ',
    shortTitleEn: 'Setup',
    exercise: {
      promptBn: 'Dart Sass CLI দিয়ে একটি মিনিফাইড কম্পাইল্ড আউটপুট কার্ডের স্টাইল প্রিভিউ পরীক্ষা করো৷',
      promptEn: 'Test a preview of a minified compiled CSS component built with Dart Sass CLI.',
      scssExample: `npx sass scss/style.scss css/style.css --style=compressed`,
      starterHtml: `<div class="panel"><h3>Terminal Setup</h3><p>Compiling styles...</p></div>`,
      solutionHtml: `<style>
  .panel { background: #0f172a; color: #38bdf8; padding: 18px; border-radius: 8px; font-family: monospace; }
</style>
<div class="panel"><h3>Dart Sass Ready</h3><p>Compiled to css/style.css</p></div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Dart Sass-এ ফাইল পরিবর্তনের সাথে সাথে অটো-কম্পাইল করতে কোন ফ্ল্যাগ ব্যবহার হয়?',
          questionEn: 'Which CLI flag watches for file changes and automatically recompiles in Dart Sass?',
          explanationBn: '`--watch` ফ্ল্যাগ ব্যবহার করলে যেকোনো ফাইলে সেভ করার সাথে সাথে অটো-কম্পাইল হয়৷',
          explanationEn: 'The `--watch` flag monitors source directories and recompiles on save.',
          options: [
            { textBn: '--watch', textEn: '--watch', isCorrect: true },
            { textBn: '--auto', textEn: '--auto', isCorrect: false },
            { textBn: '--live', textEn: '--live', isCorrect: false },
            { textBn: '--sync', textEn: '--sync', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'টার্মিনাল উইন্ডোর মতো দেখতে একটি প্রিভিউ কার্ড বানাও যাতে বিল্ড স্ট্যাটাস গ্রিন দেখাবে৷',
      briefEn: 'Build a terminal-like preview card with dark background displaying a green build status.',
      tasksBn: [
        'ডার্ক ব্যাকগ্রাউন্ড (#0f172a) ও মনোস্পেস ফন্ট ব্যবহার করো৷',
        'একটি সফল কম্পাইলেশন মেসেজ যুক্ত করো৷',
      ],
      tasksEn: [
        'Use dark slate background (#0f172a) and monospace font.',
        'Display a clean build success message.',
      ],
      starterHtml: `<div>Ready</div>`,
      solutionHtml: `<style>
  .term { background: #0f172a; color: #4ade80; padding: 16px; border-radius: 8px; font-family: monospace; font-size: 13px; }
</style>
<div class="term">$ sass --watch scss:css &gt; [OK] compiled in 12ms</div>`,
      hintBn: 'মনোস্পেস ফন্ট ও গাঢ় ব্যাকগ্রাউন্ড ব্যবহার করো৷',
      hintEn: 'Use monospace font styling and a dark background.',
    },
  },

  'variables-scope': {
    shortTitleBn: 'ভেরিয়েবল',
    shortTitleEn: 'Variables',
    exercise: {
      promptBn: '`$primary` এবং `$radius` ভেরিয়েবল ডিক্লেয়ার করে একটি কলআউট বক্স সাজাও৷',
      promptEn: 'Declare `$primary` and `$radius` variables to style a clean notification box.',
      scssExample: `$primary: #2563eb;
$radius: 8px;
.box {
  border-radius: $radius;
  border-left: 4px solid $primary;
}`,
      starterHtml: `<div class="box">Notice: Update variables.</div>`,
      solutionHtml: `<style>
  .box { padding: 16px; border-radius: 8px; border-left: 4px solid #2563eb; background: #eff6ff; color: #1e40af; font-weight: 500; }
</style>
<div class="box">Notice: Variables applied cleanly.</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Sass ভেরিয়েবলের নামের শুরুতে কোন ক্যারেক্টার থাকে?',
          questionEn: 'Which character prefix starts every Sass variable name?',
          explanationBn: 'Sass ভেরিয়েবল সর্বদা `$` দিয়ে শুরু হয়৷',
          explanationEn: 'Every Sass variable begins with the dollar sign `$`.',
          options: [
            { textBn: '$', textEn: '$', isCorrect: true },
            { textBn: '@', textEn: '@', isCorrect: false },
            { textBn: '--', textEn: '--', isCorrect: false },
            { textBn: '#', textEn: '#', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'ডিজাইন টোকেন হিসেবে প্রাথমিক রঙ, পৃষ্ঠতলের রঙ এবং বর্ডার রেডিয়াস দিয়ে একটি প্রোফাইল ব্যানার তৈরি করো৷',
      briefEn: 'Create a profile banner utilizing design tokens for primary color, surface, and border radius.',
      tasksBn: [
        'একটি ব্যানার কন্টেইনার বানাও৷',
        'একটি বৃত্তাকার ইউজার আইকন যোগ করো৷',
      ],
      tasksEn: [
        'Build a banner container.',
        'Add a circular user avatar token.',
      ],
      starterHtml: `<div>User Profile</div>`,
      solutionHtml: `<style>
  .profile-banner { display: flex; align-items: center; gap: 14px; padding: 18px; border-radius: 12px; background: #fdf2f8; border: 2px solid #cc6699; }
  .avatar { width: 44px; height: 44px; border-radius: 50%; background: #cc6699; color: #fff; display: grid; place-items: center; font-weight: 700; }
</style>
<div class="profile-banner">
  <div class="avatar">DS</div>
  <div><strong>Naiem Dev</strong><br><small style="color:#64748b;">Sass Developer</small></div>
</div>`,
      hintBn: 'ব্যানারে ফ্লেক্স ও রাউন্ডেড অ্যাভাটার ব্যবহার করো৷',
      hintEn: 'Use flex layout and circular avatar styles.',
    },
  },

  'nesting-parent-selector': {
    shortTitleBn: 'নেস্টিং',
    shortTitleEn: 'Nesting',
    exercise: {
      promptBn: '`.nav-item` ক্লাসের ভেতরে `&:hover` এবং `&--active` নেস্টিং ক্লাসের স্টাইল যাচাই করো৷',
      promptEn: 'Test styles for nested `&:hover` and `&--active` classes inside a `.nav-item` selector.',
      scssExample: `.nav-item {
  color: #64748b;
  &:hover { color: #cc6699; }
  &--active { color: #0f172a; font-weight: 700; }
}`,
      starterHtml: `<div class="nav-item">Home</div>`,
      solutionHtml: `<style>
  .nav-item { display: inline-block; padding: 8px 16px; border-radius: 6px; color: #64748b; cursor: pointer; text-decoration: none; }
  .nav-item:hover { color: #cc6699; background: #fdf2f8; }
  .nav-item--active { color: #0f172a; font-weight: 700; background: #e2e8f0; }
</style>
<div class="nav-item nav-item--active">Active Tab</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'নেস্টিংয়ের সাধারণ সুষম সীমা কয় স্তর হওয়া উচিত?',
          questionEn: 'What is the recommended maximum nesting depth in Sass stylesheets?',
          explanationBn: '৩ স্তরের বেশি নেস্ট করলে স্পেসিফিসিটি বেশি বেড়ে যায় এবং রক্ষণাবেক্ষণ কঠিন হয়৷',
          explanationEn: 'Nesting beyond 3 levels makes specificity skyrocket and maintenance hard.',
          options: [
            { textBn: 'সর্বোচ্চ ৩ স্তর', textEn: 'Maximum 3 levels', isCorrect: true },
            { textBn: '১০ স্তর', textEn: '10 levels', isCorrect: false },
            { textBn: '১ স্তর মাত্র', textEn: '1 level only', isCorrect: false },
            { textBn: 'সীমাহীন', textEn: 'Unlimited', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি BEM নেস্টিং ভিত্তিক মেনু বার বানাও যার একটিভ ও হোভার স্টেট থাকবে৷',
      briefEn: 'Build a BEM-nested menu bar component with active and hover states.',
      tasksBn: [
        'মেনুর আইটেমগুলোতে হোভার ইফেক্ট দাও৷',
        'একটি সক্রিয় আইটেম হাইলাইট করো৷',
      ],
      tasksEn: [
        'Add hover effects to menu items.',
        'Highlight an active item.',
      ],
      starterHtml: `<nav><a>Link 1</a><a>Link 2</a></nav>`,
      solutionHtml: `<style>
  .menu { display: flex; gap: 8px; background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0; }
  .menu__link { padding: 6px 14px; border-radius: 6px; color: #475569; text-decoration: none; font-size: 14px; font-weight: 500; }
  .menu__link:hover { color: #cc6699; background: #fdf2f8; }
  .menu__link--active { color: #cc6699; font-weight: 700; background: #fdf2f8; }
</style>
<nav class="menu">
  <a class="menu__link menu__link--active" href="#">Overview</a>
  <a class="menu__link" href="#">Lessons</a>
  <a class="menu__link" href="#">Challenges</a>
</nav>`,
      hintBn: '`.menu__link` এবং `&--active` এর মতো BEM রূপ অনুসরণ করো৷',
      hintEn: 'Follow BEM convention with `.menu__link` and `&--active`.',
    },
  },

  'partials-use-forward': {
    shortTitleBn: 'পার্শিয়াল ও মডিউল',
    shortTitleEn: 'Partials & @use',
    exercise: {
      promptBn: '`@use "colors" as c;` লিখে `c.$brand` কালার প্রয়োগ করার প্রিভিউ দেখো৷',
      promptEn: 'Preview applying a namespaced token using modern `@use "colors" as c;`.',
      scssExample: `@use 'colors' as c;
.card { border-color: c.$brand; }`,
      starterHtml: `<div class="card">Modular Component</div>`,
      solutionHtml: `<style>
  .card { padding: 16px; border: 2px solid #0f766e; border-radius: 8px; background: #f0fdfa; color: #115e59; font-weight: 600; }
</style>
<div class="card">Modular Component Styled via @use</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Sass পার্শিয়াল ফাইলের নামের শুরুতে কোন ক্যারেক্টার থাকে?',
          questionEn: 'Which character prefix marks a Sass file as a partial?',
          explanationBn: 'আন্ডারস্কোর `_` দেওয়া থাকলে Sass আলাদা CSS তৈরি না করে কেবল `@use` করার জন্য ফাইলটিকে রাখে৷',
          explanationEn: 'A leading underscore `_` prevents Sass from generating a standalone CSS file.',
          options: [
            { textBn: '_ (আন্ডারস্কোর)', textEn: '_ (underscore)', isCorrect: true },
            { textBn: '$ (ডলার)', textEn: '$ (dollar)', isCorrect: false },
            { textBn: '# (হ্যাশ)', textEn: '# (hash)', isCorrect: false },
            { textBn: '- (হাইফেন)', textEn: '- (hyphen)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি মডিউলার কার্ড তৈরি করো যা আলাদা পার্শিয়াল টোকেন থেকে কালার ও স্পেসিং লোড করার রূপ প্রকাশ করে৷',
      briefEn: 'Build a modular component card representing colors and spacing loaded from separate partials.',
      tasksBn: [
        'হেডারে ব্র্যান্ড কালার ব্যবহার করো৷',
        'ভেতরে পরিচ্ছন্ন প্যাডিং দাও৷',
      ],
      tasksEn: [
        'Use brand color in header.',
        'Apply consistent internal padding.',
      ],
      starterHtml: `<div>Module Content</div>`,
      solutionHtml: `<style>
  .box { max-width: 400px; padding: 20px; border-radius: 10px; background: #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.06); border-top: 4px solid #cc6699; }
</style>
<div class="box">
  <h4 style="margin:0 0 8px; color:#cc6699;">Modular SCSS</h4>
  <p style="margin:0; color:#475569; font-size:14px;">Tokens loaded via @use.</p>
</div>`,
      hintBn: 'বর্ডারে ব্র্যান্ড কালার এবং প্যাডিং যুক্ত করো৷',
      hintEn: 'Add brand color top border and generous padding.',
    },
  },

  'mixins-include': {
    shortTitleBn: 'মিক্সইন',
    shortTitleEn: 'Mixins',
    exercise: {
      promptBn: '`@mixin flex-center($gap: 12px)` লিখে ফ্লেক্সবক্স কন্টেইনারে `@include` করো৷',
      promptEn: 'Define `@mixin flex-center($gap: 12px)` and `@include` it in a flex container.',
      scssExample: `@mixin flex-center($gap: 12px) {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $gap;
}
.box { @include flex-center(16px); }`,
      starterHtml: `<div class="box"><button>A</button><button>B</button></div>`,
      solutionHtml: `<style>
  .box { display: flex; align-items: center; justify-content: center; gap: 16px; padding: 20px; background: #f8fafc; border-radius: 8px; }
  button { padding: 8px 16px; border-radius: 6px; border: none; background: #cc6699; color: #fff; font-weight: 700; cursor: pointer; }
</style>
<div class="box"><button>Action One</button><button>Action Two</button></div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি তৈরি করা মিক্সইন প্রয়োগ করতে কোন ডিরেক্টিভ লিখতে হয়?',
          questionEn: 'Which directive applies a predefined mixin to a selector?',
          explanationBn: '`@include mixin-name;` লিখে মিক্সইন প্রয়োগ করা হয়৷',
          explanationEn: '`@include` imports the declarations defined inside `@mixin`.',
          options: [
            { textBn: '@include', textEn: '@include', isCorrect: true },
            { textBn: '@apply', textEn: '@apply', isCorrect: false },
            { textBn: '@mixin', textEn: '@mixin', isCorrect: false },
            { textBn: '@use', textEn: '@use', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাটন গ্রুপ বানাও যা মিক্সইন দিয়ে সেন্টারিং এবং ফ্লেক্স গ্যাপ নিয়ন্ত্রণ করে৷',
      briefEn: 'Create a button group centered with controlled spacing using a mixin pattern.',
      tasksBn: [
        'ফ্লেক্সবক্স সেন্টার মিক্সইন সিমুলেট করো৷',
        'দুটি আলাদা কালারের বাটন রাখো৷',
      ],
      tasksEn: [
        'Simulate flexbox centering mixin output.',
        'Place two distinct colored buttons.',
      ],
      starterHtml: `<div><button>1</button><button>2</button></div>`,
      solutionHtml: `<style>
  .btn-group { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 14px; }
  .btn { padding: 9px 18px; border-radius: 6px; border: none; font-weight: 600; cursor: pointer; }
  .btn-primary { background: #cc6699; color: #fff; }
  .btn-outline { background: transparent; border: 1px solid #cbd5e1; color: #475569; }
</style>
<div class="btn-group">
  <button class="btn btn-primary">Save Changes</button>
  <button class="btn btn-outline">Cancel</button>
</div>`,
      hintBn: 'ডিসপ্লে ফ্লেক্স ও গ্যাপ ব্যবহার করো৷',
      hintEn: 'Use display flex and gap for clean spacing.',
    },
  },

  'extend-inheritance': {
    shortTitleBn: 'এক্সটেন্ড',
    shortTitleEn: 'Extend',
    exercise: {
      promptBn: '`%alert-base` প্লেসহোল্ডার ডিক্লেয়ার করে দুটি অ্যালার্ট বক্সে `@extend` করো৷',
      promptEn: 'Define `%alert-base` placeholder and `@extend` it across two alert variations.',
      scssExample: `%alert-base {
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 600;
}
.alert-success { @extend %alert-base; background: #dcfce7; }
.alert-danger { @extend %alert-base; background: #fee2e2; }`,
      starterHtml: `<div class="alert-success">Done!</div>`,
      solutionHtml: `<style>
  .alert-success, .alert-danger { padding: 12px 16px; border-radius: 8px; font-weight: 600; }
  .alert-success { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
  .alert-danger { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
</style>
<div class="alert-success">Done successfully!</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'প্লেসহোল্ডার সিলেক্টর শুরু করতে কোন চিহ্ন ব্যবহার করা হয়?',
          questionEn: 'Which symbol begins a silent Sass placeholder selector?',
          explanationBn: '`%` দিয়ে শুরু হওয়া প্লেসহোল্ডার সরাসরি কোনো CSS তৈরি করে না, কেবল `@extend` করলে ব্যবহৃত হয়৷',
          explanationEn: 'The `%` symbol defines a placeholder selector that compiles zero output on its own.',
          options: [
            { textBn: '%', textEn: '%', isCorrect: true },
            { textBn: '&', textEn: '&', isCorrect: false },
            { textBn: '.', textEn: '.', isCorrect: false },
            { textBn: '#', textEn: '#', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'কমন প্লেসহোল্ডার স্টাইল শেয়ার করে একটি ইনফো ও একটি ওয়ার্নিং মেসেজ বক্স তৈরি করো৷',
      briefEn: 'Create an info and warning message box sharing common base placeholder styles.',
      tasksBn: [
        'সাধারণ প্যাডিং ও বর্ডার-রেডিয়াস শেয়ার করো৷',
        'আলাদা ব্যাকগ্রাউন্ড ও কালার দাও৷',
      ],
      tasksEn: [
        'Share base padding and rounded corners.',
        'Apply distinct alert colors.',
      ],
      starterHtml: `<div>Info</div><div>Warning</div>`,
      solutionHtml: `<style>
  .box-info, .box-warn { padding: 12px 16px; border-radius: 8px; font-size: 14px; margin-bottom: 8px; font-weight: 600; }
  .box-info { background: #e0f2fe; color: #0369a1; }
  .box-warn { background: #fef3c7; color: #b45309; }
</style>
<div class="box-info">ℹ️ System running smoothly.</div>
<div class="box-warn">⚠️ Backup recommended.</div>`,
      hintBn: 'একই সিলেক্টরে প্যাডিং ও আলাদা সিলেক্টরে রঙ বসাও৷',
      hintEn: 'Group shared padding into base and assign distinct background colors.',
    },
  },

  'operators-functions': {
    shortTitleBn: 'ফাংশন ও হিসাব',
    shortTitleEn: 'Functions',
    exercise: {
      promptBn: 'একটি `@function rem($px)` লিখে পিক্সেল মানকে রিম এককে রূপান্তর করার প্রিভিউ পরীক্ষা করো৷',
      promptEn: 'Test converting pixel values to `rem` units using a custom Sass `@function rem($px)`.',
      scssExample: `@use 'sass:math';
@function rem($px, $base: 16px) {
  @return math.div($px, $base) * 1rem;
}
.title { font-size: rem(24px); }`,
      starterHtml: `<div class="title">Responsive Title</div>`,
      solutionHtml: `<style>
  .title { font-size: 1.5rem; /* rem(24px) */ font-weight: 800; color: #cc6699; }
</style>
<div class="title">Title in rem units (1.5rem)</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি Sass ফাংশন থেকে মান ফেরত দিতে কোন ডিরেক্টিভ ব্যবহার করতে হয়?',
          questionEn: 'Which directive returns the calculated value from a Sass function?',
          explanationBn: '`@function`-এর ভেতর মান ফেরত দিতে `@return` বাধ্যতামূলক৷',
          explanationEn: 'Every `@function` must return its value using the `@return` directive.',
          options: [
            { textBn: '@return', textEn: '@return', isCorrect: true },
            { textBn: '@output', textEn: '@output', isCorrect: false },
            { textBn: '@send', textEn: '@send', isCorrect: false },
            { textBn: '@give', textEn: '@give', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি কার্ডের টাইপোগ্রাফি স্কেল তৈরি করো যেখানে হেডিং ও বডি টেক্সটের আকার rem-এ নির্ধারিত৷',
      briefEn: 'Build a typography card where heading and body text sizes are scaled proportionally in rem.',
      tasksBn: [
        'হেডিংয়ের আকার 1.5rem (24px) রাখো৷',
        'বডি টেক্সট 0.875rem (14px) রাখো৷',
      ],
      tasksEn: [
        'Set heading font size to 1.5rem.',
        'Set body text font size to 0.875rem.',
      ],
      starterHtml: `<div><h2>Heading</h2><p>Body</p></div>`,
      solutionHtml: `<style>
  .type-card { padding: 18px; border: 1px solid #e2e8f0; border-radius: 10px; max-width: 420px; }
  .type-card h2 { font-size: 1.5rem; margin: 0 0 6px; color: #0f172a; }
  .type-card p { font-size: 0.875rem; margin: 0; color: #64748b; line-height: 1.5; }
</style>
<div class="type-card">
  <h2>Scalable Heading</h2>
  <p>Computed with rem() function for accessibility.</p>
</div>`,
      hintBn: 'font-size এ rem মান ব্যবহার করো৷',
      hintEn: 'Use rem values for font-size.',
    },
  },

  'lists-maps': {
    shortTitleBn: 'লিস্ট ও ম্যাপ',
    shortTitleEn: 'Lists & Maps',
    exercise: {
      promptBn: 'একটি `$theme-colors` ম্যাপ থেকে `map.get()` দিয়ে রঙ রিড করার প্রিভিউ চালাও৷',
      promptEn: 'Preview reading color tokens from a `$theme-colors` map using `map.get()`.',
      scssExample: `@use 'sass:map';
$theme: ('primary': #cc6699, 'teal': #0f766e);
.btn { background: map.get($theme, 'primary'); }`,
      starterHtml: `<button class="btn">Token Button</button>`,
      solutionHtml: `<style>
  .btn { background: #cc6699; color: #fff; padding: 10px 18px; border-radius: 8px; border: none; font-weight: 700; cursor: pointer; }
</style>
<button class="btn">Token Button (#cc6699)</button>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Sass লিস্টের ইন্ডেক্স কত থেকে শুরু হয়?',
          questionEn: 'At which index do Sass lists start counting?',
          explanationBn: 'জাভাস্ক্রিপ্টের মতো ০ নয়, Sass-এ লিস্ট ১ থেকে শুরু হয়৷',
          explanationEn: 'Unlike JavaScript arrays, Sass lists are 1-indexed.',
          options: [
            { textBn: '১ থেকে (1-indexed)', textEn: '1 (1-indexed)', isCorrect: true },
            { textBn: '০ থেকে (0-indexed)', textEn: '0 (0-indexed)', isCorrect: false },
            { textBn: '-১ থেকে', textEn: '-1', isCorrect: false },
            { textBn: 'ইন্ডেক্স নেই', textEn: 'No index', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি থিম সোয়াচ গ্রিড বানাও যেখানে তিনটি রঙের সোয়াচ ডিসপ্লে হবে৷',
      briefEn: 'Create a theme swatch grid displaying three token color swatches.',
      tasksBn: [
        'গ্রিডে প্রাইমারি, সাকসেস ও ডেঞ্জার রঙ দেখাও৷',
        'প্রতিটি সোয়াচে হোয়াইট টেক্সট রাখো৷',
      ],
      tasksEn: [
        'Display primary, success, and danger swatches in a grid.',
        'Use white text on each swatch.',
      ],
      starterHtml: `<div>Swatches</div>`,
      solutionHtml: `<style>
  .swatches { display: flex; gap: 8px; }
  .swatch { padding: 12px 18px; border-radius: 8px; color: #fff; font-weight: 700; font-size: 13px; text-align: center; }
</style>
<div class="swatches">
  <div class="swatch" style="background:#cc6699;">primary</div>
  <div class="swatch" style="background:#16a34a;">success</div>
  <div class="swatch" style="background:#dc2626;">danger</div>
</div>`,
      hintBn: 'ফ্লেক্স কন্টেইনারে তিনটি প্যাডেড বক্স রাখো৷',
      hintEn: 'Use flex container with three padded colored boxes.',
    },
  },

  'conditionals-if-else': {
    shortTitleBn: 'কন্ডিশনাল',
    shortTitleEn: 'Conditionals',
    exercise: {
      promptBn: '`@if $circle` কন্ডিশন দিয়ে অ্যাভাটার গোল বা চারকোনা করার প্রিভিউ পরীক্ষা করো৷',
      promptEn: 'Test conditional avatar rendering using `@if $circle { border-radius: 50%; }`.',
      scssExample: `@mixin avatar($circle: true) {
  width: 48px; height: 48px;
  @if $circle { border-radius: 50%; }
  @else { border-radius: 8px; }
}`,
      starterHtml: `<div class="avatar">DS</div>`,
      solutionHtml: `<style>
  .avatar { width: 48px; height: 48px; border-radius: 50%; background: #cc6699; color: #fff; display: grid; place-items: center; font-weight: 700; }
</style>
<div class="avatar">DS</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Sass-এ কন্ডিশনে সমতা যাচাই করতে কোন অপারেটর ব্যবহার হয়?',
          questionEn: 'Which operator checks equality inside a Sass conditional expression?',
          explanationBn: 'Sass-এ সমতা যাচাইয়ের জন্য `==` বসে৷',
          explanationEn: 'Sass uses `==` for equality checking.',
          options: [
            { textBn: '==', textEn: '==', isCorrect: true },
            { textBn: '===', textEn: '===', isCorrect: false },
            { textBn: '=', textEn: '=', isCorrect: false },
            { textBn: 'equals', textEn: 'equals', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাটন কম্পোনেন্ট তৈরি করো যা `$outline: true` হলে ট্রান্সপারেন্ট ব্যাকগ্রাউন্ড ও বর্ডার দেখায়৷',
      briefEn: 'Create a button component displaying outline transparent style when `$outline: true`.',
      tasksBn: [
        'আউটলাইন স্টাইলের বাটন বানাও৷',
        'হোভার করলে হালকা ব্যাকগ্রাউন্ড দাও৷',
      ],
      tasksEn: [
        'Style an outline variant button.',
        'Add subtle hover background.',
      ],
      starterHtml: `<button class="btn">Click</button>`,
      solutionHtml: `<style>
  .btn-outline { background: transparent; border: 2px solid #cc6699; color: #cc6699; padding: 8px 16px; border-radius: 6px; font-weight: 700; cursor: pointer; transition: all .15s ease; }
  .btn-outline:hover { background: #cc6699; color: #fff; }
</style>
<button class="btn-outline">Outline Action</button>`,
      hintBn: 'বর্ডার দিয়ে ব্যাকগ্রাউন্ড ট্রান্সপারেন্ট রাখো৷',
      hintEn: 'Set transparent background and colored border.',
    },
  },

  'loops-each-for-while': {
    shortTitleBn: 'লুপ',
    shortTitleEn: 'Loops',
    exercise: {
      promptBn: '`@each $name, $color in $palette` লুপ দিয়ে অটো-জেনারেটেড ব্যাজের আউটপুট চালাও৷',
      promptEn: 'Test loop output of auto-generated badges using `@each $name, $color in $palette`.',
      scssExample: `@each $name, $color in ('brand': #cc6699, 'teal': #0f766e) {
  .badge-#{$name} { background: $color; color: #fff; }
}`,
      starterHtml: `<span class="badge-brand">Brand</span>`,
      solutionHtml: `<style>
  .badge-brand { background: #cc6699; color: #fff; padding: 4px 10px; border-radius: 999px; font-weight: 700; font-size: 12px; }
  .badge-teal { background: #0f766e; color: #fff; padding: 4px 10px; border-radius: 999px; font-weight: 700; font-size: 12px; }
</style>
<span class="badge-brand">Brand Badge</span> <span class="badge-teal">Teal Badge</span>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`@for $i from 1 through 3` লুপে `$i`-এর মান কত কত হবে?',
          questionEn: 'Which values will `$i` take in `@for $i from 1 through 3`?',
          explanationBn: '`through` কীওয়ার্ড শেষ সংখ্যাটিসহ লুপ চালায়, অর্থাৎ ১, ২, ৩৷',
          explanationEn: 'The `through` keyword includes the end value: 1, 2, 3.',
          options: [
            { textBn: '১, ২, ৩', textEn: '1, 2, 3', isCorrect: true },
            { textBn: '১, ২', textEn: '1, 2', isCorrect: false },
            { textBn: '০, ১, ২, ৩', textEn: '0, 1, 2, 3', isCorrect: false },
            { textBn: '২, ৩', textEn: '2, 3', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'চারটি প্রস্থের স্কেল বার (`25%`, `50%`, `75%`, `100%`) তৈরি করো যা লুপ থেকে তৈরি হওয়ার রূপ প্রকাশ করে৷',
      briefEn: 'Create four width scale bars (25%, 50%, 75%, 100%) reflecting `@for` loop utility generation.',
      tasksBn: [
        'বারগুলোর ব্যাকগ্রাউন্ড ব্র্যান্ড কালার করো৷',
        'প্রতিটি বারে উচ্চতা ৮ পিক্সেল রাখো৷',
      ],
      tasksEn: [
        'Use brand color for the bars.',
        'Set height to 8px with rounded ends.',
      ],
      starterHtml: `<div>Bars</div>`,
      solutionHtml: `<style>
  .bar-wrap { display: flex; flex-direction: column; gap: 8px; max-width: 300px; }
  .bar { height: 8px; background: #cc6699; border-radius: 4px; }
  .w-25 { width: 25%; } .w-50 { width: 50%; } .w-75 { width: 75%; } .w-100 { width: 100%; }
</style>
<div class="bar-wrap">
  <div class="bar w-25"></div>
  <div class="bar w-50"></div>
  <div class="bar w-75"></div>
  <div class="bar w-100"></div>
</div>`,
      hintBn: 'উইডথ ক্লাস হিসেবে ২৫%, ৫০%, ৭৫% এবং ১০০% ব্যবহার করো৷',
      hintEn: 'Apply proportional width classes from 25% to 100%.',
    },
  },

  'builtin-modules': {
    shortTitleBn: 'বিল্ট-ইন মডিউল',
    shortTitleEn: 'Built-in Modules',
    exercise: {
      promptBn: '`sass:color` মডিউলের `color.scale()` দিয়ে হোভার কালার নিয়ন্ত্রণের প্রিভিউ দেখো৷',
      promptEn: 'Preview hover color shading controlled by `color.scale()` from `sass:color`.',
      scssExample: `@use 'sass:color';
.btn {
  background: #cc6699;
  &:hover { background: color.scale(#cc6699, $lightness: -15%); }
}`,
      starterHtml: `<button class="btn">Hover Me</button>`,
      solutionHtml: `<style>
  .btn { background: #cc6699; color: #fff; padding: 10px 20px; border-radius: 8px; border: none; font-weight: 700; cursor: pointer; transition: background .15s ease; }
  .btn:hover { background: #b5457d; }
</style>
<button class="btn">Hovered with color.scale()</button>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Dart Sass-এ আধুনিক কালার পরিবর্তনের জন্য কোন মডিউল ব্যবহার করা উচিত?',
          questionEn: 'Which module provides modern color transformations in Dart Sass?',
          explanationBn: '`@use \'sass:color\';` মডিউলে `color.scale()` ও `color.adjust()` ফাংশন রয়েছে৷',
          explanationEn: '`sass:color` delivers `color.scale()`, `color.adjust()`, and `color.change()`.',
          options: [
            { textBn: 'sass:color', textEn: 'sass:color', isCorrect: true },
            { textBn: 'sass:math', textEn: 'sass:math', isCorrect: false },
            { textBn: 'sass:map', textEn: 'sass:map', isCorrect: false },
            { textBn: 'sass:style', textEn: 'sass:style', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাটন তৈরি করো যার ফোকাস রিং স্বচ্ছ আলফা চ্যানেল যুক্ত থাকবে৷',
      briefEn: 'Build a button with an accessible focus ring using alpha transparency.',
      tasksBn: [
        'বাটনে ফোকাস করলে ৪ পিক্সেলের আউটলাইন গ্লো দাও৷',
        'হোভার ও ফোকাস ট্রানজিশন স্মুথ করো৷',
      ],
      tasksEn: [
        'Provide a 4px focus ring halo on tab-focus.',
        'Smooth transitions on hover and focus.',
      ],
      starterHtml: `<button>Focus Test</button>`,
      solutionHtml: `<style>
  .btn-focus { background: #cc6699; color: #fff; padding: 10px 18px; border-radius: 8px; border: none; font-weight: 700; cursor: pointer; outline: none; transition: box-shadow .2s ease; }
  .btn-focus:focus-visible { box-shadow: 0 0 0 4px rgba(204, 102, 153, 0.4); }
</style>
<button class="btn-focus">Tab to Focus Me</button>`,
      hintBn: '`:focus-visible` এ `box-shadow` দিয়ে আলফা রিঙ তৈরি করো৷',
      hintEn: 'Use `box-shadow` with rgba on `:focus-visible`.',
    },
  },

  'architecture-best-practices': {
    shortTitleBn: 'আর্কিটেকচার',
    shortTitleEn: 'Architecture',
    exercise: {
      promptBn: '৭-১ আর্কিটেকচারের মতো সাজানো একটি কম্পোনেন্ট এবং CSS ভেরিয়েবল থিম সুইচের প্রিভিউ পরীক্ষা করো৷',
      promptEn: 'Test a component layout reflecting 7-1 architecture paired with CSS custom property theming.',
      scssExample: `// scss/main.scss
@use 'abstracts';
@use 'base';
@use 'components';`,
      starterHtml: `<div class="card">Modular Architecture</div>`,
      solutionHtml: `<style>
  .card { max-width: 440px; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; background: #fff; }
  .card h3 { margin: 0 0 8px; color: #cc6699; }
  .card p { margin: 0; color: #475569; font-size: 14px; }
</style>
<div class="card">
  <h3>7-1 Pattern Complete</h3>
  <p>Clean structure for scalable web products.</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'SCSS আর্কিটেকচারে `abstracts/` ফোল্ডারের ফাইলগুলো কেমন হওয়া উচিত?',
          questionEn: 'What should be true about files in the `abstracts/` SCSS folder?',
          explanationBn: '`abstracts/` ফোল্ডারে কোনো সরাসরি CSS কোড থাকতে পারবে না, শুধু ভেরিয়েবল, মিক্সইন ও ফাংশন থাকবে৷',
          explanationEn: '`abstracts/` must emit zero direct CSS output (variables, functions, mixins only).',
          options: [
            { textBn: 'কোনো সরাসরি CSS তৈরি করবে না', textEn: 'Emits zero direct CSS declarations', isCorrect: true },
            { textBn: 'সব পেজের বডি স্টাইল থাকবে', textEn: 'Contains global body styles', isCorrect: false },
            { textBn: 'শুধু অ্যানিমেশন থাকবে', textEn: 'Contains animations only', isCorrect: false },
            { textBn: 'জাভাস্ক্রিপ্ট কোড থাকবে', textEn: 'Contains JavaScript code', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি পরিচ্ছন্ন কার্ড ও বাটন লেআউট বানাও যা প্রফেশনাল ফোল্ডার কাঠামোর আউটপুট নির্দেশ করে৷',
      briefEn: 'Design a clean card and action layout representing compiled output of a modular system.',
      tasksBn: [
        'একটি কার্ড হেডার ও বিবরণ রাখো৷',
        'একটি প্রাইমারি অ্যাকশন বাটন দাও৷',
      ],
      tasksEn: [
        'Include a card header and description.',
        'Add a primary action button.',
      ],
      starterHtml: `<div>Card</div>`,
      solutionHtml: `<style>
  .card-box { padding: 22px; border-radius: 12px; background: #fff; border: 1px solid #e2e8f0; max-width: 400px; box-shadow: 0 4px 14px rgba(0,0,0,0.05); }
  .card-box h3 { margin: 0 0 8px; font-size: 18px; color: #0f172a; }
  .card-box p { margin: 0 0 16px; color: #64748b; font-size: 14px; }
  .card-box button { background: #cc6699; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-weight: 700; cursor: pointer; }
</style>
<div class="card-box">
  <h3>Scalable Architecture</h3>
  <p>Engineered with modular SCSS and reusable design tokens.</p>
  <button>Explore Track</button>
</div>`,
      hintBn: 'কার্ডে প্যাডিং, শ্যাডো এবং প্রাইমারি বাটন রাখো৷',
      hintEn: 'Add padding, subtle shadow, and a styled primary button.',
    },
  },
}
