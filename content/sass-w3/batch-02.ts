import type { SassChapterDef } from './types'

export const SASS_BATCH_02: SassChapterDef[] = [
  {
    slug: 'partials-use-forward',
    groupKey: 'sass-modular',
    sortOrder: 6,
    titleBn: 'Sass পার্শিয়াল, `@use` ও `@forward`',
    titleEn: 'Sass Partials, @use & @forward',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সব স্টাইল এক বিশাল ২,০০০ লাইনের ফাইলে না রেখে ছোট ছোট অংশে ভাগ করাই প্রফেশনাল পদ্ধতি৷ যেসব Sass ফাইলের নামের শুরুতে আন্ডারস্কোর থাকে (যেমন \`_colors.scss\`), সেগুলোকে **Partial** বলে—কম্পাইলার এগুলোকে আলাদা CSS ফাইল বানায় না, শুধু মূল ফাইলে জুড়ে দেয়৷

## আধুনিক মডিউল সিস্টেম: \`@use\` বনাম পুরোনো \`@import\`

আগে সবাই \`@import\` ব্যবহার করত, কিন্তু তাতে ভেরিয়েবল নাম নিয়ে ঝামেলা হতো এবং একই CSS বারবার ডুপ্লিকেট হতো৷ আধুনিক **Dart Sass** ব্যবহার করে **\`@use\`** ও **\`@forward\`**:

\`\`\`text
// _colors.scss (Partial file)
$brand: #cc6699 !default;
$surface: #ffffff;

// main.scss
@use 'colors'; // আন্ডারস্কোর ও .scss লিখতে হয় না

.hero {
  color: colors.$brand; // নেমস্পেসসহ পরিষ্কার ব্যবহার!
  background: colors.$surface;
}
\`\`\`

## \`@use ... as\` ও \`@forward\` কী কাজ করে?

- **কাস্টম নেমস্পেস:** \`@use 'variables' as v;\` লিখলে সংক্ষেপে \`v.$brand\` লেখা যায় (অথবা \`as *\` দিলে নেমস্পেস লাগে না)৷
- **কনফিগারেশন (\`with\`):** \`@use 'theme' with ($brand: #0f766e);\` দিয়ে \`!default\` ভেরিয়েবল ওভাররাইট করা যায়৷
- **\`@forward\` (Barrel ফাইল):** একাধিক পার্শিয়ালকে একটা \`_index.scss\` ফাইল দিয়ে একসাথে এক্সপোর্ট করতে \`@forward 'colors'; @forward 'spacing';\` ব্যবহার হয়৷

[[warn]]
নতুন প্রোজেক্টে **\`@import\` ব্যবহার বন্ধ করো**৷ Dart Sass-এর সাম্প্রতিক ভার্সনে \`@import\` deprecated warning দেয় এবং ভবিষ্যতে পুরোপুরি সরিয়ে ফেলা হবে৷
[[/warn]]

## TryIt: মডিউলার কম্পাইল্ড স্টাইল প্রিভিউ

নিচের প্রিভিউতে দেখো কীভাবে \`colors\` ও \`buttons\` মডিউল একসাথে একটি পরিচ্ছন্ন UI ব্যানারে কম্পাইল হয়:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .module-box {
    max-width: 520px; margin: 0 auto; background: #fff; padding: 20px;
    border-radius: 10px; border-left: 5px solid #0f766e; box-shadow: 0 4px 12px rgba(0,0,0,.06);
  }
  .tag { display: inline-block; background: #ccfbf1; color: #115e59; padding: 3px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; }
  h3 { margin: 10px 0 6px; color: #0f172a; }
  p { margin: 0; font-size: 14px; color: #475569; }
</style>

<div class="module-box">
  <span class="tag">@use 'tokens' as t;</span>
  <h3>Modular SCSS Bundles Cleanly</h3>
  <p>অনেকগুলো <code>_partial.scss</code> ফাইল কম্পাইল হয়ে ব্রাউজারে একটিই ছোট CSS ফাইল যায়৷</p>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Shoving 2,000 lines of styles into a single \`style.scss\` quickly turns maintenance into guesswork. **Partials** let you split tokens, typography, buttons, and layouts into focused files named with a leading underscore—like \`_colors.scss\`—so Sass compiles them only into your main entry bundle rather than emitting dozens of stray CSS files.

## Replacing \`@import\` with \`@use\` and \`@forward\`

Legacy \`@import\` dumped every variable into one global soup and duplicated CSS rules if two files imported the same dependency. Modern Dart Sass solves this with namespaced modules:

\`\`\`text
// _colors.scss (partial—never compiled standalone)
$brand: #cc6699 !default;
$surface: #ffffff;

// main.scss
@use 'colors';

.hero {
  color: colors.$brand; // Clear, collision-free namespace
  background: colors.$surface;
}
\`\`\`

## Shortcuts, Overrides & Barrel Files

- **Shorter alias:** \`@use 'colors' as c;\` lets you write \`c.$brand\`.
- **Override \`!default\`:** \`@use 'colors' with ($brand: #0f766e);\` customizes a library cleanly at load time.
- **Re-export via \`@forward\`:** Create a \`tokens/_index.scss\` barrel file with \`@forward 'colors'; @forward 'spacing';\` so components only need one \`@use 'tokens';\`.

[[warn]]
Stop using \`@import\` in new stylesheets. Dart Sass emits deprecation warnings for \`@import\` and is phasing it out in favor of \`@use\` and \`@forward\`.
[[/warn]]

## TryIt: Compiled Partial Bundle Preview

Run the sandbox below to see the single-CSS result of combining modular color and layout partials:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .module-box {
    max-width: 520px; margin: 0 auto; background: #fff; padding: 20px;
    border-radius: 10px; border-left: 5px solid #0f766e; box-shadow: 0 4px 12px rgba(0,0,0,.06);
  }
  .tag { display: inline-block; background: #ccfbf1; color: #115e59; padding: 3px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; }
  h3 { margin: 10px 0 6px; color: #0f172a; }
  p { margin: 0; font-size: 14px; color: #475569; }
</style>

<div class="module-box">
  <span class="tag">@use 'tokens' as t;</span>
  <h3>Modular SCSS Bundles Cleanly</h3>
  <p>Ten organized partials compile down into a single HTTP-friendly stylesheet for the browser.</p>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Sass পার্শিয়াল ফাইলের নামের শুরুতে আন্ডারস্কোর (`_buttons.scss`) কেন দেওয়া হয়?',
        questionEn: 'Why do Sass partial filenames start with an underscore (e.g., `_buttons.scss`)?',
        explanationBn: 'আন্ডারস্কোর কম্পাইলারকে জানায় যে ফাইলটি একা আলাদা `.css` ফাইল হিসেবে কম্পাইল হবে না, বরং মূল ফাইলে `@use` করা হবে৷',
        explanationEn: 'A leading underscore tells Sass not to compile that file into a standalone CSS file, treating it as a module for `@use` instead.',
        options: [
          { textBn: 'যাতে কম্পাইলার ফাইলটি থেকে আলাদা `.css` ফাইল না বানায়', textEn: 'So Sass knows not to compile it into its own standalone `.css` file', isCorrect: true },
          { textBn: 'এটি ফাইলটিকে প্রাইভেট পাসওয়ার্ড দিয়ে লক করে', textEn: 'It encrypts the stylesheet with a password', isCorrect: false },
          { textBn: 'ফাইলটি যেন শুধু ইন্টারনেট এক্সপ্লোরারে চলে', textEn: 'It targets legacy browsers only', isCorrect: false },
          { textBn: 'আন্ডারস্কোর ছাড়া কোনো ভেরিয়েবল কাজ করে না', textEn: 'Variables throw errors in files without underscores', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`@use \'tokens\';` লেখার পর `_tokens.scss`-এর `$space` ভেরিয়েবলটি ব্যবহার করার ডিফল্ট নিয়ম কী?',
        questionEn: 'After writing `@use \'tokens\';`, how do you reference `$space` from `_tokens.scss` by default?',
        explanationBn: '`@use` ফাইলটির নাম অনুযায়ী একটি নেমস্পেস তৈরি করে, তাই `tokens.$space` লিখে অ্যাক্সেস করতে হয়৷',
        explanationEn: '`@use` attaches the filename as a namespace by default, so you reference `tokens.$space`.',
        options: [
          { textBn: '`tokens.$space`', textEn: '`tokens.$space`', isCorrect: true },
          { textBn: '`$tokens.space`', textEn: '`$tokens.space`', isCorrect: false },
          { textBn: '`import.$space`', textEn: '`import.$space`', isCorrect: false },
          { textBn: '`@space`', textEn: '`@space`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'mixins-include',
    groupKey: 'sass-modular',
    sortOrder: 7,
    titleBn: 'Sass `@mixin` ও `@include`',
    titleEn: 'Sass @mixin & @include',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `যদি দেখো প্রতিটি কার্ডে, মডালে আর বাটনে একই **Flexbox centering** বা **Responsive Media Query** বারবার লিখতে হচ্ছে, তাহলে বুঝবে এখন একটা **\`@mixin\`** বানানোর সময়! মিক্সইন অনেকটা স্টাইলের ফাংশন—প্যারামিটার পাঠালেই দরকারি CSS নিয়মগুলো বসিয়ে দেয়৷

## প্যারামিটার ও ডিফল্ট ভ্যালুসহ \`@mixin\`

\`\`\`text
@mixin flex-center($gap: 12px, $direction: row) {
  display: flex;
  flex-direction: $direction;
  align-items: center;
  justify-content: center;
  gap: $gap;
}

.toolbar {
  @include flex-center(16px);
}

.hero-stack {
  @include flex-center($direction: column); // নাম ধরে প্যারামিটার পাস
}
\`\`\`

## \`@content\` দিয়ে রেসপন্সিভ মিডিয়া-কোয়েরি মিক্সইন

মিক্সইনের ভেতরে **\`@content\`** রাখলে কল করার সময় পুরো একটি CSS ব্লক পাস করা যায়:

\`\`\`text
@mixin on-tablet {
  @media (min-width: 768px) {
    @content;
  }
}

.grid {
  grid-template-columns: 1fr;
  @include on-tablet {
    grid-template-columns: repeat(3, 1fr);
  }
}
\`\`\`

[[tip]]
দুটি আলাদা \`@include\`-এর প্যারামিটার যখন ভিন্ন হয় (যেমন একটি বাটন নীল, আরেকটি লাল), তখন মিক্সইনই সেরা৷ কিন্তু দুটি ক্লাস যদি **একদম হুবহু একই** CSS শেয়ার করে, তখন \`@extend\` ব্যবহার করলে কম্পাইল্ড CSS ছোট থাকে৷
[[/tip]]

## TryIt: মিক্সইন-চালিত অ্যাকশন বার প্রিভিউ

নিচের স্যান্ডবক্সে \`.toolbar\`-এর \`gap\` পরিবর্তন করে **Run** চাপো:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .toolbar {
    display: flex; align-items: center; justify-content: center; gap: 14px; flex-wrap: wrap;
    background: #fff; padding: 18px; border-radius: 12px; border: 1px solid #e2e8f0;
  }
  .pill { padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 700; border: none; cursor: pointer; }
  .p-main { background: #cc6699; color: #fff; }
  .p-alt { background: #e2e8f0; color: #0f172a; }
</style>

<div class="toolbar">
  <button class="pill p-main">@include flex-center(14px)</button>
  <button class="pill p-alt">Button Two</button>
  <button class="pill p-alt">Button Three</button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If you keep rewriting the same five Flexbox lines or media query wrappers across half your components, it is time for a **\`@mixin\`**. A mixin bundles reusable CSS declarations—and even accepts arguments with default values—so you can drop them anywhere with **\`@include\`**.

## Mixins with Arguments & Defaults

\`\`\`text
@mixin flex-center($gap: 12px, $direction: row) {
  display: flex;
  flex-direction: $direction;
  align-items: center;
  justify-content: center;
  gap: $gap;
}

.toolbar {
  @include flex-center(16px);
}

.hero-stack {
  @include flex-center($direction: column); // Named argument
}
\`\`\`

## Passing Style Blocks via \`@content\`

Adding **\`@content\`** inside a mixin turns it into a clean wrapper for responsive breakpoints or dark-mode selectors:

\`\`\`text
@mixin on-tablet {
  @media (min-width: 768px) {
    @content;
  }
}

.grid {
  grid-template-columns: 1fr;
  @include on-tablet {
    grid-template-columns: repeat(3, 1fr);
  }
}
\`\`\`

[[tip]]
Reach for \`@mixin\` whenever styles change based on parameters (like button colors or breakpoints). When multiple selectors share 100% identical static CSS with zero arguments, check \`@extend\` instead.
[[/tip]]

## TryIt: Flex Mixin Preview

Modify the \`gap\` or \`justify-content\` on \`.toolbar\` below and run the sandbox:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .toolbar {
    display: flex; align-items: center; justify-content: center; gap: 14px; flex-wrap: wrap;
    background: #fff; padding: 18px; border-radius: 12px; border: 1px solid #e2e8f0;
  }
  .pill { padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 700; border: none; cursor: pointer; }
  .p-main { background: #cc6699; color: #fff; }
  .p-alt { background: #e2e8f0; color: #0f172a; }
</style>

<div class="toolbar">
  <button class="pill p-main">@include flex-center(14px)</button>
  <button class="pill p-alt">Button Two</button>
  <button class="pill p-alt">Button Three</button>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আগে থেকে তৈরি করা কোনো `@mixin` ব্যবহার করতে কোন ডিরেক্টিভ লিখতে হয়?',
        questionEn: 'Which directive applies a previously defined `@mixin` inside a CSS selector?',
        explanationBn: '`@mixin` দিয়ে তৈরি করা হয় এবং `@include mixin-name;` লিখে যেকোনো সেলেক্টরে প্রয়োগ করা হয়৷',
        explanationEn: 'You define reusable styles with `@mixin` and insert them wherever needed using `@include`.',
        options: [
          { textBn: '`@include`', textEn: '`@include`', isCorrect: true },
          { textBn: '`@import`', textEn: '`@import`', isCorrect: false },
          { textBn: '`@return`', textEn: '`@return`', isCorrect: false },
          { textBn: '`@use`', textEn: '`@use`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`@mixin` ব্লকের ভেতরে `@content` লেখার সুবিধা কী?',
        questionEn: 'What does `@content` allow inside a Sass `@mixin`?',
        explanationBn: '`@content` দিলে মিক্সইনটি `@include` করার সময় ভেতরে পাঠিয়ে দেওয়া পুরো CSS ব্লকটি গ্রহণ করে (যেমন মিডিয়া কুয়েরির ভেতর)৷',
        explanationEn: '`@content` injects an entire block of CSS passed inside `@include my-mixin { ... }`, making media-query wrappers super clean.',
        options: [
          { textBn: '`@include` করার সময় পাস করা সম্পূর্ণ CSS ব্লক গ্রহণ করা', textEn: 'Accepting an arbitrary block of CSS passed to `@include`', isCorrect: true },
          { textBn: 'অটোমেটিক HTML টেক্সট জেনারেট করা', textEn: 'Generating HTML paragraphs inside CSS', isCorrect: false },
          { textBn: 'মিক্সইনটিকে প্রাইভেট করে ফেলা', textEn: 'Hiding the mixin from other files', isCorrect: false },
          { textBn: 'CSS কোডকে মিনিফাই করা', textEn: 'Minifying JavaScript bundles', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'extend-inheritance',
    groupKey: 'sass-modular',
    sortOrder: 8,
    titleBn: 'Sass `@extend` ও প্লেসহোল্ডার (`%placeholder`)',
    titleEn: 'Sass @extend & Placeholder Selectors (%)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার সাইটে তিনটি অ্যালার্ট বক্স আছে—\`Success\`, \`Warning\`, আর \`Error\`৷ তিনটির প্যাডিং, ফন্ট আর বর্ডার-রেডিয়াস একদম এক, শুধু রঙটা আলাদা৷ প্রতিটিতে একই CSS কোড কপি না করে **\`@extend\`** আর **\`%\` প্লেসহোল্ডার** ব্যবহার করলে Sass সব সেলেক্টরকে এক গ্রুপে কমা দিয়ে জুড়ে দেয়!

## প্লেসহোল্ডার সেলেক্টর (\`%alert-base\`) ব্যবহার

নামের শুরুতে \`%\` দিলে Sass সেটিকে সরাসরি CSS-এ ছাপে না—শুধু যখন কেউ \`@extend\` করে, তখনই সেলেক্টর লিস্টে যোগ হয়:

\`\`\`text
%alert-base {
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 600;
  border-left: 4px solid;
}

.alert-success {
  @extend %alert-base;
  background: #dcfce7;
  border-color: #16a34a;
}

.alert-danger {
  @extend %alert-base;
  background: #fee2e2;
  border-color: #dc2626;
}
\`\`\`

কম্পাইল হয়ে যে পরিচ্ছন্ন CSS তৈরি হয়:

\`\`\`text
.alert-success, .alert-danger {
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 600;
  border-left: 4px solid;
}
\`\`\`

## \`@extend\` বনাম \`@mixin\` — কোনটা কখন?

| বৈশিষ্ট্য | \`@extend %placeholder\` | \`@mixin\` |
|---|---|---|
| প্যারামিটার নেয়? | না | হ্যাঁ (\`$color\`, \`$gap\`) |
| কম্পাইল্ড CSS কেমন হয়? | সেলেক্টর কমা দিয়ে গ্রুপ করে (ছোট ফাইল) | প্রতিবার কোড কপি করে (তবু gzip ভালো কাজ করে) |
| মিডিয়া কুয়েরির ভেতরে কাজ | ভেতরের সেলেক্টর বাইরেরটাকে \`@extend\` করতে পারে না | নির্বিঘ্নে কাজ করে |

[[warn]]
কখনোই **\`@media\` ব্লকের ভেতর থেকে** বাইরের কোনো \`%placeholder\` বা ক্লাসকে \`@extend\` করতে যেয়ো না—Sass সাথে সাথে কম্পাইল এরর দেবে! মিডিয়া কুয়েরির ভেতরে সব সময় \`@mixin\` ব্যবহার করবে৷
[[/warn]]

## TryIt: কমা-গ্রুপড অ্যালার্ট প্রিভিউ

নিচের স্যান্ডবক্সে দেখো \`%alert-base\` থেকে তৈরি দুটি অ্যালার্ট বক্স:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; display: grid; gap: 10px; max-width: 480px; margin-inline: auto; }
  .alert-success, .alert-danger {
    padding: 12px 16px; border-radius: 8px; font-weight: 600; border-left: 4px solid; font-size: 14px;
  }
  .alert-success { background: #dcfce7; border-color: #16a34a; color: #166534; }
  .alert-danger { background: #fee2e2; border-color: #dc2626; color: #991b1b; }
</style>

<div class="alert-success">সেভ সম্পন্ন! একই বেস স্টাইল একসাথে গ্রুপ হয়েছে৷</div>
<div class="alert-danger">সাবধান! @media-র ভেতর থেকে বাইরের ক্লাস @extend করা যায় না৷</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Imagine building \`Success\`, \`Warning\`, and \`Error\` alert banners that share identical padding, font weight, and border radius, differing only in color. Rather than duplicating base declarations three times, **\`@extend\`** paired with a silent **\`%placeholder\` selector** groups all matching selectors into one comma-separated CSS rule.

## Silent Placeholders (\`%alert-base\`)

A selector starting with \`%\` never outputs CSS on its own—only classes that \`@extend\` it show up in the compiled stylesheet:

\`\`\`text
%alert-base {
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 600;
  border-left: 4px solid;
}

.alert-success {
  @extend %alert-base;
  background: #dcfce7;
  border-color: #16a34a;
}

.alert-danger {
  @extend %alert-base;
  background: #fee2e2;
  border-color: #dc2626;
}
\`\`\`

That compiles cleanly into grouped CSS:

\`\`\`text
.alert-success, .alert-danger {
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 600;
  border-left: 4px solid;
}
\`\`\`

## Choosing Between \`@extend\` and \`@mixin\`

| Aspect | \`@extend %placeholder\` | \`@mixin\` |
|---|---|---|
| Accepts arguments? | No | Yes (\`$color\`, \`$size\`) |
| Compiled CSS output | Comma-groups selectors together | Repeats declarations per call |
| Inside \`@media\` queries | Cannot extend outer selectors | Works anywhere |

[[warn]]
You **cannot \`@extend\` an outer class or \`%placeholder\` from inside a \`@media\` block**—Dart Sass refuses to compile it because selector grouping cannot cross media boundaries. Use a \`@mixin\` inside responsive blocks instead.
[[/warn]]

## TryIt: Grouped Alert Banners Preview

Inspect the shared selector rule in \`<style>\` below and add a third \`.alert-info\` variant:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; display: grid; gap: 10px; max-width: 480px; margin-inline: auto; }
  .alert-success, .alert-danger {
    padding: 12px 16px; border-radius: 8px; font-weight: 600; border-left: 4px solid; font-size: 14px;
  }
  .alert-success { background: #dcfce7; border-color: #16a34a; color: #166534; }
  .alert-danger { background: #fee2e2; border-color: #dc2626; color: #991b1b; }
</style>

<div class="alert-success">Saved cleanly! Shared base declarations stay grouped.</div>
<div class="alert-danger">Careful: never @extend outer rules from inside a @media block.</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`.card-base`-এর বদলে `%card-base` (Placeholder) ব্যবহার করার মূল সুবিধা কী?',
        questionEn: 'What is the main advantage of using `%card-base` instead of `.card-base` when extending?',
        explanationBn: '`%` দিয়ে শুরু হওয়া প্লেসহোল্ডার একা কোনো অব্যবহৃত CSS ক্লাস তৈরি করে না; কেবল `@extend` করলে তবেই সেলেক্টরগুলো আউটপুটে আসে৷',
        explanationEn: 'A `%placeholder` emits zero standalone CSS unless another selector explicitly `@extend`s it.',
        options: [
          { textBn: '`@extend` না করা পর্যন্ত কোনো বাড়তি CSS আউটপুট তৈরি করে না', textEn: 'It prevents unused base class rules from appearing in the compiled CSS', isCorrect: true },
          { textBn: 'এটি প্যারামিটার হিসেবে রঙ পাস করতে পারে', textEn: 'It lets you pass dynamic color parameters', isCorrect: false },
          { textBn: 'HTML-এ `class="%card-base"` লিখে ব্যবহার করা যায়', textEn: 'You can attach `class="%card-base"` directly in HTML', isCorrect: false },
          { textBn: 'এটি ব্রাউজারে জাভাস্ক্রিপ্ট হিসেবে চলে', textEn: 'It executes as JavaScript at runtime', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন পরিস্থিতিতে `@extend` কাজ না করে এরর দেয়?',
        questionEn: 'When will Sass reject an `@extend` rule with a compiler error?',
        explanationBn: 'কোনো `@media` ব্লকের ভেতর থেকে বাইরের সেলেক্টরকে `@extend` করা যায় না৷',
        explanationEn: 'Sass forbids `@extend`ing an outer selector from inside a `@media` query block.',
        options: [
          { textBn: 'যখন `@media` ব্লকের ভেতর থেকে বাইরের সেলেক্টরকে `@extend` করা হয়', textEn: 'When extending an outer selector from inside a `@media` block', isCorrect: true },
          { textBn: 'যখন দুটি ক্লাসে আলাদা রঙ থাকে', textEn: 'When two classes have different background colors', isCorrect: false },
          { textBn: 'যখন `_partial.scss` ফাইল থেকে ব্যবহার করা হয়', textEn: 'When called inside a partial file', isCorrect: false },
          { textBn: 'যখন ফাইলটি `.scss` এক্সটেনশনে সেভ করা হয়', textEn: 'When saved with the `.scss` extension', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'operators-functions',
    groupKey: 'sass-modular',
    sortOrder: 9,
    titleBn: 'Sass অপারেটর ও কাস্টম `@function`',
    titleEn: 'Sass Operators & Custom @function',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অনেক ডিজাইনার Figma-তে মাপ দেন \`px\` এককে (যেমন \`24px\`), আর অ্যাক্সেসিবল ওয়েবে আমাদের দরকার হয় **\`rem\`** (\`1.5rem\`)৷ বারবার ক্যালকুলেটর না খুলে Sass-এ নিজের **\`@function\`** লিখে এক লাইনেই হিসাব করা যায়!

## গাণিতিক অপারেটর ও \`sass:math\`

Sass-এ \`+\`, \`-\`, \`*\` সরাসরি কাজ করে (যেমন \`8px * 2\`)৷ কিন্তু **ভাগের (\`/\`)** ক্ষেত্রে আধুনিক Dart Sass ব্যবহার করে **\`math.div(a, b)\`**, কারণ সাধারণ CSS-এ \`font: 16px/1.5\` লেখার সময়ও \`/\` চিহ্ন থাকে!

\`\`\`text
@use 'sass:math';

@function rem($px, $base: 16px) {
  @return math.div($px, $base) * 1rem;
}

.heading {
  font-size: rem(24px); // আউটপুট: 1.5rem
  margin-bottom: rem(16px); // আউটপুট: 1rem
}
\`\`\`

## \`@mixin\` বনাম \`@function\` — সহজ পার্থক্য

- **\`@mixin\`:** সম্পূর্ণ CSS প্রোপার্টি ও মানের ব্লক জেনারেট করে (\`@include flex-center;\`)৷
- **\`@function\`:** গণনা করে **\`@return\`** দিয়ে শুধু একটি মান ফেরত দেয়—যাতে প্রোপার্টির ভ্যালুর জায়গায় বসাতে পারো (\`font-size: rem(20px);\`)৷

[[note]]
একই ইউনিট যেমন \`10px + 20px\` যোগ করা যায়, কিন্তু \`10px + 2rem\` যোগ করতে গেলে কম্পাইলার এরর দেবে—আলাদা ইউনিটের জন্য CSS-এর নিজস্ব \`calc(10px + 2rem)\` ব্যবহার করবে৷
[[/note]]

## TryIt: টাইপোগ্রাফি \`rem()\` স্কেল প্রিভিউ

নিচের স্যান্ডবক্সে দেখো \`16px\` বেস ধরে \`rem()\` ফাংশন থেকে পাওয়া রেসপন্সিভ ফন্ট স্কেল:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #fff; color: #0f172a; }
  .type-scale { max-width: 520px; margin: 0 auto; padding: 18px; border: 1px solid #e2e8f0; border-radius: 10px; }
  .h-xl { font-size: 1.75rem; margin: 0 0 6px; color: #cc6699; }   /* rem(28px) */
  .h-md { font-size: 1.125rem; margin: 0 0 6px; }                   /* rem(18px) */
  .body-sm { font-size: 0.875rem; color: #475569; margin: 0; }      /* rem(14px) */
</style>

<div class="type-scale">
  <div class="h-xl">Heading: 1.75rem (28px)</div>
  <div class="h-md">Subheading: 1.125rem (18px)</div>
  <p class="body-sm">Body copy: 0.875rem (14px) — ব্রাউজারের জুমের সাথে দারুণভাবে মানিয়ে নেয়!</p>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Designers hand you pixel specs like \`24px\` or \`18px\`, while accessible typography belongs in **\`rem\`**. Instead of punching \`24 / 16\` into a calculator all afternoon, you can write a Sass **\`@function\`** that converts pixel specs automatically at compile time.

## Math Operators & \`math.div()\`

Addition (\`+\`), subtraction (\`-\`), and multiplication (\`*\`) work directly on compatible units. Because plain CSS uses slash (\`/\`) in shorthands like \`font: 16px/1.5\`, modern Dart Sass uses **\`math.div()\`** for division:

\`\`\`text
@use 'sass:math';

@function rem($px, $base: 16px) {
  @return math.div($px, $base) * 1rem;
}

.heading {
  font-size: rem(24px);     // Compiles to 1.5rem
  margin-bottom: rem(16px); // Compiles to 1rem
}
\`\`\`

## \`@mixin\` vs \`@function\` at a Glance

- **\`@mixin\`** outputs one or more full CSS declarations (\`display: flex; gap: 8px;\`) via \`@include\`.
- **\`@function\`** computes and returns a **single value** via \`@return\` for use inside any property value (\`padding: rem(20px);\`).

[[note]]
Sass can add \`10px + 20px\`, but mixing incompatible units like \`10px + 2rem\` throws a compile error because Sass does not know the browser's root font size. For mixed units, let CSS handle it with \`calc(10px + 2rem)\`.
[[/note]]

## TryIt: Computed \`rem()\` Typography Scale

Tweak the \`rem\` font sizes below and run the preview to verify clean proportional scaling:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #fff; color: #0f172a; }
  .type-scale { max-width: 520px; margin: 0 auto; padding: 18px; border: 1px solid #e2e8f0; border-radius: 10px; }
  .h-xl { font-size: 1.75rem; margin: 0 0 6px; color: #cc6699; }   /* rem(28px) */
  .h-md { font-size: 1.125rem; margin: 0 0 6px; }                   /* rem(18px) */
  .body-sm { font-size: 0.875rem; color: #475569; margin: 0; }      /* rem(14px) */
</style>

<div class="type-scale">
  <div class="h-xl">Heading: 1.75rem (28px)</div>
  <div class="h-md">Subheading: 1.125rem (18px)</div>
  <p class="body-sm">Body copy: 0.875rem (14px) — scales automatically with user browser zoom.</p>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক Dart Sass-এ দুটি সংখ্যা ভাগ করার সঠিক ও সুপারিশকৃত উপায় কী?',
        questionEn: 'What is the modern Dart Sass way to divide two numbers cleanly?',
        explanationBn: '`sass:math` মডিউলের `math.div($a, $b)` ফাংশন ব্যবহার করে ভাগ করতে হয়, কারণ সাধারণ `/` CSS শর্টহ্যান্ডেও ব্যবহৃত হয়৷',
        explanationEn: 'Import `sass:math` and call `math.div($a, $b)` so `/` stays reserved for CSS slash-separated values.',
        options: [
          { textBn: '`@use \'sass:math\';` এবং `math.div($a, $b)`', textEn: '`@use \'sass:math\';` with `math.div($a, $b)`', isCorrect: true },
          { textBn: '`divide($a, $b)` গ্লোবাল ফাংশন', textEn: 'Global `divide($a, $b)` without imports', isCorrect: false },
          { textBn: '`$a \\\\ $b` ব্যাকস্ল্যাশ অপারেটর', textEn: 'Backslash operator `$a \\\\ $b`', isCorrect: false },
          { textBn: 'Sass-এ ভাগ করা যায় না', textEn: 'Division is impossible in Sass', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি কাস্টম `@function`-এর ভেতর থেকে মান ফেরত পাঠাতে কোন কীওয়ার্ড ব্যবহার করতে হয়?',
        questionEn: 'Which keyword sends back the computed value from a custom Sass `@function`?',
        explanationBn: '`@function` অবশ্যই `@return` দিয়ে একটি মান (রঙ, সংখ্যা বা মাপ) ফেরত দেয়৷',
        explanationEn: 'Every Sass `@function` must end with `@return` to hand its result back to the CSS property.',
        options: [
          { textBn: '`@output`', textEn: '`@output`', isCorrect: false },
          { textBn: '`@yield`', textEn: '`@yield`', isCorrect: false },
          { textBn: '`@return`', textEn: '`@return`', isCorrect: true },
          { textBn: '`@include`', textEn: '`@include`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'lists-maps',
    groupKey: 'sass-modular',
    sortOrder: 10,
    titleBn: 'Sass লিস্ট (Lists) ও ম্যাপ (Maps)',
    titleEn: 'Sass Lists & Maps',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `তুমি যখন একটা সম্পূর্ণ ডিজাইন সিস্টেম তৈরি করছ—যেখানে ৫টা রঙ, ৪টা ফন্ট সাইজ আর ৫টা স্পেসিং স্কেল থাকবে—তখন ৫০টা আলাদা \`$var\` বানানোর চেয়ে সেগুলোকে **Map** বা **List**-এ সাজিয়ে রাখা অনেক গোছানো৷

## Sass List (মানের তালিকা)

কমা বা স্পেস দিয়ে আলাদা করা একাধিক মানই একটি **List**৷ মনে রাখবে: JavaScript-এর মতো \`0\`-বেসড নয়, **Sass-এ লিস্ট শুরু হয় \`1\` থেকে (1-indexed)**!

\`\`\`text
@use 'sass:list';

$breakpoints: 576px, 768px, 992px, 1200px;
$tablet: list.nth($breakpoints, 2); // 768px (১ থেকে গণনা শুরু!)
\`\`\`

## Sass Map (Key-Value জোড়া)

থিমের রঙ বা z-index স্তর সাজিয়ে রাখার সেরা উপায় হলো **Map** (\`(key: value)\`):

\`\`\`text
@use 'sass:map';

$theme-colors: (
  'primary': #cc6699,
  'success': #16a34a,
  'warning': #d97706,
  'danger': #dc2626,
);

.btn-save {
  background: map.get($theme-colors, 'success');
}
\`\`\`

এমনকি নেস্টেড ম্যাপ থেকে মান আনতে এক লাইনেই \`map.get($tokens, 'colors', 'primary')\` লেখা যায়! নতুন কী যোগ করতে রয়েছে \`map.merge()\`৷

[[tip]]
সাইটের সব \`z-index\` আলাদা জায়গায় ছড়িয়ে না রেখে \`$z-layers: ('base': 1, 'dropdown': 100, 'modal': 500, 'toast': 900);\` ম্যাপে রাখো—কখনোই আর দুটো মেনু একটার ওপর আরেকটা উঠে যাওয়ার বাগ হবে না!
[[/tip]]

## TryIt: z-index ও কালার-টোকেন স্যাম্পল

নিচের প্রিভিউতে ম্যাপ থেকে তৈরি রঙ ও লেয়ার ব্যাজগুলো চালিয়ে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .palette { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; max-width: 520px; margin: 0 auto; }
  .swatch { padding: 14px 10px; border-radius: 10px; color: #fff; font-size: 13px; font-weight: 700; text-align: center; }
</style>

<div class="palette">
  <div class="swatch" style="background:#cc6699">primary</div>
  <div class="swatch" style="background:#16a34a">success</div>
  <div class="swatch" style="background:#d97706">warning</div>
  <div class="swatch" style="background:#dc2626">danger</div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Once your design system grows beyond a couple of colors, declaring thirty loose variables gets messy fast. **Sass Lists and Maps** let you organize related tokens—color palettes, breakpoints, spacing scales, and \`z-index\` layers—into clean, structured collections.

## Sass Lists (1-Indexed Sequences)

Any space- or comma-separated sequence of values forms a **List**. Watch out for one classic gotcha: unlike JavaScript arrays, **Sass lists start at index \`1\`**, not \`0\`.

\`\`\`text
@use 'sass:list';

$breakpoints: 576px, 768px, 992px, 1200px;
$tablet: list.nth($breakpoints, 2); // Returns 768px (1-indexed!)
\`\`\`

## Sass Maps (Key-Value Token Dictionaries)

Maps wrap \`key: value\` pairs inside parentheses, and \`sass:map\` lets you read, check, or merge them safely:

\`\`\`text
@use 'sass:map';

$theme-colors: (
  'primary': #cc6699,
  'success': #16a34a,
  'warning': #d97706,
  'danger': #dc2626,
);

.btn-save {
  background: map.get($theme-colors, 'success');
}
\`\`\`

Deeply nested token maps work cleanly too: \`map.get($tokens, 'colors', 'primary')\`.

[[tip]]
Store every \`z-index\` in a single \`$z-layers\` map (\`'dropdown': 100, 'modal': 500, 'toast': 900\`). You will never accidentally fight over random \`z-index: 99999\` hacks again!
[[/tip]]

## TryIt: Map-Driven Color Swatches

Run this sandbox and add a fifth swatch color to simulate expanding \`$theme-colors\`:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .palette { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; max-width: 520px; margin: 0 auto; }
  .swatch { padding: 14px 10px; border-radius: 10px; color: #fff; font-size: 13px; font-weight: 700; text-align: center; }
</style>

<div class="palette">
  <div class="swatch" style="background:#cc6699">primary</div>
  <div class="swatch" style="background:#16a34a">success</div>
  <div class="swatch" style="background:#d97706">warning</div>
  <div class="swatch" style="background:#dc2626">danger</div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Sass লিস্ট `$sizes: 12px, 16px, 24px;` থেকে `list.nth($sizes, 1)` চালালে কী পাওয়া যাবে?',
        questionEn: 'Given `$sizes: 12px, 16px, 24px;`, what does `list.nth($sizes, 1)` return?',
        explanationBn: 'Sass লিস্ট `1`-ইনডেক্সড (০ থেকে নয়), তাই `1` দিলে প্রথম আইটেম `12px` পাওয়া যায়৷',
        explanationEn: 'Sass lists are 1-indexed, so index `1` returns the very first item (`12px`).',
        options: [
          { textBn: '`12px`', textEn: '`12px`', isCorrect: true },
          { textBn: '`16px`', textEn: '`16px`', isCorrect: false },
          { textBn: '`null`', textEn: '`null`', isCorrect: false },
          { textBn: 'ইনডেক্স এরর দেখাবে', textEn: 'Throws an out-of-bounds error', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি Sass ম্যাপ থেকে কোনো কী-এর মান বের করতে কোন আধুনিক ফাংশন ব্যবহার করা হয়?',
        questionEn: 'Which modern function reads a value by key from a Sass map?',
        explanationBn: '`@use \'sass:map\';` লোড করে `map.get($my-map, \'key\')` ব্যবহার করতে হয়৷',
        explanationEn: 'Load `sass:map` and call `map.get($map, $key)` to retrieve a value cleanly.',
        options: [
          { textBn: '`map.get($map, $key)`', textEn: '`map.get($map, $key)`', isCorrect: true },
          { textBn: '`list.find($map, $key)`', textEn: '`list.find($map, $key)`', isCorrect: false },
          { textBn: '`@extend $key`', textEn: '`@extend $key`', isCorrect: false },
          { textBn: '`math.pick($map, $key)`', textEn: '`math.pick($map, $key)`', isCorrect: false },
        ],
      },
    ],
  },
]
