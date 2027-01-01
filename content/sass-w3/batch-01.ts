import type { SassChapterDef } from './types'

export const SASS_BATCH_01: SassChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'sass-basics',
    sortOrder: 1,
    titleBn: 'Sass / SCSS টিউটোরিয়াল',
    titleEn: 'Sass / SCSS Home',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটা বড় ওয়েবসাইটের CSS ফাইলে একই ব্র্যান্ডের রঙ বা ফন্টের সাইজ ৫০ জায়গায় কপি-পেস্ট করতে কার ভালো লাগে? **Sass (Syntactically Awesome Style Sheets)** ঠিক এই বিরক্তিকর কাজগুলোকে সুপারপাওয়ার দেয় — যেখানে তুমি ভেরিয়েবল, নেস্টিং, মিক্সইন আর লজিক লিখে ক্লিন, মডিউলার স্টাইলশিট বানাতে পারো৷

ব্রাউজার সরাসরি \`.scss\` ফাইল বোঝে না, তাই Sass তোমার লেখা SCSS কোডকে কম্পাইল করে ঝকঝকে স্ট্যান্ডার্ড CSS-এ রূপান্তর করে দেয়৷

## প্রথম ঝলক: SCSS বনাম সাধারণ CSS

একই কার্ড ও বাটনের স্টাইল SCSS-এ কতটা গুছিয়ে লেখা যায় দেখো:

\`\`\`text
// styles.scss
$brand: #cc6699;
$radius: 10px;

.promo-card {
  padding: 24px;
  border-radius: $radius;
  border: 2px solid $brand;

  h2 {
    color: $brand;
    margin-top: 0;
  }

  .cta-btn {
    background: $brand;
    color: #ffffff;
    &:hover { opacity: 0.9; }
  }
}
\`\`\`

## TryIt: লাইভ কম্পাইল্ড আউটপুট প্রিভিউ

নিচের স্যান্ডবক্সে কম্পাইল হওয়া CSS চলছে — রঙ বা প্যাডিং বদলে **Run** চাপো:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #fdf2f8; }
  .promo-card {
    max-width: 520px; margin: 0 auto; background: #fff; padding: 24px;
    border-radius: 12px; border: 2px solid #cc6699; box-shadow: 0 8px 20px rgba(204,102,153,.15);
  }
  .promo-card h2 { color: #be185d; margin: 0 0 8px; }
  .promo-card p { color: #475569; margin: 0 0 16px; line-height: 1.5; }
  .cta-btn {
    background: #cc6699; color: #fff; border: none; padding: 10px 18px;
    border-radius: 8px; font-weight: 700; cursor: pointer;
  }
  .cta-btn:hover { background: #a84878; }
</style>

<div class="promo-card">
  <h2>স্বাগতম Sass / SCSS-এ!</h2>
  <p>একবার ভেরিয়েবল আর মিক্সইন লিখলে পুরো প্রোজেক্টের স্টাইল এক ক্লিকে কন্ট্রোল করা যায়৷</p>
  <button class="cta-btn" onclick="this.textContent='CSS কম্পাইল হয়েছে!'">কোড চালাও</button>
</div>
\`\`\`

## ১৫ অধ্যায়ের কোর্স রোডম্যাপ

| গ্রুপ | কী কী শিখবে |
|---|---|
| ১. Basics & Syntax | \`.scss\` বনাম \`.sass\`, Dart Sass সেটআপ, ভেরিয়েবল ও নেস্টিং (\`&\`) |
| ২. Partials & Logic | \@use / \@forward, \@mixin, \@extend, \@function, লিস্ট ও ম্যাপ |
| ৩. Control Flow & Project | \@if, \@each/\@for লুপ, বিল্ট-ইন মডিউল, ৭-১ আর্কিটেকচার ও ডিজাইন সিস্টেম |

[[note]]
আধুনিক প্রোজেক্টে **Sass** বলতে প্রায় সবাই **SCSS (\`.scss\`)** সিনট্যাক্স ব্যবহার করে, কারণ যেকোনো বৈধ CSS কোডই হুবহু একটি বৈধ SCSS ফাইল৷
[[/note]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Copying and pasting the exact same hex color across forty CSS rules is a recipe for typos and midnight headaches. **Sass (Syntactically Awesome Style Sheets)** upgrades plain CSS with variables, nesting, reusable mixins, functions, and clean module splitting—without giving up a single CSS feature you already know.

Browsers only understand regular CSS, so the Sass compiler transforms your organized \`.scss\` files into clean, browser-ready CSS automatically.

## First Look: Writing Cleaner Styles in SCSS

Here is how variables and parent-selector nesting keep a component card self-contained:

\`\`\`text
// styles.scss
$brand: #cc6699;
$radius: 10px;

.promo-card {
  padding: 24px;
  border-radius: $radius;
  border: 2px solid $brand;

  h2 {
    color: $brand;
    margin-top: 0;
  }

  .cta-btn {
    background: $brand;
    color: #ffffff;
    &:hover { opacity: 0.9; }
  }
}
\`\`\`

## TryIt: Live Compiled Output Preview

Tweak the accent color or button radius below and click **Run** to preview the compiled CSS in action:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #fdf2f8; }
  .promo-card {
    max-width: 520px; margin: 0 auto; background: #fff; padding: 24px;
    border-radius: 12px; border: 2px solid #cc6699; box-shadow: 0 8px 20px rgba(204,102,153,.15);
  }
  .promo-card h2 { color: #be185d; margin: 0 0 8px; }
  .promo-card p { color: #475569; margin: 0 0 16px; line-height: 1.5; }
  .cta-btn {
    background: #cc6699; color: #fff; border: none; padding: 10px 18px;
    border-radius: 8px; font-weight: 700; cursor: pointer;
  }
  .cta-btn:hover { background: #a84878; }
</style>

<div class="promo-card">
  <h2>Welcome to Sass / SCSS</h2>
  <p>Write modular design tokens, mixins, and loops that compile down to rock-solid CSS.</p>
  <button class="cta-btn" onclick="this.textContent='Compiled Successfully!'">Test Button</button>
</div>
\`\`\`

## What You Will Master (15 Chapters)

| Module | Topics Covered |
|---|---|
| 1. Basics & Syntax | \`.scss\` vs \`.sass\`, Dart Sass CLI setup, variables, and \`&\` nesting |
| 2. Modular SCSS & Logic | \@use / \@forward, \@mixin, \%placeholder, \@function, lists, and maps |
| 3. Control Flow & Project | \@if, \@each/\@for loops, built-in sass:* modules, and a Design System Capstone |

[[note]]
Every valid CSS file is already valid **SCSS (\`.scss\`)**—you can adopt Sass one variable or mixin at a time inside any existing stylesheet.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্রাউজার কি সরাসরি `.scss` ফাইল পড়ে ওয়েবপেজ রেন্ডার করতে পারে?',
        questionEn: 'Can web browsers directly parse and apply a raw `.scss` file without compiling it first?',
        explanationBn: 'না৷ ব্রাউজার শুধু স্ট্যান্ডার্ড CSS বোঝে, তাই Sass কম্পাইলার দিয়ে `.scss` ফাইলকে `.css`-এ রূপান্তর করে নিতে হয়৷',
        explanationEn: 'No. Browsers only understand plain CSS, so you always compile `.scss` source files into `.css` output.',
        options: [
          { textBn: 'হ্যাঁ, সব আধুনিক ব্রাউজার নেটিভলি SCSS চালায়', textEn: 'Yes, modern browsers natively execute SCSS', isCorrect: false },
          { textBn: 'না, ব্রাউজারের জন্য SCSS-কে কম্পাইল করে CSS বানাতে হয়', textEn: 'No, SCSS must be compiled into standard CSS first', isCorrect: true },
          { textBn: 'শুধু মোবাইল ব্রাউজারে চলে', textEn: 'Only on mobile browsers', isCorrect: false },
          { textBn: 'শুধু `<!DOCTYPE scss>` দিলে চলে', textEn: 'Only if you add a custom `<scss>` tag', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন উক্তিটি SCSS (`.scss`) ফাইল সম্পর্কে সত্য?',
        questionEn: 'Which statement accurately describes `.scss` syntax?',
        explanationBn: 'SCSS হলো CSS-এর একটি সুপারসেট—অর্থাৎ যেকোনো সাধারণ CSS কোড কোনো পরিবর্তন ছাড়াই SCSS ফাইলে কাজ করে৷',
        explanationEn: 'SCSS is a strict superset of CSS, meaning any valid CSS snippet works inside an `.scss` file without changes.',
        options: [
          { textBn: 'যেকোনো বৈধ CSS কোডই একটি বৈধ SCSS কোড', textEn: 'Every valid CSS stylesheet is also valid SCSS', isCorrect: true },
          { textBn: 'SCSS-এ কোনো সেকেন্ড ব্র্যাকেট `{}` থাকে না', textEn: 'SCSS forbids curly braces `{}` and semicolons', isCorrect: false },
          { textBn: 'SCSS শুধু ব্যাকএন্ড সার্ভারে রান হয়, স্টাইলের জন্য নয়', textEn: 'SCSS runs database queries instead of styling UI', isCorrect: false },
          { textBn: 'SCSS ব্যবহার করলে HTML লেখার দরকার পড়ে না', textEn: 'SCSS replaces HTML completely', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'introduction',
    groupKey: 'sass-basics',
    sortOrder: 2,
    titleBn: 'Sass পরিচিতি: SCSS বনাম Sass এবং কেন শিখবে',
    titleEn: 'Sass Introduction: SCSS vs Indented Syntax',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার কাছে একটা রেস্টুরেন্টের মেনু আছে৷ সাধারণ CSS-এ প্রতিটি পদের পাশে একই ডিসকাউন্ট আর রঙ হাতে লিখতে হয়৷ **Sass** হলো একটা স্মার্ট প্রি-প্রসেসর (CSS Preprocessor), যা তোমার লেখা শর্টকাট, ফাংশন আর ম্যাপগুলোকে প্রসেস করে নিখুঁত CSS বানিয়ে দেয়৷

## \`.scss\` বনাম \`.sass\` — কোন সিনট্যাক্স ব্যবহার করবে?

Sass-এ লেখার দুটি স্টাইল আছে, আর ৯৫% ডেভেলপার ব্যবহার করে **SCSS**:

| বৈশিষ্ট্য | SCSS (\`.scss\`) | Indented Sass (\`.sass\`) |
|---|---|---|
| ব্র্যাকেট ও সেমিকোলন | হ্যাঁ, CSS-এর মতো \`{ }\` ও \`;\` থাকে | না, Python-এর মতো ইন্ডেন্টেশন লাগে |
| সাধারণ CSS কপি-পেস্ট | সাথে সাথে কাজ করে | ম্যানুয়ালি ব্র্যাকেট মুছতে হয় |
| প্রচলন | Bootstrap, Angular, সাপোর্টেড স্ট্যান্ডার্ড | খুব কম প্রোজেক্টে ব্যবহৃত |

\`\`\`text
// ১. SCSS সিনট্যাক্স (প্রস্তাবিত)
$accent: #0f766e;
.badge {
  background: $accent;
  color: #fff;
}

// ২. পুরোনো Indented Sass সিনট্যাক্স
$accent: #0f766e
.badge
  background: $accent
  color: #fff
\`\`\`

## আজকের দিনে CSS Variables থাকার পরও Sass কেন লাগে?

নেটিভ CSS এখন আগের চেয়ে অনেক শক্তিশালী (\`--var\`, নেটিভ নেস্টিং আছে)৷ তবু বড় ডিজাইন সিস্টেম বা Bootstrap-এর মতো ফ্রেমওয়ার্ক এখনো **Dart Sass** ব্যবহার করে তিনটি কারণে:

- **কম্পাইল-টাইম লুপ ও ম্যাপ:** এক লুপেই ৫০টি স্পেসিং বা রঙের ইউটিলিটি ক্লাস তৈরি করা যায় (নেটিভ CSS-এ \`@each\`/\`@for\` লুপ নেই)৷
- **মিক্সইন ও ফাংশন:** একই মিডিয়া-কোয়েরি বা গ্রিড ফর্মুলা প্যারামিটারসহ বারবার ব্যবহার করা যায়৷
- **মডিউলার বান্ডলিং:** ১০টি ছোট \`_partial.scss\` ফাইল কম্পাইল হয়ে ব্রাউজারের জন্য মাত্র ১টি মিনিফাইড \`.css\` ফাইলে পরিণত হয়৷

## TryIt: SCSS বনাম কম্পাইল্ড ইউটিলিটি ব্যাজ

নিচের HTML প্রিভিউতে দেখো একটি SCSS মিক্সইন ও রঙের ম্যাপিং কম্পাইল হয়ে কেমন পরিচ্ছন্ন ব্যাজ দেয়:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .row { display: flex; gap: 10px; flex-wrap: wrap; }
  .chip { padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; }
  .chip-primary { background: #cc6699; color: #fff; }
  .chip-teal { background: #0f766e; color: #fff; }
  .chip-amber { background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; }
</style>

<div class="row">
  <span class="chip chip-primary">SCSS Syntax</span>
  <span class="chip chip-teal">Zero Runtime Cost</span>
  <span class="chip chip-amber">Compiles to Clean CSS</span>
</div>
\`\`\`

[[tip]]
তুমি কি Tailwind বা CSS Variables ব্যবহার করছ? কোনো সমস্যা নেই—অনেক টিমই **CSS Custom Properties (\`--primary\`)** রাখে ডাইনামিক ডার্ক-মোডের জন্য, আর **Sass মিক্সইন ও ম্যাপ** রাখে লেআউট এবং কম্পোনেন্ট আর্কিটেকচারের জন্য৷
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Modern CSS has gained custom properties and native nesting, so why do massive UI libraries and production design systems still ship with **Sass**? Because native CSS cannot run build-time loops, parameter-driven mixins, or map-driven utility generators without shipping zero extra runtime JavaScript.

Sass acts as a **CSS preprocessor**—it reads clean, modular code at build time and outputs lean, browser-ready CSS.

## \`.scss\` vs \`.sass\`: Choosing Your Syntax

Sass supports two file extensions, though **SCSS** dominates modern codebases:

| Feature | SCSS (\`.scss\`) | Indented Sass (\`.sass\`) |
|---|---|---|
| Braces & Semicolons | Uses \`{ }\` and \`;\` just like CSS | Relies strictly on indentation |
| Paste plain CSS | Works immediately | Must strip braces and semicolons |
| Ecosystem Adoption | Standard across Bootstrap & Vite apps | Rare outside legacy Ruby projects |

\`\`\`text
// Recommended: SCSS syntax (.scss)
$accent: #0f766e;
.badge {
  background: $accent;
  color: #fff;
}

// Legacy indented syntax (.sass)
$accent: #0f766e
.badge
  background: $accent
  color: #fff
\`\`\`

## Where Sass Still Shines Today

1. **Build-time loops & maps:** Generate spacing scales (\`mt-1\` through \`mt-5\`) or semantic color tokens automatically.
2. **Parameterized mixins:** Reuse responsive breakpoints or typography scales with arguments and \`@content\` blocks.
3. **Zero browser overhead:** Partials merge into one minified stylesheet, so browsers download clean CSS with zero runtime parsing cost.

## TryIt: Compiled Badge Tokens Preview

Run the sandbox below and add a fourth badge class in \`<style>\` to simulate a Sass-generated token set:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .row { display: flex; gap: 10px; flex-wrap: wrap; }
  .chip { padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; }
  .chip-primary { background: #cc6699; color: #fff; }
  .chip-teal { background: #0f766e; color: #fff; }
  .chip-amber { background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; }
</style>

<div class="row">
  <span class="chip chip-primary">SCSS Syntax</span>
  <span class="chip chip-teal">Zero Runtime Cost</span>
  <span class="chip chip-amber">Compiles to Clean CSS</span>
</div>
\`\`\`

[[tip]]
Many production teams combine both worlds: **Sass mixins and breakpoints** for layout architecture alongside **CSS variables (\`var(--bg)\`)** for instant light/dark theme switching in the browser.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`.scss` এবং `.sass` ফাইলের মধ্যে প্রধান পার্থক্য কী?',
        questionEn: 'What is the main syntax difference between `.scss` and `.sass` files?',
        explanationBn: '`.scss` ফাইলে CSS-এর মতো `{ }` ও `;` থাকে, আর `.sass` ফাইলে ইন্ডেন্টেশন ও নিউলাইন ব্যবহার করা হয়৷',
        explanationEn: '`.scss` uses CSS-style curly braces and semicolons, whereas `.sass` omits them and relies strictly on indentation.',
        options: [
          { textBn: '`.scss` CSS-এর মতো `{ }` ও `;` ব্যবহার করে, `.sass` ইন্ডেন্টেশন ব্যবহার করে', textEn: '`.scss` uses `{ }` and `;`, while `.sass` uses indentation without braces', isCorrect: true },
          { textBn: '`.sass` ফাইল কম্পাইল করার দরকার হয় না', textEn: '`.sass` files never need compilation', isCorrect: false },
          { textBn: '`.scss`-এ ভেরিয়েবল কাজ করে না', textEn: 'Variables do not work inside `.scss`', isCorrect: false },
          { textBn: '`.sass` শুধু ছবি অ্যানিমেট করার জন্য', textEn: '`.sass` is only for SVG animations', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নেটিভ CSS ভেরিয়েবল থাকার পরও বড় প্রোজেক্টে Sass কেন জনপ্রিয়?',
        questionEn: 'Why do large design systems still use Sass alongside native CSS custom properties?',
        explanationBn: 'Sass বিল্ড-টাইমে `@mixin`, `@each`/`@for` লুপ এবং ম্যাপ ব্যবহার করে স্বয়ংক্রিয়ভাবে ক্লিন ইউটিলিটি CSS তৈরি করতে পারে৷',
        explanationEn: 'Sass provides build-time mixins, loops (`@each`/`@for`), and maps to generate utilities with zero runtime cost.',
        options: [
          { textBn: 'কম্পাইল-টাইমে লুপ, মিক্সইন ও ম্যাপ দিয়ে স্বয়ংক্রিয় CSS বানানো যায় বলে', textEn: 'It supports build-time loops, parameterized mixins, and maps', isCorrect: true },
          { textBn: 'কারণ নেটিভ CSS-এ কালার প্রোপার্টি নেই', textEn: 'Because native CSS does not support color properties', isCorrect: false },
          { textBn: 'কারণ Sass ব্রাউজারে জেকুয়েরি ছাড়া চলে না', textEn: 'Because Sass automatically installs jQuery', isCorrect: false },
          { textBn: 'কারণ Sass ফাইল HTML ছাড়া ওপেন করা যায়', textEn: 'Because Sass replaces HTML files completely', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'setup-compilation',
    groupKey: 'sass-basics',
    sortOrder: 3,
    titleBn: 'Sass সেটআপ ও কম্পাইলেশন (Dart Sass)',
    titleEn: 'Sass Setup & Compilation',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Sass শেখার জন্য কোনো ভারী সফটওয়্যার দরকার নেই৷ আধুনিক অফিসিয়াল কম্পাইলার **Dart Sass** মাত্র একটি \`npm\` কমান্ডেই ইনস্টল হয়—আর Vite বা Next.js প্রোজেক্টেও একই প্যাকেজ কাজ করে৷

## টার্মিনালে Dart Sass ইনস্টল ও চালানো

প্রোজেক্ট ফোল্ডারে নিচের কমান্ডগুলো চালাও:

\`\`\`text
# ১. ডেভ ডিপেন্ডেন্সি হিসেবে Dart Sass ইনস্টল করো
npm install -D sass

# ২. একটি ফাইল একবার কম্পাইল করো
npx sass src/scss/main.scss public/css/main.css

# ৩. সেভ করলেই অটো-কম্পাইল (Watch Mode)
npx sass --watch src/scss:public/css
\`\`\`

## প্রোডাকশনের জন্য মিনিফাই ও সোর্স ম্যাপ

ডেভেলপমেন্টের সময় Browser DevTools-এ দেখার জন্য **Source Map** লাগে, কিন্তু লাইভ সার্ভারে ফাইল ছোট রাখতে হয়:

| ফ্ল্যাগ | কাজ | কখন ব্যবহার করবে |
|---|---|---|
| \`--watch\` | ফাইল সেভ করলেই আবার কম্পাইল করে | ডেভেলপমেন্টের সময় |
| \`--style=compressed\` | অপ্রয়োজনীয় স্পেস ও কমেন্ট মুছে ফাইল ছোট করে | প্রোডাকশন বিল্ডে |
| \`--no-source-map\` | আলাদা \`.css.map\` ফাইল বানায় না | প্রোডাকশন ডিপ্লয়মেন্টে |

\`\`\`text
# package.json-এ সুন্দর স্ক্রিপ্ট সেট করো
{
  "scripts": {
    "sass:dev": "sass --watch scss/main.scss css/main.css",
    "sass:build": "sass scss/main.scss css/main.css --style=compressed --no-source-map"
  }
}
\`\`\`

[[warn]]
অনেক পুরোনো ব্লগে **LibSass** বা \`node-sass\` ইনস্টল করতে বলা থাকে৷ ওগুলো বহু আগেই **deprecated**—ওখানে আধুনিক \`@use\` বা \`@forward\` কাজ করে না৷ সব সময় অফিশিয়াল **\`sass\` (Dart Sass)** প্যাকেজ ব্যবহার করবে!
[[/warn]]

## TryIt: Source Map ও Compressed আউটপুট বুঝে নাও

HTML পেজে শেষ পর্যন্ত লিংক হবে কম্পাইল হওয়া \`.css\` ফাইলটিই—নিচের মিনি-ইন্টারঅ্যাক্টিভ প্রিভিউটি চালিয়ে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
  .terminal { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 16px; max-width: 560px; margin: 0 auto; }
  .cmd { font-family: ui-monospace, monospace; color: #38bdf8; font-size: 13px; margin-bottom: 10px; }
  .out { font-family: ui-monospace, monospace; background: #020617; padding: 12px; border-radius: 6px; font-size: 12.5px; color: #86efac; white-space: pre-wrap; }
  button { margin-top: 10px; background: #cc6699; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; font-weight: 700; cursor: pointer; }
</style>

<div class="terminal">
  <div class="cmd">$ npx sass scss/app.scss css/app.css --style=compressed</div>
  <div id="log" class="out">Expanded CSS:\n.card {\n  padding: 16px;\n  color: #cc6699;\n}</div>
  <button onclick="document.getElementById('log').textContent='Compressed CSS (Minified):\\n.card{padding:16px;color:#c69}'">Minified আউটপুট দেখো</button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `You do not need heavy IDE plugins or legacy Ruby gems to compile Sass anymore. The official **Dart Sass** compiler installs in seconds via npm and plugs cleanly into standalone HTML projects, Vite, or Next.js.

## Installing & Running Dart Sass

Run these commands inside your project directory:

\`\`\`text
# 1. Install the official Dart Sass compiler
npm install -D sass

# 2. One-off compile from SCSS to CSS
npx sass src/scss/main.scss public/css/main.css

# 3. Auto-compile every time you hit Save
npx sass --watch src/scss:public/css
\`\`\`

## Production Flags & npm Scripts

Keeping separate dev and build scripts in \`package.json\` makes compilation effortless for the whole team:

| Flag | Purpose | When to Use |
|---|---|---|
| \`--watch\` | Recompiles automatically on file change | Local development |
| \`--style=compressed\` | Minifies CSS and strips comments | Production builds |
| \`--no-source-map\` | Skips generating \`.css.map\` files | Clean production deploys |

\`\`\`text
// package.json scripts
{
  "scripts": {
    "sass:dev": "sass --watch scss/main.scss css/main.css",
    "sass:build": "sass scss/main.scss css/main.css --style=compressed --no-source-map"
  }
}
\`\`\`

[[warn]]
Skip old tutorials telling you to install \`node-sass\` or LibSass. Both are deprecated and lack modern module syntax (\`@use\`, \`@forward\`, \`sass:math\`). Always install the official **\`sass\`** npm package.
[[/warn]]

## TryIt: Compare Expanded vs Compressed CSS Output

Click the toggle button inside this sandbox to see how \`--style=compressed\` trims whitespace and shortens hex codes automatically:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
  .terminal { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 16px; max-width: 560px; margin: 0 auto; }
  .cmd { font-family: ui-monospace, monospace; color: #38bdf8; font-size: 13px; margin-bottom: 10px; }
  .out { font-family: ui-monospace, monospace; background: #020617; padding: 12px; border-radius: 6px; font-size: 12.5px; color: #86efac; white-space: pre-wrap; }
  button { margin-top: 10px; background: #cc6699; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; font-weight: 700; cursor: pointer; }
</style>

<div class="terminal">
  <div class="cmd">$ npx sass scss/app.scss css/app.css --style=compressed</div>
  <div id="log" class="out">Expanded CSS:\n.card {\n  padding: 16px;\n  color: #cc6699;\n}</div>
  <button onclick="document.getElementById('log').textContent='Compressed CSS (Minified):\\n.card{padding:16px;color:#c69}'">Preview Compressed Output</button>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন npm প্যাকেজটি বর্তমানে Sass-এর অফিশিয়াল ও আধুনিক কম্পাইলার?',
        questionEn: 'Which npm package provides the modern, officially maintained Sass compiler?',
        explanationBn: '`sass` (Dart Sass) হলো অফিশিয়াল কম্পাইলার৷ পুরোনো `node-sass` ও LibSass এখন আর মেইনটেইন করা হয় না৷',
        explanationEn: 'The `sass` package (Dart Sass) is the official compiler; `node-sass` and LibSass are deprecated.',
        options: [
          { textBn: '`node-sass`', textEn: '`node-sass`', isCorrect: false },
          { textBn: '`sass` (Dart Sass)', textEn: '`sass` (Dart Sass)', isCorrect: true },
          { textBn: '`libsass-legacy`', textEn: '`libsass-legacy`', isCorrect: false },
          { textBn: '`ruby-sass-cli`', textEn: '`ruby-sass-cli`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রোডাকশনে CSS ফাইল মিনিফাই করে সাইজ ছোট করতে কোন CLI ফ্ল্যাগ দেওয়া হয়?',
        questionEn: 'Which CLI flag minifies the compiled CSS output for production?',
        explanationBn: '`--style=compressed` ফ্ল্যাগ বাড়তি স্পেস, নিউলাইন ও কমেন্ট বাদ দিয়ে মিনিফাইড CSS তৈরি করে৷',
        explanationEn: '`--style=compressed` strips whitespace, comments, and unnecessary characters to produce compact production CSS.',
        options: [
          { textBn: '`--watch`', textEn: '`--watch`', isCorrect: false },
          { textBn: '`--style=compressed`', textEn: '`--style=compressed`', isCorrect: true },
          { textBn: '`--source-map`', textEn: '`--source-map`', isCorrect: false },
          { textBn: '`--indent=2`', textEn: '`--indent=2`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'variables-scope',
    groupKey: 'sass-basics',
    sortOrder: 4,
    titleBn: 'Sass ভেরিয়েবল, `!default` ও স্কোপ (Scope)',
    titleEn: 'Sass Variables, !default & Scope',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `CSS-এ রঙ, ফন্ট বা বর্ডার-রেডিয়াস বারবার না লিখে একটা নাম দিয়ে সংরক্ষণ করাই **Sass Variable**-এর কাজ৷ Sass-এ প্রতিটি ভেরিয়েবলের সামনে ডলার চিহ্ন (\`$\`) বসে৷

## ভেরিয়েবল ডিক্লেয়ার ও ব্যবহার

\`\`\`text
$primary-color: #2563eb;
$font-stack: 'Inter', system-ui, sans-serif;
$card-padding: 20px;

body {
  font-family: $font-stack;
}

.btn-primary {
  background-color: $primary-color;
  padding: $card-padding;
}
\`\`\`

## লোকাল বনাম গ্লোবাল স্কোপ ও \`!default\`

কোনো সেলেক্টরের **বাইরে** লেখা ভেরিয়েবল সব জায়গায় পাওয়া যায় (Global), আর \`{ ... }\`-এর **ভেতরে** লেখা ভেরিয়েবল শুধু ওই ব্লকেই সীমাবদ্ধ থাকে (Local)৷

- **\`!default\` ফ্ল্যাগ:** ভেরিয়েবলের মান আগে থেকে সেট করা না থাকলেই কেবল এই মানটা ধরবে—লাইব্রেরি বা থিম কনফিগার করার সময় এটি দারুণ কাজে লাগে৷
- **হাইফেন ও আন্ডারস্কোর:** Sass-এ \`$font-size\` এবং \`$font_size\` একই ভেরিয়েবল বোঝায়! তবে পুরো টিমে একটাই (যেমন \`kebab-case\`) মেনে চলা ভালো৷

\`\`\`text
$btn-bg: #2563eb !default; // আগে না থাকলে #2563eb ধরবে

.alert {
  $local-color: #dc2626; // শুধু .alert ব্লকে কাজ করবে
  border-left: 4px solid $local-color;
}
\`\`\`

[[important]]
**Sass ভেরিয়েবল (\`$var\`) বনাম CSS ভেরিয়েবল (\`--var\`):** Sass ভেরিয়েবল কম্পাইল হওয়ার সময়ই স্থির মান হয়ে যায়, তাই JavaScript দিয়ে রানটাইমে বদলানো যায় না৷ ডার্ক মোড বা লাইভ থিম বদলের জন্য CSS \`--var\` ব্যবহার করবে!
[[/important]]

## TryIt: ডিজাইন টোকেন কার্ড প্রিভিউ

নিচের HTML/CSS স্যান্ডবক্সে ব্র্যান্ডের রঙ বা বর্ডার-রেডিয়াস বদলে **Run** চাপো:

\`\`\`html
<style>
  :root { --brand: #2563eb; --radius: 12px; }
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f1f5f9; }
  .token-card {
    max-width: 440px; margin: 0 auto; background: #fff; padding: 20px;
    border-radius: var(--radius); border-top: 5px solid var(--brand);
    box-shadow: 0 4px 14px rgba(15,23,42,.08);
  }
  .token-card h3 { margin: 0 0 6px; color: var(--brand); }
  .token-btn {
    margin-top: 12px; background: var(--brand); color: #fff; border: none;
    padding: 8px 16px; border-radius: calc(var(--radius) / 2); font-weight: 600; cursor: pointer;
  }
</style>

<div class="token-card">
  <h3>Design Tokens Ready</h3>
  <p>একটা ভেরিয়েবল বদলালেই কার্ডের বর্ডার, শিরোনাম আর বাটনের রঙ একসাথে বদলে যায়৷</p>
  <button class="token-btn" onclick="document.documentElement.style.setProperty('--brand', '#cc6699')">রঙ বদলে Sass Pink করো</button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Instead of memorizing hex codes like \`#2563eb\` across dozens of files, **Sass variables** store colors, fonts, spacing, and shadows in one readable name prefixed with \`$\`.

## Declaring & Reusing Variables

\`\`\`text
$primary-color: #2563eb;
$font-stack: 'Inter', system-ui, sans-serif;
$card-padding: 20px;

body {
  font-family: $font-stack;
}

.btn-primary {
  background-color: $primary-color;
  padding: $card-padding;
}
\`\`\`

## Variable Scope & the \`!default\` Flag

Variables declared at the top level are **global**, while variables declared inside a \`{ ... }\` selector block are **local** to that block.

- **\`!default\`:** Assigns a fallback value only if that variable has not already been configured (essential when building customizable UI themes or packages).
- **Hyphens vs Underscores:** Sass treats \`$btn-color\` and \`$btn_color\` as the exact same variable, though sticking to kebab-case keeps codebases uniform.

\`\`\`text
$btn-bg: #2563eb !default; // Used unless overridden earlier via @use ... with (...)

.alert {
  $local-color: #dc2626; // Scoped strictly to .alert
  border-left: 4px solid $local-color;
}
\`\`\`

[[important]]
**Sass \`$var\` vs CSS \`--var\`:** Sass variables compile away into static CSS values at build time, so JavaScript cannot mutate them at runtime. Keep Sass \`$var\` for build-time math/loops and CSS \`--var\` for live dark-mode toggles!
[[/important]]

## TryIt: Interactive Design Token Card

Run this snippet and click the button to compare static tokens with runtime CSS custom properties:

\`\`\`html
<style>
  :root { --brand: #2563eb; --radius: 12px; }
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f1f5f9; }
  .token-card {
    max-width: 440px; margin: 0 auto; background: #fff; padding: 20px;
    border-radius: var(--radius); border-top: 5px solid var(--brand);
    box-shadow: 0 4px 14px rgba(15,23,42,.08);
  }
  .token-card h3 { margin: 0 0 6px; color: var(--brand); }
  .token-btn {
    margin-top: 12px; background: var(--brand); color: #fff; border: none;
    padding: 8px 16px; border-radius: calc(var(--radius) / 2); font-weight: 600; cursor: pointer;
  }
</style>

<div class="token-card">
  <h3>Design Tokens Ready</h3>
  <p>Change one token and the border, heading, and button stay visually in sync.</p>
  <button class="token-btn" onclick="document.documentElement.style.setProperty('--brand', '#cc6699')">Switch Theme Token</button>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Sass ভেরিয়েবল ডিক্লেয়ার করার সময় কোন চিহ্ন দিয়ে শুরু করতে হয়?',
        questionEn: 'Which symbol prefix defines a Sass variable?',
        explanationBn: 'Sass ভেরিয়েবল সব সময় `$` (ডলার সাইন) দিয়ে শুরু হয়, যেমন `$primary: #2563eb;`৷',
        explanationEn: 'Every Sass variable begins with a `$` sign, such as `$primary: #2563eb;`.',
        options: [
          { textBn: '`@` চিহ্ন', textEn: '`@` symbol', isCorrect: false },
          { textBn: '`$` চিহ্ন', textEn: '`$` symbol', isCorrect: true },
          { textBn: '`--` ডাবল হাইফেন', textEn: '`--` double hyphen', isCorrect: false },
          { textBn: '`#` হ্যাশ চিহ্ন', textEn: '`#` hash symbol', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ভেরিয়েবলের শেষে `!default` লিখলে কী হয়?',
        questionEn: 'What does the `!default` flag do on a Sass variable?',
        explanationBn: 'যদি আগে থেকে ভেরিয়েবলটির কোনো মান সেট করা না থাকে, শুধু তখনই `!default`-এর মানটি প্রয়োগ হয়৷',
        explanationEn: 'It sets the variable to that value only if no value was already assigned to it earlier.',
        options: [
          { textBn: 'আগে থেকে মান সেট করা না থাকলে তবেই এই মানটি ধরবে', textEn: 'Assigns the fallback value only if the variable is not already set', isCorrect: true },
          { textBn: 'CSS-এর `!important`-এ রূপান্তর করে', textEn: 'Turns the rule into CSS `!important`', isCorrect: false },
          { textBn: 'ভেরিয়েবলটিকে লোকাল স্কোপে আটকে দেয়', textEn: 'Locks the variable into local scope only', isCorrect: false },
          { textBn: 'কম্পাইলেশনে এরর দেখায়', textEn: 'Throws a compiler error on re-use', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'nesting-parent-selector',
    groupKey: 'sass-basics',
    sortOrder: 5,
    titleBn: 'Sass নেস্টিং (Nesting) ও প্যারেন্ট সেলেক্টর `&`',
    titleEn: 'Sass Nesting & Parent Selector (&)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সাধারণ CSS-এ বারবার \`.navbar ul\`, \`.navbar ul li\`, \`.navbar ul li a\` লিখতে লিখতে হাত ব্যথা হয়ে যায়৷ Sass-এ HTML-এর হায়ারার্কির মতোই এক সেলেক্টরের ভেতর আরেকটা সেলেক্টর **নেস্ট (Nest)** করে লেখা যায়৷

## সাধারণ নেস্টিং ও অ্যাম্পারস্যান্ড (\`&\`) ম্যাজিক

\`&\` চিহ্নটি ঠিক তার উপরের প্যারেন্ট সেলেক্টরকে বোঝায়৷ হোভার স্টেট (\`&:hover\`) বা BEM ক্লাস (\`&__title\`, \`&--active\`) লেখার জন্য এটি সোনার কাঠি!

\`\`\`text
.card {
  background: #ffffff;
  border-radius: 10px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-3px); // কম্পাইল হবে: .card:hover
  }

  &__title {
    font-size: 18px;
    color: #0f172a;             // কম্পাইল হবে: .card__title
  }

  &--featured {
    border: 2px solid #cc6699;  // কম্পাইল হবে: .card--featured
  }
}
\`\`\`

## নেস্টিংয়ের ৩-স্তর নিয়ম (Inception Rule)

[[warn]]
কখনোই **৩ স্তরের বেশি গভীর নেস্টিং** করবে না (\`.nav > ul > li > a > span\` এর মতো)৷ অতিরিক্ত নেস্টিং করলে CSS Specificity আকাশচুম্বী হয়ে যায়, কম্পাইল্ড ফাইল ভারী হয় এবং HTML স্ট্রাকচার একটু বদলালেই স্টাইল ভেঙে পড়ে৷
[[/warn]]

প্রয়োজনে \`@at-root\` ব্যবহার করে গভীর নেস্টের ভেতর থেকেও রুট লেভেলে কোনো সেলেক্টর বের করে আনা যায়৷

## TryIt: BEM নেস্টিং কার্ড প্রিভিউ

নিচের HTML প্রিভিউতে দেখো \`.card\`, \`.card:hover\`, \`.card__title\` এবং \`.card--featured\` কীভাবে একসাথে কাজ করে:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .card {
    max-width: 420px; margin: 0 auto; background: #fff; padding: 20px;
    border-radius: 12px; border: 1px solid #e2e8f0; transition: transform .2s ease, box-shadow .2s ease;
  }
  .card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(15,23,42,.1); }
  .card__title { margin: 0 0 6px; font-size: 18px; color: #0f172a; }
  .card__text { margin: 0; font-size: 14px; color: #475569; }
  .card--featured { border: 2px solid #cc6699; background: #fdf2f8; }
</style>

<div class="card card--featured">
  <h3 class="card__title">BEM + Sass Nesting</h3>
  <p class="card__text">কার্ডের ওপর মাউস নিয়ে যাও — <code>&amp;:hover</code> এবং <code>&amp;--featured</code> ক্লাসগুলো স্মুথলি কাজ করছে!</p>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Writing \`.nav\`, \`.nav ul\`, \`.nav ul li\`, and \`.nav ul li a\` over and over adds unnecessary noise. **Sass nesting** mirrors the visual hierarchy of your HTML right inside your stylesheet, keeping related rules grouped together.

## The Parent Selector (\`&\`)

Inside any nested rule, \`&\` stands for the exact parent selector above it. It shines for pseudo-classes (\`&:hover\`), state flags, and BEM modifiers:

\`\`\`text
.card {
  background: #ffffff;
  border-radius: 10px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-3px); // Compiles to .card:hover
  }

  &__title {
    font-size: 18px;
    color: #0f172a;             // Compiles to .card__title
  }

  &--featured {
    border: 2px solid #cc6699;  // Compiles to .card--featured
  }
}
\`\`\`

## Keep Nesting Shallow (The 3-Level Rule)

[[warn]]
Stop nesting at **3 levels max**. Deeply nested selectors like \`.page main section ul li a span\` bloat CSS size, inflate specificity, and shatter the moment your HTML structure shifts slightly.
[[/warn]]

If you ever need to break out of a nested block without repeating files, use \`@at-root\`.

## TryIt: Nested BEM Card Preview

Hover over the featured card below to see how compiled \`&:hover\`, \`&__title\`, and \`&--featured\` selectors behave:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .card {
    max-width: 420px; margin: 0 auto; background: #fff; padding: 20px;
    border-radius: 12px; border: 1px solid #e2e8f0; transition: transform .2s ease, box-shadow .2s ease;
  }
  .card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(15,23,42,.1); }
  .card__title { margin: 0 0 6px; font-size: 18px; color: #0f172a; }
  .card__text { margin: 0; font-size: 14px; color: #475569; }
  .card--featured { border: 2px solid #cc6699; background: #fdf2f8; }
</style>

<div class="card card--featured">
  <h3 class="card__title">BEM + Sass Nesting</h3>
  <p class="card__text">Hover over this card—notice how clean and predictable single-specificity BEM selectors stay.</p>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`.btn` ব্লকের ভেতরে `&--lg` লিখলে কম্পাইল হয়ে কোন CSS সেলেক্টর তৈরি হবে?',
        questionEn: 'Inside a `.btn` block, what CSS selector does `&--lg` compile into?',
        explanationBn: '`&` মানে প্যারেন্ট সেলেক্টর `.btn`, আর এর সাথে `--lg` স্পেস ছাড়া যুক্ত হয়ে `.btn--lg` তৈরি হয়৷',
        explanationEn: '`&` substitutes `.btn` directly without whitespace, producing `.btn--lg`.',
        options: [
          { textBn: '`.btn .--lg`', textEn: '`.btn .--lg`', isCorrect: false },
          { textBn: '`.btn--lg`', textEn: '`.btn--lg`', isCorrect: true },
          { textBn: '`lg.btn`', textEn: '`lg.btn`', isCorrect: false },
          { textBn: '`btn__lg`', textEn: '`btn__lg`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'অতিরিক্ত গভীর নেস্টিং (যেমন ৫–৬ স্তর) এড়িয়ে চলা উচিত কেন?',
        questionEn: 'Why should you avoid nesting SCSS selectors 5 or 6 levels deep?',
        explanationBn: 'গভীর নেস্টিং CSS-এর স্পেসিফিসিটি বাড়িয়ে দেয়, ফাইল ভারী করে এবং HTML-এর সাথে শক্তভাবে আটকে ফেলে৷',
        explanationEn: 'Deep nesting inflates selector specificity, bloats CSS output, and tightly couples styles to rigid HTML markup.',
        options: [
          { textBn: 'স্পেসিফিসিটি বেড়ে যায় ও রক্ষণাবেক্ষণ কঠিন হয় বলে', textEn: 'It inflates specificity, bloats CSS size, and makes overrides painful', isCorrect: true },
          { textBn: 'Dart Sass ৩ স্তরের বেশি নেস্টিং কম্পাইলই করে না', textEn: 'Dart Sass crashes after 3 nesting levels', isCorrect: false },
          { textBn: 'ব্রাউজার ৪ স্তরের পর রঙ রেন্ডার বন্ধ করে দেয়', textEn: 'Browsers drop colors past 4 levels', isCorrect: false },
          { textBn: 'এতে HTML ফাইল ডিলিট হয়ে যায়', textEn: 'It deletes HTML attributes at runtime', isCorrect: false },
        ],
      },
    ],
  },
]
