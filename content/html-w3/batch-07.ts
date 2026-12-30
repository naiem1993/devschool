import type { HtmlChapterDef } from './types'

/**
 * Batch 7 (Lessons 31–35):
 *   31. computercode — HTML Computercode
 *   32. semantics    — HTML Semantics
 *   33. style-guide  — HTML Style Guide
 *   34. entities     — HTML Entities
 *   35. symbols      — HTML Symbols
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_07: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 31. HTML Computercode
  // ────────────────────────────────────────────────────────────
  {
    slug: 'computercode',
    groupKey: 'html-tutorial',
    sortOrder: 31,
    titleBn: 'HTML কম্পিউটারকোড এলিমেন্টস',
    titleEn: 'HTML Computer Code Elements',
    contentBn: `টেকনিক্যাল ব্লগ, ডকুমেন্টেশন কিংবা এই DevSchool-এর মতো টিউটোরিয়াল সাইটে লেখার মাঝখানে কিবোর্ড শর্টকাট (\`Ctrl + S\`), কোডের লাইন, টার্মিনালের আউটপুট বা গাণিতিক ভেরিয়েবল আলাদাভাবে বোঝানোর দরকার হয়। HTML-এ সেজন্য ৪টি ডেডিকেটেড **Computercode ট্যাগ** আছে: \`<kbd>\`, \`<code>\`, \`<samp>\` এবং \`<var>\`।

## ৪টি ট্যাগ কোনটা কিসের জন্য?

| ট্যাগ | অর্থ | কোথায় ব্যবহার করবা |
| --- | --- | --- |
| \`<kbd>\` | Keyboard Input | ইউজার কিবোর্ডে যা চাপবে (যেমন \`Ctrl + C\`, \`Enter\`) |
| \`<code>\` | Computer Code | প্রোগ্রামিং কোড বা কমান্ড (যেমন \`npm run build\`) |
| \`<samp>\` | Sample Output | প্রোগ্রাম বা টার্মিনাল থেকে আসা আউটপুট বা এরর মেসেজ |
| \`<var>\` | Variable | গণিতের সূত্র বা প্রোগ্রামের ভেরিয়েবল (সাধারণত ইতালিক দেখায়) |

## সুন্দর কিবোর্ড বোতাম ও কোড ব্লক (TryIt)

\`<code>\` একাই নতুন লাইন ধরে রাখতে পারে না—তাই বহু লাইনের কোড দেখাতে সবসময় **\`<pre>\`-এর ভেতর \`<code>\`** বসাতে হয়:

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.8;">
  <p>
    ফাইল সেভ করতে চাপো:
    <kbd style="background: #1e293b; color: #f8fafc; padding: 2px 7px; border-radius: 5px; border: 1px solid #475569; font-family: monospace;">Ctrl</kbd>
    +
    <kbd style="background: #1e293b; color: #f8fafc; padding: 2px 7px; border-radius: 5px; border: 1px solid #475569; font-family: monospace;">S</kbd>
  </p>

  <p>টার্মিনালে এই কমান্ড চালাও: <code>npm run dev</code></p>

  <p>টার্মিনাল উত্তর দেবে: <samp style="color: #22C55E; font-weight: bold;">Ready in 420ms on port 3000</samp></p>

  <p>ত্রিভুজের ক্ষেত্রফল: <var>A</var> = ½ × <var>b</var> × <var>h</var></p>

  <pre style="background: #050806; color: #4ADE80; padding: 12px; border-radius: 8px; overflow-x: auto;"><code>const x = 10;
const y = 20;
console.log(x + y);</code></pre>
</div>
\`\`\`

[[warn]]
**সবচেয়ে বড় ভুল — \`<code>\`-এর ভেতর HTML ট্যাগ সরাসরি লেখা!** তুমি যদি লেখো \`<code><p>হ্যালো</p></code>\`, ব্রাউজার ওটাকে কোড হিসেবে না দেখিয়ে সত্যিকারের প্যারাগ্রাফ বানিয়ে ফেলবে! কোডের ভেতর কোনো HTML ট্যাগ *দেখাতে* চাইলে \`<\` বদলে **\`&lt;\`** এবং \`>\` বদলে **\`&gt;\`** লিখতে হবে: \`<code>&lt;p&gt;হ্যালো&lt;/p&gt;</code>\`।
[[/warn]]

[[tip]]
ডিফল্ট \`<kbd>\` দেখতে একদম সাদামাটা monospace লেখা—সামান্য \`border\`, \`padding\` আর \`border-radius\` দিলেই একদম আসল কিবোর্ডের বাটনের মতো প্রিমিয়াম লুক চলে আসে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Writing technical tutorials, README files, or release notes often means mixing prose with keyboard shortcuts, code snippets, terminal errors, and math formulas. HTML gives you four semantic **computer code tags** so browsers and screen readers know the difference: **\`<kbd>\`**, **\`<code>\`**, **\`<samp>\`**, and **\`<var>\`**.

## Four tags at a glance

| Tag | Stands for | Use it for |
| --- | --- | --- |
| \`<kbd>\` | Keyboard input | Keys or shortcuts the user presses (\`Ctrl + C\`, \`Esc\`) |
| \`<code>\` | Source code | Function names, CLI commands, inline snippets |
| \`<samp>\` | Sample output | Text printed back by a terminal or program |
| \`<var>\` | Variable | Math or programming variables (renders italic by default) |

## Styled keycaps, output, and multi-line code blocks

Remember: \`<code>\` by itself collapses line breaks like any inline element. Wrap multi-line snippets inside **\`<pre><code>...</code></pre>\`** so indentation survives:

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.8;">
  <p>
    Save changes with
    <kbd style="background: #1e293b; color: #f8fafc; padding: 2px 7px; border-radius: 5px; border: 1px solid #475569; font-family: monospace;">Ctrl</kbd>
    +
    <kbd style="background: #1e293b; color: #f8fafc; padding: 2px 7px; border-radius: 5px; border: 1px solid #475569; font-family: monospace;">S</kbd>.
  </p>

  <p>Run <code>git status</code> to inspect modified files.</p>

  <p>Terminal prints: <samp style="color: #22C55E; font-weight: bold;">nothing to commit, working tree clean</samp></p>

  <p>Pythagorean formula: <var>a</var><sup>2</sup> + <var>b</var><sup>2</sup> = <var>c</var><sup>2</sup></p>

  <pre style="background: #050806; color: #4ADE80; padding: 12px; border-radius: 8px; overflow-x: auto;"><code>function greet(name) {
  return "Hi, " + name;
}</code></pre>
</div>
\`\`\`

[[warn]]
**\`<code>\` does NOT disable HTML parsing!** If you type \`<code><h1>Hello</h1></code>\`, the browser still renders a giant \`<h1>\` heading inside the code tag. Whenever you display HTML tags *as text*, escape angle brackets into \`&lt;\` and \`&gt;\` (\`<code>&lt;h1&gt;Hello&lt;/h1&gt;</code>\`).
[[/warn]]

[[tip]]
Out of the box, \`<kbd>\` looks plain monospace. Adding a 1px border, subtle shadow, and tiny padding instantly turns shortcuts into tactile keycaps—readers love the polish.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্লগে বহু লাইনের প্রোগ্রামিং কোড সঠিক ইন্ডেন্টেশন ও নতুন লাইনসহ দেখাতে কোন দুটি ট্যাগ একসাথে ব্যবহার করা সবচেয়ে সঠিক?',
        questionEn: 'Which combination preserves line breaks and indentation when displaying a multi-line code snippet?',
        explanationBn: '<code> শুধু কোড অর্থ বোঝায় (whitespace ধরে রাখে না), তাই বহু লাইনের কোড দেখাতে <pre>-এর ভেতর <code> রাখতে হয়।',
        explanationEn: '<pre> preserves whitespace and line breaks while <code> marks the content semantically as source code.',
        options: [
          { textBn: '<pre> এবং <code>', textEn: '<pre> wrapping <code>', isCorrect: true },
          { textBn: '<p> এবং <kbd>', textEn: '<p> wrapping <kbd>', isCorrect: false },
          { textBn: '<code> এবং <var>', textEn: '<code> wrapping <var>', isCorrect: false },
          { textBn: '<samp> এবং <br>', textEn: '<samp> with <br>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইউজারকে কিবোর্ডে Ctrl + V চাপতে বলার সময় কোন ট্যাগ দিয়ে Ctrl ও V ঘিরে রাখা উচিত?',
        questionEn: 'Which HTML element semantically marks keyboard shortcuts like Ctrl + V?',
        explanationBn: 'কিবোর্ডের বাটন বা টাইপ করা কমান্ড বোঝাতে <kbd> (Keyboard input) ব্যবহার হয়।',
        explanationEn: '<kbd> stands for keyboard input and marks keys or key combinations pressed by the user.',
        options: [
          { textBn: '<kbd>', textEn: '<kbd>', isCorrect: true },
          { textBn: '<samp>', textEn: '<samp>', isCorrect: false },
          { textBn: '<key>', textEn: '<key>', isCorrect: false },
          { textBn: '<var>', textEn: '<var>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 32. HTML Semantics
  // ────────────────────────────────────────────────────────────
  {
    slug: 'semantics',
    groupKey: 'html-tutorial',
    sortOrder: 32,
    titleBn: 'HTML সেমান্টিক এলিমেন্টস',
    titleEn: 'HTML Semantic Elements',
    contentBn: `**Semantic HTML** মানে এমন ট্যাগ ব্যবহার করা, যেগুলোর নাম দেখেই মানুষ আর ব্রাউজার—দুজনেই স্পষ্ট বুঝতে পারে ভেতরে কী আছে।

তুলনা করে দেখো:
- **Non-semantic:** \`<div>\` আর \`<span>\` — এগুলো শুধু খালি বক্স, ভেতরে মেনু না ফুটার কিছুই বোঝা যায় না।
- **Semantic:** \`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, \`<section>\`, \`<aside>\`, \`<footer>\`, \`<figure>\`, \`<time>\` — ট্যাগের নামই পরিচয় বলে দেয়!

## জাভাস্ক্রিপ্ট ছাড়াই অ্যাকর্ডিয়ন + টাইম ট্যাগ (TryIt)

HTML5-এর দারুণ দুটো semantic ট্যাগ **\`<details>\` ও \`<summary>\`** দিয়ে তুমি এক লাইন JavaScript না লিখেই ক্লিকেবল প্রশ্ন-উত্তর (FAQ) বানাতে পারো! রান করে ক্লিক করে দেখো:

\`\`\`html
<article style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; padding: 16px;">
  <header>
    <h2 style="margin: 0 0 4px; color: #22C55E;">কেন Semantic HTML লিখবো?</h2>
    <p style="margin: 0 0 12px; font-size: 12px; color: #64748b;">
      প্রকাশিত: <time datetime="2026-12-29">২৯ ডিসেম্বর, ২০২৬</time>
    </p>
  </header>

  <p>ভালো semantic কোড SEO র‍্যাংকিং বাড়ায় ও স্ক্রিন রিডারে পড়া সহজ করে।</p>

  <details style="background: rgba(34, 197, 94, 0.08); padding: 10px 12px; border-radius: 8px; margin-top: 10px;">
    <summary style="cursor: pointer; font-weight: bold;">
      &lt;section&gt; নাকি &lt;article&gt; — কখন কোনটা নেবো? (ক্লিক করো)
    </summary>
    <p style="margin: 8px 0 0; font-size: 14px;">
      লেখাটা যদি নিজেই স্বয়ংসম্পূর্ণ হয় (যেমন ব্লগ পোস্ট বা প্রোডাক্ট কার্ড) তবে <strong>&lt;article&gt;</strong>।
      আর এক পেজের ভেতর সম্পর্কিত থিম আলাদা করতে চাইলে <strong>&lt;section&gt;</strong>।
    </p>
  </details>
</article>
\`\`\`

## \`<section>\` বনাম \`<article>\` — আর কখনোই গুলাবে না

একটা সহজ প্রশ্ন করো নিজেকে: *"এই অংশটুকু কেটে আলাদা আরেকটি ওয়েবসাইটে দিয়ে দিলে কি পাঠক বুঝতে পারবে?"*
- **হ্যাঁ** (যেমন নিউজ, ব্লগ পোস্ট, ইউজার রিভিউ, ফোরাম কার্ড) → **\`<article>\`**
- **না**, এটা পুরো পেজেরই এক অংশ মাত্র (যেমন ল্যান্ডিং পেজের "ফিচারস" বা "যোগাযোগ" অংশ) → **\`<section>\`**

## Semantic কোডের ৩টি আসল লাভ

১. **SEO (Google বুঝতে পারে):** সার্চ ইঞ্জিন \`<main>\` ও \`<article>\`-এর লেখাকে সাইডবার বা ফুটারের চেয়ে বেশি গুরুত্ব দেয়।
২. **Accessibility:** দৃষ্টিপ্রতিবন্ধী ইউজাররা এক বাটনে সরাসরি \`<nav>\` এড়িয়ে \`<main>\`-এ চলে যেতে পারেন।
৩. **ডেভেলপারের শান্তি:** ছয় মাস পর কোড খুললে \`</div></div></div>\` গোনার চেয়ে \`</article>\` দেখা অনেক সহজ!

[[tip]]
\`<time datetime="2026-12-29">আজ</time>\` ব্যবহার করলে ভেতরে মানুষের বোঝার মতো বাংলা/ইংরেজি তারিখ থাকবে, আর মেশিন বা Google নিখুঁতভাবে \`datetime\` থেকে তারিখ পড়ে নেবে!
[[/tip]]

[[warn]]
অলংকারের জন্য শুধু বক্স সাজাতে \`<section>\` ব্যবহার কোরো না। W3Schools ও HTML স্পেক অনুযায়ী প্রতিটি \`<section>\`-এ সাধারণত অন্তত একটা হেডিং (\`<h2>\`–\`<h6>\`) থাকা উচিত—নাহলে নিছক স্টাইল র‍্যাপারের জন্য \`<div>\`-ই সেরা।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**Semantic HTML** simply means choosing tags whose names describe the *meaning* of the content inside—not just how it looks on screen.

- **Non-semantic:** \`<div>\`, \`<span>\` — tell browsers nothing about what's inside.
- **Semantic:** \`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, \`<section>\`, \`<aside>\`, \`<footer>\`, \`<figure>\`, \`<time>\` — self-explanatory to humans, Google crawlers, and screen readers alike.

## Zero-JS interactive FAQ with \`<details>\` & \`<summary>\`

Two underrated semantic elements—**\`<details>\`** and **\`<summary>\`**—give you an accessible expand/collapse widget with zero JavaScript. Click the summary line below to try it:

\`\`\`html
<article style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; padding: 16px;">
  <header>
    <h2 style="margin: 0 0 4px; color: #22C55E;">Why Semantic HTML Pays Off</h2>
    <p style="margin: 0 0 12px; font-size: 12px; color: #64748b;">
      Updated <time datetime="2026-12-29">December 29, 2026</time>
    </p>
  </header>

  <p>Clean landmarks help screen readers jump straight to content and give search engines clear structure.</p>

  <details style="background: rgba(34, 197, 94, 0.08); padding: 10px 12px; border-radius: 8px; margin-top: 10px;">
    <summary style="cursor: pointer; font-weight: bold;">
      &lt;section&gt; vs. &lt;article&gt; — quick rule (click to expand)
    </summary>
    <p style="margin: 8px 0 0; font-size: 14px;">
      Could it stand completely on its own in an RSS feed? Use <strong>&lt;article&gt;</strong>.
      Is it one themed chapter inside a larger page? Use <strong>&lt;section&gt;</strong>.
    </p>
  </details>
</article>
\`\`\`

## \`<article>\` vs. \`<section>\` without overthinking it

- **\`<article>\`**: Self-contained pieces—blog posts, news stories, product cards, user comments. (Yes, an \`<article>\` can contain multiple \`<section>\`s, and a \`<section>\` can hold multiple \`<article>\` cards!)
- **\`<section>\`**: Groups related content under a clear theme (like *"Pricing"* or *"Testimonials"* on a landing page).

[[warn]]
**Don't swap every \`<div>\` blindly for \`<section>\`!** By HTML spec, a \`<section>\` represents a distinct document outline item and normally deserves its own heading (\`<h2>\`–\`<h6>\`). If you just need a flex wrapper or spacing box with no heading, \`<div>\` is still the honest choice.
[[/warn]]

[[tip]]
Machine-readable dates: \`<time datetime="2026-12-29">Dec 29</time>\` keeps the UI friendly for readers while giving search engines and calendar tools an exact ISO timestamp.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো JavaScript ছাড়াই ক্লিক করে খোলা-বন্ধ করা যায় এমন FAQ বা অ্যাকর্ডিয়ন বানাতে কোন semantic ট্যাগ জোড়া ব্যবহার হয়?',
        questionEn: 'Which semantic HTML tag pair creates a clickable expand/collapse widget with zero JavaScript?',
        explanationBn: '<details> বক্সের ভেতর প্রথম শিশু হিসেবে <summary> রাখলে ব্রাউজার নিজে থেকেই ক্লিকেবল টগল তৈরি করে দেয়।',
        explanationEn: '<details> paired with a <summary> heading creates a native browser toggle widget without JS.',
        options: [
          { textBn: '<details> এবং <summary>', textEn: '<details> and <summary>', isCorrect: true },
          { textBn: '<accordion> এবং <title>', textEn: '<accordion> and <title>', isCorrect: false },
          { textBn: '<section> এবং <caption>', textEn: '<section> and <caption>', isCorrect: false },
          { textBn: '<toggle> এবং <label>', textEn: '<toggle> and <label>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোনটি একটি স্বতন্ত্র ও সম্পূর্ণ কন্টেন্ট, যেটিকে <article> ট্যাগের ভেতরে রাখা সবচেয়ে মানানসই?',
        questionEn: 'Which piece of content best belongs inside an <article> element?',
        explanationBn: 'ব্লগ পোস্ট, নিউজ বা প্রোডাক্ট কার্ড নিজেরাই স্বয়ংসম্পূর্ণ—অন্য পেজে নিলেও এদের অর্থ অটুট থাকে, তাই এগুলো <article>।',
        explanationEn: 'A self-contained blog post or comment card makes sense independently, making <article> the ideal fit.',
        options: [
          { textBn: 'একটি সম্পূর্ণ ব্লগ পোস্ট বা নিউজ কার্ড', textEn: 'A standalone blog post or news card', isCorrect: true },
          { textBn: 'সাইটের উপরের মেইন মেনুবার', textEn: 'The site-wide navigation bar', isCorrect: false },
          { textBn: 'কপিরাইট লেখা ফুটার', textEn: 'The page copyright footer', isCorrect: false },
          { textBn: 'শুধু একটি শব্দ মোটা করা', textEn: 'Bolding a single word inside a sentence', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 33. HTML Style Guide
  // ────────────────────────────────────────────────────────────
  {
    slug: 'style-guide',
    groupKey: 'html-tutorial',
    sortOrder: 33,
    titleBn: 'HTML স্টাইল গাইড (Clean Code)',
    titleEn: 'HTML Style Guide',
    contentBn: `ব্রাউজার অনেক সময় এলোমেলো, অর্ধেক ভাঙা HTML-ও ক্ষমা করে চালিয়ে দেয়—কিন্তু মানুষ আর টিমের অন্য ডেভেলপাররা তা করে না! পরিষ্কার, পড়তে আরামদায়ক ও বাগ-মুক্ত কোড লেখার জন্য অভিজ্ঞ ডেভেলপারদের একটা নির্দিষ্ট **HTML Style Guide** থাকে।

## পরিষ্কার HTML লেখার ৮টি গোল্ডেন নিয়ম

১. **সবার আগে \`<!DOCTYPE html>\` দাও:** পুরোনো Quirks Mode এড়াতে।
২. **ট্যাগ ও অ্যাট্রিবিউট ছোট হাতে (lowercase) লেখো:** \`<SECTION>\` নয়, \`<section>\`; \`HREF=\` নয়, \`href=\`।
৩. **সব জোড়া ট্যাগ বন্ধ করো:** যদিও \`<p>\` আর \`<li>\` না বন্ধ করলেও কখনো চলে যায়, তবু সবসময় \`</p>\`, \`</li>\` বন্ধ রাখো।
৪. **সব অ্যাট্রিবিউটে কোটেশন দাও ও \`=\`-এর পাশে স্পেস দিও না:**
   - ✅ \`<a href="about.html" class="nav-link">\`
   - ❌ \`<a href = about.html class = nav-link>\`
৫. **ছবিতে সবসময় \`alt\`, \`width\`, \`height\` দাও:** পেজ লাফাবে না, SEO বাড়বে।
৬. **\`<html>\`-এ \`lang\`, আর \`<head>\`-এ \`UTF-8\` ও \`viewport\` রাখো:** যেমন \`<html lang="bn">\`।
৭. **ইনডেন্টেশন ঠিক রাখো (২ স্পেস):** ট্যাগের ভেতরের শিশু ট্যাগগুলো ২ স্পেস ডানে সরিয়ে লিখলে কাঠামো চোখেই পড়া যায়। Tab আর Space মিশিয়ে ফেলবে না।
৮. **ফাইলের নাম ছোট হাতে + হাইফেন দিয়ে লেখো:** \`about-us.html\` ভালো; \`About Us Final.HTML\` লিখলে Linux সার্ভারে \`%20\` আর Case-sensitivity ঝামেলায় লিংক ভেঙে যাবে!

## জগাখিচুড়ি কোড বনাম পরিষ্কার কোড

\`\`\`html
<!-- ❌ পড়তে কষ্টকর (বড় হাতের ট্যাগ, কোটেশন নেই, ইনডেন্টেশন নেই) -->
<!-- <DIV CLASS = card><H2>নোট</H2><P>হ্যালো</DIV> -->

<!-- ✅ পরিষ্কার, টিম-রেডি কোড -->
<section class="card" style="font-family: sans-serif; border-left: 4px solid #22C55E; padding: 12px 16px;">
  <h2 style="margin-top: 0;">ক্লিন কোড অভ্যাস</h2>
  <p style="margin-bottom: 0;">
    ছোট হাতের ট্যাগ, ডাবল কোটেশন ও ২-স্পেস ইনডেন্টেশন কোড পড়াকে সহজ করে।
  </p>
</section>
\`\`\`

[[warn]]
**ফাইলের নামে বড় হাতের অক্ষর (Case Sensitivity) ফাঁদ:** Windows-এ \`Home.html\` আর \`home.html\` এক ফাইল ধরলেও Vercel বা Linux-এর আসল সার্ভারে দুটো সম্পূর্ণ আলাদা ফাইল! লিংকে \`href="home.html"\` লিখে ফাইল \`Home.html\` সেভ করলে পিসিতে চলবে, লাইভ সার্ভারে **404 Not Found** আসবে! তাই সব ফাইল ও ফোল্ডারের নাম সবসময় **lowercase + hyphen** (\`my-page.html\`) রাখো।
[[/warn]]

[[tip]]
VS Code ব্যবহার করলে ফাইল সেভের সময় স্বয়ংক্রিয়ভাবে সুন্দর সাজিয়ে দিতে **Prettier** এক্সটেনশন ইনস্টল করে *Format On Save* চালু করে রাখো—ইনডেন্টেশন নিয়ে আর কখনোই মাথা ঘামাতে হবে না!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `HTML browsers are notoriously forgiving—they'll cheerfully guess their way through missing closing tags, random caps, and messy spacing. Humans reading your code six months later (or your teammates tomorrow) aren't nearly as thrilled.

Following a clean **HTML style guide** prevents subtle deployment bugs and makes every file effortless to scan.

## 8 clean HTML habits every team appreciates

1. **Always declare \`<!DOCTYPE html>\`** on line one so browsers stay out of legacy quirks mode.
2. **Stick to lowercase** for element names and attributes (\`<section class="card">\`, never \`<SECTION CLASS="card">\`).
3. **Close every non-void element** (\`</p>\`, \`</li>\`)—never rely on the browser to guess where a block ends.
4. **Always quote attribute values** and keep zero spaces around \`=\`: \`class="btn"\`, never \`class = btn\`.
5. **Include \`alt\`, \`width\`, and \`height\` on images** to stop layout shifts and keep accessibility intact.
6. **Set \`lang\` on \`<html>\`, plus \`UTF-8\` and \`viewport\` in \`<head>\`**.
7. **Indent cleanly with 2 spaces** so parent/child hierarchy jumps off the screen.
8. **Use lowercase, hyphenated filenames:** \`about-us.html\`, never \`About Us (1).HTML\`.

## Messy vs. clean markup side by side

\`\`\`html
<!-- ❌ Hard to scan, fragile in larger files -->
<!-- <DIV CLASS = box><H2>Update</H2><P>Saved</DIV> -->

<!-- ✅ Calm, readable, team-ready HTML -->
<section class="box" style="font-family: sans-serif; border-left: 4px solid #22C55E; padding: 12px 16px;">
  <h2 style="margin-top: 0;">Clean Markup Habit</h2>
  <p style="margin-bottom: 0;">
    Lowercase tags, quoted attributes, and consistent 2-space indents prevent bugs before they happen.
  </p>
</section>
\`\`\`

[[warn]]
**The Windows-to-Linux filename trap:** On Windows or macOS, linking to \`about.html\` still finds \`About.html\`. The moment you deploy to Vercel, GitHub Pages, or any Linux server, filenames become **strictly case-sensitive**—and \`about.html\` suddenly throws a **404**. Always name files and folders strictly in **lowercase with hyphens** (\`contact-form.html\`).
[[/warn]]

[[tip]]
Don't waste energy fixing indentation by hand. Install **Prettier** in VS Code and switch on *Format On Save*—every time you hit Save, your tags align cleanly in milliseconds.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'লোকাল Windows পিসিতে ঠিক কাজ করলেও Vercel বা Linux লাইভ সার্ভারে 404 এরর এড়াতে ফাইল ও ফোল্ডারের নাম কীভাবে রাখা সবচেয়ে নিরাপদ?',
        questionEn: 'Why should HTML files and asset folders always be named in lowercase without spaces (like about-us.html)?',
        explanationBn: 'Linux/Vercel সার্ভার case-sensitive (ছোট-বড় হাত আলাদা ধরে) এবং স্পেস %20 হয়ে লিংক ঝামেলা করে—তাই lowercase + hyphen সবসময় নিরাপদ।',
        explanationEn: 'Production Linux servers are case-sensitive and spaces encode awkwardly as %20, making lowercase hyphenated names safest.',
        options: [
          { textBn: 'সব ছোট হাতের অক্ষর ও হাইফেন দিয়ে (about-us.html)', textEn: 'All lowercase with hyphens (about-us.html)', isCorrect: true },
          { textBn: 'CamelCase-এ স্পেস দিয়ে (About Us.HTML)', textEn: 'Title Case with spaces (About Us.HTML)', isCorrect: false },
          { textBn: 'নামের শুরুতে সংখ্যা ও স্পেস দিয়ে (01 Home.html)', textEn: 'Numbers and spaces (01 Home.html)', isCorrect: false },
          { textBn: 'একদম .html এক্সটেনশন ছাড়া', textEn: 'Without any .html extension', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'HTML Style Guide অনুযায়ী নিচের কোন লাইনটি সবচেয়ে পরিষ্কার ও সঠিক?',
        questionEn: 'According to modern HTML style guides, which snippet is formatted cleanly?',
        explanationBn: 'ছোট হাতের ট্যাগ ও অ্যাট্রিবিউট, = চিহ্নের পাশে স্পেস ছাড়া ডাবল কোটেশন, এবং ক্লোজিং ট্যাগ থাকায় এটিই সঠিক।',
        explanationEn: 'Lowercase tag and attributes, no spaces around =, double quotes, and explicit closing tag.',
        options: [
          { textBn: '<a href="pricing.html" class="cta-btn">দাম দেখুন</a>', textEn: '<a href="pricing.html" class="cta-btn">View pricing</a>', isCorrect: true },
          { textBn: '<A HREF = pricing.html CLASS = cta-btn>দাম দেখুন</A>', textEn: '<A HREF = pricing.html CLASS = cta-btn>View pricing</A>', isCorrect: false },
          { textBn: '<a href=pricing page.html>দাম দেখুন', textEn: '<a href=pricing page.html>View pricing', isCorrect: false },
          { textBn: '<A href="pricing.html">দাম দেখুন</a>', textEn: '<A href="pricing.html">View pricing</a>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 34. HTML Entities
  // ────────────────────────────────────────────────────────────
  {
    slug: 'entities',
    groupKey: 'html-tutorial',
    sortOrder: 34,
    titleBn: 'HTML এনটিটিজ (Entities)',
    titleEn: 'HTML Entities',
    contentBn: `ধরো তুমি বাংলায় বা ইংরেজিতে ব্লগ লিখছো: *"শিরোনামের জন্য \`<h1>\` ট্যাগ ব্যবহার করো"* — কিন্তু তুমি যদি সরাসরি কোডে \`<h1>\` লেখো, ব্রাউজার তো সেটাকে লেখা না ভেবে সত্যিকারের বড় শিরোনাম বানিয়ে ফেলবে!

\`<\`, \`>\`, \`&\`, \`"\` এই চিহ্নগুলো HTML-এর **সংরক্ষিত (reserved)** অক্ষর। এগুলোকে প্লেইন টেক্সট হিসেবে স্ক্রিনে দেখাতে চাইলে ব্যবহার করতে হয় **HTML Entities**—যেগুলো শুরু হয় \`&\` দিয়ে এবং শেষ হয় \`;\` দিয়ে।

## সবচেয়ে দরকারি HTML Entities

| আসল চিহ্ন | Entity নাম | Entity নাম্বার | কখন কাজে লাগে |
| --- | --- | --- | --- |
| \`<\` | \`&lt;\` | \`&#60;\` | কোডের ট্যাগ লেখা দেখাতে (যেমন \`&lt;p&gt;\`) |
| \`>\` | \`&gt;\` | \`&#62;\` | ট্যাগ বন্ধের \`>\` চিহ্ন দেখাতে |
| \`&\` | \`&amp;\` | \`&#38;\` | সাধারণ "A & B" বা URL-এর ভেতর লিখতে |
| \`"\` | \`&quot;\` | \`&#34;\` | ডাবল-কোটেড অ্যাট্রিবিউটের ভেতর \`"\` লিখতে |
| \`'\` | \`&apos;\` | \`&#39;\` | সিঙ্গেল কোটেশন দেখাতে |
| *(নন-ব্রেকিং স্পেস)* | \`&nbsp;\` | \`&#160;\` | দুটি শব্দ একসাথে জুড়ে রাখতে (লাইন ভেঙে আলাদা হবে না!) |

## ব্রাউজারে কোড দেখানো ও \`&nbsp;\` ট্রিক (TryIt)

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.8;">
  <p>
    ব্রাউজারে কোড হিসেবে প্রিন্ট করতে:
    <code>&lt;h1&gt;স্বাগতম&lt;/h1&gt;</code>
  </p>

  <p>কোম্পানির নাম: Rahim &amp; Sons</p>

  <p style="width: 140px; border: 1px dashed #22C55E; padding: 8px;">
    অফার দাম মাত্র ৳&nbsp;৫০০! (<strong>&amp;nbsp;</strong> থাকায় ৳ আর ৫০০ ভেঙে দুই লাইনে যাবে না)
  </p>
</div>
\`\`\`

## \`&nbsp;\` (Non-breaking space)-এর আসল কাজ কী?

HTML-এ এমনিতে দশটা স্পেস দিলেও একটায় পরিণত হয়—তাই অনেকেই \`&nbsp;&nbsp;&nbsp;&nbsp;\` দিয়ে লেখা ডানে সরাতে চায়। **এটা ভুল ব্যবহার!**

\`&nbsp;\`-এর আসল কাজ হলো **লাইন ভাঙা ঠেকানো**—যেমন \`100&nbsp;km/h\`, \`Mr.&nbsp;Karim\`, বা \`৳&nbsp;500\`। যেন লাইনের শেষে গিয়ে \`৳\` এক লাইনে আর \`500\` পরের লাইনে চলে না যায়!

[[warn]]
**Entity-র নাম Case-Sensitive!** \`&lt;\` কাজ করবে, কিন্তু \`&LT;\` ভুল দেখাবে। আর লেআউটে স্পেস বা ফাঁকা জায়গা বানাতে কখনো \`&nbsp;&nbsp;&nbsp;&nbsp;\` ব্যবহার কোরো না—সেটার জন্য CSS \`margin\` বা \`padding\` আছে।
[[/warn]]

[[tip]]
অ্যাকসেন্ট চিহ্ন (Diacritical marks) বানাতেও নাম্বার কাজে লাগে, যেমন \`a&#769;\` বা সরাসরি \`&aacute;\` = **á** — যদিও UTF-8 ব্যবহার করলে বেশিরভাগ সময় কপি-পেস্ট করা বর্ণও সরাসরি কাজ করে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Try typing *"Use the \`<h1>\` tag for your main heading"* inside a normal HTML paragraph. Unless you escape the angle brackets, the browser immediately assumes you opened a real heading element and swallows \`<h1>\` completely.

Because characters like \`<\`, \`>\`, and \`&\` have special meaning in HTML syntax, you print them literally using **HTML entities**—short codes starting with \`&\` and ending with \`;\`.

## Essential HTML entities you'll actually use

| Character | Entity Name | Number | Common use case |
| --- | --- | --- | --- |
| \`<\` | \`&lt;\` | \`&#60;\` | Printing HTML tags inside tutorials or docs |
| \`>\` | \`&gt;\` | \`&#62;\` | Closing bracket in visible code examples |
| \`&\` | \`&amp;\` | \`&#38;\` | "Ben &amp; Jerry's" or escaping query strings cleanly |
| \`"\` | \`&quot;\` | \`&#34;\` | Literal double quote inside double-quoted attributes |
| \`'\` | \`&apos;\` | \`&#39;\` | Literal apostrophe inside single quotes |
| *(non-breaking space)* | \`&nbsp;\` | \`&#160;\` | Gluing two words together so lines never break between them |

## Print HTML tags cleanly & prevent awkward wraps

Run this snippet—notice how the narrow dashed box forces wrapping, yet \`100&nbsp;km/h\` refuses to split across two lines:

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.8;">
  <p>
    Literal tag displayed on screen:
    <code>&lt;button&gt;Save&lt;/button&gt;</code>
  </p>

  <p>Brand label: Coffee &amp; Code</p>

  <p style="width: 140px; border: 1px dashed #22C55E; padding: 8px;">
    Top speed hits 100&nbsp;km/h cleanly without splitting "100" from "km/h".
  </p>
</div>
\`\`\`

## What \`&nbsp;\` is *actually* for

Many beginners spam \`&nbsp;&nbsp;&nbsp;&nbsp;\` to indent paragraphs. Please don't—CSS \`padding\` and \`margin\` handle layout spacing cleanly on all screen sizes.

Use \`&nbsp;\` (*non-breaking space*) strictly when two tokens belong glued together—like **\`$29&nbsp;USD\`**, **\`5:00&nbsp;PM\`**, or **\`Chapter&nbsp;4\`**—so the browser never strands \`5:00\` at the end of a line and \`PM\` on the next.

[[warn]]
**Entity names are case-sensitive.** \`&lt;\` renders \`<\`, while \`&LT;\` breaks and prints literally in most browsers. Also remember: never leave bare \`&\` unescaped inside HTML attributes like URLs when strict validity matters—\`&amp;\` is the clean habit.
[[/warn]]

[[tip]]
Need accents over letters (like **é** or **ñ**)? Both named entities (\`&eacute;\`) and pasted UTF-8 characters render reliably whenever \`<meta charset="UTF-8">\` is present.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ওয়েব পেজের স্ক্রিনে লেখা হিসেবে হুবহু "<p>" প্রিন্ট করে দেখাতে চাইলে HTML কোডে কী লিখতে হবে?',
        questionEn: 'How do you display the literal text "<p>" inside a web page without the browser treating it as a paragraph tag?',
        explanationBn: '< চিহ্নের জন্য &lt; (less than) এবং > চিহ্নের জন্য &gt; (greater than) ব্যবহার করতে হয়।',
        explanationEn: 'Escape < to &lt; and > to &gt; so the browser renders them as visible text.',
        options: [
          { textBn: '&lt;p&gt;', textEn: '&lt;p&gt;', isCorrect: true },
          { textBn: '&#p;', textEn: '&#p;', isCorrect: false },
          { textBn: '<lt>p</gt>', textEn: '<lt>p</gt>', isCorrect: false },
          { textBn: '&nbsp;p&nbsp;', textEn: '&nbsp;p&nbsp;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি লাইনের শেষে গিয়ে "50 kg" ভেঙে যেন "50" উপরের লাইনে আর "kg" নিচের লাইনে না নেমে যায়, সেজন্য মাঝে কী বসাতে হয়?',
        questionEn: 'What prevents "50 kg" from breaking across two lines at the end of a narrow paragraph?',
        explanationBn: 'Non-breaking space (&nbsp;) দুটো শব্দকে একসাথে জুড়ে রাখে, যাতে ওখানে লাইন না ভাঙে।',
        explanationEn: 'Using 50&nbsp;kg inserts a non-breaking space that keeps both parts on the same line.',
        options: [
          { textBn: '50&nbsp;kg', textEn: '50&nbsp;kg', isCorrect: true },
          { textBn: '50<br>kg', textEn: '50<br>kg', isCorrect: false },
          { textBn: '50&amp;kg', textEn: '50&amp;kg', isCorrect: false },
          { textBn: '50&quot;kg', textEn: '50&quot;kg', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 35. HTML Symbols
  // ────────────────────────────────────────────────────────────
  {
    slug: 'symbols',
    groupKey: 'html-tutorial',
    sortOrder: 35,
    titleBn: 'HTML সিম্বলস (Symbols)',
    titleEn: 'HTML Symbols',
    contentBn: `কিবোর্ডে তো সাধারণত **©**, **™**, **€**, **£**, **→**, **★**, বা **≠** বাটন থাকে না—তাহলে ফুটারে কপিরাইট চিহ্ন বা মেনুতে তীর চিহ্ন ওয়েবসাইটে আসে কীভাবে?

এসব বিশেষ চিহ্ন দেখানোর জন্য HTML তোমাকে দিয়েছে **HTML Symbols**, যেগুলো **Entity নাম** (\`&copy;\`), **Decimal নাম্বার** (\`&#169;\`), অথবা **Hex নাম্বার** (\`&#x00A9;\`)—যেকোনো একভাবেই লেখা যায়!

## প্রতিদিন কাজে লাগে এমন HTML সিম্বল লিস্ট

| প্রতীক | Entity নাম | Hex কোড | কাজ |
| --- | --- | --- | --- |
| \`©\` | \`&copy;\` | \`&#x00A9;\` | কপিরাইট (Copyright) |
| \`®\` | \`&reg;\` | \`&#x00AE;\` | রেজিস্টার্ড ট্রেডমার্ক |
| \`™\` | \`&trade;\` | \`&#x2122;\` | ট্রেডমার্ক (Trademark) |
| \`€\` / \`£\` | \`&euro;\` / \`&pound;\` | \`&#x20AC;\` / \`&#x00A3;\` | ইউরো ও পাউন্ড মুদ্রা |
| \`→\` / \`←\` | \`&rarr;\` / \`&larr;\` | \`&#x2192;\` / \`&#x2190;\` | ডানে ও বামে তীর চিহ্ন |
| \`✓\` | *(নাম নেই)* | \`&#10003;\` / \`&#x2713;\` | টিক চিহ্ন (Checkmark) |
| \`∞\` / \`≠\` | \`&infin;\` / \`&ne;\` | \`&#x221E;\` / \`&#x2260;\` | অসীম ও অসমান চিহ্ন |

## সিম্বল কার্ড বানিয়ে দেখে নাও (TryIt)

\`\`\`html
<div style="font-family: sans-serif; background: #050806; color: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #22C55E; line-height: 1.9;">
  <h3 style="color: #4ADE80; margin-top: 0;">ইউনিকোড সিম্বল শোরুম</h3>

  <p style="margin: 4px 0;">মুদ্রা: ৳৫০০ | &euro;50 | &pound;30 | &yen;1000</p>
  <p style="margin: 4px 0;">বাটন ও লিস্ট: &#10003; সম্পন্ন &nbsp;|&nbsp; &larr; আগের পেজ &nbsp;|&nbsp; পরের পেজ &rarr;</p>
  <p style="margin: 4px 0;">গণিত: a &ne; b, &pi; &asymp; 3.1416, &sum; মান, &infin;</p>
  <p style="margin: 4px 0; color: #94a3b8; font-size: 13px;">
    ফুটার উদাহরণ: &copy; 2026 DevSchool&trade; &bull; ব্র্যান্ড&reg;
  </p>
</div>
\`\`\`

## \`UTF-8\` থাকলে কপি-পেস্ট করা আর Entity লেখার পার্থক্য কী?

যেহেতু আধুনিক সব পেজেই \`<meta charset="UTF-8">\` থাকে, তুমি চাইলে সরাসরি \`©\` বা \`→\` কপি করে পেস্টও করতে পারো। কিন্তু **Entity বা Hex কোড (\`&copy;\`, \`&#x2192;\`)** লেখার দুটি সুবিধা আছে:
- যেকোনো পুরোনো টেক্সট এডিটর বা কোড ফাইলেও ASCII কোড হিসেবে নির্ভুল থাকে।
- কোড পড়ে সহজেই বোঝা যায় কোন চিহ্ন বসানো হয়েছে (বিশেষ করে অদৃশ্য বা দেখতে প্রায় একরকম চিহ্ন—যেমন \`–\` en-dash বনাম \`—\` em-dash: \`&ndash;\` vs \`&mdash;\`)।

[[tip]]
কোনো চিহ্নের নাম (\`&...;\`) না থাকলে—যেমন বাংলাদেশি টাকার চিহ্ন **৳** (\`&#2547;\` বা \`&#x09F3;\`) কিংবা স্টার **★** (\`&#9733;\`)—সেক্ষেত্রে সবসময় ইউনিকোড নাম্বার (\`&#...;\`) বা সরাসরি UTF-8 অক্ষর কাজ করবে!
[[/tip]]

[[note]]
একই চিহ্নের জন্য \`&#8364;\` (দশমিক) আর \`&#x20AC;\` (হেক্সাডেসিমাল, শুরুতে \`x\` থাকে)—দুটোই হুবহু **€** দেখায়! তোমার প্রজেক্টের ফন্ট যেন ওই চিহ্ন সাপোর্ট করে সেটাই শুধু খেয়াল রাখতে হয়।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Standard keyboards don't come with keys for **©**, **™**, **€**, **→**, **≠**, or **★**—yet you see them cleanly on footers, pricing tables, and UI buttons everywhere.

HTML displays any Unicode character outside your keyboard using **HTML symbols**—written as a named entity (\`&copy;\`), decimal code (\`&#169;\`), or hexadecimal code (\`&#x00A9;\`).

## High-mileage HTML symbols cheat-sheet

| Symbol | Name | Hex Code | Meaning |
| --- | --- | --- | --- |
| \`©\` | \`&copy;\` | \`&#x00A9;\` | Copyright sign |
| \`®\` | \`&reg;\` | \`&#x00AE;\` | Registered trademark |
| \`™\` | \`&trade;\` | \`&#x2122;\` | Trademark |
| \`€\` / \`£\` | \`&euro;\` / \`&pound;\` | \`&#x20AC;\` / \`&#x00A3;\` | Euro & Pound currency |
| \`←\` / \`→\` | \`&larr;\` / \`&rarr;\` | \`&#x2190;\` / \`&#x2192;\` | Left & right arrows |
| \`✓\` | *(use number)* | \`&#10003;\` / \`&#x2713;\` | Crisp checkmark |
| \`≠\` / \`∞\` | \`&ne;\` / \`&infin;\` | \`&#x2260;\` / \`&#x221E;\` | Not equal & infinity |

## Try symbols in a quick UI card

\`\`\`html
<div style="font-family: sans-serif; background: #050806; color: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #22C55E; line-height: 1.9;">
  <h3 style="color: #4ADE80; margin-top: 0;">HTML Symbols Showcase</h3>

  <p style="margin: 4px 0;">Currencies: &euro;49 &middot; &pound;39 &middot; &yen;5000</p>
  <p style="margin: 4px 0;">UI cues: &#10003; Verified &nbsp;|&nbsp; &larr; Previous &nbsp;|&nbsp; Next &rarr;</p>
  <p style="margin: 4px 0;">Math: x &ne; 0, &sum; total, &infin; loops</p>
  <p style="margin: 4px 0; color: #94a3b8; font-size: 13px;">
    Footer mark: &copy; 2026 DevSchool&trade; &bull; Brand&reg;
  </p>
</div>
\`\`\`

## Entity codes vs. pasting symbols directly

Because modern HTML uses \`<meta charset="UTF-8">\`, pasting \`©\` or \`→\` directly works fine too. Still, reaching for entities like **\`&mdash;\`** (—) or **\`&rarr;\`** (→) makes subtle lookalike characters unmistakable when someone reads your source code (comparing \`-\` vs \`&ndash;\` vs \`&mdash;\` at a glance).

[[tip]]
When a symbol doesn't have an English entity name—like a filled star **★** (\`&#9733;\`) or checkmark **✓** (\`&#10003;\`)—decimal (\`&#...;\`) or hex (\`&#x...;\`) codes cover every Unicode character on earth.
[[/tip]]

[[note]]
Spot the \`x\` prefix: **\`&#8364;\`** is base-10 decimal, while **\`&#x20AC;\`** is base-16 hexadecimal. Both render the exact same **€** symbol!
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ওয়েবসাইটের ফুটারে কপিরাইট চিহ্ন (©) দেখানোর জন্য সঠিক HTML entity কোনটি?',
        questionEn: 'Which HTML entity renders the copyright symbol (©) in a footer?',
        explanationBn: '&copy; বা &#169; কপিরাইট প্রতীক (©) প্রদর্শন করে—&reg; মানে ® এবং &trade; মানে ™।',
        explanationEn: '&copy; (or &#169;) renders ©, while &reg; renders ® and &trade; renders ™.',
        options: [
          { textBn: '&copy;', textEn: '&copy;', isCorrect: true },
          { textBn: '&reg;', textEn: '&reg;', isCorrect: false },
          { textBn: '&cr;', textEn: '&cr;', isCorrect: false },
          { textBn: '&c;', textEn: '&c;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'হেক্সাডেসিমাল সংখ্যা দিয়ে কোনো HTML সিম্বল (যেমন ইউরো চিহ্ন €) লিখতে চাইলে শুরুতে কী বসাতে হয়?',
        questionEn: 'When writing an HTML symbol using its hexadecimal Unicode value (like 20AC for €), what prefix must come before the hex digits?',
        explanationBn: 'দশমিক হলে শুধু &# এবং হেক্সাডেসিমাল হলে অবশ্যই &#x দিয়ে শুরু করতে হয় (যেমন &#x20AC;)।',
        explanationEn: 'Hexadecimal character references always start with &#x (e.g., &#x20AC;), whereas decimal uses &# without x.',
        options: [
          { textBn: '&#x (যেমন &#x20AC;)', textEn: '&#x (e.g., &#x20AC;)', isCorrect: true },
          { textBn: '&hex (যেমন &hex20AC;)', textEn: '&hex (e.g., &hex20AC;)', isCorrect: false },
          { textBn: '#0x (যেমন #0x20AC)', textEn: '#0x (e.g., #0x20AC)', isCorrect: false },
          { textBn: '&u (যেমন &u20AC;)', textEn: '&u (e.g., &u20AC;)', isCorrect: false },
        ],
      },
    ],
  },
]
