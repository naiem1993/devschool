import type { HtmlChapterDef } from './types'

/**
 * Guided mini-projects matching W3Schools' sidebar structure:
 *   - HTML Project I  (after HTML Styles)
 *   - HTML Project II (after HTML CSS)
 * Both are single-page chapters (no dropdown chevron in sidebar).
 */
export const HTML_PROJECTS: HtmlChapterDef[] = [
  {
    slug: 'project-1',
    groupKey: 'html-tutorial',
    sortOrder: 95, // positioned cleanly after 09. styles
    isSinglePage: true,
    titleBn: 'HTML প্রজেক্ট I',
    titleEn: 'HTML Project I',
    contentBn: `এখন পর্যন্ত তুমি **Headings, Paragraphs, Attributes, Links, Images আর Styles** শিখেছো। এবার সবগুলোকে একসাথে কাজে লাগিয়ে প্রথম একটা আসল **পার্সোনাল বায়ো কার্ড (Bio Card)** বানানোর পালা!

নিচের TryIt এডিটরে একটি অসম্পূর্ণ কোড দেওয়া আছে। ধাপগুলো মিলিয়ে কোডটি সম্পূর্ণ করে **Run** চাপো।

## প্রজেক্টের শর্তাবলি

১. কার্ডের ভেতর তোমার নাম বা পছন্দের শিরোনাম দাও **\`<h1>\`** (বা \`<h2>\`) ট্যাগে।
২. নিজের সম্পর্কে ২ লাইনের একটি পরিচিতি লেখো **\`<p>\`** ট্যাগে।
৩. একটি অনুভূমিক রেখা (**\`<hr>\`**) দিয়ে নিচে পছন্দের টেক স্কিল বা শখ আলাদা করো।
৪. কার্ডে ব্যাকগ্রাউন্ড রং, প্যাডিং এবং লেখার রং যোগ করতে **\`style="..."\`** অ্যাট্রিবিউট ব্যবহার করো।
৫. নিচে GitHub বা পোর্টফোলিও লিংকের জন্য **\`<a>\`** ট্যাগ দাও (\`href\` সহ)।

\`\`\`html
<div style="font-family: sans-serif; background: #0f172a; color: #f8fafc; padding: 20px; border-radius: 12px;">
  <!-- এখানে একটি <h2> নাম যোগ করো -->

  <!-- এখানে একটি <p> পরিচিতি ও <strong> দিয়ে পেশা যোগ করো -->

  <!-- একটি <hr> ট্যাগ দাও -->

  <p>লক্ষ্য: ওয়েব ডেভেলপার হওয়া!</p>

  <!-- নিচে href অ্যাট্রিবিউট ঠিক করে একটি লিংক দাও -->
  <a style="color: #4ADE80;">আমার প্রোফাইল দেখো</a>
</div>
\`\`\`

[[tip]]
নিজের আসল নাম আর পছন্দমতো রঙ (\`#16a34a\`, \`#0ea5e9\`, বা \`#f97316\`) বসিয়ে পরীক্ষা করো—কারোটা হুবহু কপি করার চেয়ে নিজের মতো সাজালে ট্যাগগুলো দ্রুত মুখস্থ হয়ে যায়!
[[/tip]]

[[solution]]
নিচের সম্পূর্ণ সমাধানটি রান করে দেখো এবং নিজের কোডের সাথে মিলিয়ে নাও:

\`\`\`html
<div style="font-family: sans-serif; background: #050806; color: #f8fafc; padding: 24px; border-radius: 12px; border: 1px solid #22C55E;">
  <h2 style="margin: 0 0 6px; color: #4ADE80;">রাফি আহমেদ</h2>
  <p style="margin: 0 0 12px; color: #cbd5e1;">
    <strong>ফ্রন্টএন্ড লার্নার</strong> • ঢাকা থেকে ওয়েব ডেভেলপমেন্ট শিখছি।
  </p>

  <hr style="border: 0; border-top: 1px solid #1e293b; margin: 14px 0;">

  <p style="margin: 0 0 14px;">
    পছন্দ: পরিষ্কার HTML লেখা, বাংলায় টেক ব্লগ পড়া আর কফি।
  </p>

  <a href="https://devschool.example.com" style="color: #4ADE80; font-weight: bold;">
    আমার প্রজেক্ট দেখো →
  </a>
</div>
\`\`\`
[[/solution]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `So far you've learned **headings, paragraphs, attributes, links, and inline styles**. Time to put them together into your first real **Personal Bio Card**!

Edit the starter markup in the TryIt sandbox below until it meets every requirement, then hit **Run** to verify your card.

## Project checklist

1. Add a bold name or title using an **\`<h2>\`** heading.
2. Write a short intro sentence inside **\`<p>\`** using **\`<strong>\`** for your role.
3. Add a horizontal divider (**\`<hr>\`**) separating your bio from your interests.
4. Use the **\`style\`** attribute to polish padding, spacing, and link color.
5. Fix the **\`<a>\`** tag by giving it a valid \`href\` attribute.

\`\`\`html
<div style="font-family: sans-serif; background: #0f172a; color: #f8fafc; padding: 20px; border-radius: 12px;">
  <!-- 1. Add an <h2> heading with your name -->

  <!-- 2. Add a short <p> bio -->

  <!-- 3. Add an <hr> divider -->

  <p>Currently learning clean semantic HTML.</p>

  <!-- 4. Fix this link with a working href attribute -->
  <a style="color: #4ADE80;">Visit my portfolio</a>
</div>
\`\`\`

[[tip]]
Experiment with your own name, background color, and padding—tweaking real values teaches CSS-in-HTML properties way faster than reading alone.
[[/tip]]

[[solution]]
Compare your markup against this working version:

\`\`\`html
<div style="font-family: sans-serif; background: #050806; color: #f8fafc; padding: 24px; border-radius: 12px; border: 1px solid #22C55E;">
  <h2 style="margin: 0 0 6px; color: #4ADE80;">Alex Rivera</h2>
  <p style="margin: 0 0 12px; color: #cbd5e1;">
    <strong>Junior Web Builder</strong> • Crafting fast, accessible pages.
  </p>

  <hr style="border: 0; border-top: 1px solid #1e293b; margin: 14px 0;">

  <p style="margin: 0 0 14px;">
    Currently practicing clean HTML structure and mobile-friendly layouts.
  </p>

  <a href="https://devschool.example.com" style="color: #4ADE80; font-weight: bold;">
    Visit my portfolio →
  </a>
</div>
\`\`\`
[[/solution]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বায়ো কার্ডের ভেতরে টেক্সটের চারপাশে সুন্দর ফাঁকা জায়গা রাখতে style অ্যাট্রিবিউটে কোন প্রপার্টি ব্যবহার করা হয়েছে?',
        questionEn: 'Which CSS property inside the style attribute adds breathing room between the card border and its text?',
        explanationBn: 'padding যেকোনো এলিমেন্টের ভেতরের দিকের জায়গা বাড়ায়, আর margin বাড়ায় বাইরের দূরত্ব।',
        explanationEn: 'padding adds inner breathing space inside a container, while margin pushes elements apart outside.',
        options: [
          { textBn: 'padding', textEn: 'padding', isCorrect: true },
          { textBn: 'align', textEn: 'align', isCorrect: false },
          { textBn: 'href', textEn: 'href', isCorrect: false },
          { textBn: 'hr', textEn: 'hr', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'বায়ো কার্ডের <a> ট্যাগটি ক্লিকযোগ্য লিংক হিসেবে কাজ করার জন্য কোন অ্যাট্রিবিউটটি বাধ্যতামূলক?',
        questionEn: 'Which attribute is required on an <a> element so clicking it actually navigates somewhere?',
        explanationBn: 'href ছাড়া <a> ট্যাগ শুধুই সাধারণ টেক্সটের মতো আচরণ করে, ক্লিকেবল লিংক হয় না।',
        explanationEn: 'Without href, an <a> tag is just a placeholder and not an interactive hyperlink.',
        options: [
          { textBn: 'href', textEn: 'href', isCorrect: true },
          { textBn: 'src', textEn: 'src', isCorrect: false },
          { textBn: 'title', textEn: 'title', isCorrect: false },
          { textBn: 'style', textEn: 'style', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'project-2',
    groupKey: 'html-tutorial',
    sortOrder: 145, // positioned cleanly after 14. css
    isSinglePage: true,
    titleBn: 'HTML প্রজেক্ট II',
    titleEn: 'HTML Project II',
    contentBn: `**Formatting, Quotations, Comments, Colors ও Internal CSS**—এই ৫টি অধ্যায়ের জ্ঞান ঝালাই করতে এবার বানাও একটি **প্রিমিয়াম উক্তি ও ফিচার কার্ড (Quote Spotlight Card)**।

এখানে প্রতিটা ট্যাগে বারবার \`style="..."\` না লিখে হেডের ভেতর **\`<style>\`** ব্লক (Internal CSS) দিয়ে কার্ডটিকে সুন্দর লুক দিতে হবে!

## যা যা থাকতে হবে

১. কোডের শুরুতে পাঠকের সুবিধার্থে একটি **HTML Comment** (\`<!-- ... -->\`) রাখো।
২. একটা সুন্দর \`<blockquote>\` উক্তি লেখো এবং গুরুত্বপূর্ণ শব্দগুলোকে \`<mark>\` ও \`<strong>\` দিয়ে হাইলাইট করো।
৩. উৎস বা লেখকের নাম দেখাতে \`<cite>\` ট্যাগ দাও।
৪. কার্ডের রং (\`HEX\` বা \`RGBA\`), বর্ডার আর প্যাডিং ইনলাইন নয়—**Internal \`<style>\`** ক্লাস ব্যবহার করে দাও।

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    .quote-card {
      font-family: sans-serif;
      padding: 20px;
      border-radius: 12px;
      /* এখানে background ও color (HEX বা RGBA) যোগ করো */
    }
  </style>
</head>
<body>
  <!-- এখানে কার্ডের HTML লিখো -->
  <div class="quote-card">
    <blockquote>
      সিম্পল HTML দিয়েও সুন্দর ওয়েব তৈরি সম্ভব।
    </blockquote>
    <p>— লেখক</p>
  </div>
</body>
</html>
\`\`\`

[[tip]]
ব্যাকগ্রাউন্ডে হালকা স্বচ্ছ কালার দিতে \`rgba(34, 197, 94, 0.12)\` এবং বর্ডারে \`1px solid #22C55E\` ব্যবহার করে দেখো—লাইট ও ডার্ক দুই থিমেই অসাধারণ ফুটে উঠবে!
[[/tip]]

[[solution]]
সম্পূর্ণ কোডটি চালিয়ে দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    .quote-card {
      font-family: sans-serif;
      background: rgba(34, 197, 94, 0.12);
      border: 1px solid #22C55E;
      padding: 22px;
      border-radius: 12px;
    }
    .quote-text {
      margin: 0 0 12px;
      font-size: 17px;
      line-height: 1.6;
    }
    .quote-author {
      margin: 0;
      font-size: 13px;
      opacity: 0.8;
    }
  </style>
</head>
<body>
  <!-- ফিচারড কোট কার্ড সেকশন -->
  <div class="quote-card">
    <blockquote class="quote-text" cite="https://devschool.example.com">
      "ভালো কোড শুধু মেশিনকে বোঝানোর জন্য নয়—<mark>মানুষের পড়ার মতো</mark> <strong>পরিষ্কার</strong> হতে হয়।"
    </blockquote>
    <p class="quote-author">— <cite>DevSchool গাইডলাইন</cite></p>
  </div>
</body>
</html>
\`\`\`
[[/solution]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Now that you know **Text Formatting, Quotations, Comments, Colors, and CSS**, let's combine them into a sleek **Quote Spotlight Card** powered by **Internal CSS**!

Instead of repeating inline \`style="..."\` attributes on every tag, move your styling cleanly into a \`<style>\` block and pair it with semantic formatting tags.

## Requirements

1. Add a descriptive **HTML comment** (\`<!-- ... -->\`) above the card markup.
2. Wrap the quote inside **\`<blockquote cite="...">\`**, highlighting key words with **\`<mark>\`** and **\`<strong>\`**.
3. Credit the source using a semantic **\`<cite>\`** tag.
4. Style the card inside **\`<style>\`** using **HEX** or **RGBA** colors.

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    .quote-card {
      font-family: sans-serif;
      padding: 20px;
      border-radius: 12px;
      /* Add background, border, and colors here */
    }
  </style>
</head>
<body>
  <!-- Add your quote card HTML here -->
  <div class="quote-card">
    <blockquote>
      Simple, clean markup beats fragile complexity every time.
    </blockquote>
    <p>— Author</p>
  </div>
</body>
</html>
\`\`\`

[[tip]]
Using \`rgba(34, 197, 94, 0.12)\` for the background tint keeps your card crisp on both Light and Dark themes!
[[/tip]]

[[solution]]
Run this complete reference card to compare:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    .quote-card {
      font-family: sans-serif;
      background: rgba(34, 197, 94, 0.12);
      border: 1px solid #22C55E;
      padding: 22px;
      border-radius: 12px;
    }
    .quote-text {
      margin: 0 0 12px;
      font-size: 17px;
      line-height: 1.6;
    }
    .quote-author {
      margin: 0;
      font-size: 13px;
      opacity: 0.85;
    }
  </style>
</head>
<body>
  <!-- Featured developer quote card -->
  <div class="quote-card">
    <blockquote class="quote-text" cite="https://devschool.example.com">
      "Programs must be written for <mark>people to read</mark>, and only <strong style="color: #22C55E;">incidentally</strong> for machines to execute."
    </blockquote>
    <p class="quote-author">— <cite>Harold Abelson</cite></p>
  </div>
</body>
</html>
\`\`\`
[[/solution]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML-এ কোনো বই, প্রবন্ধ বা উদ্ধৃতির শিরোনাম/উৎস বোঝাতে কোন সেমান্টিক ট্যাগ ব্যবহার করা হয়?',
        questionEn: 'Which semantic HTML element marks the title or source of a quoted work?',
        explanationBn: '<cite> ট্যাগ বই, আর্টিকেল বা কাজের উৎস নির্দেশ করে এবং ডিফল্টভাবে ইতালিক দেখায়।',
        explanationEn: '<cite> identifies the title of a creative work or source and typically renders in italics.',
        options: [
          { textBn: '<cite>', textEn: '<cite>', isCorrect: true },
          { textBn: '<mark>', textEn: '<mark>', isCorrect: false },
          { textBn: '<!-- -->', textEn: '<!-- -->', isCorrect: false },
          { textBn: '<style>', textEn: '<style>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'rgba(34, 197, 94, 0.12) কালার ভ্যালুতে শেষের 0.12 সংখ্যাটি কী নিয়ন্ত্রণ করে?',
        questionEn: 'In rgba(34, 197, 94, 0.12), what does the final value 0.12 control?',
        explanationBn: 'RGBA-এর চতুর্থ মান Alpha (0.0 সম্পূর্ণ স্বচ্ছ থেকে 1.0 সম্পূর্ণ গাঢ়) — অর্থাৎ রঙের স্বচ্ছতা নিয়ন্ত্রণ করে।',
        explanationEn: 'The fourth number is Alpha (transparency), ranging from 0.0 (invisible) to 1.0 (fully opaque).',
        options: [
          { textBn: 'রঙের স্বচ্ছতা (Opacity / Alpha)', textEn: 'Color transparency (Alpha opacity)', isCorrect: true },
          { textBn: 'বর্ডারের পুরুত্ব', textEn: 'Border thickness in pixels', isCorrect: false },
          { textBn: 'ফন্টের সাইজ', textEn: 'Font size scaling', isCorrect: false },
          { textBn: 'প্যাডিংয়ের পরিমাণ', textEn: 'Container padding ratio', isCorrect: false },
        ],
      },
    ],
  },
]
