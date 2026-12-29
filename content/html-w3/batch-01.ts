import type { HtmlChapterDef } from './types'

/**
 * Batch 1 (Lessons 01–05):
 *   01. home          — HTML Home
 *   02. introduction  — HTML Introduction
 *   03. editors       — HTML Editors
 *   04. basic         — HTML Basic
 *   05. elements      — HTML Elements
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_01: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 01. HTML Home
  // ────────────────────────────────────────────────────────────
  {
    slug: 'home',
    groupKey: 'html-tutorial',
    sortOrder: 1,
    titleBn: 'HTML হোম',
    titleEn: 'HTML Home',
    contentBn: `ওয়েব ডেভেলপমেন্টের দুনিয়ায় যত বড় অ্যাপ বা ফ্রেমওয়ার্কই দেখো না কেন—React, Next.js, বা Facebook—সবগুলোর শেষ আউটপুট ব্রাউজারের কাছে গিয়ে দাঁড়ায় **HTML**। তাই ওয়েব বানাতে হলে এটাই তোমার প্রথম ইট।

ভালো খবর? HTML মুখস্থ করার জিনিস না। কোনো জটিল ম্যাথও লাগে না। তুমি ইংরেজিতে \`<h1>\` লিখবা, ব্রাউজার সাথে সাথে সেটাকে বড় শিরোনাম বানিয়ে দেখাবে—একদম হাতে-কলমে।

## প্রথমেই একটা কোড চালিয়ে দেখো

নিচের বক্সে **Run / Try it** চাপো। তারপর ভেতরের লেখাটা বদলে নিজের নাম বসিয়ে আবার চালিয়ে দেখো—ভয় পাওয়ার কিছু নেই, কিছু ভাঙবে না।

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>আমার প্রথম পেজ</title>
  </head>
  <body>
    <h1>হ্যালো, আমি কোডিং শুরু করলাম!</h1>
    <p>পাঁচ মিনিটের ভেতর নিজের ওয়েব পেজ বানানো আসলেই সহজ।</p>
  </body>
</html>
\`\`\`

## এই কোর্সটা কীভাবে পড়বা?

একসাথে সব ট্যাগ মুখস্থ করতে গেলে দুই দিনেই বোর লাগবে। আমরা ছোট ছোট ধাপে যাবো—ঠিক যেমন একটা করে টপিক খুলে হাতে-কলমে বুঝে নেওয়া হয়।

- প্রতিটি পার্টে **১টা করে মূল আইডিয়া**
- সাথে **লাইভ কোড**—বদলে বদলে নিজে পরীক্ষা করার জন্য
- যেখানে নতুনরা সাধারণত আটকে যায়, সেখানে **ছোট সতর্কতা**
- শেষে **২টা কুইজ**—মাথায় আসলেই ঢুকলো কি না যাচাই করার জন্য

[[tip]]
পড়ার সময় শুধু চোখ বুলিয়ে যেও না। প্রতিটি উদাহরণে অন্তত একটা শব্দ বা সংখ্যা নিজে বদলে রান করে দেখো—মস্তিষ্ক দেখে শেখার চেয়ে **করে** শেখে দশগুণ দ্রুত।
[[/tip]]

[[note]]
এই কোর্সটার সিরিয়াল পুরো **HTML Basic → Forms → Graphics → Media → APIs** এভাবে সাজানো। আগে CSS বা JavaScript জানার কোনো দরকার নেই—শূন্য থেকেই শুরু।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Every website you open—a tiny personal bio, a news site, or a giant React app—hands the browser one thing at the end of the day: **HTML**.

The nice part? You don't need math, a fancy computer, or weeks of theory to get your first win. You write a few words inside angle brackets, hit run, and the browser paints it on screen right away.

## Start by breaking something (safely)

Hit run on the example below. Then swap out the heading text for your own name and run it again.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>First Sketch</title>
  </head>
  <body>
    <h1>Yep, I built this.</h1>
    <p>Edit this sentence and watch the page change.</p>
  </body>
</html>
\`\`\`

## How this track works

Reading fifty tags in one sitting is the fastest way to close the tab and never come back. Instead, every page here covers **one small idea** and gets out of your way:

- A plain explanation without textbook bloat
- Live snippets you can poke and remix in place
- Honest heads-ups about the mistakes everyone hits early on
- Two quick quiz questions so you know it actually stuck

[[tip]]
Skimming feels productive, but changing *one* line per example builds real muscle memory. Try breaking a tag on purpose once in a while just to see how the browser reacts.
[[/tip]]

[[note]]
No prior CSS or JavaScript needed. We follow the classic path: **core HTML → Forms → Graphics → Media → Browser APIs**, one short lesson at a time.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'তুমি যখন React বা যেকোনো আধুনিক ফ্রেমওয়ার্ক দিয়ে ওয়েবসাইট বানাও, ব্রাউজার শেষ পর্যন্ত কোন জিনিসটা পড়ে পেজ দেখায়?',
        questionEn: 'Even when a site is built with a modern framework like React, what markup does the browser ultimately render?',
        explanationBn: 'ফ্রেমওয়ার্ক যতই আধুনিক হোক, ব্রাউজারের স্ক্রিনে কাঠামো দেখাতে শেষ পর্যন্ত HTML-ই লাগে।',
        explanationEn: 'Frameworks help you generate UI cleanly, but the browser still builds the page structure out of HTML.',
        options: [
          { textBn: 'HTML', textEn: 'HTML', isCorrect: true },
          { textBn: 'Python', textEn: 'Python', isCorrect: false },
          { textBn: 'শুধু JSON ফাইল', textEn: 'Only JSON files', isCorrect: false },
          { textBn: 'SQL টেবিল', textEn: 'SQL tables', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'এই HTML কোর্স শুরু করার আগে নিচের কোনটা আগে থেকেই জানা বাধ্যতামূলক?',
        questionEn: 'Which prerequisite do you need before starting HTML?',
        explanationBn: 'HTML-ই ওয়েবের প্রথম ধাপ—আগে থেকে CSS, JS বা কোনো প্রোগ্রামিং ভাষা জানার দরকার নেই।',
        explanationEn: 'HTML is step one. You can learn it cleanly with zero prior coding experience.',
        options: [
          { textBn: 'কোনোটিই না — শূন্য থেকে শুরু করা যায়', textEn: 'None — you can start from zero', isCorrect: true },
          { textBn: 'JavaScript', textEn: 'JavaScript', isCorrect: false },
          { textBn: 'উচ্চতর গণিত', textEn: 'Calculus', isCorrect: false },
          { textBn: 'ডাটাবেজ ডিজাইন', textEn: 'Database design', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 02. HTML Introduction
  // ────────────────────────────────────────────────────────────
  {
    slug: 'introduction',
    groupKey: 'html-tutorial',
    sortOrder: 2,
    titleBn: 'HTML পরিচিতি',
    titleEn: 'HTML Introduction',
    contentBn: `একটা সাধারণ খাতায় যদি তুমি দোকানের লিস্ট লেখো, তুমি নিজেই বোঝো কোনটা শিরোনাম, কোনটা আইটেম, আর কোনটা মোট দাম। কিন্তু **ব্রাউজার** (Chrome, Firefox, Safari) অত স্মার্ট না—ওকে বলে দিতে হয় কোন লেখাটার কাজ কী।

**HTML** (HyperText Markup Language) হলো সেই বলে দেওয়ার ভাষা।

- **HyperText** মানে এমন লেখা, যেখানে ক্লিক করে এক পেজ থেকে আরেক পেজে লাফ দেওয়া যায় (লিংক)।
- **Markup** মানে সাধারণ লেখার চারপাশে ছোট ছোট লেবেল বা **ট্যাগ** বসিয়ে দেওয়া—যেমন: *"এটা শিরোনাম"*, *"এটা অনুচ্ছেদ"*, *"এটা ছবি"*।

## একটা বাস্তব HTML পেজের কঙ্কাল

নিচের কোডটা রান করে দেখো। খুব ছোট, কিন্তু আসল সব ওয়েবসাইটের গোড়ায় ঠিক এই কঙ্কালটাই থাকে:

\`\`\`html
<!DOCTYPE html>
<html lang="bn">
  <head>
    <meta charset="UTF-8" />
    <title>চায়ের দোকানের মেনু</title>
  </head>
  <body>
    <h1>মামা চা স্টল</h1>
    <p>দুধ চা, লাল চা ও লেবু চা — প্রতিদিন সকাল ৭টা থেকে।</p>
  </body>
</html>
\`\`\`

## প্রতিটি লাইন আসলে কী করছে?

| লাইন | সহজ কাজ |
| --- | --- |
| \`<!DOCTYPE html>\` | ব্রাউজারকে বলে: *"এটা আধুনিক HTML5 পেজ, পুরোনো নিয়মে পড়ো না।"* |
| \`<html>\` | পুরো পেজের মূল বক্স — বাকি সবকিছু এর ভেতরে থাকে। |
| \`<head>\` | পেজের পরিচয়পত্র (টাইটেল, ফন্ট, মেটা তথ্য)। এগুলো সরাসরি পেজের মাঝখানে দেখা যায় না। |
| \`<title>\` | ব্রাউজারের উপরের ট্যাবে যে নামটা ভাসে। |
| \`<body>\` | পেজে যা কিছু ইউজার চোখে দেখে — লেখা, ছবি, বাটন — সব এখানে। |
| \`<h1>\` ও \`<p>\` | বড় শিরোনাম (heading) আর সাধারণ অনুচ্ছেদ (paragraph)। |

## ব্রাউজার আসলে ট্যাগ দেখায় না

খেয়াল করে দেখো, আউটপুটে কোথাও \`<h1>\` বা \`<p>\` দেখা যাচ্ছে না। ব্রাউজার ট্যাগগুলো শুধু নির্দেশনা হিসেবে পড়ে, তারপর সেই অনুযায়ী লেখাটা সাজিয়ে স্ক্রিনে দেখায়।

[[important]]
HTML কোনো **programming language** না — এটা একটা **markup language**। এতে \`if/else\` বা লুপ নেই; এর একমাত্র কাজ ওয়েব পেজের কাঠামো (structure) তৈরি করা। লজিক লেখার জন্য পরে আসবে JavaScript।
[[/important]]

[[note]]
একটা ছোট মজা: \`<head>\` আর \`<body>\`-এর সম্পর্ক অনেকটা মানুষের মতোই। মাথায় (head) থাকে তথ্য ও সেটিংস, আর শরীরে (body) থাকে আসল যা চোখে দেখা যায়।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `If you hand a friend a crumpled grocery list, they can tell the title from the items in half a second. A browser isn't that good at guessing. It needs explicit labels saying *"this line is the headline," "this chunk is a paragraph," "this bit is a link."*

That's all **HTML** (*HyperText Markup Language*) does.

- **HyperText** just means text that links to other text—the click-and-jump magic that makes the web a web.
- **Markup** means wrapping plain text in labels called **tags** so browsers, screen readers, and search engines know what each piece actually means.

## The smallest real web page

Run this mini page. It's only a handful of lines, yet every major site on earth still starts with this exact skeleton.

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Corner Coffee</title>
  </head>
  <body>
    <h1>Corner Coffee</h1>
    <p>Filter coffee, flaky croissants, zero loud music.</p>
  </body>
</html>
\`\`\`

## What each tag is pulling its weight for

| Tag | Job |
| --- | --- |
| \`<!DOCTYPE html>\` | Tells the browser to use modern HTML5 rules instead of legacy quirks mode. |
| \`<html>\` | The root wrapper around the entire document. |
| \`<head>\` | Metadata about the page—tab title, character encoding, stylesheets. Not drawn on the canvas. |
| \`<title>\` | The label sitting inside your browser tab (and Google's blue link text). |
| \`<body>\` | Everything visible to the person reading the page. |
| \`<h1>\` / \`<p>\` | A main heading and a normal paragraph. |

## Notice what's missing in the output

The browser never prints \`<h1>\` or \`</p>\` on screen. Tags are stage directions, not dialogue—the browser reads them, arranges the content, and hides the brackets.

[[important]]
HTML is a **markup language**, not a programming language. It describes *structure*, not *logic*. You can't write loops or \`if\` checks in HTML; that's JavaScript's job later on.
[[/important]]

[[tip]]
Right-click almost any website and hit **View Page Source**. Even messy billion-dollar apps still start with \`<!DOCTYPE html>\`, \`<head>\`, and \`<body>\`.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ওয়েব পেজের যেসব লেখা, ছবি ও বাটন ভিজিটররা স্ক্রিনে সরাসরি দেখে, সেগুলো কোন ট্যাগের ভেতর থাকে?',
        questionEn: 'Which tag holds everything the visitor actually sees on the page?',
        explanationBn: '<head> থাকে পেছনের তথ্যের জন্য (ট্যাব টাইটেল, মেটা), আর চোখে দেখা সবকিছু থাকে <body>-এর ভেতর।',
        explanationEn: '<head> stores behind-the-scenes metadata; <body> contains all visible content.',
        options: [
          { textBn: '<body>', textEn: '<body>', isCorrect: true },
          { textBn: '<head>', textEn: '<head>', isCorrect: false },
          { textBn: '<title>', textEn: '<title>', isCorrect: false },
          { textBn: '<meta>', textEn: '<meta>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটা HTML ফাইলের একদম প্রথম লাইনে <!DOCTYPE html> লেখা হয় কেন?',
        questionEn: 'Why do modern HTML files start with <!DOCTYPE html>?',
        explanationBn: 'এটি ব্রাউজারকে জানায় যে পেজটি আধুনিক HTML5 স্ট্যান্ডার্ডে লেখা, যাতে ব্রাউজার পুরোনো quirk mode-এ না চলে যায়।',
        explanationEn: 'It switches the browser into modern standards mode for HTML5 instead of legacy quirks mode.',
        options: [
          { textBn: 'ব্রাউজারকে জানাতে যে এটা আধুনিক HTML5 পেজ', textEn: 'To tell the browser to use modern HTML5 rules', isCorrect: true },
          { textBn: 'পেজে স্বয়ংক্রিয়ভাবে CSS যোগ করতে', textEn: 'To automatically import CSS styles', isCorrect: false },
          { textBn: 'ওয়েবসাইটটিকে Google-এ র‍্যাংক করাতে', textEn: 'To boost search engine ranking directly', isCorrect: false },
          { textBn: 'JavaScript রান করার অনুমতি দিতে', textEn: 'To unlock JavaScript execution', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 03. HTML Editors
  // ────────────────────────────────────────────────────────────
  {
    slug: 'editors',
    groupKey: 'html-tutorial',
    sortOrder: 3,
    titleBn: 'HTML এডিটর',
    titleEn: 'HTML Editors',
    contentBn: `**HTML লেখার এডিটর** বাছতে গিয়ে শুরুতেই দশটা সফটওয়্যার আর বিশটা এক্সটেনশন ইনস্টল করার কোনো দরকার নেই। HTML আসলে একদম সাধারণ প্লেইন টেক্সট—তাই **Notepad** দিয়েও লেখা যায়, আবার **VS Code** দিয়েও লেখা যায়।

## HTML কোড লেখার জন্য সেরা এডিটর কোনটি?

| অপশন | কখন ভালো |
| --- | --- |
| **DevSchool প্লেগ্রাউন্ড / এই পেজের কোড বক্স** | ফোন বা কম্পিউটারে কিছু ইনস্টল না করেই সাথে সাথে প্র্যাকটিস করতে। |
| **VS Code (Visual Studio Code)** | সিরিয়াসভাবে কোড শিখতে চাইলে। ফ্রি, হালকা, রঙিন হাইলাইট আর অটো-সাজেশন আছে। |
| **Notepad (Windows) / TextEdit (Mac)** | শুধু একবার পরীক্ষা করে দেখতে যে সাধারণ টেক্সট ফাইলও ব্রাউজারে চলে। |

## নিজের কম্পিউটারে প্রথম HTML ফাইল বানানোর ৩ ধাপ

1. এডিটর খুলে নিচের ছোট্ট কোডটা পেস্ট করো।
2. ফাইলটা সেভ করো এই নামে: \`index.html\` *(শেষে অবশ্যই \`.html\` থাকতে হবে)*।
3. ফাইলটার ওপর ডাবল-ক্লিক করো—Chrome বা যেকোনো ব্রাউজারে তোমার নিজের বানানো পেজ খুলে যাবে!

\`\`\`html
<!DOCTYPE html>
<html lang="bn">
  <head>
    <meta charset="UTF-8" />
    <title>আমার লোকাল ফাইল</title>
  </head>
  <body>
    <h1>বাহ, ইন্টারনেট ছাড়াই চলছে!</h1>
    <p>কোনো সার্ভারে আপলোড না করেই ব্রাউজার এই ফাইলটা সরাসরি খুলে ফেলেছে।</p>
  </body>
</html>
\`\`\`

[[warn]]
**সবচেয়ে কমন ফাঁদ (\`index.html.txt\` ঝামেলা):** Windows-এ Notepad দিয়ে সেভ করার সময় ফাইলনেম \`index.html\` লিখলেও নিচে *Save as type* যদি \`Text Documents (*.txt)\` থাকে, ফাইলটা আসলে সেভ হয় \`index.html.txt\` নামে! তখন ডাবল-ক্লিক করলে ব্রাউজার না খুলে আবার Notepad-ই খুলবে। সমাধান: *Save as type* বদলে **All Files** দাও, আর Encoding রাখো **UTF-8** (বাংলা লেখা যেন ভেঙে না যায়)।
[[/warn]]

[[tip]]
VS Code ইনস্টল করলে **Live Server** নামের এক্সটেনশনটা নিয়ে নাও। কোড লিখে \`Ctrl + S\` চাপলেই ব্রাউজার নিজে থেকে রিলোড হয়ে যাবে—বারবার হাত দিয়ে রিফ্রেশ করার ঝামেলা শেষ। আর **ফোনে** শিখলে আপাতত আমাদের ইন-পেজ কোড বক্সই সবচেয়ে আরামদায়ক।
[[/tip]]

## UTF-8 কেন জরুরি?

বাংলা লেখা দেখাতে গেলে \`<meta charset="UTF-8" />\` লাইনটা বাদ দিলে অনেক ব্রাউজারে অদ্ভুত চিহ্ন (\`à¦¬à¦¾...\`) চলে আসে। ফাইল UTF-8 এ সেভ করলে আর এই ট্যাগটা রাখলে বাংলা, ইংরেজি, ইমোজি—সব একসাথে পরিষ্কার দেখাবে।

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Choosing an **HTML editor** shouldn't take an afternoon of installing plugins. Under the hood, an HTML file is just plain text—which means anything from bare Notepad to **VS Code** works right away.

## Best free HTML editors (and when to use each)

| Editor | Good for |
| --- | --- |
| **Built-in TryIt / Playground** | Instant practice on a phone or borrowed laptop with zero installs. |
| **VS Code** | The default choice for most web devs. Free, syntax highlighting, smart autocomplete, works everywhere. |
| **Notepad / TextEdit** | Proof once in your life that HTML really is just text. (Switch TextEdit to *Plain Text* first.) |

## How to save and open a local HTML file in 3 steps

1. Paste the snippet below into a fresh file.
2. Save it as \`index.html\` (notice **no spaces** and the \`.html\` extension).
3. Double-click it. Your browser opens it straight off your hard drive—no Wi-Fi required.

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Offline Page</title>
  </head>
  <body>
    <h1>Running straight from my disk.</h1>
    <p>Change a word, save the file, hit refresh in the browser.</p>
  </body>
</html>
\`\`\`

[[warn]]
**The classic day-one trap:** On Windows Notepad, typing \`index.html\` with *Save as type* left on \`Text Documents (*.txt)\` silently saves \`index.html.txt\`. Windows hides the \`.txt\` part by default, so double-clicking just reopens Notepad. Switch *Save as type* to **All Files** and Encoding to **UTF-8**.
[[/warn]]

[[tip]]
Once you move to VS Code, two tiny upgrades feel like magic: type \`!\` and press **Tab** to generate the full HTML5 boilerplate in one second, and install the **Live Server** extension so the browser auto-refreshes every time you save.
[[/tip]]

[[note]]
Don't fall into "tool shopping" on week one. VS Code + a modern browser is all you need for the next two years of learning.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML ফাইল সেভ করার পর ডাবল-ক্লিক করলে ব্রাউজার না খুলে আবার Notepad খুলে যাচ্ছে। সবচেয়ে সম্ভাব্য কারণ কোনটি?',
        questionEn: 'You saved your file as index.html, yet double-clicking opens Notepad instead of a browser. What most likely happened?',
        explanationBn: 'ফাইলটি আসলে index.html.txt হিসেবে সেভ হয়েছে। Save as type থেকে All Files সিলেক্ট করে .html দিয়ে সেভ করলেই ঠিক হয়ে যাবে।',
        explanationEn: 'The editor appended a hidden .txt extension, creating index.html.txt. Saving with "All Files" fixes it.',
        options: [
          { textBn: 'ফাইলটি index.html.txt নামে সেভ হয়ে গেছে', textEn: 'It got saved as index.html.txt', isCorrect: true },
          { textBn: 'কম্পিউটারে ইন্টারনেট সংযোগ নেই', textEn: 'There is no internet connection', isCorrect: false },
          { textBn: 'HTML ফাইল Notepad-এ লেখা যায় না', textEn: 'Notepad cannot write HTML', isCorrect: false },
          { textBn: 'ফাইলের ভেতর CSS নেই', textEn: 'It is missing a CSS file', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফাইলে বাংলা, ইংরেজি বা ইমোজি যেন ভেঙে অদ্ভুত চিহ্ন না হয়ে যায়, সেজন্য কোন Encoding ব্যবহার করা উচিত?',
        questionEn: 'Which character encoding prevents broken symbols when displaying non-English text or emojis?',
        explanationBn: 'UTF-8 প্রায় পৃথিবীর সব ভাষা ও ইমোজি সাপোর্ট করে—তাই সবসময় UTF-8-ই ব্যবহার করা হয়।',
        explanationEn: 'UTF-8 covers virtually every script and emoji on the web, making it the universal standard.',
        options: [
          { textBn: 'UTF-8', textEn: 'UTF-8', isCorrect: true },
          { textBn: 'ASCII', textEn: 'ASCII', isCorrect: false },
          { textBn: 'RGB', textEn: 'RGB', isCorrect: false },
          { textBn: 'JPEG', textEn: 'JPEG', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 04. HTML Basic
  // ────────────────────────────────────────────────────────────
  {
    slug: 'basic',
    groupKey: 'html-tutorial',
    sortOrder: 4,
    titleBn: 'HTML বেসিক',
    titleEn: 'HTML Basic',
    contentBn: `বাস্তব দুনিয়ার বেশিরভাগ ওয়েব পেজের **HTML বেসিক** কাঠামো দাঁড়িয়ে থাকে হাতেগোনা ৫টা মূল অংশের ওপর—\`<!DOCTYPE html>\`, হেডিং (\`<h1>–<h6>\`), প্যারাগ্রাফ (\`<p>\`), লিংক (\`<a>\`) আর ছবি (\`<img>\`)। আজ আমরা এই ৫টার সাথে এক নজরে পরিচিত হবো।

## ১. ডকুমেন্টের ঘোষণা ও মূল কাঠামো

প্রতিটি HTML পেজ শুরু হয় \`<!DOCTYPE html>\` দিয়ে, তারপর থাকে \`<html>\` আর \`<body>\`। আমরা আগের লেসনে এটা দেখেছি—এখানে শুধু মনে রাখো, \`<!DOCTYPE html>\` ছোট হাতের বা বড় হাতের লিখলেও কাজ করে, তবে বড় হাতের লেখা প্রচলিত।

## ২. হেডিং (\`<h1>\` থেকে \`<h6>\`)

শিরোনাম ছোট-বড় করার জন্য ৬টা ট্যাগ আছে। \`<h1>\` সবচেয়ে বড় ও গুরুত্বপূর্ণ (সাধারণত পেজের মূল শিরোনাম), আর \`<h6>\` সবচেয়ে ছোট।

\`\`\`html
<h1>মূল শিরোনাম (সবচেয়ে বড়)</h1>
<h2>অধ্যায়ের শিরোনাম</h2>
<h3>উপ-শিরোনাম</h3>
<h6>খুব ছোট শিরোনাম</h6>
\`\`\`

## ৩. প্যারাগ্রাফ (\`<p>\`)

সাধারণ লেখা বা অনুচ্ছেদ রাখার জন্য \`<p>\`। ব্রাউজার নিজেই প্রতিটা \`<p>\`-এর আগে ও পরে একটু ফাঁকা জায়গা দিয়ে দেয়, যাতে পড়তে আরাম হয়।

\`\`\`html
<p>এটা প্রথম অনুচ্ছেদ। নিচেরটা আলাদা অনুচ্ছেদ।</p>
<p>দুটোর মাঝে ব্রাউজার নিজে থেকেই গ্যাপ রেখে দিয়েছে।</p>
\`\`\`

## ৪. লিংক (\`<a>\`)

এক পেজ থেকে আরেক পেজে পাঠানোর ট্যাগ। কোথায় যাবে, সেটা লিখে দিতে হয় \`href\` অ্যাট্রিবিউটের ভেতর।

\`\`\`html
<a href="https://example.com" target="_blank" rel="noopener">
  উদাহরণ সাইটে যাও
</a>
\`\`\`

## ৫. ছবি (\`<img>\`)

ছবি দেখাতে \`<img>\` লাগে। এতে তিনটা জিনিস থাকে: ছবির ঠিকানা (\`src\`), ছবি না লোড হলে কী লেখা দেখাবে (\`alt\`), আর দরকার হলে সাইজ (\`width\`)।

\`\`\`html
<img
  src="https://placehold.co/320x120/22C55E/050806?text=DevSchool"
  alt="DevSchool সবুজ ব্যানার"
  width="320"
/>
\`\`\`

[[tip]]
\`<img>\` ট্যাগের **কোনো ক্লোজিং ট্যাগ নেই**—মানে \`</img>\` লিখতে হয় না। কারণ ছবির ভেতরে আলাদা কোনো টেক্সট থাকে না; সব তথ্যই ট্যাগের ভেতরে বলে দেওয়া হয়।
[[/tip]]

[[note]]
মাথা ভারী লাগছে? একদম চিন্তা কোরো না — এই ৫টা (\`<h1>–<h6>\`, \`<p>\`, \`<a>\`, \`<img>\`, মূল কঙ্কাল) জানলেই তুমি এখনই একটা সিম্পল বায়ো পেজ বানিয়ে ফেলতে পারো!
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Forget memorizing a hundred obscure tags right now. Most **basic HTML** pages rely on five everyday staples: the \`<!DOCTYPE html>\` wrapper, headings (\`<h1>–<h6>\`), paragraphs (\`<p>\`), links (\`<a>\`), and images (\`<img>\`).

## 1. The document wrapper

Every file starts with \`<!DOCTYPE html>\`, wraps everything in \`<html>\`, and puts visible content inside \`<body>\`. Case doesn't technically break \`<!DOCTYPE html>\`, though uppercase \`DOCTYPE\` is the habit you'll see everywhere.

## 2. Headings (\`<h1>\` to \`<h6>\`)

HTML gives you six levels of heading. \`<h1>\` is the headline at the top; \`<h6>\` is tiny fine-print hierarchy.

\`\`\`html
<h1>Main headline</h1>
<h2>Section heading</h2>
<h3>Subsection</h3>
<h6>Smallest heading</h6>
\`\`\`

## 3. Paragraphs (\`<p>\`)

Normal blocks of text live inside \`<p>\`. Browsers automatically add breathing room above and below each paragraph so lines don't smash into each other.

\`\`\`html
<p>This is paragraph one.</p>
<p>This is paragraph two — notice the automatic gap.</p>
\`\`\`

## 4. Links (\`<a>\`)

The anchor tag turns text into a clickable link. You pass the destination inside the \`href\` attribute.

\`\`\`html
<a href="https://example.com" target="_blank" rel="noopener">
  Open example.com in a new tab
</a>
\`\`\`

## 5. Images (\`<img>\`)

Images take a source URL (\`src\`) and fallback description text (\`alt\`) for screen readers or broken connections.

\`\`\`html
<img
  src="https://placehold.co/320x120/22C55E/050806?text=DevSchool"
  alt="DevSchool emerald banner"
  width="320"
/>
\`\`\`

[[tip]]
Notice \`<img>\` has **no closing tag**—there is no \`</img>\`. All its information sits inside the tag itself as attributes.
[[/tip]]

[[warn]]
Don't pick heading levels just for font size (like throwing an \`<h4>\` in the middle of nowhere because \`<h2>\` looks "too big"). Pick headings for **structure**; we'll resize them properly with CSS later.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML-এ ক্লিকেবল লিংক তৈরি করতে কোন ট্যাগ ও কোন অ্যাট্রিবিউট একসাথে লাগে?',
        questionEn: 'Which tag and attribute pair creates a clickable hyperlink?',
        explanationBn: '<a> ট্যাগের সাথে href অ্যাট্রিবিউটে গন্তব্যের URL দেওয়া হয়।',
        explanationEn: 'The anchor tag <a> uses href to define where the link points.',
        options: [
          { textBn: '<a> এবং href', textEn: '<a> with href', isCorrect: true },
          { textBn: '<link> এবং src', textEn: '<link> with src', isCorrect: false },
          { textBn: '<img> এবং href', textEn: '<img> with href', isCorrect: false },
          { textBn: '<p> এবং url', textEn: '<p> with url', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ছবি কোনো কারণে লোড না হলে স্ক্রিনে বিকল্প লেখা দেখাতে (এবং স্ক্রিন রিডারের জন্য) <img> ট্যাগে কোন অ্যাট্রিবিউট ব্যবহার করা হয়?',
        questionEn: 'Which <img> attribute provides fallback text when an image fails to load?',
        explanationBn: 'alt (alternative text) ছবি না লোড হলে দেখায় এবং দৃষ্টিপ্রতিবন্ধী ইউজারদের স্ক্রিন রিডার এটি পড়ে শোনায়।',
        explanationEn: 'The alt attribute supplies accessible text if the image cannot be displayed.',
        options: [
          { textBn: 'alt', textEn: 'alt', isCorrect: true },
          { textBn: 'src', textEn: 'src', isCorrect: false },
          { textBn: 'caption', textEn: 'caption', isCorrect: false },
          { textBn: 'fallback', textEn: 'fallback', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 05. HTML Elements
  // ────────────────────────────────────────────────────────────
  {
    slug: 'elements',
    groupKey: 'html-tutorial',
    sortOrder: 5,
    titleBn: 'HTML এলিমেন্টস',
    titleEn: 'HTML Elements',
    contentBn: `অনেক সময় আমরা "ট্যাগ" আর "এলিমেন্ট"—দুটো শব্দ একই অর্থে ব্যবহার করি। হালকা পার্থক্যটা একবার বুঝে নিলে পুরো HTML পানির মতো পরিষ্কার হয়ে যাবে:

- **Tag (ট্যাগ):** শুধু \`<p>\` অথবা \`</p>\`
- **Element (এলিমেন্ট):** শুরুর ট্যাগ + ভেতরের লেখা + শেষের ট্যাগ = পুরো প্যাকেজটা!

যেমন: \`<p>হ্যালো বাংলাদেশ</p>\` — এই পুরো লাইনটা একটা HTML **এলিমেন্ট**।

## নেস্টেড এলিমেন্ট (বক্সের ভেতর বক্স)

HTML অনেকটা টিফিন বক্সের মতো—একটার ভেতর আরেকটা রাখা যায়। যেমন \`<html>\`-এর ভেতর \`<body>\`, তার ভেতর \`<div>\`, তার ভেতর \`<p>\`, আর তার ভেতর \`<strong>\`।

\`\`\`html
<div style="border: 2px solid #22C55E; padding: 14px; border-radius: 8px;">
  <h2>আজকের নোট</h2>
  <p>
    এই বাক্যের ভেতরে <strong>জরুরি কথাটা</strong> আলাদা করে মোটা করা হয়েছে।
  </p>
</div>
\`\`\`

একটাই নিয়ম মনে রাখবা: **যে ট্যাগ পরে খুলবে, সেটাই আগে বন্ধ হবে** (শেষেরটা আগে বেরোয়)।

- ✅ সঠিক: \`<p><strong>ভালো কোড</strong></p>\`
- ❌ ভুল: \`<p><strong>ভুল ক্রম</p></strong>\`

## খালি (Void / Empty) এলিমেন্ট

কিছু এলিমেন্টের ভেতরে কোনো লেখা থাকে না, তাই ওদের কোনো ক্লোজিং ট্যাগও নেই। যেমন লাইন ভাঙার \`<br>\`, অনুভূমিক দাগ দেওয়ার \`<hr>\`, আর ছবির \`<img>\`।

\`\`\`html
<p>
  প্রথম লাইন<br>
  ঠিক তার পরের লাইন
</p>
<hr>
<p>দাগের নিচের নতুন অংশ।</p>
\`\`\`

## ক্লোজিং ট্যাগ না দিলে কী হয়?

মজার ব্যাপার হলো, তুমি \`<p>লেখা\` লিখে \`</p>\` ভুলে গেলেও ব্রাউজার বেশিরভাগ সময় কিছু না বলে নিজেই ঠিক করে দেখানোর চেষ্টা করে। **এটাই আসল বিপদ!** কারণ ছোট পেজে ঠিক দেখালেও বড় পেজে বা CSS/JavaScript যোগ করলে ডিজাইন হঠাৎ ভেঙে যাবে, আর তখন খুঁজে বের করতে মাথা খারাপ হবে।

[[warn]]
কখনোই ব্রাউজারের "ক্ষমা করে দেওয়ার" ওপর ভরসা কোরো না। প্রতিটি জোড়া ট্যাগ নিজে হাতে বন্ধ করার অভ্যাস আজ থেকেই করো।
[[/warn]]

[[tip]]
HTML **case-sensitive নয়** — অর্থাৎ \`<P>\` আর \`<p>\` দুটোই কাজ করে। কিন্তু দুনিয়ার প্রায় সব প্রফেশনাল ডেভেলপার **ছোট হাতের (lowercase)** ট্যাগ লেখে। তুমিও শুরু থেকেই \`<p>\`, \`<h1>\`, \`<a>\` এভাবে লেখো—কোড পড়তে অনেক পরিষ্কার লাগবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `People throw around the words **tag** and **element** interchangeably. The real difference takes five seconds to remember:

- \`<p>\` is a **tag**.
- \`<p>Coffee is ready.</p>\` (opening tag + content + closing tag) is an **element**.

## Nesting: boxes inside boxes

Most HTML elements can live inside other elements—like Russian dolls, or folders inside folders. Every element you put inside another must close **before** its parent closes.

\`\`\`html
<div style="border: 2px solid #22C55E; padding: 14px; border-radius: 8px;">
  <h2>Order Summary</h2>
  <p>
    Your package ships <strong>tomorrow morning</strong> via express courier.
  </p>
</div>
\`\`\`

Last opened, first closed:
- **Good:** \`<p><strong>clean nesting</strong></p>\`
- **Buggy:** \`<p><strong>crossed tags</p></strong>\`

## Void (empty) elements

A few elements don't wrap any text, so they don't take a closing tag at all. Think of \`<br>\` (line break), \`<hr>\` (horizontal divider), and \`<img>\` (image).

\`\`\`html
<p>
  Line one<br>
  Line two right underneath
</p>
<hr>
<p>Fresh section below the divider.</p>
\`\`\`

## Why browsers can quietly lull you into bad habits

If you forget a \`</p>\`, the browser rarely crashes with a red error screen. It politely guesses where the tag should have ended and keeps rendering. That feels forgiving on a ten-line test file—until you add CSS Grid or JavaScript and half your layout suddenly slips into the wrong box.

[[warn]]
Never rely on browser error recovery. Close every non-void tag explicitly, even when the preview "looks fine."
[[/warn]]

[[tip]]
HTML tag names are **not** case-sensitive (\`<P>\` and \`<p>\` behave identically), yet nearly every team standardizes on **lowercase** (\`<p>\`, \`<div>\`, \`<a>\`). It's calmer to read and matches React/HTML linters.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন নেস্টিং (ট্যাগের ভেতর ট্যাগ) একদম সঠিক?',
        questionEn: 'Which example nests HTML tags correctly?',
        explanationBn: 'যে ট্যাগটি পরে খোলা হয়েছে (<strong>), সেটিকেই আগে বন্ধ করতে হবে (</strong>), তারপর বাইরের <p> বন্ধ হবে।',
        explanationEn: 'Always close inner tags before outer tags: last opened, first closed.',
        options: [
          { textBn: '<p><strong>সঠিক</strong></p>', textEn: '<p><strong>Right</strong></p>', isCorrect: true },
          { textBn: '<p><strong>ভুল</p></strong>', textEn: '<p><strong>Wrong</p></strong>', isCorrect: false },
          { textBn: '<strong><p>ভুল</strong></p>', textEn: '<strong><p>Wrong</strong></p>', isCorrect: false },
          { textBn: '<p><strong>ভুল<p></strong>', textEn: '<p><strong>Wrong<p></strong>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোনটি একটি খালি (Void / Empty) এলিমেন্ট, যার ক্লোজিং ট্যাগ নেই?',
        questionEn: 'Which of these is a void (empty) element with no closing tag?',
        explanationBn: '<br>, <hr>, <img> এগুলোর ভেতর কোনো টেক্সট থাকে না, তাই এদের ক্লোজিং ট্যাগ নেই।',
        explanationEn: 'Elements like <br>, <hr>, and <img> hold no inner text content, so they have no closing tag.',
        options: [
          { textBn: '<br>', textEn: '<br>', isCorrect: true },
          { textBn: '<p>', textEn: '<p>', isCorrect: false },
          { textBn: '<h1>', textEn: '<h1>', isCorrect: false },
          { textBn: '<strong>', textEn: '<strong>', isCorrect: false },
        ],
      },
    ],
  },
]
