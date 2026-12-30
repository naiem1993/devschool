import type { CssChapterDef } from './types'

/**
 * CSS Batch 2 (Lessons 06–10):
 *   06. comments    — CSS Comments
 *   07. colors      — CSS Colors
 *   08. backgrounds — CSS Backgrounds
 *   09. borders     — CSS Borders
 *   10. margins     — CSS Margins
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_02: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 06. CSS Comments
  // ────────────────────────────────────────────────────────────
  {
    slug: 'comments',
    groupKey: 'css-tutorial',
    sortOrder: 6,
    titleBn: 'CSS কমেন্টস',
    titleEn: 'CSS Comments',
    contentBn: `**CSS কমেন্ট** হলো স্টাইলশিটের ভেতর লেখা নিজের নোট—ব্রাউজার এগুলো একদম দেখে না, পেজের ডিজাইনেও কোনো ছাপ ফেলে না। বড় প্রজেক্টে দুই মাস পর নিজের কোড খুলে *"এই মার্জিনটা কেন দিয়েছিলাম?"* ভেবে মাথা চুলকানোর চেয়ে শুরুতেই দুই শব্দের কমেন্ট লিখে রাখা অনেক কাজের।

CSS-এ কমেন্ট লেখার নিয়ম একটাই: \`/*\` দিয়ে শুরু, আর \`*/\` দিয়ে শেষ। এক লাইন হোক বা দশ লাইন—দুটোতেই একই চিহ্ন।

\`\`\`text
/* এক লাইনের কমেন্ট */

/*
  একাধিক লাইনের কমেন্ট:
  হিরো কার্ডের রঙ ও বর্ডার সেকশন
*/
\`\`\`

## ডিবাগিংয়ের সময় কমেন্টের মজার ব্যবহার

কোথাও ডিজাইন ভেঙে গেলে পুরো কোড মুছে ফেলার দরকার নেই—সন্দেহজনক লাইনগুলো \`/* ... */\` দিয়ে আটকে (comment out করে) পরীক্ষা করলেই বোঝা যায় সমস্যা কোথায়।

নিচের কোডে ডার্ক থিমটা কমেন্ট করে আটকে রাখা হয়েছে। কমেন্টের \`/*\` আর \`*/\` মুছে **Run** চাপো—সাথে সাথে পুরো কার্ড বদলে যাবে!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      /* কার্ডের মূল স্টাইল */
      .notice {
        padding: 16px;
        border-radius: 10px;
        font-family: sans-serif;
        background: #f1f5f9;
        color: #0f172a;
        border: 2px solid #94a3b8;
      }

      /* নিচের এই ব্লকটা পরীক্ষা করার জন্য অফ রাখা আছে — আনকমেন্ট করে দেখো:
      .notice {
        background: #0f172a;
        color: #f8fafc;
        border-color: #22c55e;
      }
      */
    </style>
  </head>
  <body>
    <div class="notice">
      <strong>ক্লাস নোটিশ:</strong> আজ বিকেল ৪টায় CSS ওয়ার্কশপ শুরু হবে।
    </div>
  </body>
</html>
\`\`\`

[[warn]]
JavaScript বা C-তে দুই স্ল্যাশ (\`// এটা কমেন্ট\`) কাজ করলেও **CSS-এ \`//\` কাজ করে না!** তুমি যদি \`// color: red;\` লেখো, ব্রাউজার সেটাকে কমেন্ট না ধরে বরং পরের লাইনের সিনট্যাক্সই ভেঙে দিতে পারে। CSS-এ সবসময় \`/* ... */\` ব্যবহার করবে।
[[/warn]]

[[tip]]
কমেন্টের ভেতর কখনো আরেকটি কমেন্ট ঢোকাবে না (Nested comments কাজ করে না)। মানে \`/* বাইরে /* ভেতরে */ বাইরে */\` লিখলে প্রথম \`*/\` পেলেই কমেন্ট বন্ধ হয়ে যায়, আর বাকি অংশ CSS-এ এরর বানিয়ে দেয়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS comments** are human notes inside a stylesheet that the browser completely ignores when painting a page. Whether you want to label sections of a long file or temporarily turn off a rule while hunting a bug, CSS uses one format everywhere: \`/* comment */\`.

The exact same syntax works for both quick single-line labels and multi-line explanations:

\`\`\`text
/* Navigation bar */

/*
  Hero banner palette —
  Keep high contrast for mobile readability
*/
\`\`\`

## Turning off styles cleanly while debugging

Instead of deleting CSS lines you're unsure about and risking losing them, wrap them in \`/* ... */\` to see how the layout behaves without them.

In the snippet below, an alternate dark card theme is disabled inside a comment block. Delete the opening \`/*\` and closing \`*/\` around that second \`.notice\` block and hit **Run** to watch the card flip themes!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      /* Base notice card */
      .notice {
        padding: 16px;
        border-radius: 10px;
        font-family: sans-serif;
        background: #f1f5f9;
        color: #0f172a;
        border: 2px solid #94a3b8;
      }

      /* Disabled dark theme test — remove these comment markers to activate:
      .notice {
        background: #0f172a;
        color: #f8fafc;
        border-color: #22c55e;
      }
      */
    </style>
  </head>
  <body>
    <div class="notice">
      <strong>Workshop Note:</strong> CSS lab starts at 4:00 PM in Room 204.
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Unlike JavaScript, **\`//\` is NOT a valid CSS comment.** Putting \`// disable this\` above a CSS rule doesn't comment it out—it makes the browser misread the selector or declaration right after it. Stick strictly to \`/* ... */\`.
[[/warn]]

[[tip]]
CSS does not allow **nested comments** (\`/* outer /* inner */ outer */\`). The parser closes the comment at the very first \`*/\`, leaving the rest exposed as broken CSS text.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'CSS ফাইলের ভেতর একটি সঠিক কমেন্ট কীভাবে লিখতে হয়?',
        questionEn: 'Which syntax creates a valid CSS comment?',
        explanationBn: 'CSS-এ এক লাইন বা একাধিক লাইনের সব কমেন্ট কেবল `/* ... */` দিয়েই লিখতে হয়।',
        explanationEn: 'CSS supports only `/* ... */` for both single-line and multi-line comments.',
        options: [
          { textBn: '/* এটি একটি CSS কমেন্ট */', textEn: '/* This is a CSS comment */', isCorrect: true },
          { textBn: '// এটি একটি CSS কমেন্ট', textEn: '// This is a CSS comment', isCorrect: false },
          { textBn: '<!-- এটি একটি CSS কমেন্ট -->', textEn: '<!-- This is a CSS comment -->', isCorrect: false },
          { textBn: '# এটি একটি CSS কমেন্ট', textEn: '# This is a CSS comment', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'HTML-এ `<!-- comment -->` আর CSS-এ `/* comment */`—যদি তুমি `<style>` ট্যাগের ভেতর `// hide me` লিখে রাখো, তবে কী ঘটবে?',
        questionEn: 'What happens if you put `// hide me` inside a CSS `<style>` block expecting a comment?',
        explanationBn: 'CSS `//` চেনে না, তাই ওই অবৈধ লাইনটি পরের সিলেক্টর বা ডিক্লেয়ারেশন পড়তে গিয়ে নিয়ম নষ্ট করে দিতে পারে।',
        explanationEn: 'Because `//` is invalid in CSS, the parser treats it as malformed CSS syntax and can ignore the following rule.',
        options: [
          {
            textBn: 'এটি অবৈধ CSS ধরে পরের নিয়মটি কাজ করা বন্ধ হতে পারে',
            textEn: 'The parser sees invalid syntax and may ignore the rule below it',
            isCorrect: true,
          },
          {
            textBn: 'ব্রাউজার অটোমেটিক ওটাকে /* */ বানিয়ে নেয়',
            textEn: 'Browsers silently convert it into /* */',
            isCorrect: false,
          },
          {
            textBn: 'ওই লেখাটা পেজের টাইটেল হয়ে যায়',
            textEn: 'The text appears as the page title',
            isCorrect: false,
          },
          {
            textBn: 'এক লাইনের কমেন্ট হিসেবে নিখুঁত কাজ করে',
            textEn: 'It works fine as a single-line comment',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 07. CSS Colors
  // ────────────────────────────────────────────────────────────
  {
    slug: 'colors',
    groupKey: 'css-tutorial',
    sortOrder: 7,
    titleBn: 'CSS রঙ (Colors)',
    titleEn: 'CSS Colors',
    contentBn: `**CSS Colors** দিয়ে তুমি টেক্সট (\`color\`), ব্যাকগ্রাউন্ড (\`background-color\`) আর বর্ডারকে (\`border-color\`) জীবন্ত রূপ দিতে পারো। ব্রাউজারকে রঙ বোঝানোর ৪টি প্রধান ভাষা আছে: **Named colors**, **HEX**, **RGB/RGBA**, এবং **HSL**।

শুরুতে নাম লেখা সহজ (\`tomato\`, \`mediumseagreen\`), কিন্তু আসল ডিজাইনে সবাই নির্দিষ্ট কোড ব্যবহার করে যেন রঙ সব ডিভাইসে একদম নিখুঁত থাকে।

## ৪টি রঙ লেখার পদ্ধতি এক নজরে

| পদ্ধতি | উদাহরণ | কখন ব্যবহার করবে |
| --- | --- | --- |
| Named | \`crimson\`, \`navy\` | দ্রুত রাফ প্রোটোটাইপ বা ডেমোতে |
| HEX | \`#22c55e\` | সবচেয়ে জনপ্রিয়; ফিগমা বা কালার পিকার থেকে কপি করতে |
| RGB / RGBA | \`rgba(34, 197, 94, 0.25)\` | রঙের সাথে **স্বচ্ছতা (Transparency)** দরকার হলে |
| HSL | \`hsl(142, 71%, 45%)\` | এক রঙের হালকা বা গাঢ় শেড বানাতে চাইলে |

## রঙের কোডগুলো কীভাবে পড়ে?

- **HEX (\`#RRGGBB\`):** হ্যাশ চিহ্নের পর ৬টি হেক্সাডেসিমাল অক্ষর—প্রথম ২টি লাল (Red), মাঝের ২টি সবুজ (Green), শেষ ২টি নীল (Blue)। যেমন \`#000000\` কালো আর \`#ffffff\` সাদা।
- **RGBA:** \`rgb(red, green, blue)\`-এর শেষে \`0\` (পুরো অদৃশ্য) থেকে \`1\` (পুরো গাঢ়) পর্যন্ত Alpha যোগ করা হয়।
- **HSL (Hue, Saturation, Lightness):** ০–৩৬০ ডিগ্রি কালার হুইল, রঙের গাঢ়ত্ব (%), এবং আলো (%)—মানুষের জন্য সবচেয়ে সহজে বোঝা যায়!

## একসাথে ৪টি রঙের পদ্ধতি পরীক্ষা করো

নিচের লাইভ প্যালেটে যেকোনো রঙের মান বদলে **Run** চাপো—দেখো চারটি উপায়েই কেমন সুন্দর কার্ড তৈরি হচ্ছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .swatch {
        padding: 12px 14px;
        margin-bottom: 10px;
        border-radius: 8px;
        font-weight: bold;
      }
      .c-named { background: tomato; color: white; }
      .c-hex   { background: #1e293b; color: #4ade80; border-left: 5px solid #22c55e; }
      .c-rgba  { background: rgba(34, 197, 94, 0.18); color: #166534; border: 1px solid #22c55e; }
      .c-hsl   { background: hsl(217, 91%, 60%); color: white; }
    </style>
  </head>
  <body>
    <div class="swatch c-named">Named: tomato</div>
    <div class="swatch c-hex">HEX: #1e293b + #4ade80</div>
    <div class="swatch c-rgba">RGBA (স্বচ্ছ): rgba(34, 197, 94, 0.18)</div>
    <div class="swatch c-hsl">HSL: hsl(217, 91%, 60%)</div>
  </body>
</html>
\`\`\`

[[tip]]
একই বোতামের **হোভার (hover) রঙ** বা একটু গাঢ় শেড বানাতে চাইলে **HSL** ব্যবহার করা দারুণ স্মার্ট। শুধু শেষের Lightness শতাংশ (যেমন \`50%\` থেকে \`40%\`) কমিয়ে দিলেই মূল রঙ ঠিক রেখে নিখুঁত ডার্ক শেড তৈরি হয়ে যায়!
[[/tip]]

[[warn]]
সবসময় **টেক্সট ও ব্যাকগ্রাউন্ডের কনট্রাস্ট** পরীক্ষা করবে। হালকা সবুজ ব্যাকগ্রাউন্ডের ওপর সাদা লেখা দিলে চোখে পড়া খুব কষ্টকর—সেখানে গাঢ় সবুজ বা কালো টেক্সট দিলে ইউজার আরামে পড়তে পারবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS colors** power every text label, button fill, card background, and subtle border on the web. Instead of relying solely on English color names, CSS gives you three precise numerical systems: **HEX**, **RGB / RGBA**, and **HSL**.

Color names like \`tomato\` are handy when sketching fast, while production stylesheets lean on HEX, RGBA, and HSL for exact brand matching and transparency.

## The 4 CSS color formats compared

| Format | Example | Best use case |
| --- | --- | --- |
| Named | \`crimson\`, \`teal\` | Quick throwaway tests |
| HEX | \`#22c55e\` | Everyday brand palettes copied from design tools |
| RGB / RGBA | \`rgba(34, 197, 94, 0.2)\` | Translucent badges, overlays, and tinted glass panels |
| HSL | \`hsl(142, 71%, 45%)\` | Tweaking brightness or saturation cleanly by eye |

## Decoding the numbers quickly

- **HEX (\`#RRGGBB\`):** Six hexadecimal digits split into Red, Green, and Blue pairs from \`00\` (none) to \`ff\` (full blast).
- **RGBA:** Red, Green, Blue channels (\`0–255\`) plus an **alpha** decimal from \`0\` (invisible) to \`1\` (solid).
- **HSL (Hue, Saturation, Lightness):** Hue runs \`0–360\` around the color wheel, making it super intuitive to darken or lighten any tint.

## Play with all four formats live

Edit the lightness in \`.c-hsl\` or the alpha value \`0.18\` in \`.c-rgba\` and hit **Run** to compare how each swatch responds:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .swatch {
        padding: 12px 14px;
        margin-bottom: 10px;
        border-radius: 8px;
        font-weight: bold;
      }
      .c-named { background: tomato; color: white; }
      .c-hex   { background: #1e293b; color: #4ade80; border-left: 5px solid #22c55e; }
      .c-rgba  { background: rgba(34, 197, 94, 0.18); color: #166534; border: 1px solid #22c55e; }
      .c-hsl   { background: hsl(217, 91%, 60%); color: white; }
    </style>
  </head>
  <body>
    <div class="swatch c-named">Named: tomato</div>
    <div class="swatch c-hex">HEX: #1e293b + #4ade80</div>
    <div class="swatch c-rgba">RGBA translucent: rgba(34, 197, 94, 0.18)</div>
    <div class="swatch c-hsl">HSL: hsl(217, 91%, 60%)</div>
  </body>
</html>
\`\`\`

[[tip]]
Need a darker hover shade of your brand button? **HSL** shines here—keep Hue and Saturation identical and simply drop the last percentage (Lightness) by \`8–10%\`.
[[/tip]]

[[warn]]
Never sacrifice readability for aesthetics: light pastel fills paired with white text fail accessibility contrast. When using translucent \`rgba(...)\` backgrounds, pair them with a dark, crisp foreground color.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন কালার ফরম্যাটে রঙের স্বচ্ছতা (Transparency / Alpha) সরাসরি নিয়ন্ত্রণ করা যায়?',
        questionEn: 'Which color value explicitly lets you control opacity (alpha transparency) alongside Red, Green, and Blue?',
        explanationBn: '`rgba(r, g, b, alpha)`-এর চতুর্থ মান `0` থেকে `1`-এর মধ্যে দিলে রঙটি কতটুকু স্বচ্ছ হবে তা ঠিক করা যায়।',
        explanationEn: 'The `a` in `rgba()` stands for alpha transparency, ranging from `0` (transparent) to `1` (opaque).',
        options: [
          { textBn: 'rgba(34, 197, 94, 0.3)', textEn: 'rgba(34, 197, 94, 0.3)', isCorrect: true },
          { textBn: '#22c55e (৬ অক্ষরের HEX)', textEn: '6-digit HEX (#22c55e)', isCorrect: false },
          { textBn: 'rgb(34, 197, 94)', textEn: 'rgb(34, 197, 94)', isCorrect: false },
          { textBn: 'color-name: green', textEn: 'color-name: green', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই রঙের হালকা বা গাঢ় ভ্যারিয়েশন (যেমন hover স্টেট) সহজে চোখে দেখে ঠিক করার জন্য কোনটি সবচেয়ে সুবিধাজনক?',
        questionEn: 'Which color system is easiest for darkening a button on hover by adjusting a single percentage?',
        explanationBn: 'HSL-এ শেষের মানটি Lightness (%) হওয়ায় শুধু সেটি কমালে বা বাড়ালেই একই রঙের নিখুঁত ডার্ক/লাইট শেড পাওয়া যায়।',
        explanationEn: 'In HSL, the third number is Lightness—lower that percentage by 10% and you get a natural darker shade without guessing HEX math.',
        options: [
          { textBn: 'HSL (Hue, Saturation, Lightness)', textEn: 'HSL (Hue, Saturation, Lightness)', isCorrect: true },
          { textBn: 'Named colors (যেমন lightblue)', textEn: 'Named colors', isCorrect: false },
          { textBn: '৬ ডিজিটের HEX মনে মনে হিসাব করা', textEn: 'Calculating 6-digit HEX manually', isCorrect: false },
          { textBn: 'RGB-তে তিনটি সংখ্যাই আলাদা করে অনুমান করা', textEn: 'Guessing all three RGB channels', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 08. CSS Backgrounds
  // ────────────────────────────────────────────────────────────
  {
    slug: 'backgrounds',
    groupKey: 'css-tutorial',
    sortOrder: 8,
    titleBn: 'CSS ব্যাকগ্রাউন্ড',
    titleEn: 'CSS Backgrounds',
    contentBn: `**CSS ব্যাকগ্রাউন্ড** কেবল এক রঙের পটভূমিতেই সীমাবদ্ধ নয়—এর মাধ্যমে এলিমেন্টের পেছনে নির্দিষ্ট রঙ, প্যাটার্ন ছবি, গ্র্যাডিয়েন্ট এবং ছবির সঠিক অবস্থানও নিয়ন্ত্রণ করা যায়। একটা হিরো সেকশন বা কার্ড দেখতে কতটা প্রিমিয়াম হবে, তার বড় অংশ নির্ভর করে ব্যাকগ্রাউন্ড প্রোপার্টির ওপর।

## ব্যাকগ্রাউন্ডের ৫টি মূল প্রোপার্টি

| প্রোপার্টি | কাজ | উদাহরণ |
| --- | --- | --- |
| \`background-color\` | পেছনের সলিড রঙ | \`background-color: #0f172a;\` |
| \`background-image\` | পেছনে ছবি বা গ্র্যাডিয়েন্ট বসানো | \`url("bg.png")\` বা \`linear-gradient(...)\` |
| \`background-repeat\` | ছবি রিপিট হবে কি না | \`no-repeat\` (বা \`repeat-x\`) |
| \`background-position\` | ছবি কোন কোণ বা মাঝখানে থাকবে | \`center\`, \`top right\` |
| \`background-size\` | ছবি বক্স অনুযায়ী কত বড় হবে | \`cover\` বা \`contain\` |

## \`cover\` vs \`contain\`-এর আসল পার্থক্য

- **\`background-size: cover\`:** ছবিটি পুরো বক্স ঢেকে ফেলবে (প্রয়োজনে পাশ থেকে সামান্য কেটে যেতে পারে, কিন্তু কোনো খালি ফাঁকা অংশ থাকবে না—হিরো ব্যানারের জন্য সেরা)।
- **\`background-size: contain\`:** পুরো ছবিটি না কেটে বক্সের ভেতর এঁটে দেবে (লোগো বা পণ্যের ছবির জন্য সেরা)।

## লাইভ ব্যাকগ্রাউন্ড প্রিভিউ (প্যাটার্ন + গ্রেডিয়েন্ট)

নিচের উদাহরণে প্রথম কার্ডে আমরা ইনলাইন SVG প্যাটার্ন আর \`background-repeat\` ব্যবহার করেছি, আর দ্বিতীয় ব্যানারে \`linear-gradient\` দিয়ে আধুনিক হিরো বক্স বানিয়েছি। \`no-repeat\` বা \`40px 40px\` বদলে রান করে দেখো!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .pattern-box {
        padding: 20px;
        border-radius: 12px;
        color: #f8fafc;
        margin-bottom: 14px;
        background-color: #0f172a;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ccircle cx='4' cy='4' r='2' fill='%2322c55e' fill-opacity='0.35'/%3E%3C/svg%3E");
        background-repeat: repeat;
        background-position: top left;
      }
      .hero-box {
        padding: 22px;
        border-radius: 12px;
        color: #ffffff;
        background: linear-gradient(135deg, #065f46, #0f172a);
      }
      .hero-box h2 { margin: 0 0 6px; }
      .hero-box p { margin: 0; color: #d1fae5; }
    </style>
  </head>
  <body>
    <div class="pattern-box">
      <strong>ডট প্যাটার্ন ব্যাকগ্রাউন্ড</strong> — <code>background-repeat: repeat</code> থাকায় পুরো বক্স জুড়ে ছড়িয়ে আছে।
    </div>
    <div class="hero-box">
      <h2>আধুনিক হিরো ব্যানার</h2>
      <p>গ্র্যাডিয়েন্ট ব্যাকগ্রাউন্ডের ওপর সাদা লেখা সহজেই চোখে পড়ে।</p>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
যখনই পেছনে ছবি বা জটিল প্যাটার্ন দেবে, অবশ্যই সাথে একটি মানানসই **\`background-color\` fallback** দিয়ে রাখবে। কোনো কারণে নেটওয়ার্ক ধীর হয়ে ছবি লোড হতে দেরি করলে ওই রঙটুকুই টেক্সটকে পড়ার উপযোগী রাখবে—নইলে সাদা পেজের ওপর সাদা লেখা গায়েব হয়ে যাবে!
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS backgrounds** control everything behind an element's content—solid fills, repeating textures, hero photos, and smooth color gradients. Learning five properties unlocks nearly every banner and card treatment you see on modern sites.

## Core background properties cheat sheet

| Property | Purpose | Common value |
| --- | --- | --- |
| \`background-color\` | Solid fill behind the box | \`#0f172a\` |
| \`background-image\` | Image URL or CSS gradient | \`url("hero.jpg")\` |
| \`background-repeat\` | Controls tiling behavior | \`no-repeat\` |
| \`background-position\` | Places image inside box | \`center\`, \`top right\` |
| \`background-size\` | Scales image cleanly | \`cover\` or \`contain\` |

## \`cover\` vs \`contain\` without guesswork

- **\`cover\`** fills the entire container edge-to-edge, cropping edges slightly if aspect ratios differ. Use it for hero banners and full-bleed cards.
- **\`contain\`** guarantees the whole image stays visible without cropping, even if empty letterbox space remains. Ideal for product shots or brand badges.

## Experiment with pattern + gradient backgrounds

Card 1 tiles a tiny SVG dot pattern using \`background-repeat: repeat\`, while Card 2 blends two colors diagonally via \`linear-gradient\`. Try changing \`repeat\` to \`no-repeat\` or swapping the hex codes and hit **Run**:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .pattern-box {
        padding: 20px;
        border-radius: 12px;
        color: #f8fafc;
        margin-bottom: 14px;
        background-color: #0f172a;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ccircle cx='4' cy='4' r='2' fill='%2322c55e' fill-opacity='0.35'/%3E%3C/svg%3E");
        background-repeat: repeat;
        background-position: top left;
      }
      .hero-box {
        padding: 22px;
        border-radius: 12px;
        color: #ffffff;
        background: linear-gradient(135deg, #065f46, #0f172a);
      }
      .hero-box h2 { margin: 0 0 6px; }
      .hero-box p { margin: 0; color: #d1fae5; }
    </style>
  </head>
  <body>
    <div class="pattern-box">
      <strong>Tiled SVG Dot Pattern</strong> — repeated automatically across the box.
    </div>
    <div class="hero-box">
      <h2>Gradient Hero Banner</h2>
      <p>Clean dark backdrop keeps light foreground copy sharp and readable.</p>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Whenever you place white text over a \`background-image\`, **always pair it with a dark fallback \`background-color\`**. If the image fails to load on slow mobile data, the text vanishes onto a default white background without that fallback.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি হিরো ব্যানারের ব্যাকগ্রাউন্ড ছবিতে যেন কোনো খালি ফাঁকা অংশ না থাকে এবং পুরো বক্স জুড়ে বসে যায়, সেজন্য কোনটি ব্যবহার করবে?',
        questionEn: 'Which value scales a hero background image to fill the entire box cleanly without leaving empty gaps?',
        explanationBn: '`background-size: cover;` ছবিটিকে অনুপাত ঠিক রেখে পুরো কন্টেইনার জুড়ে বিস্তৃত করে, কোনো খালি জায়গা রাখে না।',
        explanationEn: '`background-size: cover;` scales the image proportionally until the whole container is filled with zero gaps.',
        options: [
          { textBn: 'background-size: cover;', textEn: 'background-size: cover;', isCorrect: true },
          { textBn: 'background-repeat: repeat-y;', textEn: 'background-repeat: repeat-y;', isCorrect: false },
          { textBn: 'background-position: 0px;', textEn: 'background-position: 0px;', isCorrect: false },
          { textBn: 'background-size: 10px;', textEn: 'background-size: 10px;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ছবি একবার দেখানোর পর যেন বারবার টাইলসের মতো রিপিট না হয়, তার জন্য কোন প্রোপার্টি লিখতে হয়?',
        questionEn: 'Which property stops a smaller background image from tiling repeatedly across the box?',
        explanationBn: 'ডিফল্টভাবে CSS ব্যাকগ্রাউন্ড ইমেজ রিপিট হয়; `background-repeat: no-repeat;` দিলে ছবিটি কেবল একবারই দেখায়।',
        explanationEn: 'Background images repeat by default; `background-repeat: no-repeat;` renders the image once.',
        options: [
          { textBn: 'background-repeat: no-repeat;', textEn: 'background-repeat: no-repeat;', isCorrect: true },
          { textBn: 'background-loop: false;', textEn: 'background-loop: false;', isCorrect: false },
          { textBn: 'background-tile: none;', textEn: 'background-tile: none;', isCorrect: false },
          { textBn: 'background-copy: off;', textEn: 'background-copy: off;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 09. CSS Borders
  // ────────────────────────────────────────────────────────────
  {
    slug: 'borders',
    groupKey: 'css-tutorial',
    sortOrder: 9,
    titleBn: 'CSS বর্ডার',
    titleEn: 'CSS Borders',
    contentBn: `**CSS বর্ডার** যেকোনো এলিমেন্টের চারপাশে সীমারেখা এঁকে দেয়—যেমন ফর্মের ইনপুট বক্স, সতর্কতা কার্ড, কিংবা পিল-শেপ ব্যাজ। একটা বর্ডারের মূলত ৩টি অংশ থাকে: **পুরুত্ব (\`width\`)**, **ধরন (\`style\`)**, আর **রঙ (\`color\`)**।

তিনটি আলাদা লাইনে লেখার বদলে প্রায় সব ডেভেলপার এক লাইনের **Shorthand** ব্যবহার করে:

\`\`\`text
border: 2px solid #22c55e;
\`\`\`

## বর্ডারের জনপ্রিয় ধরন (Border Styles)

| ভ্যালু | কেমন দেখায় | সাধারণ ব্যবহার |
| --- | --- | --- |
| \`solid\` | টানা সরল রেখা | কার্ড, বাটন ও ইনপুট ফিল্ড (৯৫% ক্ষেত্রে) |
| \`dashed\` | ড্যাশ-ড্যাশ কাটা রেখা | ফাইল ড্রপজোন বা কুপন কোড বক্স |
| \`dotted\` | ছোট বিন্দুর লাইন | হালকা বিভাজক রেখা |
| \`none\` | কোনো বর্ডার নেই | ব্রাউজারের ডিফল্ট \`button\` বর্ডার সরাতে |

তুমি চাইলে চারপাশে একসাথে না দিয়ে শুধু **এক পাশে** বর্ডার দিতে পারো—যেমন নোট কার্ডের বাম পাশে \`border-left: 5px solid #22c55e;\`! আর কোণাগুলো গোল করতে যোগ করো **\`border-radius\`**।

## বর্ডার ও গোল কোণা (Rounded Borders) চালিয়ে দেখো

নিচের বক্সগুলোর বর্ডার স্টাইল (\`solid\`, \`dashed\`) বা \`border-radius\` বদলে **Run** চাপো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .card-solid {
        padding: 12px;
        margin-bottom: 12px;
        border: 2px solid #22c55e;
        border-radius: 10px;
      }
      .drop-zone {
        padding: 14px;
        margin-bottom: 12px;
        border: 2px dashed #0ea5e9;
        border-radius: 10px;
        background: #f0f9ff;
        color: #0369a1;
        text-align: center;
      }
      .callout-left {
        padding: 12px 14px;
        border-left: 5px solid #f59e0b;
        background: #fffbeb;
        color: #92400e;
        border-radius: 4px 10px 10px 4px;
      }
    </style>
  </head>
  <body>
    <div class="card-solid">সলিড রাউন্ডেড বর্ডার (<code>2px solid</code> + <code>radius: 10px</code>)</div>
    <div class="drop-zone">ড্যাশড বর্ডার — ফাইল আপলোড বা কুপন কার্ডের জন্য পারফেক্ট</div>
    <div class="callout-left">শুধু বাম পাশে <code>border-left</code> দিয়ে সুন্দর কলআউট!</div>
  </body>
</html>
\`\`\`

[[warn]]
শুরুতে অনেকেই লেখে: \`border-width: 3px; border-color: red;\`—কিন্তু স্ক্রিনে কিছুই আসে না! কারণ **\`border-style\` (যেমন \`solid\`) না দিলে বাকি দুটো প্রোপার্টি কোনো কাজই করে না।** ডিফল্ট \`border-style\` থাকে \`none\`। তাই এক লাইনে \`border: 3px solid red;\` লেখাই নিরাপদ।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS borders** frame elements cleanly on the page—from crisp input boxes and dashed upload dropzones to rounded pill buttons and left-accented callout banners. Every border has three ingredients: **width**, **style**, and **color**.

Instead of writing three separate properties, nearly everyone uses the one-line **shorthand**:

\`\`\`text
border: 2px solid #22c55e;
\`\`\`

## Useful \`border-style\` values

| Style | Appearance | Typical use |
| --- | --- | --- |
| \`solid\` | Continuous crisp line | Cards, inputs, buttons |
| \`dashed\` | Dashed segments | Drag-and-drop upload zones, promo coupons |
| \`dotted\` | Dotted line | Subtle dividers |
| \`none\` | Removes border completely | Resetting ugly default \`<button>\` frames |

You can also target just one edge—like \`border-left: 5px solid #f59e0b;\`—and soften sharp corners using **\`border-radius\`**.

## Mix styles, edges, and radius live

Tweak the dashed upload box or bump \`border-radius\` to \`999px\` to see pill corners snap into place:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .card-solid {
        padding: 12px;
        margin-bottom: 12px;
        border: 2px solid #22c55e;
        border-radius: 10px;
      }
      .drop-zone {
        padding: 14px;
        margin-bottom: 12px;
        border: 2px dashed #0ea5e9;
        border-radius: 10px;
        background: #f0f9ff;
        color: #0369a1;
        text-align: center;
      }
      .callout-left {
        padding: 12px 14px;
        border-left: 5px solid #f59e0b;
        background: #fffbeb;
        color: #92400e;
        border-radius: 4px 10px 10px 4px;
      }
    </style>
  </head>
  <body>
    <div class="card-solid">Solid rounded border (<code>2px solid</code> + <code>radius: 10px</code>)</div>
    <div class="drop-zone">Dashed upload zone (<code>2px dashed #0ea5e9</code>)</div>
    <div class="callout-left">Single-edge accent using <code>border-left</code>!</div>
  </body>
</html>
\`\`\`

[[warn]]
Writing \`border-width: 2px; border-color: crimson;\` without \`border-style\` draws **zero border**. The default \`border-style\` is \`none\`, so without \`solid\`, \`dashed\`, or another style keyword, nothing appears on screen.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'তুমি `border-width: 4px; border-color: green;` লিখলে, কিন্তু `border-style` দিলে না। স্ক্রিনে কী দেখা যাবে?',
        questionEn: 'You write `border-width: 4px; border-color: green;` without setting `border-style`. What appears on screen?',
        explanationBn: '`border-style`-এর ডিফল্ট মান হলো `none`। তাই `solid` বা `dashed` না বলা পর্যন্ত কোনো বর্ডারই দেখা যায় না।',
        explanationEn: '`border-style` defaults to `none`, so width and color alone render nothing until you specify a style like `solid`.',
        options: [
          { textBn: 'কোনো বর্ডারই দেখা যাবে না', textEn: 'Nothing—no border is drawn', isCorrect: true },
          { textBn: 'সবুজ সলিড বর্ডার দেখা যাবে', textEn: 'A solid green border appears automatically', isCorrect: false },
          { textBn: 'কালো ড্যাশড বর্ডার দেখা যাবে', textEn: 'A black dashed border appears', isCorrect: false },
          { textBn: 'পুরো এলিমেন্ট গায়েব হয়ে যাবে', textEn: 'The entire element disappears', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি কার্ডের শুধু বাম পাশে ৫ পিক্সেল মোটা লাল স্ট্রাইপ আর কোণাগুলো হালকা গোল করতে কোন প্রোপার্টি দুটো লাগবে?',
        questionEn: 'Which pair of properties creates a 5px red accent stripe strictly on the left edge with softly rounded corners?',
        explanationBn: '`border-left` কেবল বাম প্রান্তে বর্ডার দেয়, আর `border-radius` কোণাগুলো গোল করে।',
        explanationEn: '`border-left` styles only the left edge while `border-radius` softens the card corners.',
        options: [
          { textBn: 'border-left এবং border-radius', textEn: 'border-left and border-radius', isCorrect: true },
          { textBn: 'border-bottom এবং border-circle', textEn: 'border-bottom and border-circle', isCorrect: false },
          { textBn: 'left-line এবং corner-smooth', textEn: 'left-line and corner-smooth', isCorrect: false },
          { textBn: 'outline এবং text-radius', textEn: 'outline and text-radius', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 10. CSS Margins
  // ────────────────────────────────────────────────────────────
  {
    slug: 'margins',
    groupKey: 'css-tutorial',
    sortOrder: 10,
    titleBn: 'CSS মার্জিন (Margins)',
    titleEn: 'CSS Margins',
    contentBn: `**CSS মার্জিন** কোনো এলিমেন্টের **বর্ডারের বাইরের** ফাঁকা জায়গা তৈরি করে—যেন দুটো কার্ড গায়ে গায়ে লেগে না গিয়ে মাঝখানে শ্বাস নেওয়ার জায়গা পায়। মনে রাখো: বর্ডারের **ভেতরের** জায়গা হলো \`padding\`, আর বর্ডারের **বাইরের** দূরত্ব হলো \`margin\`।

## ঘড়ির কাঁটার নিয়ম (Shorthand Clock Rule)

একই লাইনে ৪ দিকের মার্জিন লিখতে ঘড়ির কাঁটার মতো **উপর → ডান → নিচ → বাম** সিরিয়াল ধরে যেতে হয়:

| শর্টহ্যান্ড | অর্থ |
| --- | --- |
| \`margin: 20px;\` | চারদিকেই \`20px\` |
| \`margin: 12px 24px;\` | উপর-নিচে \`12px\`, ডানে-বামে \`24px\` |
| \`margin: 10px 20px 15px 5px;\` | উপর \`10\`, ডান \`20\`, নিচ \`15\`, বাম \`5\` |

## একটি বক্সকে ঠিক মাঝখানে আনার জাদু (\`margin: auto\`)

কোনো ব্লক এলিমেন্টে নির্দিষ্ট \`max-width\` দিয়ে ডানে-বামে **\`margin: 0 auto;\`** দিলে ব্রাউজার দুই পাশের বাড়তি জায়গা সমান ভাগ করে বক্সটিকে ঠিক মাঝখানে বসিয়ে দেয়!

নিচের উদাহরণে \`.center-box\` ঠিক মাঝখানে বসেছে, আর দুটো কার্ডের মাঝে \`margin-bottom\` দূরত্ব রেখেছে। \`max-width\` বদলে বা \`auto\` বাদ দিয়ে **Run** চেপে তফাৎ দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; }
      .center-box {
        max-width: 280px;
        margin: 16px auto;
        padding: 16px;
        background: #1e293b;
        color: #f8fafc;
        border: 2px solid #22c55e;
        border-radius: 10px;
        text-align: center;
      }
      .top-card {
        background: #334155;
        color: #e2e8f0;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 24px;
      }
      .bottom-card {
        background: #334155;
        color: #e2e8f0;
        padding: 12px;
        border-radius: 8px;
        margin-top: 16px;
      }
    </style>
  </head>
  <body>
    <div class="center-box">আমি <code>margin: 16px auto;</code> দিয়ে ঠিক মাঝখানে আছি!</div>
    <div class="top-card">উপরের কার্ড (<code>margin-bottom: 24px</code>)</div>
    <div class="bottom-card">নিচের কার্ড (<code>margin-top: 16px</code>) — মোট দূরত্ব হবে ২৪px!</div>
  </body>
</html>
\`\`\`

[[note]]
উপরের দুটো কার্ডে \`24px + 16px = 40px\` না হয়ে **\`24px\`** হলো কেন? একে **Margin Collapse** বলে। পাশাপাশি থাকা দুটো এলিমেন্টের উল্লম্ব মার্জিন (top আর bottom) কখনো যোগ হয় না—যার মান বড় (\`24px\`), ব্রাউজার সেটাই রাখে।
[[/note]]

[[tip]]
যদি দেখো \`margin: 0 auto;\` দেওয়ার পরও তোমার \`<div>\` মাঝখানে আসছে না, তবে পরীক্ষা করো ওই \`<div>\`-এ **\`width\` বা \`max-width\`** দেওয়া আছে কি না। ডিফল্ট \`100%\` চওড়া বক্সে তো দুই পাশে ভাগ করার মতো ফাঁকা জায়গাই থাকে না!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS margins** push elements away from their neighbors by creating empty space **outside** an element's border. Think of borders as property fences: \`padding\` is your front yard inside the fence, while \`margin\` is the gap separating your house from next door.

## The clockwise shorthand order

CSS always reads shorthand values clockwise from the top: **Top → Right → Bottom → Left**:

| Shorthand | Meaning |
| --- | --- |
| \`margin: 20px;\` | \`20px\` on all four sides |
| \`margin: 12px 24px;\` | \`12px\` top & bottom, \`24px\` left & right |
| \`margin: 10px 20px 15px 5px;\` | Top \`10\`, Right \`20\`, Bottom \`15\`, Left \`5\` |

## Centering a block container with \`margin: auto\`

Give a block box a \`width\` or \`max-width\` plus \`margin: 0 auto;\`, and the browser splits all leftover horizontal space equally left and right—snap-centering it on any screen size.

Run the demo below to see \`margin: 16px auto;\` center the top card and watch **margin collapse** keep the gap between the bottom cards at \`24px\`, not \`40px\`:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; }
      .center-box {
        max-width: 280px;
        margin: 16px auto;
        padding: 16px;
        background: #1e293b;
        color: #f8fafc;
        border: 2px solid #22c55e;
        border-radius: 10px;
        text-align: center;
      }
      .top-card {
        background: #334155;
        color: #e2e8f0;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 24px;
      }
      .bottom-card {
        background: #334155;
        color: #e2e8f0;
        padding: 12px;
        border-radius: 8px;
        margin-top: 16px;
      }
    </style>
  </head>
  <body>
    <div class="center-box">Centered via <code>margin: 16px auto;</code>!</div>
    <div class="top-card">Top card (<code>margin-bottom: 24px</code>)</div>
    <div class="bottom-card">Bottom card (<code>margin-top: 16px</code>) — gap stays 24px!</div>
  </body>
</html>
\`\`\`

[[note]]
Notice the vertical gap between the bottom two boxes is **24px**, not \`24 + 16 = 40px\`. That's **margin collapse**: adjacent vertical margins merge and the larger value wins.
[[/note]]

[[tip]]
If \`margin: 0 auto;\` refuses to center your \`<div>\`, check whether you forgot to set a \`width\` or \`max-width\`. Full-width block elements already fill 100% of the row, leaving zero horizontal margin to auto-balance.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`margin: 10px 30px;` লিখলে উপর-নিচে এবং ডানে-বামে কত মার্জিন পাবে?',
        questionEn: 'What does `margin: 10px 30px;` apply to each side of an element?',
        explanationBn: 'দুই মানের শর্টহ্যান্ডে প্রথম মানটি Top ও Bottom এবং দ্বিতীয় মানটি Left ও Right-এর জন্য কাজ করে।',
        explanationEn: 'In two-value margin shorthand, the first value sets top/bottom and the second sets left/right.',
        options: [
          { textBn: 'উপর-নিচে 10px, ডানে-বামে 30px', textEn: '10px top/bottom, 30px left/right', isCorrect: true },
          { textBn: 'শুধু উপরে 10px আর ডানে 30px', textEn: '10px top only and 30px right only', isCorrect: false },
          { textBn: 'ডানে-বামে 10px, উপর-নিচে 30px', textEn: '10px left/right, 30px top/bottom', isCorrect: false },
          { textBn: 'সব পাশে 40px', textEn: '40px on all sides', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'উপরের বক্সে `margin-bottom: 30px;` এবং নিচের বক্সে `margin-top: 20px;` থাকলে তাদের মাঝখানে মোট কত পিক্সেল ফাঁকা জায়গা থাকবে?',
        questionEn: 'If the top box has `margin-bottom: 30px;` and the box right below has `margin-top: 20px;`, how tall is the gap between them?',
        explanationBn: 'Margin Collapse নিয়মে দুটো উল্লম্ব মার্জিন যোগ না হয়ে কেবল বড় মানটি (`30px`) কার্যকর হয়।',
        explanationEn: 'Vertical margins collapse together instead of stacking, so the larger value (`30px`) determines the final gap.',
        options: [
          { textBn: '30px (বড় মানটি টিকে থাকে)', textEn: '30px (the larger margin wins)', isCorrect: true },
          { textBn: '50px (দুটি যোগ হয়ে যায়)', textEn: '50px (they add together)', isCorrect: false },
          { textBn: '20px (নিচেরটি বড়টি মুছে দেয়)', textEn: '20px (the bottom one replaces it)', isCorrect: false },
          { textBn: '10px (বিয়োগফল)', textEn: '10px (difference between them)', isCorrect: false },
        ],
      },
    ],
  },
]
