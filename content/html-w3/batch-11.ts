import type { HtmlChapterDef } from './types'

/**
 * Batch 11 (Lessons 51–55):
 *   51. plug-ins       — HTML Plug-ins     (html-media)
 *   52. youtube        — HTML YouTube      (html-media)
 *   53. geolocation    — HTML Geolocation  (html-apis)
 *   54. drag-and-drop  — HTML Drag/Drop    (html-apis)
 *   55. web-storage    — HTML Web Storage  (html-apis)
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_11: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 51. HTML Plug-ins
  // ────────────────────────────────────────────────────────────
  {
    slug: 'plug-ins',
    groupKey: 'html-media',
    sortOrder: 51,
    titleBn: 'HTML প্লাগ-ইন (<object> এবং <embed>)',
    titleEn: 'HTML Plug-ins',
    contentBn: `ওয়েবপেজের ভেতরে আলাদা কোনো ডকুমেন্ট, PDF রিপোর্ট, SVG কার্ড বা অন্য একটি HTML ফাইল বসাতে চাইলে **HTML \`<object>\` এবং \`<embed>\` ট্যাগ** ব্যবহার করা হয়।

একটা সময় ছিল যখন ব্রাউজার নিজে থেকে ভিডিও বা অ্যানিমেশন চালাতে পারত না—তখন **Java Applets**, **ActiveX** বা **Adobe Flash** চালাতে প্লাগ-ইন লাগতো। এখন সেই পুরনো প্লাগ-ইনগুলো বন্ধ হয়ে গেছে; তবে **PDF ডকুমেন্ট, SVG বা এক্সটার্নাল ওয়েব রিসোর্স** এমবেড করার জন্য \`<object>\` আর \`<embed>\` এখনো দারুণ কাজে আসে!

## \`<object>\` বনাম \`<embed>\` — মূল পার্থক্য কী?

| ট্যাগ | বন্ধ করার ট্যাগ আছে? | ফলব্যাক কনটেন্ট সাপোর্ট | সেরা ব্যবহার |
| --- | --- | --- | --- |
| **\`<object>\`** | হ্যাঁ (\`</object>\`) | **আছে** — লোড না হলে ভেতরের টেক্সট/ছবি দেখায় | PDF এমবেড ও নিরাপদ ফলব্যাক UI |
| **\`<embed>\`** | না (Empty / Self-contained) | **নেই** — ব্যর্থ হলে কিছুই দেখায় না | দ্রুত এক লাইনের রিসোর্স বসানো |

## \`<object>\` দিয়ে SVG কার্ড ও ফলব্যাক দেখাও (TryIt)

নিচের কোডে \`<object>\`-এর ভেতরে একটি ভেক্টর SVG কার্ড এমবেড করা হয়েছে—আর যদি কোনো কারণে ফাইলটি না খোলে, তবে ভেতরের ফলব্যাক লেখা দেখানোর ব্যবস্থা রাখা আছে:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <p style="font-weight: bold; margin-bottom: 6px;">📄 &lt;object&gt; দিয়ে এমবেড করা কার্ড:</p>

  <object
    type="image/svg+xml"
    data="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='110'%3E%3Crect width='300' height='110' rx='12' fill='%23052e16' stroke='%2322C55E' stroke-width='3'/%3E%3Ctext x='20' y='48' fill='%234ADE80' font-family='sans-serif' font-size='18' font-weight='bold'%3EPDF / Document Object%3C/text%3E%3Ctext x='20' y='78' fill='%23cbd5e1' font-family='sans-serif' font-size='13'%3ELoaded natively via &lt;object&gt;%3C/text%3E%3C/svg%3E"
    width="300"
    height="110"
  >
    দুঃখিত, তোমার ব্রাউজার এই ফাইলটি দেখাতে পারছে না। <a href="#">ডাউনলোড করো</a>
  </object>
</div>
\`\`\`

## আজকের আধুনিক প্রজেক্টে কী ব্যবহার করবা?

- **অডিও ও ভিডিও-র জন্য:** কখনো \`<object>\` বা \`<embed>\` নয়, সবসময় নেটিভ \`<audio>\` আর \`<video>\` ব্যবহার করো।
- **অন্য ওয়েবসাইট বা YouTube বসাতে:** \`<iframe>\` সেরা।
- **PDF বা ফাইল প্রিভিউ:** \`<object data="syllabus.pdf" type="application/pdf" width="100%" height="500">\` রাখলে মোবাইল বা ডেস্কটপে PDF না খুললেও ভেতরের *"PDF ডাউনলোড করো"* লিংক দেখাবে!

[[warn]]
**পুরনো টিউটোরিয়াল দেখে \`.swf\` (Flash) বা Java Applet কোড লিখো না!** ২০২১ সাল থেকে সব আধুনিক ব্রাউজার Flash ও NPAPI প্লাগ-ইন সম্পূর্ণভাবে নিষিদ্ধ করেছে—এখন সেগুলো একেবারেই কাজ করে না।
[[/warn]]

[[tip]]
\`<object>\`-এর ভেতরে সবসময় একটা পরিষ্কার ডাউনলোড লিংক (\`<a href="guide.pdf" download>PDF ডাউনলোড করো</a>\`) দিয়ে রাখবে, যাতে পুরনো বা মোবাইল ব্রাউজারে প্রিভিউ না দেখলেও ইউজার ফাইলটা পেয়ে যায়!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Need to embed a standalone PDF report, vector document, or external widget right inside an HTML page? That is what **\`<object>\` and \`<embed>\`** were designed for.

Years ago, browsers relied on external plug-ins like Adobe Flash, Java Applets, and Silverlight for animations and video. Those legacy plug-ins are gone today, yet **\`<object>\`** remains super practical for embedding PDFs or SVG resources with clean fallback content.

## \`<object>\` vs. \`<embed>\` at a glance

| Element | Closing tag? | Fallback content? | Best suited for |
| --- | --- | --- | --- |
| **\`<object>\`** | Yes (\`</object>\`) | **Yes** — renders nested link/text on failure | PDF viewers, safe interactive embeds |
| **\`<embed>\`** | No (void tag) | **No** — blank if unsupported | Quick one-liner inline embeds |

## Embed a vector card with fallback inside \`<object>\` (TryIt)

Look how clean \`<object>\` is—and notice the fallback download link tucked inside in case a browser cannot render the media type:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <p style="font-weight: bold; margin-bottom: 6px;">📄 Embedded via &lt;object&gt;:</p>

  <object
    type="image/svg+xml"
    data="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='110'%3E%3Crect width='300' height='110' rx='12' fill='%23052e16' stroke='%2322C55E' stroke-width='3'/%3E%3Ctext x='20' y='48' fill='%234ADE80' font-family='sans-serif' font-size='18' font-weight='bold'%3EPDF / Media Object%3C/text%3E%3Ctext x='20' y='78' fill='%23cbd5e1' font-family='sans-serif' font-size='13'%3ESafe fallback ready inside%3C/text%3E%3C/svg%3E"
    width="300"
    height="110"
  >
    Preview unavailable. <a href="#">Download document instead</a>.
  </object>
</div>
\`\`\`

## Modern replacement rule of thumb

- Use **\`<video>\` and \`<audio>\`** for native video/sound playback.
- Use **\`<iframe>\`** for embedding YouTube players, maps, or third-party apps.
- Use **\`<object data="file.pdf" type="application/pdf">\`** when embedding PDFs so mobile visitors still see a fallback download link if inline PDF rendering is disabled.

[[warn]]
**Skip legacy Flash (\`.swf\`) and Java Applet tutorials!** Every modern browser permanently dropped Flash and NPAPI plug-in support—writing Flash embeds today leaves visitors staring at an empty error box.
[[/warn]]

[[tip]]
Always nest a helpful \`<a>\` download link inside \`<object>...</object>\` so visitors on restricted mobile browsers can still grab your PDF with one tap.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ওয়েবসাইটে কোনো PDF ফাইল এমবেড করার সময় ব্রাউজার সাপোর্ট না করলে বিকল্প ডাউনলোড লিংক দেখানোর জন্য <embed>-এর বদলে কোন ট্যাগ ব্যবহার করবা?',
        questionEn: 'Why is <object> preferred over <embed> when embedding a PDF file on a webpage?',
        explanationBn: '<object> ট্যাগের ভেতরে ফলব্যাক HTML বা ডাউনলোড লিংক রাখা যায়; <embed> খালি (void) ট্যাগ হওয়ায় কোনো ফলব্যাক দেখাতে পারে না।',
        explanationEn: '<object> supports nested fallback HTML (like a download link) inside </object>, whereas void <embed> tags offer no fallback.',
        options: [
          { textBn: '<object>, কারণ এর ভেতরে ফলব্যাক টেক্সট বা ডাউনলোড লিংক রাখা যায়', textEn: '<object>, because it supports nested fallback links or messages', isCorrect: true },
          { textBn: '<embed>, কারণ এতে অডিও অটোপ্লে হয়', textEn: '<embed>, because it auto-plays background audio', isCorrect: false },
          { textBn: '<applet>, কারণ এটি আধুনিক HTML5 ট্যাগ', textEn: '<applet>, because it is the newest HTML5 standard', isCorrect: false },
          { textBn: '<flash>, কারণ এটি সব মোবাইলে চলে', textEn: '<flash>, because every phone supports it natively', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'বর্তমানে ওয়েবসাইটে ভিডিও বা অ্যানিমেশন দেখানোর জন্য Adobe Flash বা Java Applet-এর বদলে কোন আধুনিক HTML5 ট্যাগগুলো ব্যবহার হয়?',
        questionEn: 'Which native HTML elements replaced legacy browser plug-ins like Flash for video and audio?',
        explanationBn: 'আধুনিক ওয়েবে কোনো প্লাগ-ইন ছাড়াই <video>, <audio>, <canvas> এবং <svg> দিয়ে সব মিডিয়া ও গ্রাফিক্স চালানো হয়।',
        explanationEn: 'Native <video>, <audio>, <canvas>, and <svg> completely replaced Flash and third-party browser plug-ins.',
        options: [
          { textBn: '<video>, <audio>, <canvas> এবং <svg>', textEn: '<video>, <audio>, <canvas>, and <svg>', isCorrect: true },
          { textBn: '<bgsound> এবং <marquee>', textEn: '<bgsound> and <marquee>', isCorrect: false },
          { textBn: '<activex> এবং <silverlight>', textEn: '<activex> and <silverlight>', isCorrect: false },
          { textBn: '<frameset> এবং <frame>', textEn: '<frameset> and <frame>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 52. HTML YouTube
  // ────────────────────────────────────────────────────────────
  {
    slug: 'youtube',
    groupKey: 'html-media',
    sortOrder: 52,
    titleBn: 'HTML-এ YouTube ভিডিও এমবেড করা',
    titleEn: 'HTML YouTube Videos',
    contentBn: `তুমি যদি নিজের সার্ভারে বড় বড় ভিডিও আপলোড না করে সরাসরি YouTube-এর ভিডিও ওয়েবসাইটে দেখাতে চাও, তবে সবচেয়ে দ্রুত আর ফ্রি সমাধান হলো **HTML \`<iframe>\` দিয়ে YouTube এমবেড করা**।

## watch লিংক বনাম embed লিংক (সবচেয়ে কমন ভুল!)

নতুন অনেকেই ব্রাউজারের ঠিকানা \`https://www.youtube.com/watch?v=VIDEO_ID\` কপি করে সরাসরি \`<iframe>\`-এ বসিয়ে দেন—আর তখন প্লেয়ার কাজ করে না! YouTube নিরাপত্তা নীতির কারণে শুধু **\`/embed/VIDEO_ID\`** লিংকই \`<iframe>\`-এ চলতে দেয়:

- **ভুল:** \`https://www.youtube.com/watch?v=dQw4w9WgXcQ\`
- **সঠিক:** \`https://www.youtube.com/embed/dQw4w9WgXcQ\`

## YouTube এমবেডের দরকারি URL প্যারামিটার

| প্যারামিটার | কাজ কী | উদাহরণ |
| --- | --- | --- |
| \`autoplay=1&mute=1\` | পেজ খুলতেই মিউট অবস্থায় অটো চলবে | \`?autoplay=1&mute=1\` |
| \`controls=0\` | নিচের Play/Progress কন্ট্রোল লুকাবে | \`?controls=0\` |
| \`loop=1&playlist=ID\` | ভিডিও শেষ হলে লুপ হয়ে চলতে থাকবে | \`?loop=1&playlist=ID\` |
| \`start=30\` | ৩০ সেকেন্ড থেকে ভিডিও শুরু হবে | \`?start=30\` |

## রেসপনসিভ YouTube \`<iframe>\` জেনারেটর (TryIt)

নিচের মিনি-টুলটি চালিয়ে অপশন টিক দিয়ে দেখো কীভাবে সঠিক \`/embed/\` লিংক ও রেসপনসিভ \`<iframe>\` কোড তৈরি হয়:

\`\`\`html
<div style="font-family: sans-serif; max-width: 360px;">
  <label style="display: block; margin-bottom: 6px;">
    <input type="checkbox" id="ytAuto" onchange="buildEmbed()"> অটোপ্লে + মিউট (<code>autoplay=1&amp;mute=1</code>)
  </label>
  <label style="display: block; margin-bottom: 6px;">
    <input type="checkbox" id="ytCtrl" checked onchange="buildEmbed()"> প্লেয়ার কন্ট্রোল দেখাও (<code>controls=1</code>)
  </label>
  <label style="display: block; margin-bottom: 10px;">
    <input type="checkbox" id="ytLoop" onchange="buildEmbed()"> লুপ চালু করো (<code>loop=1</code>)
  </label>

  <div style="padding: 10px; border: 1px solid #22C55E; border-radius: 8px; background: #052e16; color: #f8fafc;">
    <strong style="font-size: 12px; color: #4ADE80;">তৈরি হওয়া Embed URL:</strong>
    <p id="ytUrl" style="font-family: monospace; font-size: 12px; word-break: break-all; margin: 6px 0 0;"></p>
  </div>
</div>

<script>
  function buildEmbed() {
    const id = 'M7lc1UVf-VE';
    const params = [];
    if (document.getElementById('ytAuto').checked) params.push('autoplay=1', 'mute=1');
    params.push('controls=' + (document.getElementById('ytCtrl').checked ? '1' : '0'));
    if (document.getElementById('ytLoop').checked) params.push('loop=1', 'playlist=' + id);
    document.getElementById('ytUrl').textContent = 'https://www.youtube.com/embed/' + id + '?' + params.join('&');
  }
  buildEmbed();
</script>
\`\`\`

## মোবাইলে YouTube ভিডিও ভেঙে না যাওয়ার CSS কৌশল

\`width="560" height="315"\` হার্ডকোড করলে মোবাইল স্ক্রিনে ভিডিও ডানদিকে কেটে যায়! এর বদলে আধুনিক CSS-এ প্লেয়ারকে **\`aspect-ratio: 16 / 9; width: 100%;\`** দিয়ে বসাবে:

\`\`\`html
<div style="max-width: 560px; font-family: sans-serif;">
  <div style="position: relative; width: 100%; aspect-ratio: 16 / 9; border: 2px solid #22C55E; border-radius: 10px; overflow: hidden; background: #052e16; display: flex; align-items: center; justify-content: center; color: #4ADE80; text-align: center; padding: 12px;">
    <div>
      <strong>16:9 Responsive YouTube Box</strong><br>
      <small style="color: #cbd5e1;">&lt;iframe style="width:100%; height:100%;" src="https://www.youtube.com/embed/M7lc1UVf-VE" allowfullscreen&gt;</small>
    </div>
  </div>
</div>
\`\`\`

[[warn]]
**\`loop=1\` একা কাজ করে না!** YouTube-এ সিঙ্গেল ভিডিও লুপ করতে চাইলে \`loop=1\`-এর সাথে অবশ্যই **\`playlist=ওই_ভিডিওর_ID\`** দিতে হয় (যেমন \`?loop=1&playlist=M7lc1UVf-VE\`), নইলে ভিডিও শেষ হয়ে থেমে থাকবে!
[[/warn]]

[[tip]]
গোপনীয়তা বজায় রাখতে \`youtube.com\`-এর বদলে \`youtube-nocookie.com/embed/ID\` ব্যবহার করলে ইউজার প্লে বাটনে চাপ না দেওয়া পর্যন্ত YouTube অযথা ট্র্যাকিং কুকি সেট করে না, আর সাথে \`loading="lazy"\` দিলে পেজও দ্রুত লোড হয়!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Hosting raw video files burns server bandwidth fast. Embedding YouTube videos with an **HTML \`<iframe>\`** lets YouTube stream adaptive HD playback across every phone and desktop for free.

## Watch URL vs. Embed URL (the #1 copy-paste trap)

Pasting the normal address-bar URL (\`youtube.com/watch?v=...\`) straight into an \`<iframe>\` fails because YouTube blocks framing normal watch pages. Always swap in the **\`/embed/VIDEO_ID\`** endpoint:

- **Blocked in \`<iframe>\`:** \`https://www.youtube.com/watch?v=M7lc1UVf-VE\`
- **Works everywhere:** \`https://www.youtube.com/embed/M7lc1UVf-VE\`

## Handy YouTube URL parameters

| Parameter | Behavior | Example |
| --- | --- | --- |
| \`autoplay=1&mute=1\` | Auto-starts muted on load | \`?autoplay=1&mute=1\` |
| \`controls=0\` | Hides player control bar | \`?controls=0\` |
| \`loop=1&playlist=ID\` | Loops a single video endlessly | \`?loop=1&playlist=ID\` |
| \`start=45\` | Starts playback at 45 seconds | \`?start=45\` |

## Interactive YouTube Embed URL Builder (TryIt)

Toggle the player options below to see the exact query parameters needed for an error-free \`<iframe>\` embed:

\`\`\`html
<div style="font-family: sans-serif; max-width: 360px;">
  <label style="display: block; margin-bottom: 6px;">
    <input type="checkbox" id="ytAuto" onchange="buildEmbed()"> Autoplay + Mute (<code>autoplay=1&amp;mute=1</code>)
  </label>
  <label style="display: block; margin-bottom: 6px;">
    <input type="checkbox" id="ytCtrl" checked onchange="buildEmbed()"> Show Player Controls (<code>controls=1</code>)
  </label>
  <label style="display: block; margin-bottom: 10px;">
    <input type="checkbox" id="ytLoop" onchange="buildEmbed()"> Loop Video (<code>loop=1</code>)
  </label>

  <div style="padding: 10px; border: 1px solid #22C55E; border-radius: 8px; background: #052e16; color: #f8fafc;">
    <strong style="font-size: 12px; color: #4ADE80;">Generated Embed URL:</strong>
    <p id="ytUrl" style="font-family: monospace; font-size: 12px; word-break: break-all; margin: 6px 0 0;"></p>
  </div>
</div>

<script>
  function buildEmbed() {
    const id = 'M7lc1UVf-VE';
    const params = [];
    if (document.getElementById('ytAuto').checked) params.push('autoplay=1', 'mute=1');
    params.push('controls=' + (document.getElementById('ytCtrl').checked ? '1' : '0'));
    if (document.getElementById('ytLoop').checked) params.push('loop=1', 'playlist=' + id);
    document.getElementById('ytUrl').textContent = 'https://www.youtube.com/embed/' + id + '?' + params.join('&');
  }
  buildEmbed();
</script>
\`\`\`

## Keep embeds responsive on mobile

Fixed \`width="560" height="315"\` attributes overflow narrow phone screens. Wrap or style the frame with modern CSS \`aspect-ratio: 16 / 9\` and \`width: 100%\`:

\`\`\`html
<div style="max-width: 560px; font-family: sans-serif;">
  <div style="position: relative; width: 100%; aspect-ratio: 16 / 9; border: 2px solid #22C55E; border-radius: 10px; overflow: hidden; background: #052e16; display: flex; align-items: center; justify-content: center; color: #4ADE80; text-align: center; padding: 12px;">
    <div>
      <strong>16:9 Responsive YouTube Box</strong><br>
      <small style="color: #cbd5e1;">&lt;iframe style="width:100%; height:100%;" src="https://www.youtube.com/embed/M7lc1UVf-VE" allowfullscreen&gt;</small>
    </div>
  </div>
</div>
\`\`\`

[[warn]]
**\`loop=1\` does nothing on its own!** For a single YouTube embed to actually loop, YouTube requires adding **\`playlist=SAME_VIDEO_ID\`** alongside \`loop=1\` (e.g., \`?loop=1&playlist=M7lc1UVf-VE\`).
[[/warn]]

[[tip]]
Swap \`youtube.com/embed/\` for \`youtube-nocookie.com/embed/\` and add \`loading="lazy"\` on off-screen videos to protect user privacy and keep initial page load snappy.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্রাউজারের YouTube লিংক (youtube.com/watch?v=ABC123) সরাসরি <iframe>-এর src-এ দিলে ভিডিও না চলার মূল কারণ কী?',
        questionEn: 'Why does placing a regular youtube.com/watch?v=ABC123 URL inside an <iframe> src fail to load?',
        explanationBn: 'YouTube iframe-এ এমবেড করার জন্য অবশ্যই /embed/VIDEO_ID ফরম্যাটের লিংক ব্যবহার করতে হয়; সাধারণ watch?v= পেজ iframe ব্লক করে।',
        explanationEn: 'YouTube blocks normal watch URLs inside frames; embeds must use the /embed/VIDEO_ID path.',
        options: [
          { textBn: 'এমবেড করতে হলে youtube.com/embed/ABC123 ফরম্যাট ব্যবহার করতে হয়', textEn: 'Embeds must use the youtube.com/embed/ABC123 URL format', isCorrect: true },
          { textBn: 'YouTube শুধু <video> ট্যাগে চলে', textEn: 'YouTube only works inside the <video> tag', isCorrect: false },
          { textBn: '<iframe> দিয়ে কোনো বাইরের সাইট খোলা যায় না', textEn: '<iframe> cannot load external domains', isCorrect: false },
          { textBn: 'লিংকের শেষে .mp4 যোগ করতে হয়', textEn: 'You must append .mp4 to the link', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি এমবেডেড YouTube ভিডিও শেষ হওয়ার পর স্বয়ংক্রিয়ভাবে আবার শুরু করতে loop=1-এর সাথে কোন প্যারামিটার দেওয়া বাধ্যতামূলক?',
        questionEn: 'When looping a single embedded YouTube video with loop=1, which companion URL parameter is also required?',
        explanationBn: 'YouTube প্লেয়ারে loop=1 কাজ করাতে হলে একই ভিডিও আইডি দিয়ে playlist=VIDEO_ID যোগ করা বাধ্যতামূলক।',
        explanationEn: 'YouTube requires pairing loop=1 with playlist=VIDEO_ID for single-video looping to work.',
        options: [
          { textBn: 'playlist=VIDEO_ID', textEn: 'playlist=VIDEO_ID', isCorrect: true },
          { textBn: 'repeat=true', textEn: 'repeat=true', isCorrect: false },
          { textBn: 'controls=loop', textEn: 'controls=loop', isCorrect: false },
          { textBn: 'mute=loop', textEn: 'mute=loop', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 53. HTML Geolocation
  // ────────────────────────────────────────────────────────────
  {
    slug: 'geolocation',
    groupKey: 'html-apis',
    sortOrder: 53,
    titleBn: 'HTML জিওলোকেশন API (ব্যবহারকারীর অবস্থান জানা)',
    titleEn: 'HTML Geolocation API',
    contentBn: `ফুড ডেলিভারি অ্যাপ, রাইড শেয়ারিং কিংবা কাছের মসজিদ/রেস্টুরেন্ট খোঁজার সাইট—কীভাবে বুঝে ফেলে তুমি এখন ঢাকা না চট্টগ্রামের কোন জায়গায় আছো? এর পেছনে কাজ করে ব্রাউজারের বিল্ট-ইন **HTML Geolocation API (\`navigator.geolocation\`)**।

ইউজারের গোপনীয়তা রক্ষার জন্য ব্রাউজার কখনোই **অনুমতি (Permission) ছাড়া** অবস্থান দেয় না—আগে স্ক্রিনে *"Allow location?"* পপআপ দেখায়।

## Geolocation API-এর মূল ৩টি মেথড ও ডাটা

| কোড | কাজ কী |
| --- | --- |
| \`navigator.geolocation\` | ব্রাউজার লোকেশন API সাপোর্ট করে কি না চেক |
| \`getCurrentPosition(ok, err)\` | একবার বর্তমান অক্ষাংশ (Latitude) ও দ্রাঘিমাংশ (Longitude) আনা |
| \`watchPosition(ok, err)\` | ইউজার নড়াচড়া করলে লাইভ লোকেশন আপডেট পেতে থাকা (রাইড শেয়ারিংয়ের মতো) |
| \`pos.coords.latitude\` | উত্তর-দক্ষিণ অক্ষাংশ (যেমন ঢাকায় প্রায় \`23.8103\`) |
| \`pos.coords.longitude\` | পূর্ব-পশ্চিম দ্রাঘিমাংশ (যেমন ঢাকায় প্রায় \`90.4125\`) |

## লোকেশন চেক ও এরর হ্যান্ডলিং ডেমো (TryIt)

নিচের উদাহরণটি চালিয়ে বাটনে ক্লিক করো—অনুমতি দিলে আসল অক্ষাংশ-দ্রাঘিমাংশ দেখাবে, আর প্রিভিউ স্যান্ডবক্সে ব্লক থাকলে পরিষ্কার এরর কারণ জানাবে:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <button
    onclick="findMe()"
    style="background: #22C55E; color: #050806; border: none; padding: 9px 16px; border-radius: 8px; font-weight: bold; cursor: pointer;"
  >
    📍 আমার অবস্থান দেখাও
  </button>

  <div id="geoOut" style="margin-top: 10px; padding: 10px; border: 1px solid #22C55E; border-radius: 8px; font-size: 14px;">
    বাটনে ক্লিক করে লোকেশন পরীক্ষা করো।
  </div>
</div>

<script>
  function findMe() {
    const out = document.getElementById('geoOut');
    if (!navigator.geolocation) {
      out.textContent = 'তোমার ব্রাউজার Geolocation সাপোর্ট করে না।';
      return;
    }
    out.textContent = 'অবস্থান খোঁজা হচ্ছে...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(4);
        const lon = pos.coords.longitude.toFixed(4);
        out.innerHTML = '<strong>পাওয়া গেছে!</strong><br>Latitude: ' + lat + '<br>Longitude: ' + lon + '<br>Accuracy: ±' + Math.round(pos.coords.accuracy) + 'm';
      },
      (err) => {
        const reasons = {
          1: 'ইউজার লোকেশন অনুমতি দেয়নি (Permission Denied)।',
          2: 'লোকেশন সিগন্যাল পাওয়া যায়নি।',
          3: 'সময় শেষ হয়ে গেছে (Timeout)।'
        };
        out.textContent = 'ℹ️ ' + (reasons[err.code] || err.message);
      },
      { timeout: 6000 }
    );
  }
</script>
\`\`\`

[[warn]]
**কেন \`http://\` সাইটে Geolocation কাজ করে না?** নিরাপত্তার কারণে ব্রাউজার শুধু **HTTPS** (তালা চিহ্নযুক্ত নিরাপদ সাইট) বা ডেভেলপমেন্টের **\`localhost\`**-এ Geolocation চালাতে দেয়। সাধারণ \`http://\` ডোমেইনে কোড সাথে সাথে ব্লক হয়ে যাবে!
[[/warn]]

[[tip]]
পেজ খুলতেই \`getCurrentPosition()\` কল কোরো না—প্রথমে একটা **"আমার কাছের শাখা খুঁজুন"** বাটনে ক্লিক করার পর কল করলে ইউজার অনুমতি দেওয়ার সম্ভাবনা অনেক বেড়ে যায়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever clicked "Find stores near me" or watched a delivery tracker pinpoint your block? That comes straight from the browser's built-in **HTML Geolocation API (\`navigator.geolocation\`)**.

Because physical location is sensitive data, browsers **never** share coordinates silently—visitors always see an explicit permission prompt first.

## Core Geolocation methods & properties

| API piece | Purpose |
| --- | --- |
| \`'geolocation' in navigator\` | Feature-detect browser support safely |
| \`getCurrentPosition(ok, err)\` | Fetches latitude/longitude one time |
| \`watchPosition(ok, err)\` | Streams continuous updates while the user moves |
| \`pos.coords.latitude\` | Geographic latitude decimal degrees |
| \`pos.coords.longitude\` | Geographic longitude decimal degrees |

## Request location & handle denials cleanly (TryIt)

Click the button below—if permitted it prints live coordinates and accuracy; if blocked inside an embedded sandbox, notice how cleanly the error callback explains why:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <button
    onclick="findMe()"
    style="background: #22C55E; color: #050806; border: none; padding: 9px 16px; border-radius: 8px; font-weight: bold; cursor: pointer;"
  >
    📍 Get My Location
  </button>

  <div id="geoOut" style="margin-top: 10px; padding: 10px; border: 1px solid #22C55E; border-radius: 8px; font-size: 14px;">
    Click the button to query coordinates.
  </div>
</div>

<script>
  function findMe() {
    const out = document.getElementById('geoOut');
    if (!navigator.geolocation) {
      out.textContent = 'Geolocation is unsupported in this browser.';
      return;
    }
    out.textContent = 'Requesting location...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(4);
        const lon = pos.coords.longitude.toFixed(4);
        out.innerHTML = '<strong>Located!</strong><br>Latitude: ' + lat + '<br>Longitude: ' + lon + '<br>Accuracy: ±' + Math.round(pos.coords.accuracy) + 'm';
      },
      (err) => {
        const reasons = {
          1: 'Permission denied by user or iframe sandbox.',
          2: 'Location signal unavailable.',
          3: 'Location lookup timed out.'
        };
        out.textContent = 'ℹ️ ' + (reasons[err.code] || err.message);
      },
      { timeout: 6000 }
    );
  }
</script>
\`\`\`

[[warn]]
**HTTPS is mandatory!** Modern browsers refuse to run \`navigator.geolocation\` on insecure \`http://\` websites—it only operates inside secure **\`https://\`** origins (plus \`localhost\` during local development).
[[/warn]]

[[tip]]
Wait for an explicit user click (like a "Use My Location" button) instead of triggering the location popup on page load—users are far more likely to grant permission when they understand why!
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিরাপত্তার কারণে ব্রাউজার কোন ধরনের সংযোগ ছাড়া Geolocation API চালাতে দেয় না?',
        questionEn: 'For privacy and security reasons, which protocol requirement applies to the HTML Geolocation API?',
        explanationBn: 'আধুনিক ব্রাউজার শুধু HTTPS নিরাপদ প্রোটোকল (এবং ডেভেলপমেন্টের সময় localhost)-এ Geolocation API চালানোর অনুমতি দেয়।',
        explanationEn: 'Geolocation only works in secure contexts—meaning HTTPS websites (or localhost during local testing).',
        options: [
          { textBn: 'HTTPS (বা ডেভেলপমেন্টে localhost) ছাড়া কাজ করে না', textEn: 'It requires HTTPS (or localhost for local development)', isCorrect: true },
          { textBn: 'শুধু FTP সার্ভারে কাজ করে', textEn: 'It only works over FTP servers', isCorrect: false },
          { textBn: 'অবশ্যই ডাউনলোড করা প্লাগ-ইন লাগে', textEn: 'It requires installing a browser plug-in', isCorrect: false },
          { textBn: 'শুধু ডার্ক মোডে কাজ করে', textEn: 'It only runs when Dark Mode is enabled', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'রাইড-শেয়ারিং বা লাইভ নেভিগেশনের মতো ইউজার চলার সাথে সাথে অবস্থান আপডেট পেতে getCurrentPosition-এর বদলে কোন মেথড ব্যবহার করবা?',
        questionEn: 'Which Geolocation method streams continuous location updates as the user moves, instead of reading coordinates once?',
        explanationBn: 'getCurrentPosition() শুধু একবার মান আনে, আর watchPosition() ইউজারের অবস্থান বদলানোর সাথে সাথে কলব্যাক ফায়ার করে।',
        explanationEn: 'watchPosition() registers a handler that triggers automatically whenever the device location updates.',
        options: [
          { textBn: 'navigator.geolocation.watchPosition()', textEn: 'navigator.geolocation.watchPosition()', isCorrect: true },
          { textBn: 'navigator.geolocation.loopPosition()', textEn: 'navigator.geolocation.loopPosition()', isCorrect: false },
          { textBn: 'navigator.geolocation.trackAlways()', textEn: 'navigator.geolocation.trackAlways()', isCorrect: false },
          { textBn: 'navigator.geolocation.streamGPS()', textEn: 'navigator.geolocation.streamGPS()', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 54. HTML Drag and Drop
  // ────────────────────────────────────────────────────────────
  {
    slug: 'drag-and-drop',
    groupKey: 'html-apis',
    sortOrder: 54,
    titleBn: 'HTML ড্র্যাগ অ্যান্ড ড্রপ (Drag & Drop API)',
    titleEn: 'HTML Drag and Drop',
    contentBn: `Trello বোর্ডে টাস্ক কার্ড টেনে এনে "Done" কলামে ছাড়া, কিংবা ফোল্ডার থেকে ফাইল টেনে আপলোড বক্সে ফেলা—এই চমৎকার ইন্টারঅ্যাকশন তৈরি হয় **HTML Drag and Drop API** দিয়ে, কোনো ভারী লাইব্রেরি ছাড়াই!

## Drag & Drop কাজ করার ৪টি ধাপ

1. **\`draggable="true"\`:** যে এলিমেন্টকে টেনে সরাতে চাও তাতে এই অ্যাট্রিবিউট দাও।
2. **\`ondragstart\`:** টানা শুরু হলে \`ev.dataTransfer.setData("text", ev.target.id)\` দিয়ে এলিমেন্টের ID সেভ করো।
3. **\`ondragover\`:** ড্রপ জোনের ওপর নিয়ে এলে **\`ev.preventDefault()\`** কল করো—**এটা ছাড়া ব্রাউজার ড্রপ করতেই দেবে না!**
4. **\`ondrop\`:** ছেড়ে দিলে \`ev.dataTransfer.getData("text")\` দিয়ে ID নিয়ে \`appendChild()\` করে নতুন জায়গায় বসাও।

## ২-বক্স ড্র্যাগ অ্যান্ড ড্রপ বোর্ড (TryIt)

নিচের সবুজ ব্যাজ কার্ডটি মাউস দিয়ে ধরে **"Done"** বক্সে টেনে এনে ছেড়ে দাও (বা ফিরিয়ে আনো):

\`\`\`html
<div style="font-family: sans-serif; display: flex; gap: 12px; max-width: 360px;">
  <div
    id="todoBox"
    ondragover="allowDrop(event)"
    ondrop="dropCard(event)"
    style="flex: 1; min-height: 110px; padding: 10px; border: 2px dashed #64748b; border-radius: 10px;"
  >
    <strong style="display: block; font-size: 13px; margin-bottom: 8px;">📌 To Do</strong>
    <div
      id="taskCard"
      draggable="true"
      ondragstart="dragCard(event)"
      style="padding: 8px 10px; border-radius: 6px; background: #22C55E; color: #050806; font-weight: bold; font-size: 13px; cursor: grab;"
    >
      HTML শেখা ✔
    </div>
  </div>

  <div
    id="doneBox"
    ondragover="allowDrop(event)"
    ondrop="dropCard(event)"
    style="flex: 1; min-height: 110px; padding: 10px; border: 2px dashed #22C55E; border-radius: 10px;"
  >
    <strong style="display: block; font-size: 13px; margin-bottom: 8px; color: #22C55E;">🚀 Done</strong>
  </div>
</div>

<script>
  function dragCard(ev) {
    ev.dataTransfer.setData('text/plain', ev.target.id);
  }
  function allowDrop(ev) {
    ev.preventDefault(); // এই লাইন না থাকলে drop কাজই করবে না!
  }
  function dropCard(ev) {
    ev.preventDefault();
    const id = ev.dataTransfer.getData('text/plain');
    const card = document.getElementById(id);
    if (card) ev.currentTarget.appendChild(card);
  }
</script>
\`\`\`

[[warn]]
**সবচেয়ে বড় বিগিনার ভুল: \`ondragover\`-এ \`event.preventDefault()\` ভুলে যাওয়া!** ডিফল্টভাবে ব্রাউজার কোনো HTML বক্সের ওপর অন্য এলিমেন্ট ড্রপ করার অনুমতি দেয় না। তাই \`ondragover\`-এ \`event.preventDefault()\` না লিখলে তোমার \`ondrop\` ফাংশন জীবনেও রান হবে না!
[[/warn]]

[[tip]]
খেয়াল রাখবে: \`ondrop\`-এ \`ev.target\` ব্যবহার না করে **\`ev.currentTarget\`** ব্যবহার করলে কার্ডটি দুর্ঘটনাবশত বক্সের ভেতরের কোনো টাইটেল টেক্সটের ভেতর ঢুকে পড়বে না—সবসময় মূল বক্সেই বসবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever dragged a Kanban card from "To Do" into "Done" or tossed a file straight onto an upload box? Browsers support that natively with the **HTML Drag and Drop API**—no external library needed.

## The 4 steps of native Drag & Drop

1. Add **\`draggable="true"\`** onto the element you want users to grab.
2. Inside **\`ondragstart\`**, store its ID via \`ev.dataTransfer.setData('text/plain', ev.target.id)\`.
3. Inside the target drop zone's **\`ondragover\`**, call **\`ev.preventDefault()\`** to unlock dropping.
4. Inside **\`ondrop\`**, read the ID with \`ev.dataTransfer.getData('text/plain')\` and move the element with \`appendChild()\`.

## Drag the task card into "Done" (TryIt)

Grab the green card in **To Do** below and drop it straight into the **Done** zone (or drag it right back):

\`\`\`html
<div style="font-family: sans-serif; display: flex; gap: 12px; max-width: 360px;">
  <div
    id="todoBox"
    ondragover="allowDrop(event)"
    ondrop="dropCard(event)"
    style="flex: 1; min-height: 110px; padding: 10px; border: 2px dashed #64748b; border-radius: 10px;"
  >
    <strong style="display: block; font-size: 13px; margin-bottom: 8px;">📌 To Do</strong>
    <div
      id="taskCard"
      draggable="true"
      ondragstart="dragCard(event)"
      style="padding: 8px 10px; border-radius: 6px; background: #22C55E; color: #050806; font-weight: bold; font-size: 13px; cursor: grab;"
    >
      Ship HTML5!
    </div>
  </div>

  <div
    id="doneBox"
    ondragover="allowDrop(event)"
    ondrop="dropCard(event)"
    style="flex: 1; min-height: 110px; padding: 10px; border: 2px dashed #22C55E; border-radius: 10px;"
  >
    <strong style="display: block; font-size: 13px; margin-bottom: 8px; color: #22C55E;">🚀 Done</strong>
  </div>
</div>

<script>
  function dragCard(ev) {
    ev.dataTransfer.setData('text/plain', ev.target.id);
  }
  function allowDrop(ev) {
    ev.preventDefault(); // Mandatory so dropping is permitted!
  }
  function dropCard(ev) {
    ev.preventDefault();
    const id = ev.dataTransfer.getData('text/plain');
    const card = document.getElementById(id);
    if (card) ev.currentTarget.appendChild(card);
  }
</script>
\`\`\`

[[warn]]
**Forgot \`event.preventDefault()\` in \`ondragover\`?** By default, browsers block dropping elements onto other elements. Omit \`ev.preventDefault()\` inside \`ondragover\` and your \`ondrop\` handler will never fire!
[[/warn]]

[[tip]]
Native HTML5 Drag and Drop works great with mouse events on desktop, but mobile touch browsers vary—for mobile Kanban apps, combine pointer/touch events or pair with keyboard accessibility buttons!
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ড্রপ জোন বক্সের ওপর কার্ড ধরে এনে ছেড়ে দেওয়ার পরও ondrop ইভেন্ট কাজ না করার সবচেয়ে সাধারণ কারণ কী?',
        questionEn: 'What is the #1 reason an ondrop handler fails to trigger even when draggable="true" and ondragstart are properly configured?',
        explanationBn: 'ব্রাউজার ডিফল্টভাবে ড্রপ ব্লক করে রাখে; তাই ড্রপ জোনের ondragover ইভেন্টে অবশ্যই event.preventDefault() কল করতে হয়।',
        explanationEn: 'Browsers disallow drops by default unless you explicitly call event.preventDefault() inside the drop target ondragover listener.',
        options: [
          { textBn: 'ondragover ইভেন্টে event.preventDefault() কল করা হয়নি', textEn: 'event.preventDefault() was omitted inside ondragover', isCorrect: true },
          { textBn: 'এলিমেন্টে class="drop" দেওয়া হয়নি', textEn: 'Missing class="drop" on the container', isCorrect: false },
          { textBn: 'CSS-এ position: fixed দেওয়া হয়নি', textEn: 'Missing CSS position: fixed', isCorrect: false },
          { textBn: 'ondragstart-এ alert কল করা হয়নি', textEn: 'Forgot to call alert() in ondragstart', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন HTML অ্যাট্রিবিউট ছাড়া একটি সাধারণ <div> বা কার্ডকে মাউস দিয়ে টেনে নেওয়া (drag করা) যায় না?',
        questionEn: 'Which HTML attribute enables a regular <div> or card to be dragged by the user?',
        explanationBn: 'সাধারণ ছবি ও লিংক ছাড়া যেকোনো এলিমেন্টকে টানার উপযোগী করতে draggable="true" বসাতে হয়।',
        explanationEn: 'Adding draggable="true" makes any element draggable by the user.',
        options: [
          { textBn: 'draggable="true"', textEn: 'draggable="true"', isCorrect: true },
          { textBn: 'movable="yes"', textEn: 'movable="yes"', isCorrect: false },
          { textBn: 'drag="enable"', textEn: 'drag="enable"', isCorrect: false },
          { textBn: 'dropzone="true"', textEn: 'dropzone="true"', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 55. HTML Web Storage
  // ────────────────────────────────────────────────────────────
  {
    slug: 'web-storage',
    groupKey: 'html-apis',
    sortOrder: 55,
    titleBn: 'HTML ওয়েব স্টোরেজ (LocalStorage বনাম SessionStorage)',
    titleEn: 'HTML Web Storage API',
    contentBn: `তুমি ডার্ক মোড চালু করলে কিংবা কার্টে ৩টি বই যোগ করলে—পেজ রিফ্রেশ দেওয়ার পরও ওয়েবসাইট কীভাবে সেটা মনে রাখে? কোনো ডাটাবেজ ছাড়াই ইউজারের নিজের ব্রাউজারে তথ্য সেভ করে রাখার জাদু হলো **HTML Web Storage API (\`localStorage\` ও \`sessionStorage\`)**।

আগে এই কাজের জন্য ছোট্ট **Cookie** ব্যবহার করা হতো (মাত্র ৪KB জায়গা, আর প্রতি সার্ভার রিকোয়েস্টে বারবার যেত)। এখন Web Storage দেয় **৫MB+ ফ্রি স্টোরেজ** আর পেজকে রাখে সুপার ফাস্ট!

## \`localStorage\` বনাম \`sessionStorage\`

| বৈশিষ্ট্য | \`localStorage\` | \`sessionStorage\` |
| --- | --- | --- |
| **কতদিন থাকে?** | ব্রাউজার বা ট্যাব বন্ধ করলেও **থেকে যায়** (নিজে মুছলে তবেই যায়) | ট্যাব বা ব্রাউজার **বন্ধ করলেই মুছে যায়** |
| **কাজে আসে** | থিম (Dark/Light), ভাষা, খসড়া নোট, শপিং কার্ট | ফর্মের অস্থায়ী ধাপ, একবারের ট্যাব-ভিত্তিক অবস্থা |
| **জায়গা** | ~৫ মেগাবাইট (প্রায় প্রতিটি ওয়েবসাইটে) | ~৫ মেগাবাইট |

## ৪টি দরকারি মেথড

- **\`localStorage.setItem('theme', 'dark')\`** — ডাটা সেভ করা
- **\`localStorage.getItem('theme')\`** — সেভ করা ডাটা পড়া
- **\`localStorage.removeItem('theme')\`** — নির্দিষ্ট একটি কী মুছে ফেলা
- **\`localStorage.clear()\`** — ওই সাইটের সব স্টোরেজ খালি করা

## লাইভ নোট সেভার ও থিম মেমোরি (TryIt)

নিচের বক্সে তোমার নাম বা পছন্দের নোট লিখে **"সেভ করো"** চাপো—এটি ব্রাউজারের স্টোরেজে সংরক্ষিত হবে:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <label for="noteInput" style="font-weight: bold;">তোমার নাম বা নোট সেভ করো:</label><br>
  <input
    id="noteInput"
    type="text"
    placeholder="যেমন: Rahim - HTML Day 55"
    style="width: 100%; padding: 8px; margin: 6px 0 10px; border-radius: 6px; border: 1px solid #22C55E;"
  >

  <div style="display: flex; gap: 8px;">
    <button onclick="saveNote()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      সেভ করো
    </button>
    <button onclick="clearNote()" style="background: transparent; color: #ef4444; border: 1px solid #ef4444; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      মুছে ফেলো
    </button>
  </div>

  <p id="savedView" style="margin-top: 10px; color: #22C55E; font-weight: bold;"></p>
</div>

<script>
  const KEY = 'devschool_demo_note';
  const view = document.getElementById('savedView');
  const inp = document.getElementById('noteInput');

  function showSaved(val) {
    view.textContent = val ? 'সেভ করা মান: ' + val : 'এখনো কিছু সেভ করা হয়নি।';
  }

  try {
    const existing = localStorage.getItem(KEY);
    if (existing) inp.value = existing;
    showSaved(existing);
  } catch (e) {
    view.textContent = 'স্যান্ডবক্সে স্টোরেজ সীমিত, তবে কোড সঠিক!';
  }

  function saveNote() {
    try {
      localStorage.setItem(KEY, inp.value);
      showSaved(inp.value);
    } catch (e) {
      showSaved(inp.value + ' (in-memory fallback)');
    }
  }

  function clearNote() {
    inp.value = '';
    try { localStorage.removeItem(KEY); } catch (e) {}
    showSaved('');
  }
</script>
\`\`\`

[[warn]]
**গোপন পাসওয়ার্ড বা ব্যাংক কার্ড কখনোই \`localStorage\`-এ রাখবে না!** তোমার পেজে থাকা যেকোনো JavaScript কোড (এমনকি থার্ড-পার্টি স্ক্রিপ্ট বা XSS আক্রমণ) \`localStorage\` সরাসরি পড়তে পারে। ইউজার লগইন টোকেনের জন্য সবসময় সার্ভারের **\`HttpOnly\` Cookie** নিরাপদ।
[[/warn]]

[[tip]]
Web Storage শুধু টেক্সট (**String**) সেভ করে। তাই কোনো JavaScript Object বা Array সেভ করতে হলে আগে **\`JSON.stringify(obj)\`** এবং পড়ার সময় **\`JSON.parse(str)\`** ব্যবহার করতে ভুলো না!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever switched a site to Dark Mode or added items to a cart, hit refresh, and noticed the page remembered your choices without even logging in? That client-side persistence is powered by the **HTML Web Storage API** (\`localStorage\` and \`sessionStorage\`).

Unlike tiny 4KB cookies—which get attached onto every network request automatically—Web Storage gives each origin **~5MB of fast, local browser storage** that stays strictly in the browser.

## \`localStorage\` vs. \`sessionStorage\`

| Feature | \`localStorage\` | \`sessionStorage\` |
| --- | --- | --- |
| **Lifespan** | Persists even after closing the browser/PC | Cleared as soon as that browser tab closes |
| **Common uses** | Dark Mode preference, draft notes, language setting | Multi-step form state inside one tab |
| **Capacity** | ~5MB per origin | ~5MB per origin |

## The 4 essential storage methods

- \`localStorage.setItem('theme', 'dark')\` — save a key/value string
- \`localStorage.getItem('theme')\` — read it back later
- \`localStorage.removeItem('theme')\` — delete one key
- \`localStorage.clear()\` — wipe everything for this site

## Save & clear browser notes live (TryIt)

Type a quick memo below and hit **Save Note**—it stores your string via \`localStorage.setItem()\` (wrapped safely in \`try/catch\` for sandbox compatibility):

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px;">
  <label for="noteInput" style="font-weight: bold;">Save a persistent note:</label><br>
  <input
    id="noteInput"
    type="text"
    placeholder="e.g. Finish Batch 11 today"
    style="width: 100%; padding: 8px; margin: 6px 0 10px; border-radius: 6px; border: 1px solid #22C55E;"
  >

  <div style="display: flex; gap: 8px;">
    <button onclick="saveNote()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      Save Note
    </button>
    <button onclick="clearNote()" style="background: transparent; color: #ef4444; border: 1px solid #ef4444; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      Clear
    </button>
  </div>

  <p id="savedView" style="margin-top: 10px; color: #22C55E; font-weight: bold;"></p>
</div>

<script>
  const KEY = 'devschool_demo_note';
  const view = document.getElementById('savedView');
  const inp = document.getElementById('noteInput');

  function showSaved(val) {
    view.textContent = val ? 'Stored value: ' + val : 'Nothing stored yet.';
  }

  try {
    const existing = localStorage.getItem(KEY);
    if (existing) inp.value = existing;
    showSaved(existing);
  } catch (e) {
    view.textContent = 'Storage restricted inside sandbox preview.';
  }

  function saveNote() {
    try {
      localStorage.setItem(KEY, inp.value);
      showSaved(inp.value);
    } catch (e) {
      showSaved(inp.value + ' (in-memory fallback)');
    }
  }

  function clearNote() {
    inp.value = '';
    try { localStorage.removeItem(KEY); } catch (e) {}
    showSaved('');
  }
</script>
\`\`\`

[[warn]]
**Never store passwords, API secrets, or sensitive session tokens in \`localStorage\`!** Any JavaScript running on the page (including malicious XSS payloads) can read \`localStorage\` freely. Keep real auth tokens inside server-set **\`HttpOnly\` cookies**.
[[/warn]]

[[tip]]
Web Storage only stores **strings**! If you want to save an object or shopping-cart array, convert it with **\`JSON.stringify(data)\`** on write and restore it with **\`JSON.parse(raw)\`** on read.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্রাউজার ট্যাব বন্ধ করার সাথে সাথেই অস্থায়ী ডাটা স্বয়ংক্রিয়ভাবে মুছে যাক—এমন চাইলে localStorage-এর বদলে কোনটি ব্যবহার করবা?',
        questionEn: 'Which Web Storage object automatically deletes saved data as soon as the user closes that browser tab?',
        explanationBn: 'sessionStorage শুধু বর্তমান ট্যাবের সেশন চলাকালীন ডাটা ধরে রাখে; ট্যাব বন্ধ করলে তা মুছে যায়, কিন্তু localStorage থেকে যায়।',
        explanationEn: 'sessionStorage scopes data strictly to the lifetime of the current browser tab and clears it on close.',
        options: [
          { textBn: 'sessionStorage', textEn: 'sessionStorage', isCorrect: true },
          { textBn: 'localStorage', textEn: 'localStorage', isCorrect: false },
          { textBn: 'cookieStorage', textEn: 'cookieStorage', isCorrect: false },
          { textBn: 'cacheStorage', textEn: 'cacheStorage', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'localStorage-এ একটি JavaScript অবজেক্ট বা কার্টের অ্যারে (যেমন ["Book", "Pen"]) ঠিকমতো সেভ করে আবার ফিরে পেতে কোন পদ্ধতি ব্যবহার করতে হয়?',
        questionEn: 'Since Web Storage only stores plain strings, how should you save and restore a JavaScript object or array in localStorage?',
        explanationBn: 'সেভ করার সময় JSON.stringify() দিয়ে স্ট্রিং বানাতে হয়, আর পড়ার সময় JSON.parse() দিয়ে আবার আসল অবজেক্ট বা অ্যারে বানাতে হয়।',
        explanationEn: 'Serialize with JSON.stringify() before calling setItem(), and deserialize with JSON.parse() after calling getItem().',
        options: [
          { textBn: 'সেভ করার সময় JSON.stringify() এবং পড়ার সময় JSON.parse()', textEn: 'JSON.stringify() when saving and JSON.parse() when reading', isCorrect: true },
          { textBn: 'সরাসরি saveObject() মেথড দিয়ে', textEn: 'By calling localStorage.saveObject()', isCorrect: false },
          { textBn: 'Array.toString() ছাড়া কিছু লাগে না, সব অটো অবজেক্ট থাকে', textEn: 'Nothing needed—localStorage preserves objects natively', isCorrect: false },
          { textBn: 'HTML <data> ট্যাগে কনভার্ট করে', textEn: 'By wrapping in <data> tags', isCorrect: false },
        ],
      },
    ],
  },
]
