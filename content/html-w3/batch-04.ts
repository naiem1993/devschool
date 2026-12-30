import type { HtmlChapterDef } from './types'

/**
 * Batch 4 (Lessons 16–20):
 *   16. images      — HTML Images
 *   17. favicon     — HTML Favicon
 *   18. page-title  — HTML Page Title
 *   19. tables      — HTML Tables
 *   20. lists       — HTML Lists
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_04: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 16. HTML Images
  // ────────────────────────────────────────────────────────────
  {
    slug: 'images',
    groupKey: 'html-tutorial',
    sortOrder: 16,
    titleBn: 'HTML ইমেজ (ছবি)',
    titleEn: 'HTML Images',
    contentBn: `ওয়েব পেজে ছবি যোগ করতে HTML-এর **\`<img>\`** ট্যাগ ব্যবহার করা হয়—এটি একটি খালি (void) ট্যাগ, অর্থাৎ এর কোনো ক্লোজিং \`</img>\` নেই, শুধু অ্যাট্রিবিউট থাকে।

দরকারি চারটি অ্যাট্রিবিউট একসাথে শিখলেই ছবির ৯০% কাজ শেষ: **\`src\`** (ছবির ঠিকানা), **\`alt\`** (বিকল্প লেখা), **\`width\`** এবং **\`height\`**।

## ছবি বসানো ও মোবাইল-ফ্রেন্ডলি সাইজ ঠিক রাখা

\`\`\`html
<figure style="margin: 0; font-family: sans-serif;">
  <img
    src="https://placehold.co/560x220/050806/4ADE80?text=DevSchool+Campus"
    alt="কালো ব্যাকগ্রাউন্ডে সবুজ লেখায় DevSchool ক্যাম্পাস ব্যানার"
    width="560"
    height="220"
    style="max-width: 100%; height: auto; border-radius: 10px; border: 1px solid #22C55E;"
  />
  <figcaption style="margin-top: 6px; font-size: 13px; color: #64748b;">
    ছবির নিচে ক্যাপশন দিতে &lt;figure&gt; ও &lt;figcaption&gt; দারুণ কাজে দেয়।
  </figcaption>
</figure>
\`\`\`

## \`alt\` অ্যাট্রিবিউট কেন এত জরুরি?

১. **নেট স্লো হলে বা লিংক ভেঙে গেলে:** ছবির জায়গায় ইউজার অন্তত পড়ে বুঝতে পারে এখানে কী ছবি ছিল।
২. **স্ক্রিন রিডার (Accessibility):** দৃষ্টিপ্রতিবন্ধী ইউজাররা সফটওয়্যারের মাধ্যমে \`alt\` লেখাটাই শুনে ছবি বোঝেন।
৩. **Google Image Search (SEO):** সার্চ ইঞ্জিন নিজে ছবি দেখতে পায় না—\`alt\` পড়ে বোঝে ছবিটা কীসের, আর Google Images-এ র‍্যাংক করায়।

## স্ক্রিন অনুযায়ী আলাদা ছবি (\`<picture>\`) ও Lazy Loading

বড় ডেস্কটপ স্ক্রিনে চওড়া ব্যানার আর ছোট ফোনে লম্বা বা হালকা ছবি দেখাতে চাইলে HTML5-এর \`<picture>\` ট্যাগ ব্যবহার করতে পারো:

\`\`\`html
<picture>
  <source media="(min-width: 650px)" srcset="https://placehold.co/520x160/14532d/ffffff?text=Desktop+Banner" />
  <img
    src="https://placehold.co/300x160/22C55E/050806?text=Mobile+Card"
    alt="স্ক্রিনের মাপ অনুযায়ী রেসপনসিভ ব্যানার"
    loading="lazy"
    style="max-width: 100%; height: auto; border-radius: 8px;"
  />
</picture>
\`\`\`

- **\`loading="lazy"\`**: পেজের একদম নিচে থাকা ছবিগুলো ইউজার স্ক্রল করে নামার আগে ডাউনলোড হয় না—ফলে পেজ ওপেন হয় অনেক দ্রুত!

[[warn]]
**ফোনে ছবি কেটে বেরিয়ে যাওয়ার ভুল:** \`width="800"\` দিয়ে CSS-এ \`max-width: 100%; height: auto;\` না দিলে ৩৬০ পিক্সেলের মোবাইলে ছবি স্ক্রিন ফাটিয়ে ডান দিকে বেরিয়ে যাবে। আর কখনোই পেজের প্রথম হিরো ছবিতে \`loading="lazy"\` দেবে না—ওটা আগেভাগে লোড হওয়াই ভালো।
[[/warn]]

[[tip]]
কোনো ছবি যদি নিছক ডিজাইনের অলংকার হয় (যেমন ছোট একটা তারকা বা ডট), সেখানে ফাঁকা \`alt=""\` রেখে দাও—তাহলে স্ক্রিন রিডার অযথা "image_star_icon_final.png" পড়ে বিরক্ত করবে না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The HTML **\`<img>\`** tag embeds images into a web page using two required attributes: **\`src\`** (where the file lives) and **\`alt\`** (what the image shows if it fails to load or is read aloud). Because \`<img>\` holds no inner text, it has no closing tag.

## Add a crisp, mobile-safe image with a caption

Run this snippet and resize the preview pane if you're on desktop—notice how \`max-width: 100%; height: auto;\` keeps the image from overflowing smaller screens:

\`\`\`html
<figure style="margin: 0; font-family: sans-serif;">
  <img
    src="https://placehold.co/560x220/050806/4ADE80?text=Coffee+%26+Code"
    alt="Minimalist dark banner reading Coffee and Code in bright green"
    width="560"
    height="220"
    style="max-width: 100%; height: auto; border-radius: 10px; border: 1px solid #22C55E;"
  />
  <figcaption style="margin-top: 6px; font-size: 13px; color: #64748b;">
    Pair &lt;figure&gt; and &lt;figcaption&gt; whenever an image needs a caption.
  </figcaption>
</figure>
\`\`\`

## Why \`alt\` pulls triple duty

- **Broken connections:** Shows readable context instead of a sad broken-file icon.
- **Accessibility:** Screen readers read \`alt\` aloud to visitors with visual impairments.
- **Image SEO:** Search engines can't "see" pixels the way humans do—good \`alt\` text helps your images show up in Google Images.

## Responsive art direction (\`<picture>\`) & lazy loading

Want a wide banner on laptops and a compact card on phones? Wrap multiple \`<source>\` options inside \`<picture>\`, with a fallback \`<img>\` at the end:

\`\`\`html
<picture>
  <source media="(min-width: 650px)" srcset="https://placehold.co/520x160/14532d/ffffff?text=Wide+Desktop+View" />
  <img
    src="https://placehold.co/300x160/22C55E/050806?text=Compact+Mobile+View"
    alt="Responsive promo card adapting to screen width"
    loading="lazy"
    style="max-width: 100%; height: auto; border-radius: 8px;"
  />
</picture>
\`\`\`

- Add **\`loading="lazy"\`** on images far down the page so the browser waits until the user scrolls near them before downloading.

[[warn]]
**Two beginner image bugs to skip:**
1. Leaving \`width\` and \`height\` completely off makes the whole page jump down as photos finish loading (Cumulative Layout Shift). Set intrinsic \`width\`/\`height\`, then add CSS \`max-width: 100%; height: auto;\`.
2. Never put \`loading="lazy"\` on your top hero banner—that slows down the very first thing visitors see!
[[/warn]]

[[tip]]
Purely decorative icons (like a tiny divider swirl) don't need wordy descriptions—use an empty \`alt=""\` so screen readers glide right past them cleanly.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পেজের নিচের দিকে থাকা ভারী ছবিগুলো স্ক্রল করার আগে লোড না করে পেজ স্পিড বাড়াতে <img> ট্যাগে কোন অ্যাট্রিবিউট যোগ করা হয়?',
        questionEn: 'Which <img> attribute defers downloading below-the-fold images until the user scrolls near them?',
        explanationBn: 'loading="lazy" ব্রাউজারকে বলে ইউজার স্ক্রল করে কাছে না আসা পর্যন্ত নিচের ছবিটি ডাউনলোড না করতে।',
        explanationEn: 'loading="lazy" defers offscreen image downloads until the user approaches them, speeding up initial page load.',
        options: [
          { textBn: 'loading="lazy"', textEn: 'loading="lazy"', isCorrect: true },
          { textBn: 'defer="true"', textEn: 'defer="true"', isCorrect: false },
          { textBn: 'async="image"', textEn: 'async="image"', isCorrect: false },
          { textBn: 'preload="none"', textEn: 'preload="none"', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইমেজের আসল URL ভুল হলে বা ছবি লোড না হলে কোন অ্যাট্রিবিউটটি পড়ে ইউজার ও Google বুঝতে পারে ছবিটা কীসের?',
        questionEn: 'If an image URL breaks, which attribute displays descriptive fallback text for users and search engines?',
        explanationBn: 'alt অ্যাট্রিবিউটে ছবির সংক্ষিপ্ত বর্ণনা থাকে—স্ক্রিন রিডার ও SEO দুটোর জন্যই এটি অপরিহার্য।',
        explanationEn: 'The alt attribute provides fallback text for broken images, screen readers, and image search indexing.',
        options: [
          { textBn: 'alt', textEn: 'alt', isCorrect: true },
          { textBn: 'title', textEn: 'title', isCorrect: false },
          { textBn: 'srcset', textEn: 'srcset', isCorrect: false },
          { textBn: 'caption', textEn: 'caption', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 17. HTML Favicon
  // ────────────────────────────────────────────────────────────
  {
    slug: 'favicon',
    groupKey: 'html-tutorial',
    sortOrder: 17,
    titleBn: 'HTML ফ্যাভিকন (Favicon)',
    titleEn: 'HTML Favicon',
    contentBn: `ব্রাউজারে একসাথে দশটা ট্যাব খোলা থাকলে লেখা না পড়েই যে ছোট্ট লোগো দেখে তুমি বুঝতে পারো কোনটা YouTube, কোনটা GitHub, আর কোনটা **DevSchool**—ওই ছোট আইকনটাই হলো **Favicon** (*Favorite Icon*)।

বুকমার্ক বার, ব্রাউজার হিস্ট্রি, এমনকি Google সার্চ রেজাল্টেও সাইটের নামের পাশে এই favicon দেখায়—তাই প্রফেশনাল সাইটে এটা না থাকলে সাইটটাকে "অসম্পূর্ণ" মনে হয়।

## HTML-এ Favicon যোগ করার সঠিক নিয়ম

ফ্যাভিকন সবসময় পেজের **\`<head>\`** সেকশনের ভেতর \`<title>\`-এর পর \`<link rel="icon">\` ট্যাগ দিয়ে বসানো হয়:

\`\`\`html
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <title>আমার ওয়েবসাইট</title>

  <!-- আধুনিক SVG ফ্যাভিকন (যে কোনো সাইজে ঝকঝকে থাকে) -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

  <!-- সাধারণ PNG / ICO ব্যাকআপ -->
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />

  <!-- iPhone / iPad হোমস্ক্রিন আইকন -->
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
</head>
<body>
  <h3>ফ্যাভিকন দেখা যায় ব্রাউজারের উপরের ট্যাবে!</h3>
  <p>ভেতরের পেজে ফ্যাভিকন দেখায় না—এই হেড সেকশনটা নিজের সাইটে বসালে ট্যাবে লোগো চলে আসবে।</p>
</body>
</html>
\`\`\`

## কোন ফরম্যাট ও সাইজ ব্যবহার করবা?

| ফাইল ফরম্যাট | কোথায় সবচেয়ে ভালো |
| --- | --- |
| **\`.svg\`** | আধুনিক ব্রাউজারে সবচেয়ে সেরা—ডিজাইন বড় বা ছোট যাই হোক ফাটে না, ফাইলের সাইজও খুব ছোট। |
| **\`.png\`** | ৩২×৩২ বা ১৯২×১৯২ সাইজে প্রায় সব ব্রাউজার ও অ্যান্ড্রয়েডে নিখুঁত চলে। |
| **\`.ico\`** | পুরোনো ব্রাউজারের জন্য ব্যাকআপ (\`/favicon.ico\` রুটে রাখলে অনেক ব্রাউজার কোড ছাড়াই খুঁজে নেয়)। |

[[warn]]
**ফ্যাভিকন বদলানোর পরও পুরোনোটাই দেখাচ্ছে?** ব্রাউজার ফ্যাভিকন খুব কড়াভাবে ক্যাশ (cache) করে রাখে! নতুন আইকন বসিয়েও পরিবর্তন না দেখলে \`href="/favicon.png?v=2"\` এভাবে ভার্সন নাম্বার যোগ করে দাও—সাথে সাথে নতুন আইকন চলে আসবে।
[[/warn]]

[[note]]
ফ্যাভিকন মাত্র ১৬×১৬ পিক্সেল ছোট জায়গায় দেখায়, তাই ওখানে পুরো কোম্পানির নাম বা জটিল ছবি দিও না। এক বর্ণের মনোগ্রাম (যেমন DevSchool-এর সবুজ **D**) বা সিম্পল আইকন সবচেয়ে সুন্দর দেখায়।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Open twelve browser tabs at once and you'll instantly spot GitHub, Gmail, and **DevSchool** without reading a single title—all thanks to the **favicon** (*favorite icon*), that tiny square badge sitting in the tab, bookmarks bar, and Google search snippets.

## How to add a favicon in HTML

Drop \`<link rel="icon">\` inside your document's **\`<head>\`** right after \`<title>\`. (Remember: favicons show up in the browser tab bar, not inside the page body itself!)

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>My Portfolio</title>

  <!-- Crisp at any zoom level in modern browsers -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

  <!-- Reliable PNG fallback -->
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />

  <!-- Icon when iOS users save your site to their Home Screen -->
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
</head>
<body>
  <h3>Look up at your browser tab!</h3>
  <p>Wait—inside an embedded TryIt preview you won't see a new tab bar, so try this snippet inside a real local HTML file.</p>
</body>
</html>
\`\`\`

## Quick format cheat-sheet

| Format | Best role today |
| --- | --- |
| **SVG** | Razor-sharp on retina screens, tiny file size, can even adapt to dark mode via CSS inside the SVG. |
| **PNG** | Clean universal fallback (\`32x32\`, \`180x180\` for Apple devices, \`192x192\` / \`512x512\` for PWAs). |
| **ICO** | Legacy fallback. Dropping \`favicon.ico\` in your root folder still satisfies old crawlers automatically. |

[[tip]]
**Favicon refusing to update after you replace the file?** Browsers cache favicons aggressively. Append a cache-buster query string like \`href="/favicon.png?v=2"\` and hard-refresh—problem solved in two seconds.
[[/tip]]

[[note]]
Design tiny! At 16×16 pixels, intricate illustrations blur into mud. Pick a bold single letter, simple geometric mark, or high-contrast emblem that stays recognizable even in dark browser tabs.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML ডকুমেন্টে favicon যুক্ত করার <link rel="icon"> কোডটি কোন ট্যাগের ভেতর বসাতে হয়?',
        questionEn: 'Where in an HTML file must the <link rel="icon"> favicon tag be placed?',
        explanationBn: 'ফ্যাভিকন পেজের মেটা তথ্যের অংশ—তাই এটি সবসময় <head>-এর ভেতরে বসে, <body>-তে নয়।',
        explanationEn: 'Favicon links belong to document metadata inside <head>, never inside <body>.',
        options: [
          { textBn: '<head>-এর ভেতরে', textEn: 'Inside <head>', isCorrect: true },
          { textBn: '<body>-এর সবার নিচে', textEn: 'At the bottom of <body>', isCorrect: false },
          { textBn: '<h1> ট্যাগের ভেতরে', textEn: 'Inside an <h1> tag', isCorrect: false },
          { textBn: '<footer>-এর ভেতরে', textEn: 'Inside <footer>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সার্ভারে নতুন ফ্যাভিকন ফাইল আপলোড করার পরও ব্রাউজারে পুরোনো আইকন দেখালে দ্রুত ফিক্স করার সহজ উপায় কী?',
        questionEn: 'Your browser stubbornly keeps showing the old favicon after you replaced the file. What is the quickest fix in HTML?',
        explanationBn: 'ফাইলের URL-এর শেষে ?v=2 বা ভার্সন নাম্বার যোগ করলে ব্রাউজার সেটিকে নতুন ফাইল ভেবে আবার ডাউনলোড করে নেয়।',
        explanationEn: 'Adding a version query string like ?v=2 busts the aggressive favicon cache immediately.',
        options: [
          { textBn: 'href-এর শেষে ?v=2 যোগ করা (যেমন favicon.png?v=2)', textEn: 'Add a query string like ?v=2 to the href URL', isCorrect: true },
          { textBn: '<title> ট্যাগ মুছে দেওয়া', textEn: 'Delete the <title> tag', isCorrect: false },
          { textBn: 'ফ্যাভিকন <body>-তে সরিয়ে নেওয়া', textEn: 'Move the link tag into <body>', isCorrect: false },
          { textBn: 'ট্যাগের নাম <favicon> করে দেওয়া', textEn: 'Rename the tag to <favicon>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 18. HTML Page Title
  // ────────────────────────────────────────────────────────────
  {
    slug: 'page-title',
    groupKey: 'html-tutorial',
    sortOrder: 18,
    titleBn: 'HTML পেজ টাইটেল (<title>)',
    titleEn: 'HTML Page Title',
    contentBn: `তুমি কি কখনো ভিজিটরকে বলেছো *"আমার সাইট ঘুরে এসো"*—আর Google সার্চে সাইটের নাম দেখাচ্ছে **"Document"** অথবা **"Home"**? এর পেছনে দায়ী থাকে **\`<title>\`** ট্যাগ অবহেলা করা।

HTML পেজের **\`<title>\`** থাকে \`<head>\`-এর ভেতরে, আর এর ভেতরে শুধু সাধারণ টেক্সট লেখা যায় (কোনো \`<b>\` বা \`<img>\` নয়)।

## একটা ভালো \`<title>\` কোথায় কোথায় দেখায়?

- **ব্রাউজারের ট্যাবে:** ইউজার একসাথে ১০টা ট্যাব খুললেও সঠিক পেজটা সহজে চিনে নিতে পারে।
- **Google Search-এ (SEO-র #১ ফ্যাক্টর):** সার্চ রেজাল্টে সবচেয়ে বড় যে নীল শিরোনামটা মানুষ পড়ে ক্লিক করে, সেটা আসে সরাসরি \`<title>\` থেকেই!
- **Bookmark ও Social Share-এ:** কেউ পেজ সেভ করলে বা WhatsApp/Facebook-এ লিংক দিলে এটাই পেজের নাম হিসেবে ধরে।

\`\`\`html
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <title>HTML পেজ টাইটেল — SEO টিপস | DevSchool</title>
</head>
<body>
  <p>পেজের ভেতরের আসল কন্টেন্ট এখানে (হিরো বা H1)।</p>
  <p>আর উপরের ব্রাউজার ট্যাব ও Google সার্চের শিরোনাম আসবে &lt;head&gt;-এর &lt;title&gt; থেকে।</p>
</body>
</html>
\`\`\`

## দারুণ পেজ টাইটেল লেখার ৩টি গোল্ডেন রুল

১. **মূল টপিক সবার আগে, ব্র্যান্ড নাম শেষে:**
   - ✅ ভালো: \`HTML Tables টিউটোরিয়াল — DevSchool\`
   - ❌ খারাপ: \`DevSchool — Welcome to our awesome HTML Tables tutorial page\` (মোবাইলে শেষের আসল অংশ কেটে যাবে!)
২. **দৈর্ঘ্য রাখো ৫০–৬০ অক্ষরের মধ্যে:** এর চেয়ে বেশি লম্বা হলে Google শেষে \`...\` দিয়ে কেটে ফেলে।
৩. **প্রতিটি পেজের টাইটেল আলাদা রাখো:** পুরো সাইটের ১০০টা পেজে একই \`<title>DevSchool</title>\` বসিয়ে দিলে সার্চ ইঞ্জিন বুঝতেই পারবে না কোন পেজে কী আছে।

[[warn]]
VS Code-এ \`!\` চেপে boilerplate আনলে ডিফল্ট হিসেবে \`<title>Document</title>\` বসে যায়। পেজ পাবলিশ করার আগে ওটা বদলে আসল অর্থপূর্ণ টাইটেল দিতে কখনো ভুলবে না!
[[/warn]]

[[note]]
অনেকেই \`<title>\` আর \`<h1>\` গুলিয়ে ফেলেন। \`<title>\` হলো ব্রাউজার ট্যাব ও Google-এর জন্য (\`<head>\`-এ থাকে), আর \`<h1>\` হলো পেজের ভেতরের পাঠকদের জন্য মূল শিরোনাম (\`<body>\`-তে থাকে)। দুটো মিল থাকা ভালো, তবে একদম হুবহু এক হতেই হবে এমন নয়।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever spotted a website in Google search results labeled **"Document"** or **"Untitled Page"**? That happens when a developer leaves the HTML **\`<title>\`** element as an afterthought.

Placed inside **\`<head>\`**, \`<title>\` accepts plain text only—no child tags, no images—and quietly does three huge jobs at once:

1. Labels the **browser tab** so readers can find their way back.
2. Becomes the **default bookmark name** when someone saves your page.
3. Serves as the **clickable blue headline in Google Search**—making it one of the highest-impact SEO tags on your entire site.

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>HTML Page Title Guide — DevSchool</title>
</head>
<body>
  <p>Visitors read &lt;h1&gt; inside the page, while tabs and search engines read &lt;title&gt;.</p>
</body>
</html>
\`\`\`

## How pros write page titles that actually get clicks

- **Put the topic first, brand last:** \`CSS Flexbox Cheat Sheet — DevSchool\` beats \`DevSchool | Welcome to the official CSS Flexbox guide...\`, because narrow mobile tabs chop off the right end first.
- **Aim for ~50–60 characters:** Anything much longer gets truncated with \`...\` in Google results.
- **Make every page unique:** Giving fifty pages the same \`<title>My Site</title>\` confuses both visitors with five tabs open and search crawlers.

[[warn]]
**The VS Code \`!\` habit:** Typing \`!\` + Tab generates \`<title>Document</title>\`. Always replace *"Document"* right away before shipping anything live!
[[/warn]]

[[tip]]
Don't confuse \`<title>\` and \`<h1>\`. Think of \`<title>\` as the book spine on a shelf (for Google and browser tabs inside \`<head>\`), and \`<h1>\` as the chapter banner on page one (for human eyes inside \`<body>\`).
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Google সার্চ রেজাল্ট ও SEO-র জন্য সবচেয়ে ভালো <title> লেখার ধরন কোনটি?',
        questionEn: 'Which <title> style is best for both browser tabs and search engine clicks?',
        explanationBn: 'মূল বিষয়টি সামনে ও সাইটের নাম শেষে (৫০–৬০ অক্ষরের মধ্যে) রাখলে ছোট মোবাইল ট্যাবেও টপিকের নাম পরিষ্কার দেখা যায়।',
        explanationEn: 'Putting the specific page topic first and keeping it concise (~50–60 chars) prevents truncation in tabs and search snippets.',
        options: [
          { textBn: 'HTML Tables টিউটোরিয়াল — DevSchool', textEn: 'HTML Tables Guide — DevSchool', isCorrect: true },
          { textBn: 'Document', textEn: 'Document', isCorrect: false },
          { textBn: 'DevSchool সবচেয়ে সেরা ওয়েবসাইট যেখানে সব ফ্রি শেখা যায় আজই আসুন', textEn: 'DevSchool Official Home Website Learn Everything Free Today Now', isCorrect: false },
          { textBn: '<h1>HTML Tables</h1>', textEn: '<h1>HTML Tables</h1>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '<title> ট্যাগের ভেতর <b> বা <span> বসানো যায় কি?',
        questionEn: 'Can you put HTML tags like <b> or <img> inside <title>?',
        explanationBn: '<title> শুধু প্লেইন টেক্সট সাপোর্ট করে—কোনো HTML ট্যাগ এর ভেতরে কাজ করে না।',
        explanationEn: 'No — <title> holds plain text only; any tags typed inside appear literally or get ignored.',
        options: [
          { textBn: 'না, <title> শুধু সাধারণ টেক্সট গ্রহণ করে', textEn: 'No, <title> only accepts plain text', isCorrect: true },
          { textBn: 'হ্যাঁ, শুধু <b> আর <i> কাজ করে', textEn: 'Yes, <b> and <i> style the tab text', isCorrect: false },
          { textBn: 'হ্যাঁ, আইকন বসাতে <img> দিতে হয়', textEn: 'Yes, you put <img> inside it for icons', isCorrect: false },
          { textBn: 'হ্যাঁ, কিন্তু শুধু Chrome-এ', textEn: 'Yes, in Chrome only', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 19. HTML Tables
  // ────────────────────────────────────────────────────────────
  {
    slug: 'tables',
    groupKey: 'html-tutorial',
    sortOrder: 19,
    titleBn: 'HTML টেবিলস',
    titleEn: 'HTML Tables',
    contentBn: `ক্রিকেট স্কোরবোর্ড, পরীক্ষার রুটিন, পণ্যের প্রাইস লিস্ট কিংবা ড্যাশবোর্ডের রিপোর্ট—এমন **সারি (row) ও কলাম (column)** ভিত্তিক ডাটা সাজানোর জন্য HTML-এ ব্যবহার হয় **\`<table>\`**।

টেবিলের প্রতিটি সারি তৈরি হয় \`<tr>\` (*table row*) দিয়ে, হেডার ঘর হয় \`<th>\` (*table header*), আর সাধারণ ডাটার ঘর হয় \`<td>\` (*table data*)।

## আধুনিক HTML টেবিল (বর্ডার, জেব্রা স্ট্রাইপ ও Colspan-সহ)

নিচের উদাহরণটা রান করে দেখো—এখানে **\`<thead>\`** (মাথা), **\`<tbody>\`** (মূল ডাটা), আর **\`colspan\`** (একাধিক কলাম জোড়া লাগানো) একসাথে ব্যবহার করা হয়েছে:

\`\`\`html
<div style="overflow-x: auto;">
  <table style="width: 100%; border-collapse: collapse; font-family: sans-serif; text-align: left;">
    <caption style="font-weight: bold; margin-bottom: 8px; color: #22C55E;">
      সাপ্তাহিক লাইভ ক্লাস রুটিন
    </caption>
    <thead>
      <tr style="background-color: #14532d; color: #ffffff;">
        <th style="padding: 10px; border: 1px solid #166534;">দিন</th>
        <th style="padding: 10px; border: 1px solid #166534;">বিষয়</th>
        <th style="padding: 10px; border: 1px solid #166534;">সময়</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">শনিবার</td>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">HTML &amp; CSS</td>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">রাত ৯:০০</td>
      </tr>
      <tr style="background-color: rgba(34, 197, 94, 0.08);">
        <td style="padding: 9px; border: 1px solid #cbd5e1;">সোমবার</td>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">JavaScript</td>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">রাত ৯:০০</td>
      </tr>
      <tr>
        <td style="padding: 9px; border: 1px solid #cbd5e1;" colspan="3">
          <strong>শুক্রবার:</strong> সাপ্তাহিক লাইভ প্রবলেম সলভিং সেশন
        </td>
      </tr>
    </tbody>
  </table>
</div>
\`\`\`

## টেবিলের গুরুত্বপূর্ণ ট্যাগ ও অ্যাট্রিবিউট

| নাম | কাজ কী |
| --- | --- |
| \`<caption>\` | পুরো টেবিলের শিরোনাম (সবসময় \`<table>\`-এর পরপরই বসে) |
| \`<th>\` | কলাম বা সারির হেডিং (ডিফল্টভাবে মোটা ও মাঝখানে থাকে) |
| \`<td>\` | সাধারণ ডাটার ঘর |
| \`colspan="2"\` | পাশাপাশি ২টি কলামকে একসাথে জুড়ে বড় ঘর বানায় |
| \`rowspan="2"\` | ওপর-নিচে ২টি সারিকে একসাথে জুড়ে দেয় |
| \`border-collapse: collapse;\` | ঘরগুলোর ডাবল বর্ডার জুড়ে একটা পরিষ্কার পাতলা দাগ বানায় |

[[warn]]
**পুরো ওয়েব পেজ সাজাতে \`<table>\` ব্যবহার করবে না!** অনেক পুরোনো টিউটোরিয়াল বা নব্বইয়ের দশকের কোডে সাইডবার-হেডার বানাতে \`<table>\` ব্যবহার হতো। এখন পেজ লেআউটের জন্য সবসময় **CSS Flexbox বা Grid** ব্যবহার করবে—\`<table>\` শুধুই আসল ডাটা (রুটিন, ইনভয়েস, তুলনা চার্ট) দেখানোর জন্য।
[[/warn]]

[[tip]]
**মোবাইল ফিক্স:** কলাম বেশি হলে ছোট ফোনের স্ক্রিনে টেবিল ভেঙে বাইরে চলে যায়। তাই পুরো \`<table>\`-কে \`<div style="overflow-x: auto;">\` বক্সে ভরে দাও—ফোনে শুধু টেবিলটুকুই সুন্দর ডানে-বামে স্ক্রল করা যাবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Scoreboards, pricing comparisons, train timetables, invoice line items—whenever data belongs in **rows and columns**, reach for an HTML **\`<table>\`**.

Every table is built out of rows (**\`<tr>\`**), header cells (**\`<th>\`**), and data cells (**\`<td>\`**). Grouping headers inside **\`<thead>\`** and body rows inside **\`<tbody>\`** keeps long tables clean and accessible.

## A clean modern table with \`colspan\` and mobile scrolling

Run this snippet—notice \`border-collapse: collapse\` turning clunky double borders into crisp single grid lines:

\`\`\`html
<div style="overflow-x: auto;">
  <table style="width: 100%; border-collapse: collapse; font-family: sans-serif; text-align: left;">
    <caption style="font-weight: bold; margin-bottom: 8px; color: #22C55E;">
      Weekly Study Schedule
    </caption>
    <thead>
      <tr style="background-color: #14532d; color: #ffffff;">
        <th style="padding: 10px; border: 1px solid #166534;">Day</th>
        <th style="padding: 10px; border: 1px solid #166534;">Topic</th>
        <th style="padding: 10px; border: 1px solid #166534;">Time</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">Saturday</td>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">HTML &amp; CSS</td>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">8:00 PM</td>
      </tr>
      <tr style="background-color: rgba(34, 197, 94, 0.08);">
        <td style="padding: 9px; border: 1px solid #cbd5e1;">Monday</td>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">JavaScript</td>
        <td style="padding: 9px; border: 1px solid #cbd5e1;">8:00 PM</td>
      </tr>
      <tr>
        <td style="padding: 9px; border: 1px solid #cbd5e1;" colspan="3">
          <strong>Friday:</strong> Open Q&amp;A and code review session
        </td>
      </tr>
    </tbody>
  </table>
</div>
\`\`\`

## Key table building blocks

| Tag / Attribute | Role |
| --- | --- |
| \`<caption>\` | Accessible title for the table (placed right after \`<table>\`) |
| \`<th>\` | Header cell—bold by default and announced by screen readers for each column/row |
| \`<td>\` | Standard data cell |
| \`colspan="3"\` | Stretches one cell horizontally across multiple columns |
| \`rowspan="2"\` | Stretches one cell vertically across multiple rows |

[[warn]]
**Never use \`<table>\` for full-page layout.** Building navbars or sidebars out of HTML tables belongs in 1999 (HTML email templates are the lone modern exception). For regular websites, always use CSS Flexbox or Grid for layout and save \`<table>\` strictly for tabular data.
[[/warn]]

[[tip]]
Wide tables break phone layouts fast. Wrapping your table in \`<div style="overflow-x: auto;">\` lets mobile users swipe the table horizontally without blowing up the rest of the page.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'টেবিলের পাশাপাশি ৩টি কলামকে জুড়ে একটি বড় সেল (cell) বানাতে কোন অ্যাট্রিবিউট ব্যবহার করা হয়?',
        questionEn: 'Which attribute merges 3 horizontal table columns into a single cell?',
        explanationBn: 'পাশাপাশি কলাম জোড়া দিতে colspan এবং ওপর-নিচে সারি জোড়া দিতে rowspan ব্যবহার করা হয়।',
        explanationEn: 'colspan merges cells across columns horizontally; rowspan merges cells vertically across rows.',
        options: [
          { textBn: 'colspan="3"', textEn: 'colspan="3"', isCorrect: true },
          { textBn: 'rowspan="3"', textEn: 'rowspan="3"', isCorrect: false },
          { textBn: 'merge="3"', textEn: 'merge="3"', isCorrect: false },
          { textBn: 'width="3"', textEn: 'width="3"', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'HTML টেবিলের ঘরগুলোতে ডাবল বর্ডারের বদলে পরিষ্কার একক (single) বর্ডার বানাতে কোন CSS প্রপার্টি দেওয়া হয়?',
        questionEn: 'Which CSS rule collapses ugly double table borders into clean single grid lines?',
        explanationBn: 'border-collapse: collapse; ব্যবহার করলে পাশাপাশি দুই সেলের বর্ডার একসাথে মিশে একক দাগ তৈরি করে।',
        explanationEn: 'border-collapse: collapse merges adjacent cell borders into one clean border.',
        options: [
          { textBn: 'border-collapse: collapse;', textEn: 'border-collapse: collapse;', isCorrect: true },
          { textBn: 'border-spacing: 10px;', textEn: 'border-spacing: 10px;', isCorrect: false },
          { textBn: 'border-style: double;', textEn: 'border-style: double;', isCorrect: false },
          { textBn: 'table-layout: single;', textEn: 'table-layout: single;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 20. HTML Lists
  // ────────────────────────────────────────────────────────────
  {
    slug: 'lists',
    groupKey: 'html-tutorial',
    sortOrder: 20,
    titleBn: 'HTML লিস্টস (তালিকা)',
    titleEn: 'HTML Lists',
    contentBn: `বাজারের ফর্দ, ধাপে ধাপে রান্নার রেসিপি, কিংবা ওয়েবসাইটের ন্যাভিগেশন মেনু—একসাথে অনেকগুলো আইটেম সাজিয়ে রাখতে HTML তোমাকে **৩ ধরনের লিস্ট** দেয়:

1. **Unordered List (\`<ul>\`):** বুলেট পয়েন্ট তালিকা (যেখানে ১, ২, ৩ সিরিয়াল জরুরি নয়)
2. **Ordered List (\`<ol>\`):** সিরিয়াল বা নাম্বার তালিকা (\`1, 2, 3\`, \`A, B, C\`, বা রোমান সংখ্যা \`I, II, III\`)
3. **Description List (\`<dl>\`):** শব্দ ও তার ব্যাখ্যা (যেমন ডিকশনারি বা FAQ)

## তিন ধরনের লিস্ট একসাথে প্র্যাকটিস করো

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.7;">
  <h3>১. বাজারের লিস্ট (&lt;ul&gt; — যেকোনো ক্রমে কেনা যায়)</h3>
  <ul>
    <li>চাল ও ডাল</li>
    <li>দুধ ও চা পাতা
      <ul>
        <li>আদা চা</li>
        <li>গ্রিন টি</li>
      </ul>
    </li>
    <li>ডিম</li>
  </ul>

  <h3>২. চা বানানোর ধাপ (&lt;ol&gt; — সিরিয়াল জরুরি)</h3>
  <ol type="1" start="1">
    <li>পানি গরম করো</li>
    <li>চা পাতা ও চিনি দাও</li>
    <li>কাপে ঢেলে পরিবেশন করো</li>
  </ol>

  <h3>৩. সংক্ষিপ্ত শব্দকোষ (&lt;dl&gt;, &lt;dt&gt;, &lt;dd&gt;)</h3>
  <dl>
    <dt><strong>HTML</strong></dt>
    <dd>ওয়েব পেজের মূল কাঠামো তৈরির ভাষা</dd>
    <dt><strong>CSS</strong></dt>
    <dd>পেজ রঙ ও ডিজাইন করার স্টাইলশিট</dd>
  </dl>
</div>
\`\`\`

## \`<ol>\`-এর দারুণ দুটি অ্যাট্রিবিউট

- **\`type\`**: নাম্বারের ধরন বদলাতে পারো—\`"1"\` (ডিফল্ট), \`"A"\` (বড় হাতের A, B, C), \`"a"\` (ছোট হাতের a, b, c), \`"I"\` (I, II, III), \`"i"\`।
- **\`start="5"\`**: সিরিয়াল ১ থেকে শুরু না করে সরাসরি ৫ থেকে শুরু করতে!

[[warn]]
**সবচেয়ে কমন ভুল (Nested List ভুল জায়গায় লেখা):** একটা লিস্টের ভেতর সাব-লিস্ট রাখতে চাইলে সেটি অবশ্যই **\`<li>\` ট্যাগের ভেতরেই** রাখতে হবে—দুটি \`<li>\`-এর মাঝখানে নয়!
- ✅ সঠিক: \`<li>চা <ul><li>সবুজ চা</li></ul></li>\`
- ❌ ভুল: \`<li>চা</li> <ul><li>সবুজ চা</li></ul>\`
[[/warn]]

[[tip]]
ওয়েবসাইটের উপরের মেনুবারগুলো (Home | Tutorials | Tools) প্রায় সবসময়ই \`<ul>\` দিয়ে বানানো হয়! শুধু CSS দিয়ে \`list-style: none;\` আর \`display: flex;\` দিলেই বুলেট পয়েন্ট গায়েব হয়ে আধুনিক হরিজন্টাল মেনু তৈরি হয়ে যায়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Shopping lists, step-by-step instructions, product specs, and almost every navigation bar on the internet are built with **HTML lists**. HTML gives you three distinct list types:

1. **Unordered List (\`<ul>\`)** — bulleted items where order doesn't change the meaning.
2. **Ordered List (\`<ol>\`)** — numbered or lettered steps where sequence matters.
3. **Description List (\`<dl>\`)** — term-and-definition pairs (\`<dt>\` + \`<dd>\`), great for FAQs or glossaries.

## Compare all three list types (plus nested sub-lists)

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.7;">
  <h3>1. Packing List (&lt;ul&gt;)</h3>
  <ul>
    <li>Laptop &amp; charger</li>
    <li>Snacks
      <ul>
        <li>Roasted almonds</li>
        <li>Dark chocolate</li>
      </ul>
    </li>
    <li>Notebook</li>
  </ul>

  <h3>2. Deploy Steps (&lt;ol&gt;)</h3>
  <ol type="1" start="1">
    <li>Run tests locally</li>
    <li>Push commit to GitHub</li>
    <li>Verify live URL</li>
  </ol>

  <h3>3. Mini Glossary (&lt;dl&gt;)</h3>
  <dl>
    <dt><strong>HTML</strong></dt>
    <dd>Defines document structure and meaning</dd>
    <dt><strong>CSS</strong></dt>
    <dd>Controls colors, fonts, and layout</dd>
  </dl>
</div>
\`\`\`

## Handy \`<ol>\` controls

- **\`type\`**: Switch list markers between \`"1"\` (numbers), \`"A"\` / \`"a"\` (letters), or \`"I"\` / \`"i"\` (Roman numerals).
- **\`start="4"\`**: Resume numbering from 4 instead of resetting back to 1.

[[warn]]
**Where nested lists actually belong:** A sub-list must live *inside* its parent \`<li>\`, never floating directly between two \`<li>\` tags.
- **Valid:** \`<li>Snacks<ul><li>Almonds</li></ul></li>\`
- **Invalid:** \`<li>Snacks</li><ul><li>Almonds</li></ul>\`
[[/warn]]

[[tip]]
Underneath almost every sleek website navbar sits a simple \`<ul>\` styled with CSS \`list-style: none;\` and \`display: flex;\`—keeping navigation accessible for screen readers while looking crisp on screen.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো লিস্টের ভেতর সাব-লিস্ট (nested list) যোগ করার সঠিক নিয়ম কোনটি?',
        questionEn: 'Where must a nested sub-list (<ul>) be placed inside an outer list?',
        explanationBn: '<ul> বা <ol>-এর সরাসরি ভেতরে শুধু <li>-ই থাকতে পারে—তাই সাব-লিস্টটিকে অবশ্যই প্যারেন্ট <li>-এর ভেতরেই বসাতে হয়।',
        explanationEn: 'Only <li> elements are allowed as direct children of <ul> or <ol>, so any nested list goes inside an <li>.',
        options: [
          { textBn: 'প্যারেন্ট <li> ট্যাগের ভেতরে', textEn: 'Inside a parent <li> element', isCorrect: true },
          { textBn: 'দুটি <li> ট্যাগের মাঝখানে বাইরে', textEn: 'Directly between two <li> elements', isCorrect: false },
          { textBn: 'শুধুমাত্র <dl> ট্যাগের ভেতরে', textEn: 'Only inside a <dl> tag', isCorrect: false },
          { textBn: '</ul> বন্ধ করার ঠিক পরে', textEn: 'Right after the closing </ul> tag', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '<ol> লিস্টের গণনা ১-এর বদলে সরাসরি ৫ থেকে শুরু করতে কোন অ্যাট্রিবিউট ব্যবহার করতে হবে?',
        questionEn: 'How do you make an ordered list (<ol>) start counting at 5 instead of 1?',
        explanationBn: '<ol start="5"> দিলে লিস্ট ৫, ৬, ৭... এভাবে গুনতে শুরু করে।',
        explanationEn: 'The start attribute sets the starting number: <ol start="5"> begins at 5.',
        options: [
          { textBn: 'start="5"', textEn: 'start="5"', isCorrect: true },
          { textBn: 'begin="5"', textEn: 'begin="5"', isCorrect: false },
          { textBn: 'from="5"', textEn: 'from="5"', isCorrect: false },
          { textBn: 'type="5"', textEn: 'type="5"', isCorrect: false },
        ],
      },
    ],
  },
]
