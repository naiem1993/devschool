import type { HtmlChapterDef } from './types'

/**
 * Batch 8 (Lessons 36–40):
 *   36. emojis     — HTML Emojis (Group 1: html-tutorial)
 *   37. charsets   — HTML Charsets (Group 1: html-tutorial)
 *   38. url-encode — HTML URL Encode (Group 1: html-tutorial)
 *   39. vs-xhtml   — HTML vs. XHTML (Group 1: html-tutorial)
 *   40. forms      — HTML Forms (Group 2: html-forms)
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_08: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 36. HTML Emojis
  // ────────────────────────────────────────────────────────────
  {
    slug: 'emojis',
    groupKey: 'html-tutorial',
    sortOrder: 36,
    titleBn: 'HTML ইমোজি (Emojis)',
    titleEn: 'HTML Emojis',
    contentBn: `ওয়েবপেজে হাসিমুখ (😀), রকেট (🚀) বা হার্ট (❤️) দেখে অনেকেই ভাবে এগুলো ছোট ছোট PNG ছবি। আসল মজার ব্যাপার হলো—HTML ইমোজি কোনো ছবি নয়, এগুলো একেকটা **UTF-8 ক্যারেক্টার (অক্ষর)**, ঠিক \`A\`, \`ক\` বা \`৫\`-এর মতো!

যেহেতু ইমোজি আসলে টেক্সট অক্ষর, তাই ছবি ডাউনলোড না করেই তুমি এর সাইজ বড় করতে পারো \`font-size\` দিয়ে।

## HTML-এ ইমোজি লেখার ২টি উপায় (TryIt)

তুমি সরাসরি কিবোর্ড থেকে ইমোজি কপি-পেস্ট করতে পারো, আবার HTML-এর **Decimal (\`&#...;\`)** বা **Hex (\`&#x...;\`)** কোড দিয়েও দেখাতে পারো:

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.9;">
  <p>সাধারণ সাইজ: 😀 🚀 💻 🇧🇩</p>

  <p style="font-size: 36px; margin: 6px 0;">
    &#128512; &#128640; &#127881; &#x1F525;
  </p>

  <p style="font-size: 14px; color: #22C55E;">
    বক্সের কোড এডিট করে ৩৬px-কে ৪৮px বানিয়ে Run চাপো!
  </p>
</div>
\`\`\`

## জনপ্রিয় কিছু HTML ইমোজি কোড

| ইমোজি | ডেসিমাল কোড | হেক্স কোড | ব্যবহার |
| --- | --- | --- | --- |
| 😀 | \`&#128512;\` | \`&#x1F600;\` | হাসিমুখ / স্বাগতম বার্তা |
| 🚀 | \`&#128640;\` | \`&#x1F680;\` | প্রজেক্ট লঞ্চ বা স্টার্ট বাটন |
| ✅ | \`&#9989;\` | \`&#x2705;\` | সফল কাজ / চেকলিস্ট |
| ❤️ | \`&#10084;\` | \`&#x2764;\` | পছন্দ বা ভালোবাসা চিহ্ন |
| 🎉 | \`&#127881;\` | \`&#x1F389;\` | জয় বা কমপ্লিট মেসেজ |

## ইমোজি কাজ করার শর্ত কী?

HTML পেজে ইমোজি ঠিকমতো দেখাতে হলে পেজের \`<head>\` অংশে অবশ্যই UTF-8 এনকোডিং থাকতে হবে:

\`\`\`html
<meta charset="UTF-8">
\`\`\`

এটি না থাকলে কিছু পুরোনো ব্রাউজারে ইমোজির জায়গায় অদ্ভুত প্রশ্নবোধক চিহ্ন (\`???\`) বা ফাঁকা চারকোনা বক্স (\`□\`) চলে আসতে পারে।

[[warn]]
**সব ডিভাইসে ইমোজি একইরকম দেখতে হয় না!** ইমোজির ডিজাইন নির্ভর করে ইউজারের অপারেটিং সিস্টেম (Android, iPhone, Windows, Linux)-এর ওপর। তাই বাটন আইকন বা লোগো হিসেবে পিক্সেল-পারফেক্ট চেহারা চাইলে ইমোজির বদলে **SVG আইকন** ব্যবহার করাই পেশাদার সমাধান।
[[/warn]]

[[tip]]
Windows পিসিতে কোড লেখার সময় যেকোনো জায়গায় দ্রুত ইমোজি বসাতে \`Win + .\` (ডট) চাপো—সাথে সাথে ইমোজি পিকার চলে আসবে! Mac-এ শর্টকাট হলো \`Ctrl + Cmd + Space\`।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Despite looking like tiny colorful stickers, **HTML emojis are not images**. Every smiley face, rocket, and thumbs-up on a webpage is simply a text character from the **UTF-8 character set**—no different under the hood from the letter \`A\` or digit \`7\`.

Because browsers treat emojis as text, you can resize them with CSS \`font-size\` without loading extra image files or losing sharpness.

## Adding HTML emojis with Unicode or numeric codes

You can paste an emoji straight into your HTML file or write its numeric reference (\`&#...;\` for decimal, \`&#x...;\` for hexadecimal). Try resizing the icons below:

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.9;">
  <p>Standard size: 😀 🚀 💻 🌍</p>

  <p style="font-size: 36px; margin: 6px 0;">
    &#128512; &#128640; &#127881; &#x1F525;
  </p>

  <p style="font-size: 14px; color: #22C55E;">
    Change 36px to 52px and hit Run to scale them cleanly!
  </p>
</div>
\`\`\`

## Everyday emoji character references

| Emoji | Decimal | Hexadecimal | Common use |
| --- | --- | --- | --- |
| 😀 | \`&#128512;\` | \`&#x1F600;\` | Greeting or welcome banner |
| 🚀 | \`&#128640;\` | \`&#x1F680;\` | Launch status or CTA button |
| ✅ | \`&#9989;\` | \`&#x2705;\` | Completed checklist item |
| 💡 | \`&#128161;\` | \`&#x1F4A1;\` | Tip or idea callout |
| 🎉 | \`&#127881;\` | \`&#x1F389;\` | Success confirmation |

## Why UTF-8 matters for emojis

HTML5 pages display emoji characters reliably when the document declares UTF-8 inside \`<head>\`:

\`\`\`html
<meta charset="UTF-8">
\`\`\`

Without UTF-8, browsers can misread the multi-byte character data and print broken boxes or garbled symbols instead.

[[warn]]
**Emojis look different across platforms!** Apple, Google, Microsoft, and Samsung all draw their own artwork for the exact same code point. Never rely on an emoji for brand-exact UI icons—reach for **inline SVG** when visual consistency matters.
[[/warn]]

[[tip]]
Need quick emojis while coding without searching Google? Press \`Win + .\` on Windows or \`Ctrl + Cmd + Space\` on macOS to open the built-in OS emoji picker directly inside VS Code.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML-এ ইমোজির আকার (size) বড় করতে চাইলে কোন CSS প্রপার্টি ব্যবহার করতে হয়?',
        questionEn: 'Since HTML emojis are text characters rather than images, which CSS property resizes them cleanly?',
        explanationBn: 'ইমোজি আসলে UTF-8 টেক্সট ক্যারেক্টার, তাই width/height-এর বদলে font-size দিয়ে এর আকার বদলাতে হয়।',
        explanationEn: 'Emojis are Unicode font glyphs, so font-size scales them smoothly just like letters.',
        options: [
          { textBn: 'font-size', textEn: 'font-size', isCorrect: true },
          { textBn: 'img-scale', textEn: 'img-scale', isCorrect: false },
          { textBn: 'emoji-width', textEn: 'emoji-width', isCorrect: false },
          { textBn: 'alt', textEn: 'alt', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন <meta> ট্যাগটি HTML পেজে বাংলা, ইংরেজি ও ইমোজি একসাথে নির্ভুলভাবে দেখাতে সাহায্য করে?',
        questionEn: 'Which <meta> declaration ensures browsers decode multi-byte HTML emojis properly?',
        explanationBn: '<meta charset="UTF-8"> সব ইউনিকোড বর্ণ ও ইমোজি ঠিকমতো প্রদর্শনের স্ট্যান্ডার্ড।',
        explanationEn: '<meta charset="UTF-8"> covers standard Latin text, international scripts, and emojis.',
        options: [
          { textBn: '<meta charset="UTF-8">', textEn: '<meta charset="UTF-8">', isCorrect: true },
          { textBn: '<meta emoji="true">', textEn: '<meta emoji="true">', isCorrect: false },
          { textBn: '<meta encoding="ASCII">', textEn: '<meta encoding="ASCII">', isCorrect: false },
          { textBn: '<meta lang="emoji">', textEn: '<meta lang="emoji">', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 37. HTML Charsets
  // ────────────────────────────────────────────────────────────
  {
    slug: 'charsets',
    groupKey: 'html-tutorial',
    sortOrder: 37,
    titleBn: 'HTML ক্যারেক্টার সেট (UTF-8)',
    titleEn: 'HTML Character Sets (Encoding)',
    contentBn: `কখনো পুরোনো কোনো ওয়েবসাইটে বাংলা বা বিশেষ চিহ্নের বদলে \`à¦¬à¦¾à¦‚à¦²à¦¾\` টাইপের হিজিবিজি অক্ষর দেখেছ? কম্পিউটার আসলে বাংলা, ইংরেজি বা ইমোজি বোঝে না—সে বোঝে শুধু \`0\` আর \`1\`।

কোন সংখ্যার বদলে স্ক্রিনে কোন অক্ষর আঁকা হবে, সেই নিয়মের তালিকাটাকেই বলে **Character Set (Charset)**। আর আধুনিক ওয়েবের একচ্ছত্র রাজা হলো **UTF-8**।

## ASCII থেকে UTF-8: কীভাবে বদলাল ওয়েব?

আগেকার দিনে প্রতিটি ভাষা বা অঞ্চলের জন্য আলাদা চার্ট ছিল, ফলে এক দেশের পিসির ফাইল অন্য দেশে খুললে লেখা ভেঙে যেত:

| ক্যারেক্টার সেট | কতগুলো অক্ষর ধরে? | মূল সীমাবদ্ধতা বা শক্তি |
| --- | --- | --- |
| **ASCII** | মাত্র ১২৮টি | শুধু ইংরেজি বর্ণ, ০–৯ এবং কিছু চিহ্ন—বাংলা বা ইমোজি অসম্ভব |
| **ISO-8859-1** | ২৫৬টি | পুরোনো HTML4-এর ডিফল্ট, পশ্চিম ইউরোপীয় ভাষার জন্য |
| **Windows-1252** | ২৫৬টি | পুরোনো Windows নোটপ্যাডের কিছু বাড়তি চিহ্ন (\`€\`, \`™\`) যোগ করেছিল |
| **UTF-8** | **১,১১৪,০০০+** | পৃথিবীর প্রায় সব ভাষা (বাংলা, আরবি, জাপানি), গণিত ও ইমোজি একসাথে সাপোর্ট করে |

## HTML5-এ কীভাবে UTF-8 সেট করবা?

প্রতিটি HTML ডকুমেন্টের \`<head>\` ট্যাগের ভেতর একদম শুরুর লাইনে এই এক লাইন বসালেই কাজ শেষ:

\`\`\`html
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>UTF-8 Demo</title>
</head>
<body>
  <h3>একই পেজে অনেক ভাষা!</h3>
  <p>বাংলা: আমার সোনার বাংলা</p>
  <p>English: Clean Web Markup</p>
  <p>Math & Currency: ∑ π ≈ 3.14 | ৳ ৫০০ / € 20</p>
  <p>Emoji: 🚀 💡 ✅</p>
</body>
</html>
\`\`\`

[[important]]
\`<meta charset="UTF-8">\` সবসময় \`<head>\`-এর ভেতরে প্রথম \`1024 bytes\`-এর মধ্যে থাকা ভালো—কারণ ব্রাউজার পেজের শুরু পড়েই বুঝতে চায় কোন ডিকশনারি দিয়ে পরের \`<title>\` ও টেক্সট ডিকোড করবে।
[[/important]]

[[warn]]
**শুধু \`<meta charset="UTF-8">\` লিখলেই হবে না!** তুমি যে কোড এডিটরে ফাইলটা সেভ করছ (যেমন VS Code বা Notepad), ফাইলটি অবশ্যই **UTF-8** ফরম্যাটে সেভ হতে হবে। ফাইল ANSI-তে সেভ করে HTML-এ UTF-8 লিখে দিলে বাংলা ভেঙে যাবে। (VS Code-এ নিচের ডান কোণায় \`UTF-8\` লেখা দেখাই থাকে।)
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever opened a webpage and seen scrambled junk like \`Ã©\` or \`à¦¬\` instead of readable text? Computers store text strictly as numbers, so a **character set (encoding)** acts as the translation table telling the browser which character each byte represents.

**UTF-8** is the universal standard of HTML5 because it covers almost every script, math symbol, and emoji in existence inside a single encoding.

## Evolution from ASCII to UTF-8

| Encoding | Character capacity | What it covers |
| --- | --- | --- |
| **ASCII** | 128 characters | Basic English letters, digits \`0–9\`, punctuation |
| **ISO-8859-1** | 256 characters | Legacy HTML4 default for Western European scripts |
| **Windows-1252** | 256 characters | Classic Windows extension adding \`€\`, \`™\`, curly quotes |
| **UTF-8** | **Over 1.1 million** | Nearly every human language, technical symbol, and emoji |

## Declaring UTF-8 properly

HTML5 defaults to UTF-8, yet placing \`<meta charset="UTF-8">\` at the very top of \`<head>\` removes all ambiguity across browsers and proxies:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Universal Text in UTF-8</title>
</head>
<body>
  <h3>Multiple scripts in one document</h3>
  <p>Bangla: হ্যালো ডেভস্কুল</p>
  <p>Spanish: ¡Hola mundo!</p>
  <p>Japanese: こんにちは</p>
  <p>Math & Currency: ∑ π ≈ 3.14 | € 25 | £ 19</p>
</body>
</html>
\`\`\`

[[important]]
Put \`<meta charset="UTF-8">\` as early as possible inside \`<head>\` (ideally right after opening \`<head>\`, before \`<title>\`). Browsers inspect the first chunk of bytes to decide how to decode everything that follows—including the tab title.
[[/important]]

[[warn]]
**The tag and the saved file must match.** Adding \`<meta charset="UTF-8">\` will not fix garbled text if your text editor actually saved the \`.html\` file in ANSI or ISO-8859-1. Always confirm the status bar in VS Code says **UTF-8**.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ওয়েবপেজে ইংরেজির পাশাপাশি বাংলা, আরবি, গণিতের চিহ্ন ও ইমোজি নির্ভুলভাবে চালাতে কোন ক্যারেক্টার এনকোডিং স্ট্যান্ডার্ড ব্যবহার করা হয়?',
        questionEn: 'Which character encoding supports English alongside Bangla, Japanese, math symbols, and emojis in a single HTML5 page?',
        explanationBn: 'UTF-8 দশ লক্ষাধিক ইউনিকোড অক্ষর সাপোর্ট করে এবং এটিই HTML5-এর একমাত্র প্রস্তাবিত এনকোডিং।',
        explanationEn: 'UTF-8 covers over a million Unicode code points and is the official HTML5 specification standard.',
        options: [
          { textBn: 'UTF-8', textEn: 'UTF-8', isCorrect: true },
          { textBn: 'ASCII', textEn: 'ASCII', isCorrect: false },
          { textBn: 'ISO-8859-1', textEn: 'ISO-8859-1', isCorrect: false },
          { textBn: 'Windows-1252', textEn: 'Windows-1252', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'HTML ডকুমেন্টে <meta charset="UTF-8"> ট্যাগটি কোথায় বসানো সবচেয়ে ভালো?',
        questionEn: 'Where should <meta charset="UTF-8"> be placed inside an HTML document?',
        explanationBn: '<head>-এর একদম শুরুতে (<title>-এরও আগে) বসালে ব্রাউজার প্রথম থেকেই সঠিক এনকোডিং ধরে পেজ রেন্ডার করতে পারে।',
        explanationEn: 'Placing it at the top of <head> ensures the browser knows the encoding before parsing the <title> or body.',
        options: [
          { textBn: '<head>-এর ভেতর সবার উপরে (<title>-এর আগে)', textEn: 'Near the very top inside <head>, before <title>', isCorrect: true },
          { textBn: '<footer>-এর একদম শেষে', textEn: 'At the bottom inside <footer>', isCorrect: false },
          { textBn: '<body>-এর প্রথম <p>-এর ভেতর', textEn: 'Inside the first <p> in <body>', isCorrect: false },
          { textBn: 'আলাদা একটি .css ফাইলে', textEn: 'Inside an external .css file', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 38. HTML URL Encoding
  // ────────────────────────────────────────────────────────────
  {
    slug: 'url-encode',
    groupKey: 'html-tutorial',
    sortOrder: 38,
    titleBn: 'HTML URL এনকোডিং (Percent Encoding)',
    titleEn: 'HTML URL Encoding',
    contentBn: `কখনো খেয়াল করেছ—গুগলে বাংলা বা স্পেস দিয়ে কিছু সার্চ দিলে ব্রাউজারের অ্যাড্রেস বারে \`%20\` বা \`%E0%A6%...\` টাইপের অদ্ভুত কোড ভরে যায়?

আসল কারণ হলো, ওয়েবের ঠিকানা অর্থাৎ **URL শুধু ইংরেজি ASCII অক্ষর** (A–Z, 0–9, আর কিছু নির্দিষ্ট চিহ্ন) নিরাপদে বহন করতে পারে। তাই স্পেস বা বাংলা অক্ষর পাঠাতে চাইলে ব্রাউজার সেগুলোকে **\`%\` + হেক্স কোড** বানিয়ে পাঠায়—একেই **URL Encoding (বা Percent Encoding)** বলে।

## সবচেয়ে বেশি দেখা URL এনকোডিং

| আসল অক্ষর | URL এনকোডেড রূপ | কারণ |
| --- | --- | --- |
| স্পেস (\` \`) | \`%20\` (অথবা ফর্ম ডাটায় \`+\`) | URL-এ ফাঁকা জায়গা বৈধ নয় |
| \`?\` ও \`&\` | \`%3F\` ও \`%26\` | আসল query parameter আলাদা করার সাথে যেন প্যাঁচ না লাগে |
| \`/\` | \`%2F\` | ফোল্ডার পথের সাথে যেন মিশে না যায় |
| \`অ\` (বাংলা) | \`%E0%A6%85\` | UTF-8 বাইটে রূপান্তর করে পাঠানো হয় |

## নিজের চোখে দেখো: স্পেস ও বাংলা কীভাবে এনকোড হয় (TryIt)

নিচের বক্সে বাংলা বা স্পেসসহ কিছু টাইপ করো—সাথে সাথে দেখবে ব্রাউজার সেটাকে কী ধরনের URL কোডে রূপান্তর করে:

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.7;">
  <label for="txt" style="font-weight: bold;">যেকোনো শব্দ বা বাংলা লেখো:</label><br>
  <input
    id="txt"
    type="text"
    value="html tutorial বাংলা"
    oninput="document.getElementById('out').textContent = encodeURIComponent(this.value)"
    style="width: 100%; padding: 8px; margin: 6px 0; border-radius: 6px; border: 1px solid #22C55E;"
  >
  <p style="margin: 4px 0;">
    সার্ভারে যাবে: <code id="out" style="word-break: break-all;">html%20tutorial%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE</code>
  </p>
</div>
\`\`\`

## \`%20\` বনাম \`+\` নিয়ে বিভ্রান্তি কেন?

তুমি দুটোই দেখবে, আর দুটোই সঠিক—তবে জায়গা আলাদা:
- **URL-এর পাথে (Path):** স্পেস সবসময় \`%20\` হয় (যেমন \`/files/my%20resume.pdf\`)।
- **ফর্মের Query String-এ (\`?q=...\`):** ব্রাউজার যখন HTML ফর্ম \`GET\` করে পাঠায়, তখন স্পেসকে প্রায়ই সংক্ষেপে **\`+\`** বানিয়ে দেয় (যেমন \`?q=html+forms\`)।

[[warn]]
**ফাইল বা ইমেজের নামে স্পেস রেখো না!** \`href="my cv.pdf"\` লিখলে ব্রাউজার সেটাকে \`my%20cv.pdf\` ধরে নেবে, আবার সার্ভার বা লিংক শেয়ারিংয়ে প্রায়ই ভেঙে যায়। ফাইলের নামে সবসময় ছোট হাতের অক্ষর ও হাইফেন ব্যবহার করো: \`my-cv.pdf\`।
[[/warn]]

[[tip]]
HTML লিংকে সাধারণত ব্রাউজার নিজেই অ-ASCII টেক্সট এনকোড করে নেয়, কিন্তু সার্চ কুয়েরি বা শেয়ার লিংক তৈরি করতে JavaScript-এ \`encodeURIComponent()\` ব্যবহার করলে \`&\` বা \`?\` থাকার কারণে লিংক কখনো ভাঙবে না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Look at the browser address bar right after searching something with spaces or symbols, and you will see pieces like \`%20\` or \`%26\`. That happens because **URLs can only safely travel over the internet using the ASCII character set**.

Whenever a link contains spaces, punctuation that has special URL meaning, or non-ASCII scripts like Bangla, browsers convert each unsafe character into **\`%\` followed by two hexadecimal digits**—a process called **URL encoding (percent encoding)**.

## Common URL-encoded characters

| Character | Encoded form | Why encoding is needed |
| --- | --- | --- |
| Space (\` \`) | \`%20\` (or \`+\` in forms) | Spaces cannot exist inside raw URLs |
| \`&\` | \`%26\` | Prevents breaking query parameter pairs |
| \`?\` | \`%3F\` | Reserved to mark the start of query parameters |
| \`/\` | \`%2F\` | Reserved as a path segment separator |
| \`অ\` (Bangla) | \`%E0%A6%85\` | Converted to UTF-8 hex bytes first |

## Watch URL encoding happen live (TryIt)

Type spaces, \`&\`, or non-English text into the box below to inspect the exact string a browser sends over HTTP:

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.7;">
  <label for="txt" style="font-weight: bold;">Type text with spaces or symbols:</label><br>
  <input
    id="txt"
    type="text"
    value="Q&A: HTML Forms 100%"
    oninput="document.getElementById('out').textContent = encodeURIComponent(this.value)"
    style="width: 100%; padding: 8px; margin: 6px 0; border-radius: 6px; border: 1px solid #22C55E;"
  >
  <p style="margin: 4px 0;">
    Encoded query value: <code id="out" style="word-break: break-all;">Q%26A%3A%20HTML%20Forms%20100%25</code>
  </p>
</div>
\`\`\`

## \`%20\` vs. \`+\` in URLs

Both represent a space, just in different parts of a URL:
- Inside the **URL path** (\`/docs/annual%20report.pdf\`), spaces encode as **\`%20\`**.
- Inside **HTML form query strings** (\`/search?q=web+dev\`), browsers encode spaces as **\`+\`** by default (\`application/x-www-form-urlencoded\`).

[[warn]]
**Avoid spaces in file and image names.** While \`href="my photo.jpg"\` turns into \`my%20photo.jpg\`, spaces in filenames often break copied links and shell scripts. Stick to lowercase kebab-case like \`my-photo.jpg\`.
[[/warn]]

[[tip]]
When building query links dynamically with JavaScript, wrap parameter values in \`encodeURIComponent(value)\` so characters like \`&\` or \`=\` inside user text do not corrupt the URL structure.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো URL-এর ভেতর স্পেস (Space) অক্ষরটি percent-encoding হলে সাধারণত কী হিসেবে পাঠানো হয়?',
        questionEn: 'How is a space character represented in standard percent-encoded URLs?',
        explanationBn: 'ASCII টেবিলে স্পেসের হেক্সাডেসিমাল মান ২০, তাই স্ট্যান্ডার্ড URL encoding-এ স্পেস হয় %20 (ফর্ম ডাটায় + হতে পারে)।',
        explanationEn: 'Space is hex 20 in ASCII, so standard percent-encoding turns it into %20.',
        options: [
          { textBn: '%20', textEn: '%20', isCorrect: true },
          { textBn: '&nbsp;', textEn: '&nbsp;', isCorrect: false },
          { textBn: '%00', textEn: '%00', isCorrect: false },
          { textBn: '#space', textEn: '#space', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি সার্চ কুয়েরিতে ইউজার যদি "C & HTML" লেখে, তবে & চিহ্নটি এনকোড হয়ে %26 হওয়া জরুরি কেন?',
        questionEn: 'Why must an ampersand (&) inside a user search value be encoded as %26 in a URL query?',
        explanationBn: 'কারণ & হলো query string-এ একাধিক key=value আলাদা করার সংরক্ষিত চিহ্ন; এনকোড না করলে ব্রাউজার HTML-কে আলাদা প্যারামিটার ভেবে নেবে।',
        explanationEn: 'Because & separates query parameters—leaving it raw tricks the server into splitting the value into a separate parameter.',
        options: [
          { textBn: 'কারণ & চিহ্ন URL-এ একাধিক প্যারামিটার আলাদা করতে সংরক্ষিত থাকে', textEn: 'Because & is reserved to separate key=value query parameters', isCorrect: true },
          { textBn: 'কারণ & চিহ্ন ব্রাউজারে ভাইরাস তৈরি করে', textEn: 'Because & causes a browser crash', isCorrect: false },
          { textBn: 'কারণ শুধু বড় হাতের অক্ষরে & কাজ করে', textEn: 'Because & only works in uppercase URLs', isCorrect: false },
          { textBn: 'কারণ HTML5-এ & চিহ্ন নিষিদ্ধ', textEn: 'Because & is removed in HTML5', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 39. HTML vs. XHTML
  // ────────────────────────────────────────────────────────────
  {
    slug: 'vs-xhtml',
    groupKey: 'html-tutorial',
    sortOrder: 39,
    titleBn: 'HTML বনাম XHTML',
    titleEn: 'HTML vs. XHTML',
    contentBn: `পুরোনো টিউটোরিয়াল বা প্রজেক্টের কোড ঘাঁটতে গিয়ে কখনো কি \`<br />\` আর \`<br>\`—এই দুই রকম লেখা দেখে খটকা লেগেছে? কিংবা \`<INPUT DISABLED>\` লেখাটা কেন কোথাও চলে আর কোথাও এরর দেয়?

এই প্রশ্নের উত্তর লুকিয়ে আছে **HTML** এবং **XHTML**-এর পার্থক্যে। **XHTML (Extensible HyperText Markup Language)** হলো HTML-এর অনেক বেশি কড়া ও নিয়মমানা সংস্করণ, যা XML-এর নিয়ম মেনে তৈরি হয়েছিল।

## HTML বনাম XHTML-এর মূল পার্থক্য

| নিয়ম | সাধারণ HTML5 | কড়া XHTML |
| --- | --- | --- |
| ট্যাগ বন্ধ করা | \`<p>হ্যালো\` — না বন্ধ করলেও ব্রাউজার ঠিক করে নেয় | **বাধ্যতামূলক!** প্রতিটা ট্যাগ অবশ্যই বন্ধ করতে হবে (\`<p>হ্যালো</p>\`) |
| Empty/Void ট্যাগ | \`<br>\`, \`<hr>\`, \`<img ...>\` | স্ল্যাশ দিতেই হবে: \`<br />\`, \`<hr />\`, \`<img ... />\` |
| ছোট/বড় হাতের অক্ষর | \`<P>\` আর \`<p>\` দুটোই চলে | **শুধু ছোট হাতের অক্ষর** (\`<p>\`, \`<a>\`) বাধ্যতামূলক |
| অ্যাট্রিবিউট কোটেশন | \`<a href=index.html>\` ও চলে | ডাবল/সিঙ্গেল কোট বাধ্যতামূলক: \`href="index.html"\` |
| Attribute সংক্ষিপ্ত করা | \`<input disabled>\` লেখা যায় | নিষিদ্ধ! পুরো লিখতে হবে: \`disabled="disabled"\` |

## XHTML স্টাইল কোড দেখতে কেমন? (TryIt)

আজকের HTML5 ব্রাউজার নিচের দুটো নিয়মই রেন্ডার করে, কিন্তু কড়া XHTML-স্টাইলে লেখা কোড অনেক পরিষ্কার ও অনুমানযোগ্য থাকে:

\`\`\`html
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="bn">
<head>
  <title>XHTML স্টাইল উদাহরণ</title>
</head>
<body>
  <h3 style="margin-top: 0;">পরিপাটি মার্কআপের নমুনা</h3>
  <p>এখানে প্রতিটি ট্যাগ ছোট হাতের অক্ষরে ও সঠিকভাবে বন্ধ করা।</p>
  <hr />
  <p>
    নোটের ভেতর লাইন ব্রেক:<br />
    সঠিক কোটেশনসহ চেকবক্স:
    <input type="checkbox" checked="checked" /> রেডি
  </p>
</body>
</html>
\`\`\`

## আধুনিক ডেভেলপারদের জন্য কেন জানা জরুরি?

আজকাল প্রায় সবাই নতুন ওয়েবসাইটে **HTML5** ব্যবহার করে। তারপরও XHTML-এর কড়া নিয়মগুলো এখনো দুই জায়গায় দারুণ কাজে লাগে:
1. **React / JSX:** React-এ কোড লেখার সময় \`<br />\` বা \`<img />\`-এ স্ল্যাশ না দিলে সরাসরি কম্পাইল এরর আসে—ওই অভ্যাস XHTML থেকেই নেওয়া!
2. **SVG ও XML ফিড:** SVG এবং Email টেমপ্লেট প্রায়ই XML-এর মতো কড়া স্ট্রাকচার আশা করে।

[[tip]]
তুমি HTML5 লিখলেও নিজেকে **XHTML-এর ভালো অভ্যাসগুলো** মেনে চলার ট্রেনিং দাও: সব ট্যাগ ছোট হাতের অক্ষরে লেখো, প্রতিটি কন্টেইনার ট্যাগ বন্ধ করো, এবং অ্যাট্রিবিউটে সবসময় কোটেশন (\`"..."\`) ব্যবহার করো। কোডে বাগ অর্ধেক কমে যাবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `If you have ever wondered why some developers write \`<br>\` while others write \`<br />\`, or why React throws an error if you forget to close an \`<img>\` tag, the answer goes back to **XHTML**.

**XHTML (Extensible HyperText Markup Language)** is HTML rewritten to obey **strict XML syntax rules**. Standard HTML is forgiving when you leave out a closing tag; XHTML refuses to tolerate sloppy nesting or missing quotes.

## HTML5 vs. strict XHTML rules

| Rule | Standard HTML5 | Strict XHTML |
| --- | --- | --- |
| Closing tags | Browsers auto-fix missing \`</p>\` | **Mandatory** for every non-void tag |
| Empty (void) tags | \`<br>\`, \`<hr>\`, \`<img src="...">\` | Must self-close: \`<br />\`, \`<hr />\`, \`<img ... />\` |
| Tag & attribute case | Case-insensitive (\`<DIV>\` works) | **Strictly lowercase** only |
| Attribute quotes | Unquoted single words allowed | Quotes mandatory (\`type="text"\`) |
| Boolean attributes | \`<input disabled>\` allowed | Minimization forbidden (\`disabled="disabled"\`) |

## Writing clean XHTML-style markup (TryIt)

Modern browsers render strict XHTML markup cleanly in HTML5 too. Notice the lowercase tags, quoted attributes, and trailing slash on \`<hr />\` and \`<br />\`:

\`\`\`html
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <title>Clean Strict Markup</title>
</head>
<body>
  <h3 style="margin-top: 0;">Strict Markup Preview</h3>
  <p>Every tag is lowercase, properly nested, and explicitly closed.</p>
  <hr />
  <p>
    Clean line break:<br />
    Fully quoted attribute:
    <input type="checkbox" checked="checked" /> Ready
  </p>
</body>
</html>
\`\`\`

## Why learn XHTML rules in an HTML5 world?

Pure XHTML websites are rare today—almost every modern site runs HTML5. Yet XHTML habits still save you every week:
1. **React & JSX:** React requires strict closing slashes on \`<img />\` and \`<input />\`, inherited straight from XML/XHTML thinking.
2. **HTML emails & SVG:** Email clients and inline \`<svg>\` blocks fail fast on unclosed or improperly nested tags.

[[tip]]
Write HTML5 documents, **adopt XHTML discipline**: stick to lowercase tags, close every element cleanly, and always quote attribute values. Your markup stays predictable in editors, templates, and React alike.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'XHTML-এর কঠোর নিয়ম অনুযায়ী <br> বা <hr>-এর মতো empty ট্যাগ কীভাবে লিখতে হয়?',
        questionEn: 'Under strict XHTML rules, how must empty (void) elements like <br> and <hr> be written?',
        explanationBn: 'XHTML XML-এর নিয়ম মানে, তাই প্রতিটা ট্যাগ স্বয়ংক্রিয়ভাবে বন্ধ করার জন্য শেষে /> দিতে হয় (যেমন <br />)।',
        explanationEn: 'Because XHTML follows XML syntax, void elements must self-close with a slash: <br /> and <hr />.',
        options: [
          { textBn: '<br /> এবং <hr />', textEn: '<br /> and <hr />', isCorrect: true },
          { textBn: '<BR> এবং <HR>', textEn: '<BR> and <HR>', isCorrect: false },
          { textBn: '</br> এবং </hr>', textEn: '</br> and </hr>', isCorrect: false },
          { textBn: '<br/> ট্যাগ XHTML-এ নিষিদ্ধ', textEn: 'Empty tags are banned in XHTML', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'XHTML-এ <input disabled> লেখাটি ভুল ধরা হয় কেন?',
        questionEn: 'Why is <input disabled> invalid in strict XHTML?',
        explanationBn: 'XHTML-এ attribute minimization অনুমোদিত নয়—প্রতিটি boolean attribute-এর নাম ও মান পুরো লিখতে হয় (disabled="disabled")।',
        explanationEn: 'XHTML forbids attribute minimization—attributes must always have a quoted value like disabled="disabled".',
        options: [
          { textBn: 'কারণ XHTML-এ ভ্যালু ছাড়া attribute সংক্ষিপ্ত করা নিষিদ্ধ (disabled="disabled" লিখতে হয়)', textEn: 'Because XHTML forbids attribute minimization (requires disabled="disabled")', isCorrect: true },
          { textBn: 'কারণ input ট্যাগ শুধু HTML5-এ আছে', textEn: 'Because <input> was introduced in HTML5', isCorrect: false },
          { textBn: 'কারণ XHTML-এ কোনো ফর্ম তৈরি করা যায় না', textEn: 'Because forms do not exist in XHTML', isCorrect: false },
          { textBn: 'কারণ ট্যাগটি বড় হাতের অক্ষরে নেই', textEn: 'Because the tag must be uppercase', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 40. HTML Forms (Group 2: html-forms)
  // ────────────────────────────────────────────────────────────
  {
    slug: 'forms',
    groupKey: 'html-forms',
    sortOrder: 40,
    titleBn: 'HTML ফর্ম (Forms)',
    titleEn: 'HTML Forms',
    contentBn: `ওয়েবসাইটে লগইন বক্স, সার্চ বার, কমেন্ট বক্স কিংবা ভর্তি আবেদন—যেকোনো জায়গায় ইউজারের কাছ থেকে তথ্য নেওয়ার একমাত্র মূল ভিত্তি হলো **HTML \`<form>\` এলিমেন্ট**।

## ফর্মের ৩টি প্রাণ: \`<form>\`, \`<label>\` ও \`<input>\`

একটি বাস্তবসম্মত HTML ফর্ম বানাতে তিনটি জিনিস হাত ধরাধরি করে কাজ করে:
- **\`<form>\`:** পুরো ইনপুটগুলোকে একসাথে ধরে রাখার কন্টেইনার।
- **\`<label for="...">\`:** ইনপুট ফিল্ডের নাম বলে দেয় (আর ফোনে ওই লেখায় ট্যাপ করলেও ইনপুট বক্স অ্যাক্টিভ হয়!)।
- **\`<input type="...">\`:** টেক্সট, রেডিও বাটন, চেকবক্স বা সাবমিট বাটনের মতো ইনপুট কন্ট্রোল।

## কাজ করা একটি লাইভ HTML ফর্ম (TryIt)

নিচের ফর্মে নাম টাইপ করো, পছন্দের কোর্স বেছে সাবমিট বাটনে চাপো—সাথে সাথে নিচে দেখবে সার্ভারে কোন ডাটা যাবে:

\`\`\`html
<form
  style="font-family: sans-serif; max-width: 340px;"
  onsubmit="event.preventDefault(); document.getElementById('res').textContent = 'পাঠানো হয়েছে → ' + this.studentName.value + ' (' + (this.track.value || 'কিছুই বাছোনি') + ')';"
>
  <label for="sname" style="font-weight: bold;">তোমার নাম:</label><br>
  <input
    id="sname"
    name="studentName"
    type="text"
    placeholder="যেমন: রাফি আহমেদ"
    required
    style="width: 100%; padding: 8px; margin: 6px 0 12px; border-radius: 6px; border: 1px solid #22C55E;"
  >

  <p style="margin: 0 0 6px; font-weight: bold;">কোনটা শিখতে চাও?</p>
  <label><input type="radio" name="track" value="HTML" checked> HTML</label><br>
  <label><input type="radio" name="track" value="CSS"> CSS</label><br>
  <label><input type="radio" name="track" value="JS"> JavaScript</label><br><br>

  <label style="display: block; margin-bottom: 12px;">
    <input type="checkbox" name="newsletter" value="yes"> সাপ্তাহিক টিপস চাই
  </label>

  <input
    type="submit"
    value="রেজিস্ট্রেশন পাঠাও"
    style="background: #22C55E; color: #050806; border: none; padding: 9px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;"
  >
  <p id="res" style="margin-top: 10px; color: #22C55E; font-weight: bold;"></p>
</form>
\`\`\`

## \`<input>\` ধরনের দ্রুত গাইড

| টাইপ | দেখতে কেমন | কখন ব্যবহার করবা |
| --- | --- | --- |
| \`type="text"\` | এক লাইনের টেক্সট বক্স | নাম, ঠিকানা, সার্চ লেখা |
| \`type="radio"\` | গোল বৃত্ত (অনেকগুলোর মধ্যে **একটি** বাছাই) | লিঙ্গ, পেমেন্ট মাধ্যম, একক অপশন |
| \`type="checkbox"\` | চারকোনা টিক বক্স (**একাধিক** বাছাই) | শর্তে সম্মতি, একাধিক শখ/কোর্স |
| \`type="submit"\` | ফর্ম পাঠানোর বাটন | সার্ভারে তথ্য সাবমিট করা |

[[warn]]
**সবচেয়ে কমন ভুল — \`name\` অ্যাট্রিবিউট ভুলে যাওয়া!** প্রতিটি \`<input>\`-এ যদি \`name="email"\` ধরনের নাম না থাকে, ফর্ম সাবমিট করলে সার্ভার **একদম খালি** তথ্য পাবে! \`id\` শুধু CSS ও \`<label>\`-এর জন্য, আর **\`name\`** হলো সার্ভারে ডাটা পাঠানোর চাবি।
[[/warn]]

[[tip]]
\`<label>\`-এর \`for\` অ্যাট্রিবিউট এবং \`<input>\`-এর \`id\` হুবহু এক রাখো। এতে দৃষ্টিপ্রতিবন্ধী ইউজারদের Screen Reader ফিল্ড চিনতে পারে, আর মোবাইল ইউজাররা ছোট checkbox বা radio বাটনের বদলে লেখায় চাপ দিলেই সেটা টিক হয়ে যায়!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Every login screen, checkout page, search bar, and feedback box on the web starts with one element: **the HTML \`<form>\`**. It wraps interactive controls so browsers can collect user input and send it to a server (or pass it to JavaScript).

## The three core pieces of a form

- **\`<form>\`:** The wrapper defining where and how input data is submitted.
- **\`<label for="...">\`:** Ties a readable caption directly to an input via its \`id\`.
- **\`<input type="...">\`:** Changes into a text field, radio button, checkbox, or submit button based on its \`type\`.

## Interactive HTML form demo (TryIt)

Fill in your name, switch tracks, and submit to inspect what the form sends:

\`\`\`html
<form
  style="font-family: sans-serif; max-width: 340px;"
  onsubmit="event.preventDefault(); document.getElementById('res').textContent = 'Submitted → ' + this.fullName.value + ' | Track: ' + this.track.value;"
>
  <label for="fname" style="font-weight: bold;">Full name:</label><br>
  <input
    id="fname"
    name="fullName"
    type="text"
    placeholder="e.g. Nadia Karim"
    required
    style="width: 100%; padding: 8px; margin: 6px 0 12px; border-radius: 6px; border: 1px solid #22C55E;"
  >

  <p style="margin: 0 0 6px; font-weight: bold;">Pick your track:</p>
  <label><input type="radio" name="track" value="HTML" checked> HTML</label><br>
  <label><input type="radio" name="track" value="CSS"> CSS</label><br>
  <label><input type="radio" name="track" value="JS"> JavaScript</label><br><br>

  <label style="display: block; margin-bottom: 12px;">
    <input type="checkbox" name="updates" value="yes"> Send weekly tips
  </label>

  <input
    type="submit"
    value="Join Cohort"
    style="background: #22C55E; color: #050806; border: none; padding: 9px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;"
  >
  <p id="res" style="margin-top: 10px; color: #22C55E; font-weight: bold;"></p>
</form>
\`\`\`

## Essential \`<input>\` types

| Type | Behavior | Best used for |
| --- | --- | --- |
| \`type="text"\` | Single-line input box | Names, cities, quick search text |
| \`type="radio"\` | Pick **one** choice from a shared \`name\` group | Plan tier, shipping speed |
| \`type="checkbox"\` | Toggle **zero or more** options independently | Interests, "I agree" boxes |
| \`type="submit"\` | Triggers form validation and submission | Sending form data |

[[warn]]
**Do not forget the \`name\` attribute!** If an \`<input>\` has an \`id\` but no \`name\`, its value is completely skipped when the form submits. Remember: \`id\` hooks up \`<label>\` and CSS; \`name\` creates the key sent to your backend.
[[/warn]]

[[tip]]
Always match \`<label for="email">\` with \`<input id="email">\`. Screen readers announce the field properly, and clicking or tapping the label text automatically focuses the box or toggles tiny checkboxes cleanly on touchscreens.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML ফর্ম সাবমিট করার সময় কোন অ্যাট্রিবিউট ছাড়া ব্রাউজার ইনপুটের মান (value) সার্ভারে পাঠায়ই না?',
        questionEn: 'Which attribute MUST be present on a form control for its value to be included when the form is submitted?',
        explanationBn: 'id শুধু <label> ও CSS-এর জন্য; কিন্তু সার্ভারে ডাটা key=value আকারে পাঠাতে name অ্যাট্রিবিউট বাধ্যতামূলক।',
        explanationEn: 'Without a name attribute, browsers omit the field value from the submitted form payload.',
        options: [
          { textBn: 'name', textEn: 'name', isCorrect: true },
          { textBn: 'placeholder', textEn: 'placeholder', isCorrect: false },
          { textBn: 'class', textEn: 'class', isCorrect: false },
          { textBn: 'title', textEn: 'title', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '৪টি অপশনের ভেতর ইউজারকে ঠিক একটিমাত্র অপশন বাছাই করতে দিতে কোন <input> টাইপ ব্যবহার করবা (একই name দিয়ে)?',
        questionEn: 'Which input type lets the user pick strictly ONE option from a group sharing the same name?',
        explanationBn: 'একই name-যুক্ত radio বাটনগুলোর ভেতর থেকে একসাথে কেবল একটিই সিলেক্ট করা যায়; checkbox-এ একাধিক বাছাই করা যায়।',
        explanationEn: 'Radio buttons sharing a name allow a single choice, whereas checkboxes allow multiple independent selections.',
        options: [
          { textBn: 'type="radio"', textEn: 'type="radio"', isCorrect: true },
          { textBn: 'type="checkbox"', textEn: 'type="checkbox"', isCorrect: false },
          { textBn: 'type="text"', textEn: 'type="text"', isCorrect: false },
          { textBn: 'type="submit"', textEn: 'type="submit"', isCorrect: false },
        ],
      },
    ],
  },
]
