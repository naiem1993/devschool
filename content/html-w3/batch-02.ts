import type { HtmlChapterDef } from './types'

/**
 * Batch 2 (Lessons 06–10):
 *   06. attributes  — HTML Attributes
 *   07. headings    — HTML Headings
 *   08. paragraphs  — HTML Paragraphs
 *   09. styles      — HTML Styles
 *   10. formatting  — HTML Formatting
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_02: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 06. HTML Attributes
  // ────────────────────────────────────────────────────────────
  {
    slug: 'attributes',
    groupKey: 'html-tutorial',
    sortOrder: 6,
    titleBn: 'HTML অ্যাট্রিবিউটস',
    titleEn: 'HTML Attributes',
    contentBn: `একটা \`<a>\` ট্যাগ লিখে তুমি ব্রাউজারকে বললা *"এটা লিংক"* — কিন্তু ক্লিক করলে কোন ঠিকানায় যাবে? আবার \`<img>\` ট্যাগ দিয়ে বললা *"এখানে ছবি বসাও"* — কিন্তু কোন ছবি, আর কত বড়?

ট্যাগের ভেতরে যে **বাড়তি তথ্য** যোগ করা হয়, সেটাই **attribute**।

নিয়ম একটাই: attribute সবসময় **শুরুর (opening) ট্যাগের ভেতর** বসে, আর লেখা হয় \`name="value"\` ফরম্যাটে।

\`\`\`html
<a href="https://devschool.com" title="DevSchool হোমপেজে যাও">
  লিংকের ওপর মাউস ধরো
</a>

<p style="color: #22C55E; font-weight: bold;" title="হোভার করে দেখো">
  মাউস রাখলে ছোট টিপ দেখাবে!
</p>
\`\`\`

## প্রতিদিন কাজে লাগে এমন ৫টি অ্যাট্রিবিউট

| অ্যাট্রিবিউট | কোন ট্যাগে বসে | কী কাজ করে |
| --- | --- | --- |
| \`href\` | \`<a>\` | লিংকে ক্লিক করলে ইউজার কোন URL-এ যাবে |
| \`src\` | \`<img>\` | ছবির ফাইল বা লিংকের ঠিকানা |
| \`width\` / \`height\` | \`<img>\` | ছবির প্রস্থ ও উচ্চতা পিক্সেলে ঠিক করে দেয় |
| \`alt\` | \`<img>\` | ছবি না দেখালে বিকল্প লেখা, আর স্ক্রিন রিডারও এটা পড়ে |
| \`lang\` | \`<html>\` | পেজের ভাষা বলে দেয় (\`lang="bn"\`, \`lang="en"\`) |

\`\`\`html
<img
  src="https://placehold.co/300x110/22C55E/050806?text=DevSchool+Card"
  alt="সবুজ ব্যাকগ্রাউন্ডে DevSchool কার্ড"
  width="300"
  height="110"
/>
\`\`\`

[[warn]]
**স্পেস আর কোটেশনের ফাঁদ:** ভ্যালুর ভেতর স্পেস থাকলে কোটেশন না দিলে ব্রাউজার পরের শব্দটা কেটে ফেলে!
যেমন \`title=Dhaka City\` লিখলে ব্রাউজার ধরবে শুধু \`Dhaka\`, আর \`City\` গায়েব হয়ে যাবে। সবসময় কোটেশনের ভেতর রাখো: \`title="Dhaka City"\`।
[[/warn]]

## ডাবল নাকি সিঙ্গেল কোটেশন?

দুটোই কাজ করে (\`"..."\` বা \`'...'\`), তবে সাধারণত **ডাবল কোটেশন** ব্যবহার হয়। আর যদি লেখার ভেতরেই ডাবল কোটেশন থাকে, তখন বাইরে সিঙ্গেল কোটেশন দিলে ঝামেলা হয় না:

\`\`\`html
<p title='অধ্যাপক বললেন "পড়তে থাকো"'>
  লেখার ওপর মাউস নিয়ে দেখো (ফোনে ট্যাপ করে ধরে রাখো)।
</p>
\`\`\`

[[tip]]
ছবিতে \`width\` আর \`height\` দিয়ে রাখলে একটা বড় সুবিধা হয়—নেট স্লো হলেও ছবি লোড হওয়ার আগেই ব্রাউজার জায়গাটা খালি রেখে দেয়, তাই পড়তে পড়তে হঠাৎ পুরো পেজ লাফ দিয়ে নিচে নেমে যায় না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Writing \`<a>\` tells the browser *"make a link."* Great—a link to **where**? Writing \`<img>\` says *"put an image here."* Fine—**which** image, and how big?

**Attributes** are the extra details you attach to an element so it actually knows what to do. They always live inside the **opening tag**, almost always as \`name="value"\`.

\`\`\`html
<a href="https://devschool.com" title="Go to the DevSchool home page">
  Hover over this link
</a>

<p style="color: #22C55E; font-weight: bold;" title="Secret tooltip unlocked">
  Hover or long-press here to see the title attribute.
</p>
\`\`\`

## The 5 attributes you'll touch every day

| Attribute | Common tag | What it tells the browser |
| --- | --- | --- |
| \`href\` | \`<a>\` | Where the link goes when clicked |
| \`src\` | \`<img>\` | Path or URL of the image file |
| \`width\` / \`height\` | \`<img>\` | Space to reserve in pixels while the image downloads |
| \`alt\` | \`<img>\` | Description read by screen readers (or shown if the image breaks) |
| \`lang\` | \`<html>\` | Primary language of the page (\`lang="en"\`, \`lang="bn"\`) |

\`\`\`html
<img
  src="https://placehold.co/300x110/22C55E/050806?text=Attributes+Work"
  alt="Green card saying Attributes Work"
  width="300"
  height="110"
/>
\`\`\`

[[warn]]
**Always quote attribute values.** HTML technically lets you drop quotes on single words, and then silently betrays you the moment a space shows up. Write \`title=New York\` and the browser reads \`New\` while tossing \`York\` out the window. Make \`title="New York"\` an automatic reflex.
[[/warn]]

## Double quotes vs. single quotes

Double quotes (\`"..."\`) are the standard habit across the web. Only reach for single quotes (\`'...' \`) when the value itself contains double quotes:

\`\`\`html
<p title='She asked, "Ready to ship?"'>
  Hover me to see quotes nested inside quotes.
</p>
\`\`\`

[[tip]]
Setting \`width\` and \`height\` on \`<img>\` stops "layout shift"—that annoying jump where a page keeps shifting downward as slow images pop in one by one.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML-এ একটি এলিমেন্টের attribute সবসময় কোন জায়গায় লেখা হয়?',
        questionEn: 'Where do HTML attributes always go?',
        explanationBn: 'attribute সবসময় শুরুর (opening) ট্যাগের ভেতরে লেখা হয়, যেমন <a href="..."> — ক্লোজিং ট্যাগে কখনো নয়।',
        explanationEn: 'Attributes always sit inside the opening tag, never the closing tag.',
        options: [
          { textBn: 'শুরুর (opening) ট্যাগের ভেতরে', textEn: 'Inside the opening tag', isCorrect: true },
          { textBn: 'শেষের (closing) ট্যাগের ভেতরে', textEn: 'Inside the closing tag', isCorrect: false },
          { textBn: 'ট্যাগের বাইরে আলাদা লাইনে', textEn: 'On a separate line outside the tag', isCorrect: false },
          { textBn: 'শুধুমাত্র <head> সেকশনে', textEn: 'Only inside <head>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'তুমি যদি কোটেশন ছাড়া <p title=Dhaka City> লেখো, ব্রাউজার সাধারণত কী করবে?',
        questionEn: 'If you forget quotes and write <p title=New York>, how does the browser read title?',
        explanationBn: 'স্পেস পাওয়ার সাথে সাথে ব্রাউজার ধরে নেয় অ্যাট্রিবিউটের মান শেষ—তাই পরের অংশটা আর title-এ থাকে না।',
        explanationEn: 'Without quotes, whitespace ends the attribute value after the first word, cutting off the rest.',
        options: [
          { textBn: 'শুধু প্রথম শব্দ (Dhaka) ধরবে, বাকিটা কেটে যাবে', textEn: 'It reads only the first word and drops the rest', isCorrect: true },
          { textBn: 'পুরো পেজ ক্র্যাশ করে লাল এরর দেখাবে', textEn: 'It crashes the page with a syntax error', isCorrect: false },
          { textBn: 'দুটো শব্দ নিজে থেকেই জোড়া দিয়ে নেবে', textEn: 'It automatically joins both words safely', isCorrect: false },
          { textBn: 'প্যারাগ্রাফটাই গায়েব করে দেবে', textEn: 'It hides the entire paragraph', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 07. HTML Headings
  // ────────────────────────────────────────────────────────────
  {
    slug: 'headings',
    groupKey: 'html-tutorial',
    sortOrder: 7,
    titleBn: 'HTML হেডিংস',
    titleEn: 'HTML Headings',
    contentBn: `একটা খবরের কাগজ খুললে চোখ সবার আগে যায় **বড় শিরোনামে**, তারপর **সেকশনের নামে**, তারপর ভেতরের **ছোট সাব-হেডিংয়ে**। ওয়েব পেজও ঠিক এই একই নিয়মে চলে—আর HTML তোমাকে সেজন্য ৬টা ধাপ দিয়েছে: \`<h1>\` থেকে \`<h6>\`।

- \`<h1>\` — পেজের সবচেয়ে প্রধান শিরোনাম
- \`<h2>\` — বড় সেকশনের শিরোনাম
- \`<h3>\` — তার ভেতরের উপ-শিরোনাম
- \`<h4>\`, \`<h5>\`, \`<h6>\` — আরও গভীর স্তরের ছোট শিরোনাম

\`\`\`html
<h1>বাংলাদেশ ভ্রমণ গাইড</h1>
<h2>১. সিলেট বিভাগ</h2>
<h3>রাতারগুল জলারবন</h3>
<h3>জাফলং</h3>
<h2>২. চট্টগ্রাম বিভাগ</h2>
<h4>ছোট্ট টিপস</h4>
<h6>ফুটনোট বা খুব ছোট তথ্য</h6>
\`\`\`

## হেডিং শুধু লেখা বড় করার জন্য না!

অনেক নতুন শিক্ষার্থী একটা ভুল করে—প্যারাগ্রাফের মাঝখানে কোনো লেখা একটু মোটা আর বড় দেখাতে চাইলে চট করে \`<h3>\` বসিয়ে দেয়। **এটা কোরো না।**

কেন? কারণ:
1. **Google / SEO:** সার্চ ইঞ্জিন \`<h1>\`, \`<h2>\` পড়ে বোঝে তোমার পেজের আসল বিষয় কী। এলোমেলো হেডিং দিলে র‍্যাংকিংয়ে ক্ষতি হয়।
2. **Screen Reader:** দৃষ্টিপ্রতিবন্ধী ইউজাররা কিবোর্ডের এক শর্টকাটে এক \`<h2>\` থেকে পরের \`<h2>\`-এ লাফ দিয়ে পেজ পড়ে। ভুল জায়গায় হেডিং থাকলে পুরো পেজ গুলিয়ে যায়।

## সাধারণ \`<h1>\`-কে আরও বড় বা রঙিন করতে চাইলে?

সাইজ বা রঙের জন্য CSS (\`style="font-size: ..."\`) ব্যবহার করো—হেডিং লেভেল বদলে নয়।

\`\`\`html
<h1 style="font-size: 42px; color: #22C55E;">
  সুপার-সাইজড মূল শিরোনাম
</h1>
<p>এখানে মূল লেখা থাকবে।</p>
\`\`\`

[[important]]
**ভালো অভ্যাস:** প্রতিটি পেজে সাধারণত **১টা মাত্র \`<h1>\`** রাখবে (মূল শিরোনাম), আর ধাপগুলো সিরিয়াল মেনে ব্যবহার করবে—\`<h1>\` থেকে সরাসরি \`<h4>\`-এ লাফ দিও না, মাঝখানে \`<h2>\` আর \`<h3>\` রেখে আসো।
[[/important]]

[[note]]
ব্রাউজার নিজেই প্রতিটি হেডিংয়ের উপরে ও নিচে একটু ফাঁকা মার্জিন যোগ করে দেয়, যাতে শিরোনাম আর প্যারাগ্রাফ গায়ে গায়ে লেগে না থাকে।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Pick up any magazine and your eye scans the layout in half a second: **huge cover headline**, **section titles**, **smaller subheads**. HTML gives you six heading tags—\`<h1>\` down to \`<h6>\`—to create that exact outline.

- \`<h1>\` — main page headline
- \`<h2>\` — major sections
- \`<h3>\` — subsections inside an \`<h2>\`
- \`<h4>\` to \`<h6>\` — deeper nested levels

\`\`\`html
<h1>Weekend Ramen Guide</h1>
<h2>Making the Broth</h2>
<h3>Roasted Bones</h3>
<h3>Aromatics</h3>
<h2>Toppings That Matter</h2>
<h6>Bonus note: chill the eggs overnight</h6>
\`\`\`

## Headings are an outline, not a font-size knob

Here is the trap almost every beginner walks into: you want a line to look bigger and bold, so you slap an \`<h2>\` or \`<h4>\` on it even though it isn't a section heading.

That creates two real problems:
1. **Search engines** scan \`<h1>\` and \`<h2>\` first to figure out what your page is about.
2. **Screen readers** let people jump from heading to heading like a table of contents. Skipping levels or abusing headings for styling scrambles that map.

## Need a bigger headline? Resize \`<h1>\`, don't invent a fake tag

If the default \`<h1>\` size feels too shy, keep it as an \`<h1>\` and adjust its size with CSS:

\`\`\`html
<h1 style="font-size: 44px; color: #22C55E;">
  Bold Headline, Clean Structure
</h1>
<p>The layout stays honest while CSS handles the look.</p>
\`\`\`

[[important]]
Stick to **one \`<h1>\`** per page for the main title, and walk down in order (\`<h1>\` → \`<h2>\` → \`<h3>\`) instead of jumping straight from \`<h1>\` to \`<h5>\` just because \`<h5>\` looks cute.
[[/important]]

[[tip]]
Browsers automatically add a little margin above and below every heading. Don't insert empty \`<br>\` tags just to push text away from a heading—let CSS handle spacing cleanly later.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'তুমি শুধু একটি লাইনের ফন্ট একটু বড় ও বোল্ড দেখাতে চাও, কিন্তু ওটা কোনো সেকশনের শিরোনাম না। কী করা সবচেয়ে সঠিক?',
        questionEn: 'You just want a sentence to look larger and bold, even though it is not a section heading. What should you do?',
        explanationBn: 'হেডিং ট্যাগ কাঠামোর জন্য, শুধু স্টাইলের জন্য নয়। তাই সাধারণ <p> (বা <span>) রেখে CSS দিয়ে font-size ও font-weight বাড়ানোই সঠিক নিয়ম।',
        explanationEn: 'Use <p> and style it with CSS (font-size / font-weight) so the document outline stays accurate.',
        options: [
          { textBn: '<p> রেখে CSS দিয়ে ফন্ট সাইজ বড় করা', textEn: 'Keep it a <p> and resize it with CSS', isCorrect: true },
          { textBn: 'যে কোনো খালি জায়গায় <h3> বসিয়ে দেওয়া', textEn: 'Wrap it in <h3> anyway', isCorrect: false },
          { textBn: '<h1> এর ভেতরে <p> ঢুকিয়ে দেওয়া', textEn: 'Put a <p> inside an <h1>', isCorrect: false },
          { textBn: '<h7> ট্যাগ ব্যবহার করা', textEn: 'Use an <h7> tag', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি ওয়েব পেজে SEO ও Accessibility-র দিক থেকে সাধারণত কয়টি <h1> থাকা সবচেয়ে ভালো?',
        questionEn: 'For clean structure and accessibility, how many <h1> tags should a normal page typically have?',
        explanationBn: 'প্রতিটি পেজের মূল বিষয় বোঝাতে ১টি মাত্র প্রধান <h1> থাকা সেরা প্র্যাকটিস, বাকিগুলো <h2>–<h6> দিয়ে ভাগ হয়।',
        explanationEn: 'One main <h1> for the page title, with <h2>–<h6> structuring everything underneath.',
        options: [
          { textBn: '১টি (পেজের মূল শিরোনামের জন্য)', textEn: '1 (for the main page title)', isCorrect: true },
          { textBn: 'যত খুশি, প্রতিটি লাইনের জন্য ১টি', textEn: 'As many as possible, one per paragraph', isCorrect: false },
          { textBn: 'একদম ০টি', textEn: 'Zero — browsers dislike <h1>', isCorrect: false },
          { textBn: 'কমপক্ষে ৬টি', textEn: 'At least 6', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 08. HTML Paragraphs
  // ────────────────────────────────────────────────────────────
  {
    slug: 'paragraphs',
    groupKey: 'html-tutorial',
    sortOrder: 8,
    titleBn: 'HTML প্যারাগ্রাফস',
    titleEn: 'HTML Paragraphs',
    contentBn: `কোড এডিটরে যদি তুমি দশবার **Enter** চেপে কিংবা বিশটা **Space** দিয়ে একটা প্যারাগ্রাফ সাজাতে যাও, ব্রাউজার তোমাকে একটা সুন্দর সারপ্রাইজ দেবে—সব স্পেস আর নতুন লাইন চুপচাপ গিলে ফেলে পুরোটা এক লাইনে বসিয়ে দেবে!

HTML-এর এই নিয়মটার নাম **whitespace collapsing**। ব্রাউজার একাধিক স্পেস বা এন্টারকে মাত্র **একটা স্পেস** হিসেবে ধরে।

নিচের কোডটা রান করে নিজের চোখে দেখো:

\`\`\`html
<p>
  এই প্যারাগ্রাফের কোডে       অনেকগুলো
  স্পেস আর       আলাদা লাইন দেওয়া আছে,
  কিন্তু ব্রাউজার সবগুলোকে একসাথে গুছিয়ে দিয়েছে!
</p>
\`\`\`

## তাহলে নতুন লাইন বা ফাঁকা জায়গা দেবো কীভাবে?

কাজের ওপর ভিত্তি করে তিনটি সহজ টুল আছে:

| ট্যাগ | কখন ব্যবহার করবা |
| --- | --- |
| \`<p>\` | আলাদা অনুচ্ছেদ (উপরে-নিচে ফাঁকা গ্যাপসহ) |
| \`<br>\` | একই প্যারাগ্রাফের ভেতর পরের লাইনে নামতে (যেমন ঠিকানা বা কবিতা) |
| \`<hr>\` | দুই টপিকের মাঝে একটা অনুভূমিক দাগ (divider) টানতে |
| \`<pre>\` | কোডের ভেতর যেমন স্পেস-এন্টার দিয়েছো, ঠিক **হুবহু সেভাবেই** দেখাতে |

\`\`\`html
<h3>ঠিকানা (প্যারাগ্রাফের ভেতর &lt;br&gt;)</h3>
<p>
  বাড়ি ১২, রোড ৪<br>
  মিরপুর, ঢাকা-১২১৬<br>
  বাংলাদেশ
</p>

<hr>

<h3>কবিতা (&lt;pre&gt; ট্যাগে লাইন ও স্পেস অটুট থাকে)</h3>
<pre>
আমার সোনার বাংলা,
  আমি তোমায় ভালোবাসি।
    চিরদিন তোমার আকাশ...
</pre>
\`\`\`

[[warn]]
**কবিতা বা চিঠিতে প্রতি লাইন শেষে \`<br>\` দিয়ে পেজ লম্বা কোরো না:** দুই প্যারাগ্রাফের মাঝে গ্যাপ দিতে গিয়ে \`<br><br><br>\` চাপানো একদম বাজে অভ্যাস। আলাদা অনুচ্ছেদ হলে আলাদা \`<p>\` বানাও—আর গ্যাপ বেশি-কম করতে চাইলে CSS \`margin\` ব্যবহার করো।
[[/warn]]

[[note]]
খেয়াল করেছো \`<pre>\` ট্যাগ দিলে লেখাটার ফন্ট একটু টাইপরাইটারের মতো (monospace) হয়ে যায়? কারণ কোড বা ASCII ডায়াগ্রাম দেখাতেই এটা মূলত বানানো, তবে স্টাইল বদলে যেকোনো কবিতাও এতে দারুণ দেখানো যায়।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Hit the spacebar twenty times and press **Enter** five times inside an HTML file. Open it in a browser, and… nothing happened. Every extra space and blank line vanished into a single space.

HTML does this on purpose—a rule called **whitespace collapsing**. It lets you indent and format your source code cleanly without accidentally breaking how the page renders to visitors.

Run this snippet to watch HTML ignore your formatting:

\`\`\`html
<p>
  This paragraph has        a ton of spaces
  and several
  line breaks in the code, yet the browser wraps it smoothly.
</p>
\`\`\`

## Four tags for controlling breaks & spacing

| Tag | When to reach for it |
| --- | --- |
| \`<p>\` | A proper paragraph (gets automatic top and bottom breathing room) |
| \`<br>\` | A single line break *inside* a paragraph (street address, haiku) |
| \`<hr>\` | A thematic break—drawn as a horizontal divider line |
| \`<pre>\` | Preformatted text: keeps **every** space and line break exactly as typed |

\`\`\`html
<h3>Mailing Address (using &lt;br&gt;)</h3>
<p>
  742 Evergreen Terrace<br>
  Suite 4B<br>
  Springfield
</p>

<hr>

<h3>Short Poem (using &lt;pre&gt;)</h3>
<pre>
Roses are #EF4444,
  Violets are #3B82F6,
    HTML collapses spaces,
      Unless you wrap in pre.
</pre>
\`\`\`

[[warn]]
**Resist the \`<br><br><br>\` habit.** Stacking line breaks to fake vertical spacing breaks mobile layouts and annoys screen readers. Want space between blocks? Use separate \`<p>\` elements or CSS \`margin\`.
[[/warn]]

[[tip]]
Notice \`<pre>\` switches to a fixed-width monospace font automatically. That makes it ideal for showing code snippets, ASCII diagrams, or tabular logs without CSS.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোডের ভেতর একাধিক স্পেস আর নতুন লাইন যা আছে ঠিক হুবহু সেভাবেই স্ক্রিনে দেখাতে কোন ট্যাগ ব্যবহার করা হয়?',
        questionEn: 'Which tag preserves every space and line break exactly as written in your source code?',
        explanationBn: '<pre> (preformatted text) ট্যাগ whitespace collapsing বন্ধ করে যেমন লেখা আছে ঠিক তেমনই দেখায়।',
        explanationEn: 'The <pre> element renders preformatted text without collapsing spaces or line breaks.',
        options: [
          { textBn: '<pre>', textEn: '<pre>', isCorrect: true },
          { textBn: '<p>', textEn: '<p>', isCorrect: false },
          { textBn: '<hr>', textEn: '<hr>', isCorrect: false },
          { textBn: '<code>', textEn: '<code>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই অনুচ্ছেদের ভেতর একটি ঠিকানার প্রতিটি অংশ পরের লাইনে নামাতে (নতুন প্যারাগ্রাফ না বানিয়ে) কোন ট্যাগ ব্যবহার করা উচিত?',
        questionEn: 'Inside a single street address block, which tag drops text onto the next line without starting a new paragraph?',
        explanationBn: '<br> (line break) একই <p> এর ভেতর শুধু লাইন ভাঙে, <hr> দেয় অনুভূমিক দাগ।',
        explanationEn: '<br> inserts a single line break inside a paragraph; <hr> draws a horizontal divider rule.',
        options: [
          { textBn: '<br>', textEn: '<br>', isCorrect: true },
          { textBn: '<hr>', textEn: '<hr>', isCorrect: false },
          { textBn: '<nl>', textEn: '<nl>', isCorrect: false },
          { textBn: '<break>', textEn: '<break>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 09. HTML Styles
  // ────────────────────────────────────────────────────────────
  {
    slug: 'styles',
    groupKey: 'html-tutorial',
    sortOrder: 9,
    titleBn: 'HTML স্টাইলস',
    titleEn: 'HTML Styles',
    contentBn: `HTML হলো বাড়ির কঙ্কাল (ইট-সিমেন্ট), আর **রঙ, প্লাস্টার ও ডিজাইন** আসে CSS থেকে। সেই CSS সরাসরি যেকোনো HTML ট্যাগের গায়ে বসাতে পারো \`style\` অ্যাট্রিবিউট দিয়ে।

এর ভেতর লেখার সূত্রটা খুব সরল—সবসময় \`property: value;\` জোড়ায় থাকে:

\`\`\`html
<tagname style="property: value;">
\`\`\`

নিচের কার্ডটা রান করে দেখো—শুধু \`style\` অ্যাট্রিবিউট দিয়েই সাদামাটা লেখা কীভাবে জীবন্ত হয়ে ওঠে:

\`\`\`html
<div style="background-color: #050806; color: #f8fafc; padding: 20px; border-radius: 12px; font-family: sans-serif;">
  <h2 style="color: #4ADE80; text-align: center;">DevSchool নোটিশ বোর্ড</h2>
  <p style="font-size: 16px;">
    আজকের ক্লাসে আমরা HTML-এ সরাসরি রঙ ও ফন্ট বসানো শিখছি।
  </p>
  <p style="background-color: #14532d; color: #bbf7d0; padding: 10px; border-radius: 6px;">
    একসাথে একাধিক style বসাতে প্রতিটার শেষে সেমিকোলন (;) দিতে হয়!
  </p>
</div>
\`\`\`

## ৫টি সবচেয়ে জরুরি স্টাইল প্রপার্টি

| প্রপার্টি | কী করে | উদাহরণ |
| --- | --- | --- |
| \`background-color\` | বক্স বা পেজের পেছনের রঙ | \`background-color: #050806;\` |
| \`color\` | লেখার রঙ | \`color: #22C55E;\` |
| \`font-family\` | ফন্টের ধরন | \`font-family: Georgia, serif;\` |
| \`font-size\` | লেখার সাইজ | \`font-size: 20px;\` বা \`120%\` |
| \`text-align\` | লেখা ডানে/বামে/মাঝে নেবে | \`text-align: center;\` |

[[warn]]
**সেমিকোলন (;) ভোলার ভুল:** একটা স্টাইলের পর আরেকটা যোগ করতে গেলে আগেরটার শেষে \`;\` দিতে ভুলে গেলে দুটো স্টাইলই নষ্ট হয়ে যাবে! যেমন \`style="color: red font-size: 20px"\` কাজ করবে না—মাঝখানে অবশ্যই \`;\` লাগবে: \`style="color: red; font-size: 20px;"\`।
[[/warn]]

[[tip]]
এক-দুইটা এলিমেন্ট দ্রুত পরীক্ষা করার জন্য \`style="..."\` অসাধারণ। কিন্তু পুরো ওয়েবসাইটের ৫০টা প্যারাগ্রাফে একই ডিজাইন দিতে গেলে প্রতিটায় কপি-পেস্ট কোরো না—সেটার জন্য সামনে আমরা আলাদা CSS ফাইল (\`HTML CSS\` লেসনে) ব্যবহার করবো।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Plain HTML looks like an unstyled Word document from 1996. To add paint, fonts, and alignment directly to any element, HTML gives you the \`style\` attribute—powered by CSS under the hood.

Every style rule follows the exact same pattern:

\`\`\`html
<tagname style="property: value;">
\`\`\`

Run this card and tweak a color code or font size to see instant feedback:

\`\`\`html
<div style="background-color: #050806; color: #f8fafc; padding: 20px; border-radius: 12px; font-family: sans-serif;">
  <h2 style="color: #4ADE80; text-align: center;">Live Event Pass</h2>
  <p style="font-size: 16px;">
    Admit one developer — seats open at 7:00 PM sharp.
  </p>
  <p style="background-color: #14532d; color: #bbf7d0; padding: 10px; border-radius: 6px; text-align: center;">
    Remember the semicolon (;) between properties!
  </p>
</div>
\`\`\`

## 5 style properties you'll reuse constantly

| Property | Changes | Example |
| --- | --- | --- |
| \`background-color\` | Box or page background | \`background-color: #050806;\` |
| \`color\` | Text color | \`color: #22C55E;\` |
| \`font-family\` | Typeface | \`font-family: Georgia, serif;\` |
| \`font-size\` | Text size | \`font-size: 22px;\` or \`140%\` |
| \`text-align\` | Horizontal alignment | \`text-align: center;\` |

[[warn]]
**Watch the semicolon and colon.** Using \`=\` instead of \`:\` (\`color=red\`), or forgetting the \`;\` between two rules (\`color: red font-size: 20px\`), quietly kills the whole rule without showing an error message.
[[/warn]]

[[note]]
Inline \`style="..."\` is brilliant for quick experiments, email templates, and one-off tweaks. When styling an entire site, keeping styles in a separate CSS file saves hours—we'll cover that right in the **HTML CSS** lesson.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি এলিমেন্টে লেখার রঙ বদলাতে style অ্যাট্রিবিউটের ভেতর কোন প্রপার্টি ব্যবহার করা হয়?',
        questionEn: 'Which CSS property inside the style attribute changes the text color?',
        explanationBn: 'লেখার রঙের জন্য শুধু color এবং পেছনের রঙের জন্য background-color ব্যবহার হয়। (font-color বা text-color নামে কোনো প্রপার্টি নেই!)',
        explanationEn: 'color sets text color; background-color sets the background. Neither font-color nor text-color exists in CSS.',
        options: [
          { textBn: 'color', textEn: 'color', isCorrect: true },
          { textBn: 'text-color', textEn: 'text-color', isCorrect: false },
          { textBn: 'font-color', textEn: 'font-color', isCorrect: false },
          { textBn: 'background-color', textEn: 'background-color', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন inline style লেখার ফরম্যাটটি একদম নির্ভুল?',
        questionEn: 'Which inline style syntax is valid?',
        explanationBn: 'প্রতিটি নিয়ম property: value; আকারে লিখতে হয়—কোলন (:) ও শেষে সেমিকোলন (;)-সহ।',
        explanationEn: 'Rules use property: value pairs separated by semicolons.',
        options: [
          { textBn: 'style="color: green; font-size: 18px;"', textEn: 'style="color: green; font-size: 18px;"', isCorrect: true },
          { textBn: 'style="color=green, font-size=18px"', textEn: 'style="color=green, font-size=18px"', isCorrect: false },
          { textBn: 'style="color: green font-size: 18px"', textEn: 'style="color: green font-size: 18px"', isCorrect: false },
          { textBn: 'style={color: green}', textEn: 'style={color: green}', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 10. HTML Formatting
  // ────────────────────────────────────────────────────────────
  {
    slug: 'formatting',
    groupKey: 'html-tutorial',
    sortOrder: 10,
    titleBn: 'HTML ফরম্যাটিং',
    titleEn: 'HTML Formatting',
    contentBn: `খাতায় পড়ার সময় আমরা জরুরি লাইন হলুদ হাইলাইটার দিয়ে দাগ দিই, ভুল শব্দ কেটে পাশে ঠিকটা লিখি, আবার বিজ্ঞানের খাতায় লিখি H₂O বা (a + b)²। HTML-এও প্যারাগ্রাফের ভেতর লেখাকে ঠিক এভাবে সাজানোর জন্য আলাদা ট্যাগ আছে।

নিচের কোডটা রান করে সবগুলো ট্যাগের আসল চেহারা একসাথে দেখে নাও:

\`\`\`html
<p>এটা সাধারণ লেখা, তবে <strong>এই অংশটা খুব গুরুত্বপূর্ণ!</strong></p>
<p>বইয়ের নাম কিংবা হালকা জোর দিতে: <em>পথের পাঁচালী</em>।</p>
<p>নোটবুকে হলুদ দাগ দেওয়ার মতো: <mark>পরীক্ষায় আসতে পারে</mark>।</p>
<p>আগের দাম <del>৳৯৯০</del> — এখন অফার দাম <ins>৳৪৯০</ins>!</p>
<p>পানির সংকেত: H<sub>2</sub>O | বর্গ সূত্র: a<sup>2</sup> + b<sup>2</sup></p>
<p><small>* শর্ত প্রযোজ্য (ছোট নোট)</small></p>
\`\`\`

## \`<b>\` বনাম \`<strong>\` — দেখতে একই, কিন্তু পার্থক্য কী?

এটাই ইন্টারভিউ আর বাস্তব প্রজেক্টের সবচেয়ে কমন প্রশ্ন:

| জোড়া ট্যাগ | ব্রাউজারে কেমন দেখায় | আসল পার্থক্য |
| --- | --- | --- |
| \`<b>\` বনাম \`<strong>\` | দুটোই মোটা (Bold) | \`<b>\` শুধু চেহারা মোটা করে। \`<strong>\` স্ক্রিন রিডার ও Google-কে জানায়—**এটা অর্থের দিক থেকে জরুরি**। |
| \`<i>\` বনাম \`<em>\` | দুটোই বাঁকা (Italic) | \`<i>\` শুধু বাঁকা করে (যেমন বই/জাহাজের নাম)। \`<em>\` পড়ার সময় **স্বরের জোর** (emphasis) বোঝায়। |

## বাকি দরকারি ফরম্যাটিং ট্যাগ

- \`<mark>\` — হাইলাইটার পেনের মতো ব্যাকগ্রাউন্ড রঙিন করে
- \`<small>\` — কপিরাইট বা শর্তের মতো ছোট লেখা
- \`<del>\` — মাঝখান দিয়ে কাটা দাগ (পুরোনো দাম বা মুছে ফেলা অংশ)
- \`<ins>\` — নতুন যোগ করা লেখা (নিচে সাধারণত দাগ আসে)
- \`<sub>\` — নিচে নামানো লেখা (**Sub**script — যেমন \`H₂O\`, \`CO₂\`)
- \`<sup>\` — উপরে তোলা লেখা (**Sup**erscript — যেমন \`10²\`, \`1st\`, ফুটনোট \`[1]\`)

[[tip]]
মনে রাখার সহজ উপায়: **Sub** মানে **Submarine** (পানির *নিচে* চলে → \`H₂O\`), আর **Sup** মানে **Superman** (আকাশের *উপরে* ওড়ে → \`x²\`)!
[[/tip]]

[[warn]]
সব বড় লেখাকে হাইলাইট করতে পুরো প্যারাগ্রাফে \`<strong>\` দিয়ে ভরিয়ে দিও না। স্ক্রিন রিডার প্রতিটি \`<strong>\`-এ জোর দিয়ে পড়ে—সবকিছুই "জরুরি" হয়ে গেলে কোনোটাই আর জরুরি থাকে না।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Sometimes plain text isn't enough. You want to highlight a phrase like a yellow marker, slash out an old price, stress one word in a sentence, or write clean math like \`x²\` and \`H₂O\`.

Run this snippet to see HTML's built-in text formatting tags side by side:

\`\`\`html
<p>Normal text, and <strong>this warning actually matters.</strong></p>
<p>Stressing a word changes the tone: I <em>never</em> said he took it.</p>
<p>Marker pen effect: review <mark>Chapter 3</mark> before Friday.</p>
<p>Weekend deal: <del>$49</del> <ins>$19</ins> only.</p>
<p>Chemistry: CO<sub>2</sub> | Math: 2<sup>8</sup> = 256</p>
<p><small>Offer ends Sunday at midnight.</small></p>
\`\`\`

## \`<b>\` vs. \`<strong>\` and \`<i>\` vs. \`<em>\` — what's the real difference?

On screen, they usually look identical. Behind the scenes, they tell different stories:

| Pair | Visual look | Real difference |
| --- | --- | --- |
| \`<b>\` vs. \`<strong>\` | Both bold | \`<b>\` just makes text thick (like a product name). \`<strong>\` signals **serious importance** to screen readers and search engines. |
| \`<i>\` vs. \`<em>\` | Both italic | \`<i>\` shifts mood or marks technical terms/titles. \`<em>\` puts **spoken stress** on that word when read aloud. |

## The rest of the toolkit at a glance

- \`<mark>\` — highlighted text (yellow marker style by default)
- \`<small>\` — fine print, disclaimers, copyright notes
- \`<del>\` — crossed-out text (removed wording or old prices)
- \`<ins>\` — newly inserted text (underlined by default)
- \`<sub>\` — **sub**script sitting *below* the baseline (\`H₂O\`)
- \`<sup>\` — **sup**erscript floating *above* the baseline (\`x²\`, \`1st\`)

[[tip]]
Easy memory trick: **Sub** = **Subway** (goes *under* → \`H₂O\`). **Sup** = **Superman** (flies *up* → \`x²\`).
[[/tip]]

[[warn]]
Don't wrap entire paragraphs in \`<strong>\` just to get a heavier font weight—screen readers announce emphasis awkwardly, and it dilutes real warnings. Use CSS \`font-weight: bold;\` when it's purely visual.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'H₂O লিখতে 2-কে নিচে নামাতে আর a² লিখতে 2-কে উপরে তুলতে কোন দুটি ট্যাগ ব্যবহার করা হয়?',
        questionEn: 'Which pair correctly lowers the "2" in H₂O and raises the "2" in a²?',
        explanationBn: '<sub> (subscript) লেখা নিচে নামায় যেমন H₂O, আর <sup> (superscript) লেখা উপরে তোলে যেমন a²।',
        explanationEn: '<sub> drops text below the baseline (subscript) and <sup> lifts it above (superscript).',
        options: [
          { textBn: 'নিচে নামাতে <sub>, উপরে তুলতে <sup>', textEn: '<sub> for H₂O and <sup> for a²', isCorrect: true },
          { textBn: 'নিচে নামাতে <sup>, উপরে তুলতে <sub>', textEn: '<sup> for H₂O and <sub> for a²', isCorrect: false },
          { textBn: 'দুটোর জন্যই <small>', textEn: '<small> for both', isCorrect: false },
          { textBn: 'দুটোর জন্যই <mark>', textEn: '<mark> for both', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ই-কমার্স সাইটে পুরোনো দাম ৳৯৯০ কেটে নতুন দাম ৳৪৯০ দেখাতে কোন ট্যাগ জোড়া সবচেয়ে অর্থবহ?',
        questionEn: 'On a product card showing an old slashed price next to a new price, which tags carry the right meaning?',
        explanationBn: '<del> মুছে ফেলা বা পুরোনো অংশ কাটা দাগে দেখায়, আর <ins> নতুন যুক্ত মান বোঝায়।',
        explanationEn: '<del> represents deleted/old text with a strikethrough, and <ins> marks newly inserted text.',
        options: [
          { textBn: '<del>৳৯৯০</del> এবং <ins>৳৪৯০</ins>', textEn: '<del>$99</del> and <ins>$49</ins>', isCorrect: true },
          { textBn: '<em>৳৯৯০</em> এবং <strong>৳৪৯০</strong>', textEn: '<em>$99</em> and <strong>$49</strong>', isCorrect: false },
          { textBn: '<sub>৳৯৯০</sub> এবং <sup>৳৪৯০</sup>', textEn: '<sub>$99</sub> and <sup>$49</sup>', isCorrect: false },
          { textBn: '<small>৳৯৯০</small> এবং <mark>৳৪৯০</mark>', textEn: '<small>$99</small> and <mark>$49</mark>', isCorrect: false },
        ],
      },
    ],
  },
]
