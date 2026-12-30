import type { HtmlChapterDef } from './types'

/**
 * Batch 10 (Lessons 46–50):
 *   46. canvas — HTML Canvas (html-graphics)
 *   47. svg    — HTML SVG    (html-graphics)
 *   48. media  — HTML Media  (html-media)
 *   49. video  — HTML Video  (html-media)
 *   50. audio  — HTML Audio  (html-media)
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_10: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 46. HTML Canvas
  // ────────────────────────────────────────────────────────────
  {
    slug: 'canvas',
    groupKey: 'html-graphics',
    sortOrder: 46,
    titleBn: 'HTML ক্যানভাস (Canvas API)',
    titleEn: 'HTML Canvas Graphics',
    contentBn: `ব্রাউজারের ভেতরেই যদি পিক্সেল ধরে ধরে গেম বানাতে চাও, লাইভ চার্ট আঁকতে চাও, বা ছবি এডিটরের ব্রাশ তৈরি করতে চাও—তাহলে **HTML \`<canvas>\` ট্যাগ** হলো তোমার ডিজিটাল ড্রয়িং বোর্ড।

\`<canvas>\` নিজে থেকে কিছুই আঁকে না; এটা শুধু একটি ফাঁকা ক্যানভাস ফ্রেম তৈরি করে দেয়। আসল রংতুলি হলো **JavaScript (\`getContext('2d')\`)**, যা দিয়ে তুমি মুহূর্তে আয়তক্ষেত্র, বৃত্ত, লাইন, গ্রেডিয়েন্ট এবং অ্যানিমেশন আঁকতে পারো!

## \`<canvas>\` কীভাবে কাজ করে?

| ধাপ | কোড | কাজ কী |
| --- | --- | --- |
| ১ | \`<canvas id="board" width="300" height="160">\` | ক্যানভাসের মাপ ও আইডি নির্ধারণ |
| ২ | \`canvas.getContext('2d')\` | ২ডি ড্রয়িং পেন/ব্রাশ হাতে নেওয়া |
| ৩ | \`ctx.fillRect(x, y, w, h)\` | ভরাট আয়তক্ষেত্র আঁকা |
| ৪ | \`ctx.arc(x, y, r, 0, Math.PI * 2)\` | বৃত্ত বা চাপ আঁকা |
| ৫ | \`ctx.clearRect(0, 0, w, h)\` | ক্যানভাস মুছে ফেলা (অ্যানিমেশনের জন্য) |

## ক্যানভাসে কার্ড ও বৃত্ত এঁকে দেখো (TryIt)

নিচের উদাহরণে আমরা ক্যানভাসের ওপর গ্রেডিয়েন্ট ব্যাকগ্রাউন্ড, একটি সোনালি বৃত্ত আর লেখা এঁকেছি—বাটনে চাপ দিলে নতুন র‍্যান্ডম বৃত্ত যোগ হবে:

\`\`\`html
<canvas
  id="artBoard"
  width="320"
  height="170"
  style="border: 2px solid #22C55E; border-radius: 10px; display: block; max-width: 100%;"
>
  তোমার ব্রাউজার Canvas সাপোর্ট করে না।
</canvas>

<button
  onclick="drawDot()"
  style="margin-top: 8px; background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;"
>
  নতুন বৃত্ত আঁকো
</button>

<script>
  const canvas = document.getElementById('artBoard');
  const ctx = canvas.getContext('2d');

  // গ্রেডিয়েন্ট ব্যাকগ্রাউন্ড
  const grad = ctx.createLinearGradient(0, 0, 320, 170);
  grad.addColorStop(0, '#052e16');
  grad.addColorStop(1, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 320, 170);

  // লেখা
  ctx.fillStyle = '#4ADE80';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('HTML5 Canvas Ready!', 20, 36);

  function drawDot() {
    const x = 30 + Math.random() * 260;
    const y = 65 + Math.random() * 80;
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  drawDot();
</script>
\`\`\`

[[warn]]
**CSS দিয়ে \`<canvas>\`-এর সাইজ বদলালে ছবি ঘোলা হয়ে যায়!** সবসময় ট্যাগের ভেতরেই \`width="320" height="170"\` HTML অ্যাট্রিবিউট দিয়ে মূল রেজোলিউশন সেট করবে। শুধু CSS-এ \`width: 500px\` দিলে ব্রাউজার পিক্সেল টেনে বড় করে এবং আঁকা ছবি ফেটে যায়।
[[/warn]]

[[tip]]
কোনো নতুন আকার বা বৃত্ত আঁকার আগে অবশ্যই \`ctx.beginPath()\` কল করবে—নইলে আগের পথের সাথে নতুন লাইন জোড়া লেগে অদ্ভুত দাগ পড়ে যাবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Need a real-time game loop, custom photo filter, or high-speed data visualization? The **HTML \`<canvas>\` element** gives you a raw bitmap drawing surface directly inside the browser.

By itself, \`<canvas>\` is an invisible blank rectangle. Pair it with **JavaScript (\`getContext('2d')\`)** and you gain pixel-level commands to draw shapes, gradients, text, sprites, and 60fps animations.

## How the 2D Canvas workflow works

| Step | Method / Attribute | Purpose |
| --- | --- | --- |
| 1 | \`<canvas id="c" width="320" height="170">\` | Sets exact pixel buffer size |
| 2 | \`canvas.getContext('2d')\` | Grabs the 2D drawing context |
| 3 | \`ctx.fillRect(x, y, w, h)\` | Draws a filled rectangle |
| 4 | \`ctx.arc(x, y, r, 0, Math.PI * 2)\` | Traces a circle or arc path |
| 5 | \`ctx.clearRect(0, 0, w, h)\` | Wipes pixels before the next frame |

## Paint shapes & gradients live (TryIt)

Click **Spawn Circle** below to draw circles onto the gradient backdrop using the 2D Canvas API:

\`\`\`html
<canvas
  id="artBoard"
  width="320"
  height="170"
  style="border: 2px solid #22C55E; border-radius: 10px; display: block; max-width: 100%;"
>
  Your browser does not support the HTML5 canvas tag.
</canvas>

<button
  onclick="drawDot()"
  style="margin-top: 8px; background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;"
>
  Spawn Circle
</button>

<script>
  const canvas = document.getElementById('artBoard');
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 320, 170);
  grad.addColorStop(0, '#052e16');
  grad.addColorStop(1, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 320, 170);

  ctx.fillStyle = '#4ADE80';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('HTML5 Canvas API', 20, 36);

  function drawDot() {
    const x = 30 + Math.random() * 260;
    const y = 65 + Math.random() * 80;
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  drawDot();
</script>
\`\`\`

[[warn]]
**Do not size a \`<canvas>\` using only CSS!** Setting CSS \`width: 600px\` on a default \`300×150\` canvas simply stretches blurry pixels like zooming in on a tiny JPEG. Always define intrinsic pixel dimensions via the HTML \`width\` and \`height\` attributes.
[[/warn]]

[[tip]]
Always call \`ctx.beginPath()\` before starting a new circle or line path—otherwise \`ctx.stroke()\` will connect back to and re-stroke your previous shape.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML <canvas> ট্যাগে 2D আকার বা ছবি আঁকার জন্য JavaScript-এ কোন মেথড কল করে ড্রয়িং কনটেক্সট নিতে হয়?',
        questionEn: 'Which JavaScript method retrieves the 2D drawing context from an HTML <canvas> element?',
        explanationBn: 'canvas.getContext(\'2d\') কল করলে তবেই fillRect, arc বা fillText-এর মতো 2D ড্রয়িং মেথডগুলো ব্যবহার করা যায়।',
        explanationEn: 'Calling canvas.getContext(\'2d\') returns the CanvasRenderingContext2D object used for drawing shapes, text, and images.',
        options: [
          { textBn: 'canvas.getContext("2d")', textEn: 'canvas.getContext("2d")', isCorrect: true },
          { textBn: 'canvas.createBrush("2d")', textEn: 'canvas.createBrush("2d")', isCorrect: false },
          { textBn: 'canvas.draw("2d")', textEn: 'canvas.draw("2d")', isCorrect: false },
          { textBn: 'document.getCanvas("2d")', textEn: 'document.getCanvas("2d")', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '<canvas> এলিমেন্টের আসল রেজোলিউশন HTML width/height অ্যাট্রিবিউটে না দিয়ে শুধু CSS দিয়ে বড় করলে কী সমস্যা হয়?',
        questionEn: 'What happens if you resize a <canvas> strictly with CSS styles instead of setting its HTML width and height attributes?',
        explanationBn: 'CSS শুধু প্রদর্শনের মাপ টেনে বড় করে; ফলে ক্যানভাসের ভেতরের ডিফল্ট ৩০০×১৫০ পিক্সেল প্রসারিত হয়ে ছবি ঘোলা বা ফেটে যায়।',
        explanationEn: 'CSS only stretches the default 300×150 pixel buffer visually, causing blurry or distorted graphics.',
        options: [
          { textBn: 'পিক্সেল প্রসারিত হয়ে ছবি ঘোলা ও বিকৃত হয়ে যায়', textEn: 'The pixel buffer stretches and graphics look blurry or distorted', isCorrect: true },
          { textBn: 'JavaScript রান করাই বন্ধ হয়ে যায়', textEn: 'JavaScript stops executing entirely', isCorrect: false },
          { textBn: 'ক্যানভাস স্বয়ংক্রিয়ভাবে SVG হয়ে যায়', textEn: 'The canvas converts itself into an SVG', isCorrect: false },
          { textBn: 'ব্যাকগ্রাউন্ড সবসময় লাল হয়ে যায়', textEn: 'The background turns solid red', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 47. HTML SVG
  // ────────────────────────────────────────────────────────────
  {
    slug: 'svg',
    groupKey: 'html-graphics',
    sortOrder: 47,
    titleBn: 'HTML SVG (ভেক্টর গ্রাফিক্স)',
    titleEn: 'HTML SVG Graphics',
    contentBn: `তুমি কি কখনো খেয়াল করেছ—ওয়েবসাইটের লোগো বা আইকন যতই জুম করো না কেন, একটুও ফাটে না কেন? এর পেছনের জাদুকর হলো **HTML SVG (Scalable Vector Graphics)**!

সাধারণ PNG বা JPG ছবি তৈরি হয় পিক্সেল দিয়ে, তাই জুম করলে ফেটে যায়। কিন্তু \`<svg>\` আঁকা হয় **গাণিতিক ভেক্টর (XML ট্যাগ)** দিয়ে—তাই মোবাইল স্ক্রিন থেকে শুরু করে বিশাল ৮কে টিভিতেও এটি একদম ঝকঝকে ধারালো থাকে!

## কমন SVG শেপ ট্যাগসমূহ

| ট্যাগ | কী আঁকে | মূল অ্যাট্রিবিউট |
| --- | --- | --- |
| \`<circle>\` | বৃত্ত | \`cx\`, \`cy\`, \`r\` (কেন্দ্র ও ব্যাসার্ধ) |
| \`<rect>\` | আয়তক্ষেত্র ও গোল কোণা | \`x\`, \`y\`, \`width\`, \`height\`, \`rx\` |
| \`<line>\` | সরলরেখা | \`x1\`, \`y1\`, \`x2\`, \`y2\`, \`stroke\` |
| \`<polygon>\` | বহুভুজ বা তারা (Star) | \`points="x1,y1 x2,y2 ..."\` |
| \`<text>\` | ভেক্টর টেক্সট | \`x\`, \`y\`, \`fill\`, \`font-size\` |

## কোড দিয়েই লোগো ও ব্যাজ আঁকো (TryIt)

নিচের উদাহরণে কোনো ইমেজ ফাইল ছাড়াই শুধু \`<svg>\` ট্যাগ দিয়ে একটা DevSchool ব্যাজ বানানো হয়েছে—\`rx\`, \`fill\` বা \`r\` বদলে দেখো কেমন বদলায়:

\`\`\`html
<svg width="260" height="120" viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg">
  <!-- গোল কোণার ব্যাকগ্রাউন্ড -->
  <rect x="4" y="4" width="252" height="112" rx="18" fill="#052e16" stroke="#22C55E" stroke-width="3" />

  <!-- বাম পাশে তারা (Polygon) -->
  <polygon
    points="50,24 58,48 84,48 63,63 71,88 50,73 29,88 37,63 16,48 42,48"
    fill="#FACC15"
    stroke="#ffffff"
    stroke-width="2"
  />

  <!-- ডানে ভেক্টর লেখা ও বৃত্ত -->
  <circle cx="222" cy="30" r="10" fill="#22C55E" />
  <text x="102" y="60" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="bold">
    DevSchool
  </text>
  <text x="102" y="84" fill="#4ADE80" font-family="sans-serif" font-size="13">
    100% Crisp SVG Vector
  </text>
</svg>
\`\`\`

## \`Canvas\` বনাম \`SVG\` — কোনটা কখন?

- **\`SVG\` ব্যবহার করবে:** লোগো, আইকন, ব্যাজ, UI ইলাস্ট্রেশন, ম্যাপ—যেগুলো CSS দিয়ে হোভার/অ্যানিমেট করতে চাও আর জুম করলেও যেন কখনো না ফাটে।
- **\`Canvas\` ব্যবহার করবে:** গেম, রিয়েল-টাইম ফিজিক্স, হাজার হাজার পার্টিকল বা পিক্সেল-ভিত্তিক ছবি এডিটিং।

[[tip]]
ইনলাইন \`<svg>\` ব্যবহার করলে CSS দিয়েই আইকনের \`fill\` বা \`stroke\` কালার (যেমন Dark/Light মোডে রঙ বদলানো) সরাসরি পরিবর্তন করা যায়—যা \`<img src="icon.svg">\` দিলে সহজে করা যায় না!
[[/tip]]

[[warn]]
বাইরের আনট্রাস্টেড কারো পাঠানো অপরিচিত \`.svg\` ফাইল সরাসরি ইনলাইন পেজে বসাবে না—SVG আসলে XML কোড, তাই এর ভেতর ক্ষতিকর \`<script>\` লুকানো থাকতে পারে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever noticed how website logos and UI icons stay razor-sharp on a tiny phone screen and a huge 4K monitor alike? That superpower comes from **HTML \`<svg>\` (Scalable Vector Graphics)**.

Unlike JPEGs or PNGs built out of fixed pixels, an SVG describes shapes with crisp **XML math inside your HTML**. You can scale an SVG up to billboard size without a single jagged edge—and style every shape directly with CSS!

## Essential SVG shape tags

| Tag | Draws | Key attributes |
| --- | --- | --- |
| \`<circle>\` | Circle | \`cx\`, \`cy\`, \`r\` (center & radius) |
| \`<rect>\` | Rectangle / rounded card | \`x\`, \`y\`, \`width\`, \`height\`, \`rx\` |
| \`<line>\` | Straight line | \`x1\`, \`y1\`, \`x2\`, \`y2\`, \`stroke\` |
| \`<polygon>\` | Closed multi-point shape (stars, badges) | \`points="x1,y1 x2,y2 ..."\` |
| \`<text>\` | Vector text | \`x\`, \`y\`, \`fill\`, \`font-size\` |

## Draw a sharp badge in pure HTML (TryIt)

Tweak the \`fill\`, corner radius \`rx\`, or star \`points\` below and watch the vector artwork update instantaneously:

\`\`\`html
<svg width="260" height="120" viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="252" height="112" rx="18" fill="#052e16" stroke="#22C55E" stroke-width="3" />

  <polygon
    points="50,24 58,48 84,48 63,63 71,88 50,73 29,88 37,63 16,48 42,48"
    fill="#FACC15"
    stroke="#ffffff"
    stroke-width="2"
  />

  <circle cx="222" cy="30" r="10" fill="#22C55E" />
  <text x="102" y="60" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="bold">
    DevSchool
  </text>
  <text x="102" y="84" fill="#4ADE80" font-family="sans-serif" font-size="13">
    Resolution-Independent SVG
  </text>
</svg>
\`\`\`

## \`SVG\` vs. \`Canvas\` — quick decision rule

- **Choose \`SVG\`** for logos, icons, UI charts, and responsive illustrations where crisp scaling and CSS hover effects matter.
- **Choose \`Canvas\`** for 60fps HTML5 games, heavy particle effects, or drawing thousands of moving objects at once.

[[tip]]
Dropping an \`<svg>\` inline right inside your HTML lets you change icon colors dynamically with CSS (\`fill: currentColor\`) on hover or Dark Mode toggles—impossible when loaded inside an \`<img>\` tag.
[[/tip]]

[[warn]]
Never paste raw, unsanitized user-uploaded \`.svg\` files straight into your HTML page—because SVG supports embedded \`<script>\` tags, unverified SVG files can introduce XSS security risks.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ওয়েবসাইটের লোগো এবং UI আইকনের জন্য Canvas-এর বদলে SVG বেশি জনপ্রিয় কেন?',
        questionEn: 'Why is SVG preferred over <canvas> for website logos and UI icons?',
        explanationBn: 'SVG ভেক্টর গ্রাফিক্স হওয়ায় যেকোনো স্ক্রিনে বা জুমে একদম পরিষ্কার থাকে এবং সরাসরি CSS দিয়ে কালার ও হোভার ইফেক্ট দেওয়া যায়।',
        explanationEn: 'SVG uses resolution-independent vectors that never pixelate when scaled and remain part of the DOM so CSS can style them.',
        options: [
          { textBn: 'SVG ভেক্টর হওয়ায় জুম করলে ফাটে না এবং CSS দিয়ে স্টাইল করা যায়', textEn: 'SVG scales sharply at any resolution and can be styled with CSS', isCorrect: true },
          { textBn: 'কারণ SVG শুধু কালো ও সাদা রঙ সাপোর্ট করে', textEn: 'Because SVG only uses black and white', isCorrect: false },
          { textBn: 'কারণ Canvas ইন্টারনেট ছাড়া লোড হয় না', textEn: 'Because Canvas requires an external plugin', isCorrect: false },
          { textBn: 'কারণ SVG ফাইলের ভেতর ভিডিও চালানো হয়', textEn: 'Because SVG replaces MP4 video files', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি <svg>-এর ভেতরে গোল কোণাওয়ালা আয়তক্ষেত্র (Rounded Box) আঁকতে কোন ট্যাগ ও অ্যাট্রিবিউট ব্যবহার করবা?',
        questionEn: 'Which SVG element and corner-radius attribute create a rounded rectangle?',
        explanationBn: '<rect> ট্যাগ দিয়ে আয়তক্ষেত্র আঁকা হয় এবং rx বা ry অ্যাট্রিবিউট দিলে তার কোণাগুলো গোল হয়।',
        explanationEn: '<rect> draws a rectangle, and rx / ry controls how rounded its corners appear.',
        options: [
          { textBn: '<rect> এবং rx অ্যাট্রিবিউট', textEn: '<rect> with the rx attribute', isCorrect: true },
          { textBn: '<circle> এবং border-radius', textEn: '<circle> with border-radius', isCorrect: false },
          { textBn: '<polygon> এবং corner="round"', textEn: '<polygon> with corner="round"', isCorrect: false },
          { textBn: '<line> এবং radius="10"', textEn: '<line> with radius="10"', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 48. HTML Media
  // ────────────────────────────────────────────────────────────
  {
    slug: 'media',
    groupKey: 'html-media',
    sortOrder: 48,
    titleBn: 'HTML মিডিয়া (Multimedia ও ফরম্যাট গাইড)',
    titleEn: 'HTML Multimedia',
    contentBn: `একটা ওয়েবসাইট শুধু লেখা আর স্থির ছবির জায়গা নয়—**HTML Media** বলতে বোঝায় ওয়েবপেজে অডিও, ভিডিও, অ্যানিমেশন আর ইন্টারঅ্যাক্টিভ সাউন্ড যুক্ত করার আধুনিক নিয়ম।

আগে ওয়েবে ভিডিও চালাতে **Adobe Flash** বা **Silverlight**-এর মতো ভারী থার্ড-পার্টি প্লাগ-ইন ইনস্টল করতে হতো, যা ব্রাউজারকে স্লো আর অনিরাপদ করে তুলত। এখন **HTML5 নেটিভ মিডিয়া ট্যাগ (\`<video>\`, \`<audio>\`)** সরাসরি কোনো প্লাগ-ইন ছাড়াই সব ফোন ও পিসিতে চলে!

## ওয়েবে কোন ভিডিও ও অডিও ফরম্যাট সেরা?

সব ব্রাউজার সব ফরম্যাট পছন্দ করে না। তাই সঠিক ফরম্যাট জানা থাকলে তোমার মিডিয়া সব ডিভাইসে ঝামেলা ছাড়া চলবে:

| ফরম্যাট | এক্সটেনশন | কোথায় ব্যবহার করবা |
| --- | --- | --- |
| **MP4 (H.264)** | \`.mp4\` | ভিডিওর এক নম্বর স্ট্যান্ডার্ড—YouTube ও প্রায় সব ব্রাউজারে চলে |
| **WebM** | \`.webm\` | Google-এর ওয়েব-অপ্টিমাইজড ভিডিও ফরম্যাট, ফাইল সাইজ বেশ কম |
| **MP3** | \`.mp3\` | পডকাস্ট, গান ও সাউন্ড ইফেক্টের সর্বজনীন অডিও ফরম্যাট |
| **OGG** | \`.ogg\` | ওপেন-সোর্স অডিও বিকল্প (MP3-এর সাথে ফ্লব্যাক হিসেবে দারুণ) |
| **WAV** | \`.wav\` | আনকম্প্রেসড খাঁটি অডিও—ছোট ক্লিপের জন্য ভালো, বড় ফাইলে ভারী |

## মিডিয়া কার্ড ও প্রোগ্রেসবার প্রিভিউ (TryIt)

একটি আধুনিক মিডিয়া প্লেয়ার বা লেসন কার্ড কীভাবে গঠন করা হয়—নিচে \`<figure>\` ও Web Audio টোনসহ একটা মিনি মিডিয়া প্রিভিউ চালিয়ে দেখো:

\`\`\`html
<figure style="font-family: sans-serif; max-width: 340px; margin: 0; padding: 14px; border: 1px solid #22C55E; border-radius: 12px; background: #052e16; color: #f8fafc;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
    <strong>🎬 লেসন ০১: ওয়েব মিডিয়া</strong>
    <span style="font-size: 12px; color: #4ADE80;">MP4 / WebM</span>
  </div>

  <button
    onclick="playChime()"
    style="width: 100%; background: #22C55E; color: #050806; border: none; padding: 9px 14px; border-radius: 8px; font-weight: bold; cursor: pointer;"
  >
    🔊 সাউন্ড টেস্ট প্লে করো
  </button>

  <figcaption style="margin-top: 10px; font-size: 12px; color: #cbd5e1;">
    টিপস: প্লাগ-ইন ছাড়াই HTML5 ব্রাউজার নিজেই অডিও ও ভিডিও ডিকোড করে।
  </figcaption>
</figure>

<script>
  function playChime() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  }
</script>
\`\`\`

[[note]]
একটি ওয়েব মিডিয়া ফাইল শুধু এক্সটেনশন (\`.mp4\`) নয়, ভেতরের **Codec** (যেমন \`H.264\` বা \`VP9\`) ঠিক না থাকলে কালো স্ক্রিন দেখাতে পারে। তাই HTML5-এ একাধিক \`<source>\` দিয়ে **MP4 + WebM** দুটোই দেওয়া নিরাপদ!
[[/note]]

[[tip]]
ওয়েবসাইটের গতি ধরে রাখতে ১০০ এমবি কাঁচা ভিডিও বা WAV সরাসরি আপলোড কোরো না—সবসময় কম্প্রেস করে MP4/WebM বা MP3 ফরম্যাটে নেবে, নইলে মোবাইল ইউজারদের ডাটা ও লোডিং স্পিড দুটোই নষ্ট হবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The web is way more than static text and photos—**HTML Multimedia** brings sound effects, podcasts, product demos, and full HD video straight into a webpage.

Years ago, embedding video meant forcing visitors to install heavy plugins like Adobe Flash or Silverlight. Today, native **HTML5 media elements (\`<video>\` and \`<audio>\`)** decode media directly inside Chrome, Safari, Edge, and mobile browsers with zero third-party plugins.

## Best media formats for the modern web

Not every video or audio container works identically everywhere. Stick to these battle-tested formats:

| Format | Extension | Best used for |
| --- | --- | --- |
| **MP4 (H.264 + AAC)** | \`.mp4\` | Universal video standard supported across every major browser |
| **WebM (VP9 / AV1)** | \`.webm\` | Lightweight, royalty-free video built specifically for the web |
| **MP3** | \`.mp3\` | Compact, universally supported audio for music & podcasts |
| **Ogg** | \`.ogg\` | Open-source audio fallback alongside MP3 |
| **WAV** | \`.wav\` | Lossless uncompressed sound (great for tiny UI clips, huge for songs) |

## Interactive HTML5 sound & media card (TryIt)

Modern browsers can even synthesize or decode audio directly without external plugins—click **Test Audio Tone** below:

\`\`\`html
<figure style="font-family: sans-serif; max-width: 340px; margin: 0; padding: 14px; border: 1px solid #22C55E; border-radius: 12px; background: #052e16; color: #f8fafc;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
    <strong>🎬 Clip 01: Web Media</strong>
    <span style="font-size: 12px; color: #4ADE80;">MP4 / WebM</span>
  </div>

  <button
    onclick="playChime()"
    style="width: 100%; background: #22C55E; color: #050806; border: none; padding: 9px 14px; border-radius: 8px; font-weight: bold; cursor: pointer;"
  >
    🔊 Test Audio Tone
  </button>

  <figcaption style="margin-top: 10px; font-size: 12px; color: #cbd5e1;">
    Native HTML5 decodes video and audio safely in the browser sandbox—no Flash required.
  </figcaption>
</figure>

<script>
  function playChime() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  }
</script>
\`\`\`

[[note]]
A file extension like \`.mp4\` is just a wrapper (container)—if the video inside uses an uncommon **codec**, some browsers may play audio with a black screen. Providing both **WebM** and **MP4 (H.264)** inside \`<source>\` tags keeps playback bulletproof.
[[/note]]

[[tip]]
Never upload raw, uncompressed \`.wav\` tracks or massive camera recordings directly onto a webpage. Compress videos to MP4/WebM and audio to MP3 first so mobile visitors do not burn gigabytes waiting for a page to load.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সব বড় আধুনিক ব্রাউজারে (মোবাইল ও ডেস্কটপ) সবচেয়ে নিরাপদ এবং বহুল ব্যবহৃত HTML5 ভিডিও ফরম্যাট কোনটি?',
        questionEn: 'Which video format offers the widest native HTML5 support across nearly all desktop and mobile browsers?',
        explanationBn: 'MP4 (H.264 কোডেকসহ) বর্তমানে প্রায় শতভাগ আধুনিক ব্রাউজারে চলে, আর সাথে WebM রাখলে পারফরম্যান্স আরও ভালো হয়।',
        explanationEn: 'MP4 encoded with H.264 is supported across virtually every modern desktop and mobile browser.',
        options: [
          { textBn: 'MP4 (.mp4)', textEn: 'MP4 (.mp4)', isCorrect: true },
          { textBn: 'AVI (.avi)', textEn: 'AVI (.avi)', isCorrect: false },
          { textBn: 'SWF (.swf Flash)', textEn: 'SWF (.swf Flash)', isCorrect: false },
          { textBn: 'WMV (.wmv)', textEn: 'WMV (.wmv)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'বড় পডকাস্ট বা গানের জন্য WAV-এর বদলে MP3 বা OGG ব্যবহার করা ভালো কেন?',
        questionEn: 'Why is MP3 preferred over WAV for streaming music or podcast episodes on a website?',
        explanationBn: 'WAV আনকম্প্রেসড ফরম্যাট হওয়ায় ফাইল সাইজ অনেক বড় হয় এবং পেজ লোডিং ও ডাটা খরচ বহুগুণ বাড়িয়ে দেয়; MP3 সাইজ অনেক ছোট রাখে।',
        explanationEn: 'WAV files are uncompressed and huge, slowing down page loads; MP3 compresses audio dramatically while keeping great listening quality.',
        options: [
          { textBn: 'কারণ WAV আনকম্প্রেসড হওয়ায় ফাইল সাইজ বিশাল হয়, যা পেজ লোডিং স্লো করে দেয়', textEn: 'Because WAV files are uncompressed and much larger, slowing down page loads', isCorrect: true },
          { textBn: 'কারণ WAV ফাইল শুধু ছবি দেখায়', textEn: 'Because WAV only stores images', isCorrect: false },
          { textBn: 'কারণ HTML5-এ WAV ট্যাগ নিষিদ্ধ', textEn: 'Because HTML5 blocks WAV playback', isCorrect: false },
          { textBn: 'কারণ MP3 ভিডিও ফরম্যাট', textEn: 'Because MP3 supports 4K video', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 49. HTML Video
  // ────────────────────────────────────────────────────────────
  {
    slug: 'video',
    groupKey: 'html-media',
    sortOrder: 49,
    titleBn: 'HTML ভিডিও (<video> ট্যাগ ও কন্ট্রোল)',
    titleEn: 'HTML Video',
    contentBn: `ওয়েবপেজে সরাসরি ভিডিও প্লেয়ার বসাতে হলে **HTML \`<video>\` ট্যাগ** ব্যবহার করা হয়। Play/Pause বাটন, ভলিউম, টাইমলাইন স্লাইডার আর ফুল-স্ক্রিন—সব কিছুই ব্রাউজার নিজেই বানিয়ে দেয় শুধু একটা \`controls\` অ্যাট্রিবিউট লিখলেই!

## \`<video>\` ট্যাগের গুরুত্বপূর্ণ অ্যাট্রিবিউট

| অ্যাট্রিবিউট | কাজ কী | খেয়াল রাখার বিষয় |
| --- | --- | --- |
| \`controls\` | প্লে/পজ, সাউন্ড ও ফুলস্ক্রিন বাটন দেখায় | এটি না দিলে ইউজার ভিডিও প্লে করতে পারবে না! |
| \`width\` / \`height\` | ভিডিও প্লেয়ারের মাপ নির্ধারণ | পেজ লোডের সময় লেআউট লাফানো (CLS) আটকায় |
| \`poster="thumb.jpg"\` | প্লে করার আগে থাম্বনেইল ছবি দেখায় | YouTube-এর থাম্বনেইলের মতো কাজ করে |
| \`autoplay\` | পেজ খুলতেই ভিডিও আপনা-আপনি চলে | **অবশ্যই \`muted\` লাগবে**, নইলে ব্রাউজার আটকে দেবে |
| \`loop\` | শেষ হলে প্রথম থেকে আবার চলবে | ব্যাকগ্রাউন্ড ভিডিও লুপের জন্য দারুণ |
| \`muted\` | শুরুতে অডিও মিউট রাখে | \`autoplay\` চালু রাখার চাবিকাঠি |

## লাইভ ভিডিও প্লেয়ার স্ট্রিম ডেমো (TryIt)

নিচের উদাহরণে আমরা \`<video controls>\` ও \`poster\` সেট করেছি, এবং একটা লাইভ অ্যানিমেটেড ক্যানভাস থেকে ভিডিও স্ট্রিম তৈরি করে প্লেয়ারে যুক্ত করেছি—তুমি এখনই প্লে/পজ বা টাইমলাইন টেস্ট করতে পারবে:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <video
    id="demoVid"
    width="320"
    height="180"
    controls
    playsinline
    style="border-radius: 10px; border: 2px solid #22C55E; background: #050806; max-width: 100%;"
  >
    <!-- বাস্তব সাইটে এভাবে একাধিক <source> দেবে -->
    <source src="intro.mp4" type="video/mp4">
    <source src="intro.webm" type="video/webm">
    তোমার ব্রাউজার HTML5 ভিডিও সাপোর্ট করে না।
  </video>

  <p style="font-size: 13px; margin-top: 8px;">
    প্লে স্ট্যাটাস: <strong id="vState" style="color: #22C55E;">Paused</strong>
  </p>
</div>

<!-- প্রিভিউ চালানোর জন্য ক্যানভাস থেকে লাইভ ভিডিও স্ট্রিম তৈরি -->
<canvas id="srcCanvas" width="320" height="180" style="display: none;"></canvas>
<script>
  const c = document.getElementById('srcCanvas');
  const cx = c.getContext('2d');
  let step = 0;
  setInterval(() => {
    step = (step + 3) % 320;
    cx.fillStyle = '#052e16';
    cx.fillRect(0, 0, 320, 180);
    cx.fillStyle = '#22C55E';
    cx.fillRect(step, 70, 50, 40);
    cx.fillStyle = '#ffffff';
    cx.font = 'bold 16px sans-serif';
    cx.fillText('HTML5 <video> Player', 65, 42);
  }, 40);

  const vid = document.getElementById('demoVid');
  if (c.captureStream) {
    vid.srcObject = c.captureStream(25);
  }
  vid.addEventListener('play', () => { document.getElementById('vState').textContent = 'Playing ▶'; });
  vid.addEventListener('pause', () => { document.getElementById('vState').textContent = 'Paused ⏸'; });
</script>
\`\`\`

[[warn]]
**\`autoplay\` কাজ করছে না?** আধুনিক Chrome, Safari এবং Firefox ইউজারের অনুমতি ছাড়া হুট করে শব্দসহ ভিডিও অটো-প্লে হতে দেয় না। অটোপ্লে চাইলে অবশ্যই **\`autoplay muted playsinline\`** একসাথে লিখবে—বিশেষ করে iPhone (iOS Safari)-এর জন্য \`playsinline\` খুব জরুরি!
[[/warn]]

[[tip]]
সাবটাইটেল বা ক্যাপশন যোগ করতে \`<video>\`-এর ভেতরে \`<track src="bn.vtt" kind="subtitles" srclang="bn" label="বাংলা">\` ব্যবহার করতে পারো—এতে ভিডিওতে CC বাটন চলে আসে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Embedding a crisp video player in a webpage takes just one tag: **HTML \`<video>\`**. Drop in the \`controls\` attribute and the browser builds play/pause buttons, timeline scrubbing, volume controls, and fullscreen mode automatically.

## Essential \`<video>\` attributes

| Attribute | What it does | Good to know |
| --- | --- | --- |
| \`controls\` | Shows native play, volume & fullscreen UI | Without it, visitors see a frozen frame with no Play button |
| \`width\` / \`height\` | Reserves layout box before load | Prevents jarring page layout jumps (CLS) |
| \`poster="thumb.jpg"\` | Sets a preview thumbnail image | Shows before playback begins |
| \`autoplay\` | Starts playing automatically | **Blocked unless paired with \`muted\`** |
| \`muted\` | Starts with audio silenced | Required companion for background \`autoplay\` |
| \`loop\` | Restarts smoothly at the end | Ideal for ambient hero loops |

## Test live \`<video>\` controls & events (TryIt)

The snippet below wires a live canvas stream into a standard \`<video controls>\` element so you can press Play/Pause right inside the preview:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <video
    id="demoVid"
    width="320"
    height="180"
    controls
    playsinline
    style="border-radius: 10px; border: 2px solid #22C55E; background: #050806; max-width: 100%;"
  >
    <!-- In production, list fallback <source> formats -->
    <source src="intro.mp4" type="video/mp4">
    <source src="intro.webm" type="video/webm">
    Your browser does not support HTML5 video.
  </video>

  <p style="font-size: 13px; margin-top: 8px;">
    Player state: <strong id="vState" style="color: #22C55E;">Paused</strong>
  </p>
</div>

<canvas id="srcCanvas" width="320" height="180" style="display: none;"></canvas>
<script>
  const c = document.getElementById('srcCanvas');
  const cx = c.getContext('2d');
  let step = 0;
  setInterval(() => {
    step = (step + 3) % 320;
    cx.fillStyle = '#052e16';
    cx.fillRect(0, 0, 320, 180);
    cx.fillStyle = '#22C55E';
    cx.fillRect(step, 70, 50, 40);
    cx.fillStyle = '#ffffff';
    cx.font = 'bold 16px sans-serif';
    cx.fillText('HTML5 <video> Player', 65, 42);
  }, 40);

  const vid = document.getElementById('demoVid');
  if (c.captureStream) {
    vid.srcObject = c.captureStream(25);
  }
  vid.addEventListener('play', () => { document.getElementById('vState').textContent = 'Playing ▶'; });
  vid.addEventListener('pause', () => { document.getElementById('vState').textContent = 'Paused ⏸'; });
</script>
\`\`\`

[[warn]]
**Why is \`autoplay\` ignoring you?** Chrome, Safari, and Firefox strictly block unmuted videos from blasting sound on page load. For silent background hero clips, always combine **\`autoplay muted loop playsinline\`** (\`playsinline\` prevents iOS Safari from forcing fullscreen!).
[[/warn]]

[[tip]]
Want built-in closed captions? Drop \`<track src="captions.vtt" kind="subtitles" srclang="en" label="English">\` inside \`<video>\` and the native CC menu pops right up.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক ব্রাউজারে <video autoplay> লেখার পরও ভিডিও নিজে থেকে চালু না হলে এর সাথে কোন অ্যাট্রিবিউটটি যোগ করতে হয়?',
        questionEn: 'Which attribute must accompany autoplay on a <video> tag so modern browsers allow playback on page load?',
        explanationBn: 'ব্রাউজার ইউজারের অনুমতি ছাড়া শব্দসহ অটোপ্লে ব্লক করে, তাই autoplay-এর সাথে অবশ্যই muted দিতে হয় (এবং মোবাইলে playsinline)।',
        explanationEn: 'Modern browsers block unmuted autoplay; pairing autoplay with muted allows automatic playback.',
        options: [
          { textBn: 'muted', textEn: 'muted', isCorrect: true },
          { textBn: 'poster', textEn: 'poster', isCorrect: false },
          { textBn: 'controls', textEn: 'controls', isCorrect: false },
          { textBn: 'loop', textEn: 'loop', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ভিডিও প্লে করার আগে প্লেয়ারের স্ক্রিনে YouTube-এর মতো একটি সুন্দর থাম্বনেইল ছবি দেখাতে <video> ট্যাগে কোন অ্যাট্রিবিউট ব্যবহার হয়?',
        questionEn: 'Which <video> attribute displays a custom thumbnail image before the visitor presses Play?',
        explanationBn: 'poster="thumbnail.jpg" দিলে ভিডিও শুরু হওয়ার আগ পর্যন্ত ওই ছবিটি প্রিভিউ থাম্বনেইল হিসেবে দেখা যায়।',
        explanationEn: 'The poster attribute specifies an image to show while the video is downloading or waiting for the user to press Play.',
        options: [
          { textBn: 'poster', textEn: 'poster', isCorrect: true },
          { textBn: 'alt', textEn: 'alt', isCorrect: false },
          { textBn: 'thumbnail', textEn: 'thumbnail', isCorrect: false },
          { textBn: 'cover', textEn: 'cover', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 50. HTML Audio
  // ────────────────────────────────────────────────────────────
  {
    slug: 'audio',
    groupKey: 'html-media',
    sortOrder: 50,
    titleBn: 'HTML অডিও (<audio> ট্যাগ ও অডিও প্লেয়ার)',
    titleEn: 'HTML Audio',
    contentBn: `পডকাস্ট এপিসোড, ভয়েস নোট, গান কিংবা লার্নিং অ্যাপের উচ্চারণ প্লে করতে চাইলে **HTML \`<audio>\` ট্যাগ** হলো সবচেয়ে সহজ উপায়। কোনো মিউজিক প্লেয়ার লাইব্রেরি ছাড়াই ব্রাউজার সুন্দর একটি প্লে/পজ, টাইম-বার আর ভলিউম কন্ট্রোল বানিয়ে দেয়।

## \`<audio>\` বনাম \`<source>\` ট্যাগের গঠন

একটি নিরাপদ HTML5 অডিও প্লেয়ার এভাবে লেখা হয়:

- মূল ট্যাগে **\`controls\`** রাখবে (নইলে প্লেয়ার স্ক্রিনে অদৃশ্য হয়ে থাকবে!)।
- ভেতরে প্রথম অপশন হিসেবে **\`audio/mpeg\` (MP3)** এবং দ্বিতীয় ফ্লব্যাক হিসেবে **\`audio/ogg\`** রাখবে—ব্রাউজার যেটি সাপোর্ট করে সেটিই আগে প্লে করবে।
- শেষে একটি **ফলব্যাক টেক্সট** রাখবে যাতে খুব পুরনো ব্রাউজারে বার্তা দেখায়।

| অ্যাট্রিবিউট | কাজ কী |
| --- | --- |
| \`controls\` | প্লে/পজ, প্রগ্রেস বার ও সাউন্ড আইকন দেখায় |
| \`loop\` | অডিও শেষ হলে আবার প্রথম থেকে বাজতে থাকে |
| \`muted\` | শুরুতে ভলিউম শূন্য করে রাখে |
| \`preload="metadata"\` | পুরো গান আগে নামিয়ে ডাটা নষ্ট না করে শুধু সময়কাল (duration) লোড করে |

## সত্যিকারের চলমান HTML অডিও প্লেয়ার (TryIt)

নিচের উদাহরণে JavaScript দিয়ে একটি ছোট্ট আসল WAV সাউন্ড তৈরি করে \`<audio controls>\`-এ লোড করা হয়েছে—তুমি সরাসরি প্লে বাটনে চাপ দিয়ে শুনতে ও দেখতে পারো:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <p style="font-weight: bold; margin-bottom: 6px;">🎧 HTML5 নেটিভ অডিও প্লেয়ার:</p>

  <audio id="voicePlayer" controls preload="metadata" style="width: 100%;">
    <source src="voice.mp3" type="audio/mpeg">
    <source src="voice.ogg" type="audio/ogg">
    তোমার ব্রাউজার audio এলিমেন্ট সাপোর্ট করে না।
  </audio>

  <p id="audStatus" style="font-size: 13px; color: #22C55E; margin-top: 8px;"></p>
</div>

<script>
  // ইন্টারনেট নির্ভরতা ছাড়াই প্লে করার জন্য ১ সেকেন্ডের আসল WAV টোন তৈরি
  (function loadDemoWav() {
    const rate = 8000, len = rate;
    const buf = new ArrayBuffer(44 + len);
    const v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + len, true); w(8, 'WAVEfmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
    w(36, 'data'); v.setUint32(40, len, true);
    for (let i = 0; i < len; i++) {
      v.setUint8(44 + i, 128 + Math.round(45 * Math.sin(2 * Math.PI * 440 * i / rate)));
    }
    const url = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    const player = document.getElementById('voicePlayer');
    player.src = url;
    player.onplay = () => { document.getElementById('audStatus').textContent = 'বাজছে... 🎵'; };
    player.onended = () => { document.getElementById('audStatus').textContent = 'শেষ হয়েছে ✔'; };
  })();
</script>
\`\`\`

[[warn]]
**\`controls\` ভুলে গেলে \`<audio>\` একেবারেই গায়েব হয়ে থাকে!** \`<video>\`-র মতো খালি স্ক্রিনও দেখা যায় না—পেজে কোনো জায়গা-ই নেয় না। তাই প্লেয়ার দেখাতে হলে অবশ্যই \`controls\` লিখবে, আর ব্যাকগ্রাউন্ড মিউজিক বানাতে চাইলে ইউজারের ক্লিক ছাড়া ব্রাউজার অটোপ্লে করতে দেবে না।
[[/warn]]

[[tip]]
অনেকগুলো পডকাস্ট বা অডিও কার্ড এক পেজে রাখলে **\`preload="metadata"\`** বা **\`preload="none"\`** ব্যবহার করো—নইলে পেজ খুলতেই সব অডিও ফাইল একসাথে ডাউনলোড হতে শুরু করে ইউজারের ইন্টারনেট ধীর করে দেবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Whether you are shipping a podcast player, language pronunciation guide, or soundboard, the **HTML \`<audio>\` element** embeds native playback straight into your page—complete with play/pause, scrubbing, and volume controls.

## Anatomy of a resilient \`<audio>\` player

- Always include **\`controls\`** if users need to see and operate the player.
- Stack multiple **\`<source>\` elements** (\`audio/mpeg\` first, \`audio/ogg\` second) so every browser finds a codec it understands.
- Include plain fallback text inside \`<audio>...</audio>\` for ancient browsers.

| Attribute | Purpose |
| --- | --- |
| \`controls\` | Renders the native browser audio bar |
| \`loop\` | Replays automatically when finished |
| \`muted\` | Starts silent |
| \`preload="metadata"\` | Fetches only track duration instead of downloading the whole MP3 upfront |

## Interactive \`<audio>\` player with generated WAV clip (TryIt)

The script generates a real playable 1-second tone in memory so you can press Play on the native \`<audio>\` bar right here:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <p style="font-weight: bold; margin-bottom: 6px;">🎧 Native HTML5 Audio Bar:</p>

  <audio id="voicePlayer" controls preload="metadata" style="width: 100%;">
    <source src="voice.mp3" type="audio/mpeg">
    <source src="voice.ogg" type="audio/ogg">
    Your browser does not support the audio element.
  </audio>

  <p id="audStatus" style="font-size: 13px; color: #22C55E; margin-top: 8px;"></p>
</div>

<script>
  // Synthesize a tiny valid 440Hz WAV clip so Play works offline
  (function loadDemoWav() {
    const rate = 8000, len = rate;
    const buf = new ArrayBuffer(44 + len);
    const v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + len, true); w(8, 'WAVEfmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
    w(36, 'data'); v.setUint32(40, len, true);
    for (let i = 0; i < len; i++) {
      v.setUint8(44 + i, 128 + Math.round(45 * Math.sin(2 * Math.PI * 440 * i / rate)));
    }
    const url = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    const player = document.getElementById('voicePlayer');
    player.src = url;
    player.onplay = () => { document.getElementById('audStatus').textContent = 'Playing... 🎵'; };
    player.onended = () => { document.getElementById('audStatus').textContent = 'Finished ✔'; };
  })();
</script>
\`\`\`

[[warn]]
**Forgot \`controls\`?** Unlike \`<video>\`, an \`<audio>\` tag without \`controls\` renders completely invisible—0px wide, 0px tall! Always include \`controls\` unless you are wiring custom JavaScript play buttons.
[[/warn]]

[[tip]]
When listing 10 podcast episodes on a single page, set \`preload="metadata"\` (or \`preload="none"\`) on every \`<audio>\` tag so the browser does not waste bandwidth pre-downloading megabytes of audio nobody pressed Play on yet.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পেজে <audio src="song.mp3"></audio> লেখার পরও পর্দায় কিছুই দেখা না যাওয়ার সবচেয়ে সাধারণ কারণ কী?',
        questionEn: 'Why does <audio src="song.mp3"></audio> render completely invisible on a webpage by default?',
        explanationBn: '<audio> ট্যাগে controls অ্যাট্রিবিউট না দিলে ব্রাউজার প্লে/পজ ইউআই দেখায় না—এটি পুরোপুরি অদৃশ্য থাকে।',
        explanationEn: 'Without the controls attribute, the browser does not display any visible playback UI for <audio>.',
        options: [
          { textBn: 'ট্যাগে controls অ্যাট্রিবিউট যোগ করা হয়নি', textEn: 'The controls attribute was omitted', isCorrect: true },
          { textBn: 'HTML5-এ MP3 ফাইল চলে না', textEn: 'HTML5 cannot play MP3 files', isCorrect: false },
          { textBn: 'ভেতরে width ও height দেওয়া হয়নি', textEn: 'width and height are mandatory on audio tags', isCorrect: false },
          { textBn: 'শুধু muted দিলেই প্লেয়ার দেখা যায়', textEn: 'Only muted makes the player visible', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'অনেকগুলো অডিও বা পডকাস্ট থাকা পেজে শুরুতেই সব অডিও ফাইল ডাউনলোড হয়ে ডাটা নষ্ট হওয়া আটকাতে কোন অ্যাট্রিবিউট ব্যবহার করবা?',
        questionEn: 'Which <audio> attribute stops the browser from downloading huge audio files until the visitor actually presses Play?',
        explanationBn: 'preload="none" বা preload="metadata" ব্যবহার করলে প্লে চাপা ছাড়া পুরো অডিও ফাইল আগে ডাউনলোড হয় না।',
        explanationEn: 'Setting preload="none" or preload="metadata" prevents the browser from buffering the full audio file before user interaction.',
        options: [
          { textBn: 'preload="none" বা preload="metadata"', textEn: 'preload="none" or preload="metadata"', isCorrect: true },
          { textBn: 'autoplay="false"', textEn: 'autoplay="false"', isCorrect: false },
          { textBn: 'loop="off"', textEn: 'loop="off"', isCorrect: false },
          { textBn: 'download="lazy"', textEn: 'download="lazy"', isCorrect: false },
        ],
      },
    ],
  },
]
