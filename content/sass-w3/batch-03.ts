import type { SassChapterDef } from './types'

export const SASS_BATCH_03: SassChapterDef[] = [
  {
    slug: 'conditionals-if-else',
    groupKey: 'sass-pro',
    sortOrder: 11,
    titleBn: 'Sass কন্ডিশনাল (`@if`, `@else if`, `@else`)',
    titleEn: 'Sass Conditionals (@if, @else if, @else)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটা অ্যাভাটার (Avatar) মিক্সইন বানাচ্ছ—প্যারামিটারে যদি \`$circle: true\` পাঠাও তবে গোল (\`50%\`) হবে, নাহলে চারকোণা রাউন্ডেড (\`8px\`) হবে! স্টাইলের ভেতরেই এমন স্মার্ট সিদ্ধান্ত নেওয়ার জন্য Sass-এ আছে **\`@if\`**, **\`@else if\`** এবং **\`@else\`**৷

## মিক্সইনের ভেতরে \`@if / @else\` ব্যবহার

\`\`\`text
@mixin avatar($size, $circle: false) {
  width: $size;
  height: $size;
  object-fit: cover;

  @if $circle {
    border-radius: 50%;
  } @else {
    border-radius: 8px;
  }
}

.user-pic { @include avatar(56px, true); }
.thumb-pic { @include avatar(56px, false); }
\`\`\`

## \`@else if\` ও \`@error\` দিয়ে ভুল মান আটকানো

মাল্টিপল ভ্যারিয়েন্ট যেমন \`sm\`, \`md\`, \`lg\` হ্যান্ডেল করতে \`@else if\` এবং অজানা মান দিলে কম্পাইলার থামাতে \`@error\` ব্যবহার করা যায়:

\`\`\`text
@mixin button-size($size) {
  @if $size == 'sm' {
    padding: 6px 12px;
    font-size: 13px;
  } @else if $size == 'lg' {
    padding: 12px 24px;
    font-size: 16px;
  } @else {
    @error "Unknown button size: #{$size}. Use 'sm' or 'lg'.";
  }
}
\`\`\`

[[tip]]
স্ট্রিং ইন্টারপোলেশন **\`#{$var}\`** ব্যবহার করে এরর মেসেজ বা ক্লাসের নামের ভেতরে ভেরিয়েবলের মান বসানো যায়—এটা ডিবাগিংয়ে অনেক সময় বাঁচায়!
[[/tip]]

## TryIt: কন্ডিশনাল অ্যাভাটার ও বাটন সাইজ প্রিভিউ

নিচের HTML/CSS স্যান্ডবক্সে দেখো কীভাবে দুটি ভিন্ন শর্তে অ্যাভাটার ও বাটনের রূপ বদলে যায়:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .demo { display: flex; gap: 16px; align-items: center; justify-content: center; background: #fff; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; max-width: 480px; margin: 0 auto; }
  .avatar { width: 56px; height: 56px; display: grid; place-items: center; font-weight: 800; color: #fff; background: #cc6699; }
  .circle { border-radius: 50%; }
  .rounded { border-radius: 10px; background: #0f766e; }
</style>

<div class="demo">
  <div class="avatar circle">DS</div>
  <div class="avatar rounded">UI</div>
  <span style="font-size:14px; color:#334155;">বামটা <code>$circle: true</code>, ডানটা <code>false</code>!</span>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Say you are building an avatar mixin: pass \`$circle: true\` for a crisp profile circle, or \`false\` for a rounded thumbnail square. Sass **\`@if\`**, **\`@else if\`**, and **\`@else\`** bring conditional logic directly inside your mixins and functions.

## Conditional Styling Inside a Mixin

\`\`\`text
@mixin avatar($size, $circle: false) {
  width: $size;
  height: $size;
  object-fit: cover;

  @if $circle {
    border-radius: 50%;
  } @else {
    border-radius: 8px;
  }
}

.user-pic { @include avatar(56px, true); }
.thumb-pic { @include avatar(56px, false); }
\`\`\`

## Multi-Branch \`@else if\` & Guardrails with \`@error\`

Combine \`@else if\` with \`@error\` so typos like \`button-size('huge')\` fail loudly at compile time instead of emitting broken CSS:

\`\`\`text
@mixin button-size($size) {
  @if $size == 'sm' {
    padding: 6px 12px;
    font-size: 13px;
  } @else if $size == 'lg' {
    padding: 12px 24px;
    font-size: 16px;
  } @else {
    @error "Unknown button size: #{$size}. Expected 'sm' or 'lg'.";
  }
}
\`\`\`

[[tip]]
String interpolation **\`#{$variable}\`** lets you inject variable values dynamically inside error messages, class selectors, and CSS strings.
[[/tip]]

## TryIt: Conditional Avatar Shapes Preview

Flip the border-radius on either avatar box below and run the snippet to verify both branches:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .demo { display: flex; gap: 16px; align-items: center; justify-content: center; background: #fff; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; max-width: 480px; margin: 0 auto; }
  .avatar { width: 56px; height: 56px; display: grid; place-items: center; font-weight: 800; color: #fff; background: #cc6699; }
  .circle { border-radius: 50%; }
  .rounded { border-radius: 10px; background: #0f766e; }
</style>

<div class="demo">
  <div class="avatar circle">DS</div>
  <div class="avatar rounded">UI</div>
  <span style="font-size:14px; color:#334155;">Left uses <code>$circle: true</code>; right uses <code>false</code>.</span>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Sass কন্ডিশনালের মধ্যে দুটি মান সমান কিনা যাচাই করতে কোন অপারেটর বসে?',
        questionEn: 'Which operator tests equality inside a Sass `@if` condition?',
        explanationBn: 'Sass-এ সমতা যাচাইয়ের জন্য `==` (ডাবল ইকুয়াল) ব্যবহার করা হয় (`===` নয়)৷',
        explanationEn: 'Sass uses double equals `==` for equality checks (not `===`).',
        options: [
          { textBn: '`=`', textEn: '`=`', isCorrect: false },
          { textBn: '`==`', textEn: '`==`', isCorrect: true },
          { textBn: '`===`', textEn: '`===`', isCorrect: false },
          { textBn: '`.equals()`', textEn: '`.equals()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মিক্সইনে ভুল আর্গুমেন্ট পাস করলে কম্পাইলেশন থামিয়ে কাস্টম মেসেজ দেখাতে কোন ডিরেক্টিভ ব্যবহার হয়?',
        questionEn: 'Which directive halts Sass compilation with a helpful message when a mixin receives an invalid argument?',
        explanationBn: '`@error "..."` কম্পাইল থামিয়ে পরিষ্কার এরর মেসেজ প্রিন্ট করে; সতর্কবার্তার জন্য আছে `@warn`৷',
        explanationEn: '`@error "..."` stops compilation immediately with your custom diagnostic message.',
        options: [
          { textBn: '`@throw`', textEn: '`@throw`', isCorrect: false },
          { textBn: '`@error`', textEn: '`@error`', isCorrect: true },
          { textBn: '`@break`', textEn: '`@break`', isCorrect: false },
          { textBn: '`@stop`', textEn: '`@stop`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'loops-each-for-while',
    groupKey: 'sass-pro',
    sortOrder: 12,
    titleBn: 'Sass লুপ (`@each`, `@for`, `@while`)',
    titleEn: 'Sass Loops (@each, @for, @while)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Bootstrap-এ যে \`.mt-1\`, \`.mt-2\`, \`.mt-3\` কিংবা \`.bg-primary\`, \`.bg-success\`, \`.bg-danger\` ক্লাসগুলো দেখো, সেগুলো কেউ হাতে টাইপ করেনি! **\`@each\`** আর **\`@for\`** লুপ চালিয়ে Sass মাত্র ১০ লাইন কোড থেকে পুরো ইউটিলিটি সিস্টেম তৈরি করে ফেলে৷

## \`@each\` লুপ দিয়ে ম্যাপ থেকে ক্লাস জেনারেট করা

\`\`\`text
$colors: (
  'primary': #cc6699,
  'success': #16a34a,
  'danger': #dc2626,
);

@each $name, $hex in $colors {
  .badge-#{$name} {
    background-color: $hex;
    color: #ffffff;
  }
}
\`\`\`

এতে এক ঝটকায় \`.badge-primary\`, \`.badge-success\` ও \`.badge-danger\` তৈরি হয়ে যাবে!

## \`@for\` লুপ (\`through\` বনাম \`to\`)

- **\`@for $i from 1 through 4\`:** \`1, 2, 3, 4\` — শেষ সংখ্যাটিও (\`4\`) অন্তর্ভুক্ত৷
- **\`@for $i from 1 to 4\`:** \`1, 2, 3\` — শেষ সংখ্যার ঠিক আগেই থামে৷

\`\`\`text
@for $i from 1 through 4 {
  .mt-#{$i} {
    margin-top: $i * 4px; // .mt-1 (4px) ... .mt-4 (16px)
  }
}
\`\`\`

[[note]]
কন্ডিশনাল লুপ \`@while\`-ও Sass-এ আছে, তবে বাস্তব প্রোজেক্টে ৯৯% কাজই \`@each\` ও \`@for\` দিয়ে অনেক নিরাপদে করা যায় (অসীম লুপে আটকে যাওয়ার ভয় থাকে না)৷
[[/note]]

## TryIt: লুপ-জেনারেটেড স্পেসিং ও ব্যাজ প্রিভিউ

নিচের প্রিভিউতে দেখো একটি \`@for\` ও \`@each\` লুপ থেকে তৈরি স্পেসিং বার ও স্ট্যাটাস ব্যাজ:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .box { max-width: 500px; margin: 0 auto; background: #fff; padding: 18px; border-radius: 12px; border: 1px solid #e2e8f0; }
  .badges { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
  .badge { padding: 5px 12px; border-radius: 999px; color: #fff; font-size: 12px; font-weight: 700; }
  .badge-primary { background: #cc6699; }
  .badge-success { background: #16a34a; }
  .badge-danger { background: #dc2626; }
  .bar { height: 10px; background: #0f766e; border-radius: 4px; margin-bottom: 6px; }
</style>

<div class="box">
  <div class="badges">
    <span class="badge badge-primary">.badge-primary</span>
    <span class="badge badge-success">.badge-success</span>
    <span class="badge badge-danger">.badge-danger</span>
  </div>
  <div class="bar" style="width: 25%"></div>
  <div class="bar" style="width: 50%"></div>
  <div class="bar" style="width: 75%"></div>
  <div class="bar" style="width: 100%"></div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Ever wondered how Bootstrap generates \`.mt-1\` through \`.mt-5\` or \`.text-primary\` through \`.text-danger\` without someone hand-coding 200 repetitive classes? **Sass loops**—especially **\`@each\`** and **\`@for\`**—generate clean utility systems from a tiny map or number range.

## Iterating Maps & Lists with \`@each\`

\`\`\`text
$colors: (
  'primary': #cc6699,
  'success': #16a34a,
  'danger': #dc2626,
);

@each $name, $hex in $colors {
  .badge-#{$name} {
    background-color: $hex;
    color: #ffffff;
  }
}
\`\`\`

That ten-line loop outputs \`.badge-primary\`, \`.badge-success\`, and \`.badge-danger\` automatically.

## Numeric Ranges with \`@for\` (\`through\` vs \`to\`)

- **\`from 1 through 4\`** includes \`4\` (\`1, 2, 3, 4\`).
- **\`from 1 to 4\`** stops right before \`4\` (\`1, 2, 3\`).

\`\`\`text
@for $i from 1 through 4 {
  .mt-#{$i} {
    margin-top: $i * 4px; // .mt-1 (4px) through .mt-4 (16px)
  }
}
\`\`\`

[[note]]
Sass also supports \`@while\` loops, though \`@each\` and \`@for\` cover 99% of real-world stylesheet automation cleanly without risking infinite-loop bugs.
[[/note]]

## TryIt: Loop-Generated Utilities Preview

Run this sandbox to see map-generated badges paired with a 1-through-4 scaled progress stack:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .box { max-width: 500px; margin: 0 auto; background: #fff; padding: 18px; border-radius: 12px; border: 1px solid #e2e8f0; }
  .badges { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
  .badge { padding: 5px 12px; border-radius: 999px; color: #fff; font-size: 12px; font-weight: 700; }
  .badge-primary { background: #cc6699; }
  .badge-success { background: #16a34a; }
  .badge-danger { background: #dc2626; }
  .bar { height: 10px; background: #0f766e; border-radius: 4px; margin-bottom: 6px; }
</style>

<div class="box">
  <div class="badges">
    <span class="badge badge-primary">.badge-primary</span>
    <span class="badge badge-success">.badge-success</span>
    <span class="badge badge-danger">.badge-danger</span>
  </div>
  <div class="bar" style="width: 25%"></div>
  <div class="bar" style="width: 50%"></div>
  <div class="bar" style="width: 75%"></div>
  <div class="bar" style="width: 100%"></div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`@for $i from 1 to 4` চালালে `$i` কোন কোন মান নিয়ে ঘুরবে?',
        questionEn: 'Which values will `$i` take in `@for $i from 1 to 4`?',
        explanationBn: '`to` কীওয়ার্ডটি শেষ সংখ্যাকে বাদ রাখে, তাই `1, 2, 3` পর্যন্ত ঘুরবে৷ `4` অন্তর্ভুক্ত করতে `through` লিখতে হয়৷',
        explanationEn: 'The `to` keyword excludes the end value, producing `1, 2, 3`. Use `through` to include `4`.',
        options: [
          { textBn: '`1, 2, 3`', textEn: '`1, 2, 3`', isCorrect: true },
          { textBn: '`1, 2, 3, 4`', textEn: '`1, 2, 3, 4`', isCorrect: false },
          { textBn: '`0, 1, 2, 3`', textEn: '`0, 1, 2, 3`', isCorrect: false },
          { textBn: '`2, 3, 4`', textEn: '`2, 3, 4`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি রঙের ম্যাপের প্রতিটি `key` ও `value` একসাথে লুপ করে ক্লাস বানাতে কোন ডিরেক্টিভ সবচেয়ে ভালো?',
        questionEn: 'Which loop directive iterates cleanly over every `key` and `value` pair in a Sass map?',
        explanationBn: '`@each $key, $val in $map` একসাথে কী ও ভ্যালু দুটোই দেয়, যা ইউটিলিটি ক্লাস বানানোর সেরা উপায়৷',
        explanationEn: '`@each $key, $value in $map` unpacks both the token name and value in one clean pass.',
        options: [
          { textBn: '`@each $name, $val in $map`', textEn: '`@each $name, $val in $map`', isCorrect: true },
          { textBn: '`@for $item of $map`', textEn: '`@for $item of $map`', isCorrect: false },
          { textBn: '`@while $map`', textEn: '`@while $map`', isCorrect: false },
          { textBn: '`@switch $map`', textEn: '`@switch $map`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'builtin-modules',
    groupKey: 'sass-pro',
    sortOrder: 13,
    titleBn: 'Dart Sass বিল্ট-ইন মডিউল (`sass:color`, `sass:string`, `sass:map`)',
    titleEn: 'Built-in Modules (sass:color, sass:string, sass:map)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বাটনে হোভার করলে রঙটা একটু গাঢ় করতে আগে সবাই গ্লোবাল \`darken($color, 10%)\` লিখত৷ কিন্তু আধুনিক Dart Sass-এ অমন গ্লোবাল ফাংশনগুলো বাতিল করা হয়েছে! এখন সব পাওয়ারফুল টুল আলাদা নেমস্পেসড **Built-in Module**-এ গোছানো থাকে৷

## দরকারি \`sass:*\` বিল্ট-ইন মডিউলগুলো

| মডিউল | জনপ্রিয় ফাংশন | কী কাজ করে |
|---|---|---|
| \`sass:color\` | \`color.adjust($c, $lightness: -10%)\`, \`color.scale()\` | রঙ হালকা, গাঢ় বা স্বচ্ছ (alpha) করে |
| \`sass:math\` | \`math.div()\`, \`math.round()\`, \`math.clamp()\` | নিরাপদ ভাগ ও গাণিতিক হিসাব |
| \`sass:map\` | \`map.get()\`, \`map.merge()\`, \`map.has-key()\` | ম্যাপ পড়া ও আপডেট করা |
| \`sass:string\` | \`string.to-upper-case()\`, \`string.unquote()\` | টেক্সট ম্যানিপুলেশন |

\`\`\`text
@use 'sass:color';

$brand: #cc6699;

.btn {
  background-color: $brand;

  &:hover {
    // scale লাইটনেসকে আনুপাতিকভাবে কমায় — darken()-এর চেয়ে অনেক নিখুঁত!
    background-color: color.scale($brand, $lightness: -18%);
  }

  &:focus-visible {
    outline: 3px solid color.change($brand, $alpha: 0.35);
  }
}
\`\`\`

[[warn]]
পুরোনো \`darken()\`, \`lighten()\`, \`mix()\` বা \`map-get()\` এখন **deprecated** warning দেখায়৷ সবসময় ফাইলের একদম শুরুতে \`@use 'sass:color';\` বা \`@use 'sass:map';\` লিখে আধুনিক ফাংশন ব্যবহার করবে৷
[[/warn]]

## TryIt: Hover ও Focus শেড প্রিভিউ

নিচের বাটনের ওপর মাউস নাও ও ক্লিক করে দেখো \`color.scale()\` এবং \`color.change($alpha: 0.35)\`-এর মতো হোভার/ফোকাস শেড কেমন দেখায়:

\`\`\`html
<style>
  body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #f8fafc; text-align: center; }
  .sass-btn {
    background: #cc6699; color: #fff; border: none; padding: 12px 24px;
    border-radius: 8px; font-size: 15px; font-weight: 700; cursor: pointer;
    transition: background .18s ease, box-shadow .18s ease;
  }
  .sass-btn:hover { background: #b5457d; }
  .sass-btn:focus-visible { outline: none; box-shadow: 0 0 0 4px rgba(204, 102, 153, 0.35); }
</style>

<button class="sass-btn">হোভার ও ফোকাস করে দেখো</button>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If you grew up seeing \`darken($brand, 10%)\` or \`lighten()\` in old tutorials, watch out—modern Dart Sass is deprecating legacy global color helpers in favor of cleanly namespaced **Built-in Modules**.

## Essential \`sass:*\` Built-in Modules

| Module | Key Functions | Purpose |
|---|---|---|
| \`sass:color\` | \`color.scale()\`, \`color.adjust()\`, \`color.change()\` | Proportional shades, tints & alpha |
| \`sass:math\` | \`math.div()\`, \`math.round()\`, \`math.clamp()\` | Safe division and numeric math |
| \`sass:map\` | \`map.get()\`, \`map.merge()\`, \`map.has-key()\` | Read and combine token maps |
| \`sass:string\` | \`string.to-upper-case()\`, \`string.unquote()\` | String formatting helpers |

\`\`\`text
@use 'sass:color';

$brand: #cc6699;

.btn {
  background-color: $brand;

  &:hover {
    // Proportional shading prevents washed-out or muddy colors
    background-color: color.scale($brand, $lightness: -18%);
  }

  &:focus-visible {
    outline: 3px solid color.change($brand, $alpha: 0.35);
  }
}
\`\`\`

[[warn]]
Global functions like \`darken()\`, \`lighten()\`, \`transparentize()\`, and \`map-get()\` are deprecated in modern Dart Sass. Always load \`@use 'sass:color';\` or \`@use 'sass:map';\` at the top of your file.
[[/warn]]

## TryIt: Hover & Alpha Focus Ring Preview

Hover and tab-focus the button below to test the compiled \`color.scale()\` hover shade and \`color.change($alpha)\` focus halo:

\`\`\`html
<style>
  body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #f8fafc; text-align: center; }
  .sass-btn {
    background: #cc6699; color: #fff; border: none; padding: 12px 24px;
    border-radius: 8px; font-size: 15px; font-weight: 700; cursor: pointer;
    transition: background .18s ease, box-shadow .18s ease;
  }
  .sass-btn:hover { background: #b5457d; }
  .sass-btn:focus-visible { outline: none; box-shadow: 0 0 0 4px rgba(204, 102, 153, 0.35); }
</style>

<button class="sass-btn">Hover or Tab-Focus Me</button>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক Dart Sass-এ পুরোনো `darken()` ফাংশনের বদলে কোন মডিউল ও ফাংশন ব্যবহার করা উচিত?',
        questionEn: 'Which module function replaces legacy global `darken()` in modern Dart Sass?',
        explanationBn: '`@use \'sass:color\';` ইমপোর্ট করে `color.scale($color, $lightness: -15%)` বা `color.adjust()` ব্যবহার করাই আধুনিক স্ট্যান্ডার্ড৷',
        explanationEn: 'Load `sass:color` and call `color.scale($c, $lightness: -15%)` or `color.adjust()`.',
        options: [
          { textBn: '`sass:color` মডিউলের `color.scale()` বা `color.adjust()`', textEn: '`color.scale()` or `color.adjust()` from `sass:color`', isCorrect: true },
          { textBn: '`sass:math` মডিউলের `math.darken()`', textEn: '`math.darken()` from `sass:math`', isCorrect: false },
          { textBn: '`global.shade()`', textEn: '`global.shade()`', isCorrect: false },
          { textBn: '`string.dark()`', textEn: '`string.dark()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি রঙের শুধু অপাসিটি (`alpha`) ০.৪ সেট করতে `sass:color`-এর কোন ফাংশনটি সবচেয়ে পরিষ্কার?',
        questionEn: 'Which `sass:color` function cleanly sets a color\'s alpha channel to an exact value like `0.4`?',
        explanationBn: '`color.change($color, $alpha: 0.4)` নির্দিষ্ট প্রোপার্টির মান সরাসরি বদলে দেয়৷',
        explanationEn: '`color.change($color, $alpha: 0.4)` overrides the color\'s alpha channel directly.',
        options: [
          { textBn: '`color.change($color, $alpha: 0.4)`', textEn: '`color.change($color, $alpha: 0.4)`', isCorrect: true },
          { textBn: '`color.div($color, 0.4)`', textEn: '`color.div($color, 0.4)`', isCorrect: false },
          { textBn: '`map.alpha($color, 0.4)`', textEn: '`map.alpha($color, 0.4)`', isCorrect: false },
          { textBn: '`math.opacity($color, 0.4)`', textEn: '`math.opacity($color, 0.4)`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'architecture-best-practices',
    groupKey: 'sass-pro',
    sortOrder: 14,
    titleBn: '৭-১ আর্কিটেকচার ও আধুনিক SCSS বেস্ট প্র্যাকটিস',
    titleEn: '7-1 Architecture & Modern SCSS Best Practices',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি ছোট ল্যান্ডিং পেজে ৩টা পার্শিয়ালই যথেষ্ট৷ কিন্তু বড় SaaS অ্যাপে ৫০টি কম্পোনেন্ট থাকলে কোন ফাইল কোথায় থাকবে? এর বিশ্বস্বীকৃত সমাধান হলো **7-1 প্যাটার্ন** (বা এর আধুনিক হালকা ভার্সন)—যেখানে সব পার্শিয়াল ক্যাটাগরি অনুযায়ী ফোল্ডারে সাজানো থাকে এবং একদম বাইরে থাকে **১টি মাত্র \`main.scss\`**৷

## আধুনিক ফোল্ডার স্ট্রাকচার (Clean Modular Tree)

\`\`\`text
scss/
├── abstracts/
│   ├── _tokens.scss      // রঙ, স্পেসিং ম্যাপ
│   ├── _mixins.scss      // মিডিয়া-কোয়েরি ও ফ্লেক্স হেল্পার
│   └── _index.scss       // @forward 'tokens'; @forward 'mixins';
├── base/
│   ├── _reset.scss       // বক্স-সাইজিং ও রিসেট
│   └── _typography.scss
├── components/
│   ├── _buttons.scss
│   └── _cards.scss
├── layout/
│   ├── _navbar.scss
│   └── _grid.scss
└── main.scss             // একমাত্র এন্ট্রি ফাইল — @use করে সব জুড়ে দেয়
\`\`\`

## ৫টি গোল্ডেন বেস্ট প্র্যাকটিস

1. **\`abstracts/\` ফোল্ডারে কোনো আউটপুট CSS রাখবে না:** এখানে শুধু ভেরিয়েবল, ফাংশন ও মিক্সইন থাকবে—তাহলে কোনো কম্পোনেন্ট ফাইলে \`@use '../abstracts';\` করলে ডুপ্লিকেট CSS তৈরি হবে না৷
2. **হাইব্রিড থিমিং:** বিল্ড-টাইম গ্রিড ও ব্রেকপয়েন্টের জন্য **Sass** ব্যবহার করো, আর রানটাইম ডার্ক-মোডের জন্য **\`--css-vars\`** রাখো৷
3. **৩-স্তরের বেশি নেস্টিং নয়:** স্পেসিফিসিটি সমান রাখতে BEM বা ফ্ল্যাট ক্লাস পছন্দ করো৷
4. **কোনো ম্যাজিক নাম্বার নয়:** \`margin-top: 37px;\`-এর বদলে স্পেসিং স্কেল ব্যবহার করো৷
5. **\`@import\` পুরোপুরি বাদ:** সর্বত্র \`@use\` ও \`@forward\` ব্যবহার করো৷

[[important]]
খেয়াল রেখো: যদি প্রতিটি কম্পোনেন্ট ফাইল (\`_cards.scss\`, \`_buttons.scss\`) আলাদা করে \`_reset.scss\`-কে লোড করে বা ডুপ্লিকেট স্টাইল ছাপে, তবে বান্ডেল সাইজ বেড়ে যাবে৷ \`abstracts/\` অবশ্যই সম্পূর্ণ CSS-output-free থাকতে হবে!
[[/important]]

## TryIt: হাইব্রিড SCSS + CSS Variable থিম প্রিভিউ

নিচের বাটনে ক্লিক করে দেখো কীভাবে Sass-এর মডিউলার কম্পোনেন্ট স্ট্রাকচার আর CSS কাস্টম প্রোপার্টি মিলেমিশে লাইট/ডার্ক মোড চালায়:

\`\`\`html
<style>
  :root { --bg: #f8fafc; --card: #ffffff; --text: #0f172a; --accent: #cc6699; }
  .dark { --bg: #0f172a; --card: #1e293b; --text: #f8fafc; --accent: #f472b6; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .wrap { padding: 20px; background: var(--bg); color: var(--text); transition: all .2s ease; }
  .panel { max-width: 480px; margin: 0 auto; background: var(--card); padding: 20px; border-radius: 12px; border: 1px solid rgba(148,163,184,.25); }
  .toggle-btn { margin-top: 10px; background: var(--accent); color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }
</style>

<div id="app" class="wrap">
  <div class="panel">
    <h3 style="margin:0 0 6px;">Hybrid Sass + CSS Vars</h3>
    <p style="margin:0; font-size:14px; opacity:.85;">কম্পোনেন্টের কাঠামো Sass-এ, আর ডার্ক-মোড টগল চলে CSS ভেরিয়েবলে!</p>
    <button class="toggle-btn" onclick="document.getElementById('app').classList.toggle('dark')">লাইট / ডার্ক বদলাও</button>
  </div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Three partials work fine for a portfolio, yet a real product with fifty UI components needs a predictable map so teammates never hunt for where \`.modal-header\` lives. Enter the classic **7-1 SCSS Architecture** (or a streamlined 4-folder version) feeding into one single \`main.scss\` entry point.

## Clean Modular Folder Layout

\`\`\`text
scss/
├── abstracts/
│   ├── _tokens.scss      // Maps, colors, breakpoints (zero CSS output!)
│   ├── _mixins.scss      // Responsive & layout mixins
│   └── _index.scss       // @forward 'tokens'; @forward 'mixins';
├── base/
│   ├── _reset.scss
│   └── _typography.scss
├── components/
│   ├── _buttons.scss
│   └── _cards.scss
├── layout/
│   ├── _navbar.scss
│   └── _grid.scss
└── main.scss             // Compiles everything into one CSS bundle
\`\`\`

## Five Habits of High-Scale SCSS Teams

1. **Zero CSS output inside \`abstracts/\`:** Keep only variables, functions, and mixins there so every component can \`@use '../abstracts';\` safely without duplicating CSS.
2. **Pair Sass with CSS custom properties:** Use Sass maps/loops for build-time structure and CSS \`--var\`s for instant runtime dark mode.
3. **Cap nesting at 3 levels:** Flat specificity stays easy to override.
4. **Ban magic numbers:** Pull spacing and font sizes from your token maps.
5. **Stick to \`@use\` / \`@forward\`:** Keep legacy \`@import\` out of new codebases.

[[important]]
Never put real CSS rules like \`body { ... }\` inside \`abstracts/\` partials. Because multiple component files \`@use '../abstracts'\`, anything outside mixins or variables risks bloating your bundle.
[[/important]]

## TryIt: Hybrid Sass + CSS Variable Theme Switch

Toggle between light and dark themes below to see why Sass architecture + runtime CSS variables make an unbeatable pair:

\`\`\`html
<style>
  :root { --bg: #f8fafc; --card: #ffffff; --text: #0f172a; --accent: #cc6699; }
  .dark { --bg: #0f172a; --card: #1e293b; --text: #f8fafc; --accent: #f472b6; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .wrap { padding: 20px; background: var(--bg); color: var(--text); transition: all .2s ease; }
  .panel { max-width: 480px; margin: 0 auto; background: var(--card); padding: 20px; border-radius: 12px; border: 1px solid rgba(148,163,184,.25); }
  .toggle-btn { margin-top: 10px; background: var(--accent); color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }
</style>

<div id="app" class="wrap">
  <div class="panel">
    <h3 style="margin:0 0 6px;">Hybrid Sass + CSS Vars</h3>
    <p style="margin:0; font-size:14px; opacity:.85;">Sass organizes component architecture; CSS custom properties power live theme toggles.</p>
    <button class="toggle-btn" onclick="document.getElementById('app').classList.toggle('dark')">Toggle Dark Theme</button>
  </div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'SCSS আর্কিটেকচারে `abstracts/` ফোল্ডারে কেন সরাসরি কোনো CSS আউটপুট (যেমন `body { margin: 0; }`) রাখা উচিত নয়?',
        questionEn: 'Why should files inside `abstracts/` emit zero direct CSS rules?',
        explanationBn: '`abstracts/`-এ শুধু ভেরিয়েবল, ফাংশন ও মিক্সইন রাখা হয় যাতে অন্য পার্শিয়ালগুলো নিরাপদে `@use` করতে পারে এবং ডুপ্লিকেট CSS তৈরি না হয়৷',
        explanationEn: '`abstracts/` should contain only variables, functions, and mixins so component modules can `@use` it without emitting extra CSS.',
        options: [
          { textBn: 'অন্য কম্পোনেন্ট `@use` করলে যেন ডুপ্লিকেট CSS তৈরি না হয়', textEn: 'So importing tokens into components never duplicates CSS rules', isCorrect: true },
          { textBn: 'কারণ Dart Sass `abstracts` ফোল্ডার কম্পাইলই করে না', textEn: 'Because Dart Sass ignores any folder named `abstracts`', isCorrect: false },
          { textBn: 'ব্রাউজার রিসেট স্টাইল পড়তে পারে না', textEn: 'Browsers reject CSS reset styles', isCorrect: false },
          { textBn: 'HTML-এ `<abstract>` ট্যাগ নেই বলে', textEn: 'Because HTML lacks an `<abstract>` tag', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মাল্টিপল টোকেন ফাইলকে একটি `_index.scss` ফাইলে জুড়ে বাইরে এক্সপোর্ট করতে কোন ডিরেক্টিভ ব্যবহার হয়?',
        questionEn: 'Which directive re-exports multiple partials through a single `_index.scss` barrel file?',
        explanationBn: '`@forward` একাধিক পার্শিয়ালের ভেরিয়েবল ও মিক্সইনকে একত্রিত করে অন্য ফাইলে এক্সপোর্ট করে৷',
        explanationEn: '`@forward` loads and re-exports members from multiple partials through one clean barrel entry point.',
        options: [
          { textBn: '`@forward`', textEn: '`@forward`', isCorrect: true },
          { textBn: '`@extend`', textEn: '`@extend`', isCorrect: false },
          { textBn: '`@return`', textEn: '`@return`', isCorrect: false },
          { textBn: '`@content`', textEn: '`@content`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'design-system-project',
    groupKey: 'sass-pro',
    sortOrder: 15,
    titleBn: 'প্রজেক্ট: মডিউলার SCSS ডিজাইন সিস্টেম কিট',
    titleEn: 'Capstone: Modular SCSS Design System Kit',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুরো ১৫টি অধ্যায়ের সমস্ত জ্ঞান একসাথে জুড়ে দিয়ে চলো একটি বাস্তব **Modular SCSS Design System Kit** তৈরি করি! এখানে থাকবে টোকেন ম্যাপ (\`$palette\`), রিম ফাংশন (\`rem()\`), বাটন মিক্সইন (\`@mixin btn-variant\`), \`@each\` লুপে তৈরি ব্যাজ এবং লাইট/ডার্ক থিম সুইচার৷

## ধাপ ১: টোকেন ও মিক্সইন আর্কিটেকচার (\`_tokens.scss\` & \`_mixins.scss\`)

\`\`\`text
// _tokens.scss
$palette: (
  'brand': #cc6699,
  'teal': #0f766e,
  'amber': #d97706,
  'danger': #dc2626,
);

// _components.scss
@use 'sass:color';
@use 'tokens';

@mixin btn-variant($bg) {
  background: $bg;
  color: #ffffff;
  &:hover { background: color.scale($bg, $lightness: -14%); }
}

@each $name, $hex in tokens.$palette {
  .ds-btn-#{$name} { @include btn-variant($hex); }
  .ds-chip-#{$name} {
    background: color.change($hex, $alpha: 0.14);
    color: $hex;
  }
}
\`\`\`

## ধাপ ২: লাইভ ডিজাইন সিস্টেম স্যান্ডবক্স (TryIt)

নিচের ইন্টারঅ্যাক্টিভ কিটটি চালাও—থিম টগল করো, বাটন ও স্ট্যাটাস চিপগুলো পরীক্ষা করো এবং কোডের রঙ বদলে **Run** চাপো:

\`\`\`html
<style>
  :root {
    --bg: #f8fafc; --surface: #ffffff; --border: #e2e8f0;
    --text: #0f172a; --muted: #64748b;
  }
  .ds-dark {
    --bg: #0b1120; --surface: #111827; --border: #1e293b;
    --text: #f8fafc; --muted: #94a3b8;
  }
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
  .ds-shell { min-height: 100vh; padding: 24px; background: var(--bg); color: var(--text); transition: background .2s ease; }
  .ds-card { max-width: 680px; margin: 0 auto; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 22px; box-shadow: 0 10px 30px rgba(0,0,0,.06); }
  .ds-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; border-bottom: 1px solid var(--border); padding-bottom: 14px; margin-bottom: 16px; }
  .ds-title { margin: 0; font-size: 20px; }
  .ds-sub { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
  .ds-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
  .ds-btn { border: none; padding: 9px 16px; border-radius: 8px; font-size: 13px; font-weight: 700; color: #fff; cursor: pointer; transition: transform .15s ease, opacity .15s ease; }
  .ds-btn:hover { transform: translateY(-1px); opacity: .92; }
  .ds-btn-brand { background: #cc6699; }
  .ds-btn-teal { background: #0f766e; }
  .ds-btn-amber { background: #d97706; }
  .ds-btn-danger { background: #dc2626; }
  .ds-chip { padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }
  .chip-brand { background: rgba(204,102,153,.15); color: #cc6699; }
  .chip-teal { background: rgba(15,118,110,.15); color: #0f766e; }
  .chip-amber { background: rgba(217,119,6,.15); color: #d97706; }
  .theme-btn { background: transparent; border: 1px solid var(--border); color: var(--text); padding: 7px 12px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; }
</style>

<div id="ds" class="ds-shell">
  <div class="ds-card">
    <div class="ds-head">
      <div>
        <h2 class="ds-title">DevSchool UI Kit (SCSS Compiled)</h2>
        <p class="ds-sub">@each লুপ, color.scale() এবং হাইব্রিড CSS ভেরিয়েবলে নির্মিত</p>
      </div>
      <button class="theme-btn" onclick="document.getElementById('ds').classList.toggle('ds-dark')">🌓 থিম বদলাও</button>
    </div>

    <div class="ds-row">
      <button class="ds-btn ds-btn-brand" onclick="document.getElementById('status').textContent='Brand অ্যাকশন ক্লিক হয়েছে!'">Brand Primary</button>
      <button class="ds-btn ds-btn-teal" onclick="document.getElementById('status').textContent='Teal সেভ সম্পন্ন!'">Save Changes</button>
      <button class="ds-btn ds-btn-amber" onclick="document.getElementById('status').textContent='Warning চেক করো!'">Warning</button>
      <button class="ds-btn ds-btn-danger" onclick="document.getElementById('status').textContent='Delete কনফার্ম করো!'">Delete</button>
    </div>

    <div class="ds-row">
      <span class="ds-chip chip-brand">@use 'sass:color'</span>
      <span class="ds-chip chip-teal">@each $name, $hex</span>
      <span class="ds-chip chip-amber">7-1 Modular CSS</span>
    </div>

    <p id="status" style="margin:0; font-size:13px; color:var(--muted);">যেকোনো বাটনে ক্লিক করে স্টেট পরীক্ষা করো৷</p>
  </div>
</div>
\`\`\`

[[tip]]
**অভিনন্দন!** তুমি Sass-এর ভেরিয়েবল ও নেস্টিং থেকে শুরু করে \`@use\`/\`@forward\`, মিক্সইন, \`@each\`/\`@for\` লুপ এবং প্রফেশনাল আর্কিটেকচার পর্যন্ত পুরো কোর্সটি সম্পন্ন করেছ৷
[[/tip]]

## চূড়ান্ত যাচাই কুইজ

[[quiz]]`,
    contentEn: `Let us bring every single Sass tool together into one cohesive **Modular SCSS Design System Kit**. In this capstone, a token map (\`$palette\`), a \`@mixin btn-variant\`, an \`@each\` utility generator, \`sass:color\` shading, and runtime CSS variables power an instant light/dark component showcase.

## Step 1: Token Map & Loop-Driven Components

\`\`\`text
// _tokens.scss
$palette: (
  'brand': #cc6699,
  'teal': #0f766e,
  'amber': #d97706,
  'danger': #dc2626,
);

// _components.scss
@use 'sass:color';
@use 'tokens';

@mixin btn-variant($bg) {
  background: $bg;
  color: #ffffff;
  &:hover { background: color.scale($bg, $lightness: -14%); }
}

@each $name, $hex in tokens.$palette {
  .ds-btn-#{$name} { @include btn-variant($hex); }
  .ds-chip-#{$name} {
    background: color.change($hex, $alpha: 0.14);
    color: $hex;
  }
}
\`\`\`

## Step 2: Interactive Design System Sandbox (TryIt)

Run the kit below, toggle dark mode, click the variant buttons, and customize any token color in \`<style>\`:

\`\`\`html
<style>
  :root {
    --bg: #f8fafc; --surface: #ffffff; --border: #e2e8f0;
    --text: #0f172a; --muted: #64748b;
  }
  .ds-dark {
    --bg: #0b1120; --surface: #111827; --border: #1e293b;
    --text: #f8fafc; --muted: #94a3b8;
  }
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
  .ds-shell { min-height: 100vh; padding: 24px; background: var(--bg); color: var(--text); transition: background .2s ease; }
  .ds-card { max-width: 680px; margin: 0 auto; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 22px; box-shadow: 0 10px 30px rgba(0,0,0,.06); }
  .ds-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; border-bottom: 1px solid var(--border); padding-bottom: 14px; margin-bottom: 16px; }
  .ds-title { margin: 0; font-size: 20px; }
  .ds-sub { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
  .ds-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
  .ds-btn { border: none; padding: 9px 16px; border-radius: 8px; font-size: 13px; font-weight: 700; color: #fff; cursor: pointer; transition: transform .15s ease, opacity .15s ease; }
  .ds-btn:hover { transform: translateY(-1px); opacity: .92; }
  .ds-btn-brand { background: #cc6699; }
  .ds-btn-teal { background: #0f766e; }
  .ds-btn-amber { background: #d97706; }
  .ds-btn-danger { background: #dc2626; }
  .ds-chip { padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }
  .chip-brand { background: rgba(204,102,153,.15); color: #cc6699; }
  .chip-teal { background: rgba(15,118,110,.15); color: #0f766e; }
  .chip-amber { background: rgba(217,119,6,.15); color: #d97706; }
  .theme-btn { background: transparent; border: 1px solid var(--border); color: var(--text); padding: 7px 12px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; }
</style>

<div id="ds" class="ds-shell">
  <div class="ds-card">
    <div class="ds-head">
      <div>
        <h2 class="ds-title">DevSchool UI Kit (SCSS Compiled)</h2>
        <p class="ds-sub">Powered by @each loops, color.scale(), and hybrid CSS custom properties</p>
      </div>
      <button class="theme-btn" onclick="document.getElementById('ds').classList.toggle('ds-dark')">🌓 Toggle Theme</button>
    </div>

    <div class="ds-row">
      <button class="ds-btn ds-btn-brand" onclick="document.getElementById('status').textContent='Triggered Brand Primary action!'">Brand Primary</button>
      <button class="ds-btn ds-btn-teal" onclick="document.getElementById('status').textContent='Saved changes via Teal action!'">Save Changes</button>
      <button class="ds-btn ds-btn-amber" onclick="document.getElementById('status').textContent='Review Warning action!'">Warning</button>
      <button class="ds-btn ds-btn-danger" onclick="document.getElementById('status').textContent='Confirmed Danger action!'">Delete</button>
    </div>

    <div class="ds-row">
      <span class="ds-chip chip-brand">@use 'sass:color'</span>
      <span class="ds-chip chip-teal">@each $name, $hex</span>
      <span class="ds-chip chip-amber">7-1 Modular CSS</span>
    </div>

    <p id="status" style="margin:0; font-size:13px; color:var(--muted);">Click any variant button above to test state feedback.</p>
  </div>
</div>
\`\`\`

[[tip]]
**Congrats on completing the Sass / SCSS track!** You now have the module structure, mixin craft, loop automation, and CSS-variable theming skills used in real production design systems.
[[/tip]]

## Capstone Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'এই ডিজাইন সিস্টেমে আমরা প্রতিটি কালারের জন্য হালকা ব্যাকগ্রাউন্ডের চিপ (`.ds-chip-*`) কীভাবে স্বয়ংক্রিয়ভাবে বানিয়েছি?',
        questionEn: 'How did the capstone generate matching translucent chip backgrounds automatically from `$palette`?',
        explanationBn: '`@each $name, $hex in tokens.$palette` লুপের ভেতরে `color.change($hex, $alpha: 0.14)` ব্যবহার করে প্রতিটি রঙের হালকা চিপ তৈরি করা হয়েছে৷',
        explanationEn: 'Inside an `@each` loop over `tokens.$palette`, `color.change($hex, $alpha: 0.14)` generated each chip background automatically.',
        options: [
          { textBn: '`@each` লুপে `color.change($hex, $alpha: 0.14)` ব্যবহার করে', textEn: 'Using `color.change($hex, $alpha: 0.14)` inside an `@each` loop', isCorrect: true },
          { textBn: 'প্রতিটি ক্লাসে `!important` এবং `@import` লিখে', textEn: 'Adding `!important` and `@import` inside every chip', isCorrect: false },
          { textBn: 'শুধু `@extend %chip` দিয়ে অটো-আলফা তৈরি করে', textEn: 'Using `@extend` to compute alpha transparency', isCorrect: false },
          { textBn: 'জাভাস্ক্রিপ্ট `alert()` চালিয়ে', textEn: 'Calling browser `alert()` on load', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'থিম সুইচার বা ডার্ক মোড রানটাইমে কাজ করার জন্য Sass `$var`-এর পাশাপাশি কী ব্যবহার করা হয়েছে?',
        questionEn: 'Why were CSS custom properties (`--bg`, `--surface`) paired with Sass in this design system?',
        explanationBn: 'Sass ভেরিয়েবল বিল্ড-টাইমে স্থির মান হয়ে যায়, তাই ব্রাউজারে ক্লাস টগল করে সাথে সাথে লাইট/ডার্ক থিম বদলাতে CSS ভেরিয়েবল ব্যবহার করা হয়৷',
        explanationEn: 'Because Sass variables compile to static values at build time, runtime CSS custom properties allow instant light/dark toggling in the browser.',
        options: [
          { textBn: 'রানটাইমে লাইট/ডার্ক থিম তাৎক্ষণিক বদলানোর জন্য CSS Custom Properties (`--bg`, `--surface`)', textEn: 'CSS Custom Properties (`--bg`, `--surface`) so dark mode switches instantly in the browser', isCorrect: true },
          { textBn: 'কারণ Sass `--surface` ছাড়া CSS কম্পাইল করতে পারে না', textEn: 'Because Sass refuses to compile without `--surface`', isCorrect: false },
          { textBn: 'HTML ফাইল ডিলিট করার জন্য', textEn: 'To skip loading HTML styles', isCorrect: false },
          { textBn: 'Dart Sass-এ ডার্ক মোড বিল্ট-ইন নেই', textEn: 'To disable media queries globally', isCorrect: false },
        ],
      },
    ],
  },
]
