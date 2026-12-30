import type { HtmlPracticeDef } from './types'

/**
 * Practice Exercises & Code Challenges for Batches 8–12 nested chapters:
 * Batch 8: emojis, charsets, url-encode, vs-xhtml, forms
 */
export const PRACTICE_B8_12: Record<string, HtmlPracticeDef> = {
  emojis: {
    shortTitleBn: 'ইমোজি (Emojis)',
    shortTitleEn: 'Emojis',
    exercise: {
      promptBn: `নিচের কার্ডে ইমোজির বদলে ??? লেখা রয়েছে। রকেট 🚀 (\`&#128640;\`) ও ট্রফি 🏆 (\`&#127942;\`) সংখ্যা-কোড বসিয়ে এবং \`font-size: 40px\` দিয়ে আইকন দুটি বড় করে দেখাও।`,
      promptEn: `Replace the \`???\` placeholders with HTML numeric emoji entities for a rocket (\`&#128640;\`) and trophy (\`&#127942;\`), and scale them up to \`40px\`.`,
      starterCode: `<div style="font-family: sans-serif; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;">
  <!-- ??? সরিয়ে &#128640; ও &#127942; বসাও এবং font-size: 40px দাও -->
  <p style="font-size: 16px; margin: 0 0 8px;">??? ???</p>
  <p style="margin: 0;">মিশন শুরু ও জয় কমপ্লিট!</p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;">
  <p style="font-size: 40px; margin: 0 0 8px;">&#128640; &#127942;</p>
  <p style="margin: 0;">মিশন শুরু ও জয় কমপ্লিট!</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`&#128512;` আর `&#x1F600;` — ব্রাউজারে এই দুটোর ভেতর কোনটি আলাদা কিছু দেখায়?',
          questionEn: 'How do decimal &#128512; and hex &#x1F600; render differently in a modern browser?',
          explanationBn: 'দুটোই একই 😀 (Grinning Face) ইমোজির কোড—একটি decimal সংখ্যা, আরেকটি hexadecimal (x দিয়ে শুরু)। ব্রাউজারে দুটো হুবহু একই দেখায়।',
          explanationEn: 'They represent the exact same Unicode code point—decimal 128512 equals hex 1F600—so they render identically.',
          options: [
            { textBn: 'আলাদা নয়, দুটোই হুবহু একই 😀 ইমোজি দেখায়', textEn: 'They render the exact same 😀 emoji', isCorrect: true },
            { textBn: 'প্রথমটি রঙিন আর দ্বিতীয়টি সাদা-কালো দেখায়', textEn: 'Decimal renders color, hex renders monochrome', isCorrect: false },
            { textBn: 'শুধু মোবাইল ব্রাউজারে হেক্স কোড কাজ করে', textEn: 'Hex entities only work on mobile browsers', isCorrect: false },
            { textBn: '&#x1F600; ব্রাউজারে কাজ করে না', textEn: 'Hexadecimal entities are unsupported in HTML5', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোনো ওয়েবসাইটের লোগো বা প্রাইমারি অ্যাকশন বাটনে সব ডিভাইসে হুবহু এক চেহারার আইকন চাইলে ইমোজি ব্যবহার না করে কী ব্যবহার করা ভালো?',
          questionEn: 'When pixel-identical icons across iOS, Android, and Windows matter for UI buttons, what should you use instead of emojis?',
          explanationBn: 'প্রতিটি OS নিজস্ব স্টাইলে ইমোজি আঁকে, তাই UI আইকনের জন্য inline SVG ব্যবহার করলে সব ডিভাইসে একই লুক পাওয়া যায়।',
          explanationEn: 'Emoji artwork varies by operating system, so inline SVG ensures consistent crisp UI icons everywhere.',
          options: [
            { textBn: 'Inline SVG আইকন', textEn: 'Inline SVG icons', isCorrect: true },
            { textBn: 'বড় <pre> টেক্সট আর্ট', textEn: 'ASCII art inside <pre>', isCorrect: false },
            { textBn: '<marquee> ট্যাগ', textEn: '<marquee> tags', isCorrect: false },
            { textBn: 'পাসওয়ার্ড ইনপুট ফিল্ড', textEn: 'Password input controls', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **লার্নিং মাইলস্টোন কার্ড** বানাও যেখানে ৩টি অর্জিত ব্যাজ বড় ইমোজি দিয়ে ও প্রতিটির নিচে ছোট টাইটেল থাকবে।`,
      briefEn: `Build a **Milestone Achievement Strip** showing 3 scaled emoji badges side-by-side with clear labels underneath.`,
      tasksBn: [
        'বড় সাইজের (`font-size: 38px`) তিনটি ইমোজি কোড (`&#...;` বা `&#x...;`) ব্যবহার করো।',
        'পাশাপাশি বসাতে Flexbox কন্টেইনার ব্যবহার করো।',
        'নিচে প্রতিটি ব্যাজের জন্য সংক্ষিপ্ত লেবেল যোগ করো।',
      ],
      tasksEn: [
        'Display 3 oversized emojis (`font-size: 38px`) using decimal or hex HTML entities.',
        'Arrange the three badges side-by-side with Flexbox.',
        'Add a short caption under each badge.',
      ],
      starterCode: `<div style="font-family: sans-serif; display: flex; gap: 12px;">
  <!-- ৩টি ব্যাজ কার্ড তৈরি করো -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; display: flex; gap: 12px; flex-wrap: wrap;">
  <div style="flex: 1; min-width: 90px; text-align: center; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
    <div style="font-size: 38px;">&#128293;</div>
    <strong>৭ দিনের স্ট্রিক</strong>
  </div>
  <div style="flex: 1; min-width: 90px; text-align: center; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
    <div style="font-size: 38px;">&#x1F4BB;</div>
    <strong>প্রথম প্রজেক্ট</strong>
  </div>
  <div style="flex: 1; min-width: 90px; text-align: center; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
    <div style="font-size: 38px;">&#127942;</div>
    <strong>কুইজ চ্যাম্প</strong>
  </div>
</div>`,
      hintBn: 'ইমোজির div-এ font-size বড় করলেই তা ঝকঝকে বড় হয়ে যাবে, আলাদা img লাগবে না।',
      hintEn: 'Apply font-size directly on the container holding the numeric emoji entity.',
    },
  },

  charsets: {
    shortTitleBn: 'ক্যারেক্টার সেট',
    shortTitleEn: 'Charsets',
    exercise: {
      promptBn: `নিচের সম্পূর্ণ HTML পেজটিতে \`<meta charset="UTF-8">\` বাদ পড়েছে—\`<head>\`-এর একদম উপরে সঠিক মেটা ট্যাগ যোগ করো এবং বাংলা ও টাকার চিহ্ন \`৳\` প্রিন্ট করো।`,
      promptEn: `Add the missing \`<meta charset="UTF-8">\` declaration at the very top of \`<head>\` and print multi-script text cleanly.`,
      starterCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <!-- এখানে সবার উপরে charset মেটা ট্যাগ যোগ করো -->
  <title>বহুভাষিক পেজ</title>
</head>
<body style="font-family: sans-serif;">
  <h3>ভাষা ও মুদ্রার পরীক্ষা</h3>
  <p>স্বাগতম! মোট বিল: ___ ৫৫০</p>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>বহুভাষিক পেজ</title>
</head>
<body style="font-family: sans-serif;">
  <h3>ভাষা ও মুদ্রার পরীক্ষা</h3>
  <p>স্বাগতম! মোট বিল: ৳ ৫৫০ (English / বাংলা / 日本語)</p>
</body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML ফাইলে `<meta charset="UTF-8">` দেওয়ার পরও বাংলা লেখা ভেঙে হিজিবিজি (mojibake) দেখালে সবচেয়ে সম্ভাব্য কারণ কী?',
          questionEn: 'If your page still displays garbled text even with <meta charset="UTF-8">, what is the most likely culprit?',
          explanationBn: 'এডিটরে ফাইলটি যদি UTF-8 ছাড়া অন্য এনকোডিংয়ে (যেমন ANSI / Windows-1252) সেভ হয়ে থাকে, তবে ব্রাউজার ভুল বাইট পড়বে।',
          explanationEn: 'The source .html file itself was likely saved in a legacy encoding such as ANSI or ISO-8859-1 instead of UTF-8.',
          options: [
            { textBn: 'কোড এডিটর থেকে ফাইলটি UTF-8 বদলে ANSI বা অন্য ফরম্যাটে সেভ হয়েছে', textEn: 'The .html file itself was saved in ANSI or ISO-8859-1 instead of UTF-8', isCorrect: true },
            { textBn: 'প্যারাগ্রাফে <p> ট্যাগ ব্যবহার করা হয়েছে', textEn: 'Paragraph text used <p> tags', isCorrect: false },
            { textBn: 'পেইজে বেশি ছবি ব্যবহার করা হয়েছে', textEn: 'Too many images on the page', isCorrect: false },
            { textBn: 'HTML5-এ বাংলা সাপোর্ট করে না', textEn: 'HTML5 does not support Bangla characters', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'পুরোনো ASCII ক্যারেক্টার সেটের সর্বোচ্চ সীমা কতটি অক্ষর ছিল?',
          questionEn: 'How many total characters could the original 7-bit ASCII table encode?',
          explanationBn: 'ASCII মাত্র ৭-বিট (১২৮টি) ক্যারেক্টার সাপোর্ট করত (ইংরেজি অক্ষর, ০–৯ ও মৌলিক চিহ্ন)—তাই নন-ইংলিশ ভাষার জন্য UTF-8 অপরিহার্য।',
          explanationEn: 'ASCII only defines 128 code points (0–127), covering basic English letters, digits, and control characters.',
          options: [
            { textBn: '১২৮টি', textEn: '128', isCorrect: true },
            { textBn: '১,০০,০০০টি', textEn: '100,000', isCorrect: false },
            { textBn: '৫১২টি', textEn: '512', isCorrect: false },
            { textBn: '১,১০০,০০০+ টি', textEn: 'Over 1.1 million', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **আন্তর্জাতিক রেসিপ্ট কার্ড** তৈরি করো যেখানে UTF-8 ব্যবহার করে একসাথে বাংলা, ইংরেজি, ইউরো (\`€\`), টাকা (\`৳\`) এবং গণিত চিহ্ন (\`×\`, \`=\`) নির্ভুলভাবে থাকবে।`,
      briefEn: `Create an **International Receipt Card** inside a full UTF-8 document mixing English, Bangla/accented text, multiple currency symbols (\`€\`, \`£\`, \`$\`), and math operators.`,
      tasksBn: [
        'সম্পূর্ণ `<!DOCTYPE html>` কাঠামোর `<head>`-এ প্রথমেই `<meta charset="UTF-8">` লেখো।',
        'টেবিলে ৩টি আইটেম ও পাশাপাশি একাধিক মুদ্রা চিহ্ন দেখাও।',
        'কোনো ছবি বা এক্সটার্নাল ফাইল ছাড়াই সব প্রতীক পরিষ্কারভাবে রেন্ডার করো।',
      ],
      tasksEn: [
        'Start with a full `<!DOCTYPE html>` shell containing `<meta charset="UTF-8">` at the top of `<head>`.',
        'Include a compact 3-row receipt table using UTF-8 currencies and math symbols.',
        'Include lines in at least two scripts (e.g., English and Bangla or Spanish) in the same card.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <!-- এখানে charset দাও -->
  <title>Global Receipt</title>
</head>
<body style="font-family: sans-serif;">
  <!-- এখানে বহুভাষিক রসিদ টেবিল লেখো -->
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>Global Receipt</title>
</head>
<body style="font-family: sans-serif; padding: 14px;">
  <h3 style="margin-top: 0;">আন্তর্জাতিক রসিদ / Invoice #408</h3>
  <table style="border-collapse: collapse; width: 100%; max-width: 340px;">
    <tr>
      <th style="text-align: left; border-bottom: 1px solid #22C55E; padding: 6px;">বিবরণ</th>
      <th style="text-align: right; border-bottom: 1px solid #22C55E; padding: 6px;">মূল্য</th>
    </tr>
    <tr>
      <td style="padding: 6px;">ক্লাউড হোস্টিং × ১</td>
      <td style="text-align: right; padding: 6px;">€ 12 / ৳ ১,৫৫০</td>
    </tr>
    <tr>
      <td style="padding: 6px;">Café ডোমেইন (.dev)</td>
      <td style="text-align: right; padding: 6px;">£ 10 / $ 13</td>
    </tr>
  </table>
</body>
</html>`,
      hintBn: 'UTF-8 চালু থাকলে ৳, €, £ এবং accented অক্ষর সরাসরি কোডে লিখতে পারবে।',
      hintEn: 'Once <meta charset="UTF-8"> is declared, symbols like €, £, and accented letters work directly.',
    },
  },

  'url-encode': {
    shortTitleBn: 'URL এনকোডিং',
    shortTitleEn: 'URL Encode',
    exercise: {
      promptBn: `নিচের লিংকে স্পেস থাকায় কোডটি অগোছালো দেখাচ্ছে—ফাইল নেমের স্পেসের বদলে \`%20\` বসাও এবং সার্চ লিংকের \`&nbsp;\` নয় বরং \`encodeURIComponent\` স্টাইলে \`HTML%20%26%20CSS\` ঠিক করো।`,
      promptEn: `Fix the unsafe URL spaces and raw \`&\` in the link attributes below using proper percent-encoding (\`%20\` and \`%26\`).`,
      starterCode: `<div style="font-family: sans-serif; line-height: 1.8;">
  <!-- নিচের দুইটি href-এ স্পেস -> %20 এবং & -> %26 করে ঠিক করো -->
  <p>লিঙ্ক ১: <a href="/docs/my cv.pdf">Resume PDF</a></p>
  <p>লিঙ্ক ২: <a href="https://example.com/search?topic=HTML & CSS">Search HTML & CSS</a></p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; line-height: 1.8;">
  <p>লিঙ্ক ১: <a href="/docs/my%20cv.pdf">Resume PDF (<code>/docs/my%20cv.pdf</code>)</a></p>
  <p>লিঙ্ক ২: <a href="https://example.com/search?topic=HTML%20%26%20CSS">Search HTML &amp; CSS (<code>?topic=HTML%20%26%20CSS</code>)</a></p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাস্তব প্রজেক্টে ছবির বা PDF ফাইলের নামে স্পেস না দিয়ে `my-photo.jpg` (হাইফেন) রাখা ভালো কেন?',
          questionEn: 'Why is naming a file `my-resume.pdf` better practice than relying on `my%20resume.pdf`?',
          explanationBn: 'ফাইলের নামে স্পেস না থাকলে URL ছোট, readable, SEO-friendly থাকে এবং কপি-পেস্ট করলে লিংক ভাঙার ঝুঁকি থাকে না।',
          explanationEn: 'Kebab-case avoids ugly %20 sequences, keeps URLs readable for SEO, and prevents broken links when shared.',
          options: [
            { textBn: 'লিংক পরিষ্কার, SEO-বান্ধব থাকে এবং শেয়ার করার সময় ভেঙে যায় না', textEn: 'Clean readable URLs for SEO that never break when copied or pasted', isCorrect: true },
            { textBn: 'কারণ হাইফেন দিলে ছবির সাইজ অর্ধেক হয়ে যায়', textEn: 'Hyphens compress image file size by 50%', isCorrect: false },
            { textBn: 'ব্রাউজার .pdf ফাইল শুধু হাইফেনেই খোলে', textEn: 'Browsers refuse to open PDFs without hyphens', isCorrect: false },
            { textBn: 'সার্ভারে স্পেস সবসময় ভাইরাসে রূপ নেয়', textEn: 'Spaces are blocked by CSS selectors', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'JavaScript দিয়ে ইউজারের ইনপুট থেকে নিরাপদ URL query value তৈরি করতে কোন বিল্ট-ইন ফাংশন ব্যবহার করা হয়?',
          questionEn: 'Which built-in JavaScript function safely percent-encodes a query parameter value like "Q&A 100%"?',
          explanationBn: 'encodeURIComponent() প্রতিটি বিশেষ চিহ্ন (&, ?, =, /, স্পেস) নিরাপদ %XX কোডে বদলে দেয় যাতে query string না ভাঙে।',
          explanationEn: 'encodeURIComponent() escapes reserved separators (&, ?, =, /) as well as spaces and non-ASCII characters.',
          options: [
            { textBn: 'encodeURIComponent()', textEn: 'encodeURIComponent()', isCorrect: true },
            { textBn: 'escapeHTML()', textEn: 'escapeHTML()', isCorrect: false },
            { textBn: 'JSON.parse()', textEn: 'JSON.parse()', isCorrect: false },
            { textBn: 'charsetUTF8()', textEn: 'charsetUTF8()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি ছোট **Safe Share Link Builder** বানাও যেখানে ইউজার নাম ও বার্তা লিখলে সাথে সাথে পূর্ণ এনকোডেড শেয়ার লিংক তৈরি হয়ে দেখাবে।`,
      briefEn: `Build a live **Query Link Generator** that takes a topic input and renders a clickable URL with properly percent-encoded query parameters.`,
      tasksBn: [
        'একটি `<input>` নাও যেখানে স্পেস বা `&` লেখা যাবে।',
        'টাইপ করার সাথে সাথে `encodeURIComponent` ব্যবহার করে `https://devschool.app/search?q=...` লিংক আপডেট করো।',
        'আসল raw ইনপুট এবং encoded URL পাশাপাশি দেখাও।',
      ],
      tasksEn: [
        'Provide an `<input>` pre-filled with a string containing spaces and `&`.',
        'On input change, build a preview URL using `encodeURIComponent`.',
        'Display the live percent-encoded URL in a `<code>` block.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <label for="q">সার্চ শব্দ:</label>
  <input id="q" type="text" value="C++ & HTML Basics" style="width: 100%; padding: 8px; margin: 6px 0;">
  <!-- oninput দিয়ে নিচের code ট্যাগে encoded URL দেখাও -->
  <p>লিঙ্ক: <code id="urlOut">...</code></p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <label for="q" style="font-weight: bold;">সার্চ শব্দ লিখো:</label>
  <input
    id="q"
    type="text"
    value="C++ & HTML Basics"
    oninput="document.getElementById('urlOut').textContent = 'https://devschool.app/search?q=' + encodeURIComponent(this.value);"
    style="width: 100%; padding: 8px; margin: 6px 0; border-radius: 6px; border: 1px solid #22C55E;"
  >
  <p>তৈরি হওয়া URL: <code id="urlOut" style="word-break: break-all;">https://devschool.app/search?q=C%2B%2B%20%26%20HTML%20Basics</code></p>
</div>`,
      hintBn: 'oninput ইভেন্টের ভেতর encodeURIComponent(this.value) যোগ করলেই লাইভ কাজ করবে।',
      hintEn: 'Use oninput to concatenate encodeURIComponent(this.value) onto your base URL.',
    },
  },

  'vs-xhtml': {
    shortTitleBn: 'HTML বনাম XHTML',
    shortTitleEn: 'HTML vs. XHTML',
    exercise: {
      promptBn: `নিচের অগোছালো HTML কোডটিকে **কড়া XHTML-এর নিয়ম** মেনে ঠিক করো: সব ট্যাগ ছোট হাতের অক্ষরে আনো, অ্যাট্রিবিউটে কোটেশন দাও, \`</p>\` বন্ধ করো এবং \`<br>\` ও \`<input>\`-এ self-closing স্ল্যাশ বসাও।`,
      promptEn: `Refactor the sloppy HTML snippet below into **strict XHTML syntax**: lowercase tags, closed \`<p>\`, quoted attributes, expanded boolean attribute, and self-closing void tags.`,
      starterCode: `<!-- নিচের কোডটি কড়া XHTML নিয়ম মেনে ঠিক করো -->
<DIV style=font-family:sans-serif>
  <H3>নোটিশ বোর্ড</H3>
  <P>আজকের ক্লাস রাত ৯টায়।<BR>সময়মতো চলে এসো!
  <INPUT type=checkbox disabled> রেজিস্ট্রেশন বন্ধ
</DIV>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <h3>নোটিশ বোর্ড</h3>
  <p>আজকের ক্লাস রাত ৯টায়।<br />সময়মতো চলে এসো!</p>
  <input type="checkbox" disabled="disabled" /> রেজিস্ট্রেশন বন্ধ
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন HTML ট্যাগ লেখার ধরনটি কঠোর XHTML এবং React JSX—উভয় জায়গাতেই বৈধ?',
          questionEn: 'Which tag style satisfies BOTH strict XHTML and React JSX rules?',
          explanationBn: 'ছোট হাতের ট্যাগের নাম, attribute-এ কোটেশন এবং void ট্যাগের শেষে /> (যেমন <img src="logo.png" alt="Logo" />) উভয় ক্ষেত্রেই বৈধ।',
          explanationEn: 'Lowercase tag names, quoted attributes, and trailing /> on void elements work in XHTML, HTML5, and JSX.',
          options: [
            { textBn: '<img src="logo.png" alt="Logo" />', textEn: '<img src="logo.png" alt="Logo" />', isCorrect: true },
            { textBn: '<IMG src=logo.png alt=Logo>', textEn: '<IMG src=logo.png alt=Logo>', isCorrect: false },
            { textBn: '<img src="logo.png" alt="Logo"></img>', textEn: '<img src="logo.png"> with separate </img>', isCorrect: false },
            { textBn: '<Img SRC="logo.png">', textEn: '<Img SRC="logo.png">', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'XHTML ডকুমেন্টের `<html>` ট্যাগে কোনটি যোগ করা বাধ্যতামূলক ছিল?',
          questionEn: 'Which attribute was mandatory on the root <html> element in a strict XHTML document?',
          explanationBn: 'XHTML ডকুমেন্ট XML নামস্পেস ঘোষণা করতে <html xmlns="http://www.w3.org/1999/xhtml"> ব্যবহার করত।',
          explanationEn: 'XHTML documents required declaring the XML namespace with xmlns="http://www.w3.org/1999/xhtml".',
          options: [
            { textBn: 'xmlns="http://www.w3.org/1999/xhtml"', textEn: 'xmlns="http://www.w3.org/1999/xhtml"', isCorrect: true },
            { textBn: 'xhtml="strict"', textEn: 'xhtml="strict"', isCorrect: false },
            { textBn: 'xml-mode="on"', textEn: 'xml-mode="on"', isCorrect: false },
            { textBn: 'version="5.0"', textEn: 'version="5.0"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি সম্পূর্ণ **Strict XHTML-কম্প্যাটিবল মিনি প্রোফাইল কার্ড** লেখো যেখানে কোনো ট্যাগই অসম্পূর্ণ বা আনক্লোজড থাকবে না।`,
      briefEn: `Write a **Strict XHTML-Compliant Profile Box** following every XML syntax constraint: single root, lowercase tags, quoted attributes, and self-closing void tags.`,
      tasksBn: [
        'রুট ট্যাগ হিসেবে `<div xmlns="http://www.w3.org/1999/xhtml">` ব্যবহার করো।',
        'ভেতরে `<hr />` এবং `<br />` সঠিকভাবে self-close করো।',
        'একটি `<input type="checkbox" checked="checked" />` রাখো।',
      ],
      tasksEn: [
        'Wrap the markup cleanly in lowercase tags.',
        'Include properly self-closed `<hr />` and `<br />` tags.',
        'Include a full non-minimized boolean checkbox: `checked="checked"`.',
      ],
      starterCode: `<!-- এখানে XHTML নিয়ম মেনে পরিষ্কার কোড লেখো -->`,
      solutionCode: `<div style="font-family: sans-serif; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;">
  <h3 style="margin: 0 0 6px;">তারেক হাসান</h3>
  <p style="margin: 0;">ফ্রন্টএন্ড লার্নার<br />ঢাকা, বাংলাদেশ</p>
  <hr />
  <label>
    <input type="checkbox" checked="checked" /> ক্লিন কোড স্ট্যান্ডার্ড চালু
  </label>
</div>`,
      hintBn: 'সব ট্যাগ ছোট হাতের অক্ষরে, সব attribute কোটেশনের ভেতর, আর প্রতিটি empty ট্যাগের শেষে /> দিলেই একদম সঠিক হবে।',
      hintEn: 'Keep every tag lowercase, every attribute quoted, and end void elements with />.',
    },
  },

  forms: {
    shortTitleBn: 'ফর্ম (Forms)',
    shortTitleEn: 'Forms',
    exercise: {
      promptBn: `নিচের ফর্মটিতে \`<label for>\`-এর সাথে \`id\` মিল নেই এবং ইমেইল ইনপুটে \`name\` বাদ পড়েছে—দুটোই ঠিক করে একটি সাবমিট বাটন যোগ করো।`,
      promptEn: `Repair the broken \`<label for="...">\` connection, add the missing \`name\` attribute on the email field, and insert a working submit button.`,
      starterCode: `<form style="font-family: sans-serif; max-width: 300px;" onsubmit="event.preventDefault(); document.getElementById('msg').textContent = 'Email: ' + this.userEmail.value;">
  <!-- label-এর for ও input-এর id মেলাও, এবং name="userEmail" দাও -->
  <label for="emailBox">ইমেইল লিখো:</label><br>
  <input id="wrongId" type="email" placeholder="you@example.com" required style="width: 100%; padding: 8px; margin: 6px 0 10px;"><br>

  <!-- এখানে type="submit" বাটন যোগ করো -->
  <p id="msg" style="color: #22C55E; font-weight: bold;"></p>
</form>`,
      solutionCode: `<form style="font-family: sans-serif; max-width: 300px;" onsubmit="event.preventDefault(); document.getElementById('msg').textContent = 'পাঠানো হয়েছে: ' + this.userEmail.value;">
  <label for="emailBox" style="font-weight: bold;">ইমেইল লিখো:</label><br>
  <input id="emailBox" name="userEmail" type="email" placeholder="you@example.com" required style="width: 100%; padding: 8px; margin: 6px 0 10px; border: 1px solid #22C55E; border-radius: 6px;"><br>

  <input type="submit" value="সাবস্ক্রাইব করো" style="background: #22C55E; color: #050806; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">
  <p id="msg" style="color: #22C55E; font-weight: bold; margin-top: 8px;"></p>
</form>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনপুটের পাশে `<label for="phone">` আর `<input id="phone">` ব্যবহার করলে ইউজার কী বাস্তব সুবিধা পায়?',
          questionEn: 'What practical UX and accessibility benefit do you get by pairing <label for="phone"> with <input id="phone">?',
          explanationBn: 'লেবেলের লেখায় ক্লিক বা ট্যাপ করলে স্বয়ংক্রিয়ভাবে ইনপুটটি ফোকাস/সিলেক্ট হয় এবং Screen Reader বুঝতে পারে ইনপুটটি কিসের।',
          explanationEn: 'Clicking or tapping the label automatically focuses/toggles the control, and screen readers announce the field accurately.',
          options: [
            { textBn: 'লেবেলের লেখায় ক্লিক/ট্যাপ করলে ইনপুট ফোকাস বা টিক হয় এবং accessibility বাড়ে', textEn: 'Clicking the label focuses/toggles the input and improves screen-reader accessibility', isCorrect: true },
            { textBn: 'ইনপুটের লেখা আপনা-আপনি পাসওয়ার্ড হয়ে যায়', textEn: 'It automatically turns text into asterisks', isCorrect: false },
            { textBn: 'ফর্ম ইন্টারনেট ছাড়াই সার্ভারে চলে যায়', textEn: 'The form submits offline without a network', isCorrect: false },
            { textBn: 'name অ্যাট্রিবিউট আর লিখতে হয় না', textEn: 'It removes the need for the name attribute', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'সার্ভারে একাধিক পছন্দের অপশন (যেমন স্কিল: HTML, CSS, JS — সবগুলো বা যেকোনো কয়টি) পাঠাতে চাইলে কোন ইনপুট টাইপ ব্যবহার করবা?',
          questionEn: 'Which <input> type lets a user check zero, one, or MULTIPLE independent options in a form?',
          explanationBn: 'checkbox স্বাধীনভাবে একাধিক অপশন টিক দেওয়ার জন্য; radio শুধু যেকোনো একটি বাছাই করতে দেয়।',
          explanationEn: 'Checkboxes toggle independently so users can select multiple items, unlike radio buttons.',
          options: [
            { textBn: 'type="checkbox"', textEn: 'type="checkbox"', isCorrect: true },
            { textBn: 'type="radio"', textEn: 'type="radio"', isCorrect: false },
            { textBn: 'type="text"', textEn: 'type="text"', isCorrect: false },
            { textBn: 'type="button"', textEn: 'type="button"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **হেল্প-ডেস্ক সাপোর্ট ফর্ম** বানাও যেখানে ইউজারের নাম, অগ্রাধিকার লেভেল (Radio বাটন: \`Low\`, \`Urgent\`), শর্তে সম্মতি (Checkbox) এবং সাবমিট বাটন থাকবে।`,
      briefEn: `Build a **Support Ticket Mini-Form** with a text input for name, radio group for priority (\`Normal\` / \`Urgent\`), a consent checkbox, and a submit button.`,
      tasksBn: [
        'নাম ও প্রতিটি অপশনে সঠিক `<label>` এবং সব `<input>`-এ অর্থপূর্ণ `name` দাও।',
        'Priority-র জন্য ২টি `type="radio"` একই `name="priority"` দিয়ে বানাও যেন একটিই বাছা যায়।',
        'সাবমিট করলে নিচে একটা নিশ্চিতকরণ মেসেজ দেখাও (`onsubmit="event.preventDefault(); ..."` দিয়ে)।',
      ],
      tasksEn: [
        'Connect every input cleanly to a `<label>` and give every control a clear `name`.',
        'Group two `type="radio"` choices under the same `name="priority"` so only one can be active.',
        'Include a `type="checkbox"` and `type="submit"` button that previews the submission.',
      ],
      starterCode: `<form style="font-family: sans-serif; max-width: 320px;">
  <!-- এখানে নাম, রেডিও বাটন, চেকবক্স ও সাবমিট বাটন সাজাও -->
</form>`,
      solutionCode: `<form
  style="font-family: sans-serif; max-width: 320px; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;"
  onsubmit="event.preventDefault(); document.getElementById('ticketMsg').textContent = 'টিকেট জমা হয়েছে: ' + this.sender.value + ' [' + this.priority.value + ']';"
>
  <label for="sender" style="font-weight: bold;">তোমার নাম:</label><br>
  <input id="sender" name="sender" type="text" required placeholder="নাম লেখো" style="width: 100%; padding: 8px; margin: 6px 0 12px; border-radius: 6px; border: 1px solid #22C55E;">

  <p style="margin: 0 0 6px; font-weight: bold;">অগ্রাধিকার (Priority):</p>
  <label><input type="radio" name="priority" value="Normal" checked> Normal</label>
  <label style="margin-left: 12px;"><input type="radio" name="priority" value="Urgent"> Urgent</label>

  <label style="display: block; margin: 12px 0;">
    <input type="checkbox" name="notify" value="yes" checked> সমাধান হলে ইমেইল করো
  </label>

  <input type="submit" value="টিকেট পাঠাও" style="background: #22C55E; color: #050806; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">
  <p id="ticketMsg" style="margin: 10px 0 0; color: #22C55E; font-weight: bold;"></p>
</form>`,
      hintBn: 'দুটি radio বাটনে একই name="priority" দিলে তবেই ব্রাউজার একটি বেছে নেবে।',
      hintEn: 'Share the exact same name="priority" across both radio inputs so they act as a single choice.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // Batch 9: form-attributes, form-elements, input-types,
  //          input-attributes, input-form-attributes
  // ────────────────────────────────────────────────────────────
  'form-attributes': {
    shortTitleBn: 'ফর্ম অ্যাট্রিবিউট',
    shortTitleEn: 'Form Attributes',
    exercise: {
      promptBn: `নিচের লগইন ফর্মে \`method="get"\` থাকায় পাসওয়ার্ড URL-এ ফাঁস হয়ে যাওয়ার ঝুঁকি আছে! \`method="post"\` এবং \`action="/auth/login"\` সেট করো ও \`autocomplete="on"\` যোগ করো।`,
      promptEn: `Fix the insecure login form below by switching \`method\` to \`post\`, setting \`action="/auth/login"\`, and enabling \`autocomplete="on"\`.`,
      starterCode: `<!-- নিচের ফর্মে method="post", action="/auth/login" এবং autocomplete="on" দাও -->
<form method="get" action="" style="font-family: sans-serif; max-width: 300px;" onsubmit="event.preventDefault(); document.getElementById('loginOut').textContent = this.method.toUpperCase() + ' → ' + this.getAttribute('action');">
  <label for="uemail">ইমেইল:</label><br>
  <input id="uemail" name="email" type="email" required style="width: 100%; padding: 6px; margin: 4px 0 8px;"><br>
  <label for="upass">পাসওয়ার্ড:</label><br>
  <input id="upass" name="password" type="password" required style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>
  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">লগইন</button>
  <p id="loginOut" style="color: #22C55E; font-weight: bold;"></p>
</form>`,
      solutionCode: `<form method="post" action="/auth/login" autocomplete="on" style="font-family: sans-serif; max-width: 300px;" onsubmit="event.preventDefault(); document.getElementById('loginOut').textContent = this.method.toUpperCase() + ' → ' + this.getAttribute('action');">
  <label for="uemail">ইমেইল:</label><br>
  <input id="uemail" name="email" type="email" required style="width: 100%; padding: 6px; margin: 4px 0 8px;"><br>
  <label for="upass">পাসওয়ার্ড:</label><br>
  <input id="upass" name="password" type="password" required style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>
  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">লগইন</button>
  <p id="loginOut" style="color: #22C55E; font-weight: bold;"></p>
</form>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ব্লগ বা ই-কমার্স সাইটের সার্চ বারে কোন form method ব্যবহার করলে সার্চের লিংক বন্ধুকে শেয়ার বা বুকমার্ক করা যায়?',
          questionEn: 'Which form submission method lets users bookmark or share search result URLs directly from the address bar?',
          explanationBn: 'GET মেথড ফর্মের ইনপুটগুলো URL query (?q=...) আকারে পাঠায়, তাই পেজ রিফ্রেশ, শেয়ার বা বুকমার্ক করা যায়।',
          explanationEn: 'GET appends form parameters to the URL query string (?q=...), making results easy to bookmark and share.',
          options: [
            { textBn: 'method="get"', textEn: 'method="get"', isCorrect: true },
            { textBn: 'method="post"', textEn: 'method="post"', isCorrect: false },
            { textBn: 'method="put"', textEn: 'method="put"', isCorrect: false },
            { textBn: 'enctype="multipart/form-data"', textEn: 'enctype="multipart/form-data"', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ফর্মে novalidate অ্যাট্রিবিউট যোগ করলে কী ঘটে?',
          questionEn: 'What effect does adding the boolean novalidate attribute to a <form> element have?',
          explanationBn: 'novalidate দিলে ব্রাউজার ফর্ম সাবমিটের আগে নিজের ডিফল্ট পপআপ ভ্যালিডেশন (যেমন required বা email চেক) বন্ধ রাখে।',
          explanationEn: 'novalidate instructs the browser to skip built-in HTML validation checks when submitting the form.',
          options: [
            { textBn: 'সাবমিটের সময় ব্রাউজার নিজে থেকে required বা type ভ্যালিডেশন আটকায় না', textEn: 'Browsers skip built-in HTML validation popups when submitting', isCorrect: true },
            { textBn: 'ফর্মের সব ইনপুট disabled হয়ে যায়', textEn: 'Every input inside the form becomes disabled', isCorrect: false },
            { textBn: 'ফর্মটি নতুন ট্যাবে ওপেন হয়', textEn: 'The response automatically opens in a new tab', isCorrect: false },
            { textBn: 'সব ডাটা পাসওয়ার্ড আকারে লুকানো থাকে', textEn: 'All inputs turn into masked password boxes', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **পিডিএফ রিপোর্ট এক্সপোর্ট ফর্ম** বানাও যেখানে ফাইল আপলোড ও নতুন ট্যাবে প্রিভিউ খোলার উপযোগী সব সঠিক অ্যাট্রিবিউট থাকবে।`,
      briefEn: `Build a **Certificate Upload Form** configured cleanly for file transmission and new-tab confirmation using proper \`<form>\` attributes.`,
      tasksBn: [
        'মূল `<form>`-এ `action="/upload-cert"`, `method="post"`, `enctype="multipart/form-data"` এবং `target="_blank"` সেট করো।',
        'ভেতরে একটি শিক্ষার্থীর নাম ও একটি `<input type="file">` রাখো।',
        'সাবমিট প্রিভিউতে ফর্মের `method` ও `enctype` স্ক্রিনে দেখাও (`onsubmit="event.preventDefault(); ..."` দিয়ে)।',
      ],
      tasksEn: [
        'Configure `<form>` with `action="/upload-cert"`, `method="post"`, `enctype="multipart/form-data"`, and `target="_blank"`.',
        'Include a student name text field and a file upload control.',
        'Add a safe `onsubmit` preview displaying the active `method`, `target`, and `enctype`.',
      ],
      starterCode: `<form style="font-family: sans-serif; max-width: 340px;">
  <!-- এখানে সঠিক action, method, enctype ও target বসাও -->
</form>`,
      solutionCode: `<form
  action="/upload-cert"
  method="post"
  enctype="multipart/form-data"
  target="_blank"
  style="font-family: sans-serif; max-width: 340px; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;"
  onsubmit="event.preventDefault(); document.getElementById('certOut').textContent = this.method.toUpperCase() + ' | ' + this.enctype + ' | ' + this.target;"
>
  <label for="stName" style="font-weight: bold;">নাম:</label><br>
  <input id="stName" name="student" type="text" required placeholder="তোমার নাম" style="width: 100%; padding: 7px; margin: 4px 0 10px; border-radius: 6px;"><br>

  <label for="certFile" style="font-weight: bold;">সার্টিফিকেট (PDF/PNG):</label><br>
  <input id="certFile" name="certificate" type="file" style="margin: 6px 0 12px;"><br>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">
    আপলোড প্রিভিউ
  </button>
  <p id="certOut" style="margin-top: 8px; font-size: 12px; color: #22C55E; font-family: monospace;"></p>
</form>`,
      hintBn: 'ফাইল আপলোডের জন্য method="post" ও enctype="multipart/form-data" — এই জুটি সবসময় একসাথে থাকে।',
      hintEn: 'File uploads always pair method="post" with enctype="multipart/form-data".',
    },
  },

  'form-elements': {
    shortTitleBn: 'ফর্ম এলিমেন্ট',
    shortTitleEn: 'Form Elements',
    exercise: {
      promptBn: `নিচের ফর্মে \`<select>\` ড্রপডাউনের ভেতরে কোনো অপশন নেই আর কমেন্ট বক্সটি \`<input>\` দিয়ে বানানো! \`<select>\`-এ ৩টি অপশন এবং কমেন্টের জন্য ৩ লাইনের \`<textarea>\` বসাও।`,
      promptEn: `Populate the empty \`<select>\` dropdown with three language options and replace the cramped single-line comment \`<input>\` with a 3-row \`<textarea>\`.`,
      starterCode: `<form style="font-family: sans-serif; max-width: 320px;" onsubmit="event.preventDefault(); document.getElementById('feMsg').textContent = this.lang.value + ': ' + this.note.value;">
  <label for="langSel"><strong>ভাষা বাছো:</strong></label><br>
  <select id="langSel" name="lang" style="width: 100%; padding: 7px; margin: 5px 0 10px;">
    <!-- এখানে HTML, CSS, JavaScript অপশন বসাও -->
  </select>

  <label for="noteBox"><strong>মতামত (textarea বানাও):</strong></label><br>
  <input id="noteBox" name="note" type="text" placeholder="মতামত লেখো" style="width: 100%; padding: 7px; margin: 5px 0 10px;"><br>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">পাঠাও</button>
  <p id="feMsg" style="color: #22C55E; font-weight: bold;"></p>
</form>`,
      solutionCode: `<form style="font-family: sans-serif; max-width: 320px;" onsubmit="event.preventDefault(); document.getElementById('feMsg').textContent = this.lang.value + ': ' + this.note.value;">
  <label for="langSel"><strong>ভাষা বাছো:</strong></label><br>
  <select id="langSel" name="lang" style="width: 100%; padding: 7px; margin: 5px 0 10px; border-radius: 6px;">
    <option value="HTML">HTML</option>
    <option value="CSS">CSS</option>
    <option value="JavaScript" selected>JavaScript</option>
  </select>

  <label for="noteBox"><strong>মতামত:</strong></label><br>
  <textarea id="noteBox" name="note" rows="3" placeholder="বিস্তারিত লেখো..." style="width: 100%; padding: 7px; margin: 5px 0 10px; border-radius: 6px;"></textarea><br>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">পাঠাও</button>
  <p id="feMsg" style="color: #22C55E; font-weight: bold;"></p>
</form>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '<datalist> এলিমেন্ট ব্যবহার করলে ইউজার কী বাড়তি সুবিধা পায় যা সাধারণ <select>-এ থাকে না?',
          questionEn: 'What can a user do with <input list="..."> + <datalist> that a standard <select> dropdown restricts?',
          explanationBn: '<datalist> ড্রপডাউন সাজেশন দেখানোর পাশাপাশি ইউজারকে নিজের নতুন টেক্সট টাইপ করার স্বাধীনতাও দেয়।',
          explanationEn: '<datalist> offers autocomplete suggestions while still allowing free-form custom input.',
          options: [
            { textBn: 'সাজেশন থেকে বাছাইয়ের পাশাপাশি নিজের নতুন মানও টাইপ করতে পারে', textEn: 'Pick from suggestions OR type a custom value freely', isCorrect: true },
            { textBn: 'কোনো ইনপুট ছাড়াই স্বয়ংক্রিয়ভাবে ছবি আপলোড হয়', textEn: 'Automatically uploads image attachments', isCorrect: false },
            { textBn: 'একসাথে ১০০টি ফর্ম সাবমিট হয়', textEn: 'Submits multiple forms simultaneously', isCorrect: false },
            { textBn: 'সার্ভার ছাড়াই পাসওয়ার্ড হ্যাশ করে দেয়', textEn: 'Hashes passwords without a backend', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: '<select> ড্রপডাউনের অনেকগুলো অপশনকে বিভাগ অনুযায়ী গ্রুপ করতে কোন ট্যাগ ব্যবহার করা হয়?',
          questionEn: 'Which HTML element groups related <option> items under a bold sub-heading inside a <select> dropdown?',
          explanationBn: '<optgroup label="Group Name"> দিয়ে একটি <select>-এর ভেতরের অপশনগুলোকে সুন্দর ক্যাটাগরিতে ভাগ করা যায়।',
          explanationEn: '<optgroup label="..."> organizes related <option> choices under a non-selectable category label.',
          options: [
            { textBn: '<optgroup>', textEn: '<optgroup>', isCorrect: true },
            { textBn: '<fieldset>', textEn: '<fieldset>', isCorrect: false },
            { textBn: '<legend>', textEn: '<legend>', isCorrect: false },
            { textBn: '<datalist>', textEn: '<datalist>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **কাস্টম পিজ্জা / ফুড অর্ডার ফর্ম** বানাও যেখানে \`<fieldset>\`, \`<optgroup>\` সহ ড্রপডাউন, \`<datalist>\` ব্রাঞ্চ সার্চ এবং \`<textarea>\` ডেলিভারি নোট থাকবে।`,
      briefEn: `Design a **Snack Order Card** using \`<fieldset>\` + \`<legend>\`, grouped \`<select>\` items, a \`<datalist>\` pickup hub input, and a \`<textarea>\` note box.`,
      tasksBn: [
        '`<fieldset>` ও `<legend>` দিয়ে অর্ডার কার্ডটি ফ্রেম করো।',
        '২টি `<optgroup>` ক্যাটাগরিসহ একটি `<select>` রাখো।',
        'পিকআপ স্পটের জন্য একটি `<input list="...">` + `<datalist>` এবং নোটের জন্য `<textarea>` যোগ করো।',
      ],
      tasksEn: [
        'Frame the controls inside `<fieldset>` with a descriptive `<legend>`.',
        'Add a `<select>` menu organized with two `<optgroup>` labels.',
        'Include a `<datalist>` hub picker and a multi-line `<textarea>` note.',
      ],
      starterCode: `<form style="font-family: sans-serif; max-width: 340px;">
  <!-- এখানে fieldset, select, datalist ও textarea দিয়ে অর্ডার ফর্ম সাজাও -->
</form>`,
      solutionCode: `<form style="font-family: sans-serif; max-width: 340px;" onsubmit="event.preventDefault(); document.getElementById('orderOut').textContent = 'অর্ডার তৈরি: ' + this.item.value + ' (' + this.hub.value + ')';">
  <fieldset style="border: 1px solid #22C55E; border-radius: 10px; padding: 12px;">
    <legend style="padding: 0 6px; font-weight: bold; color: #22C55E;">ক্যাম্পাস ক্যাফে অর্ডার</legend>

    <label for="item"><strong>মেনু বাছো:</strong></label><br>
    <select id="item" name="item" style="width: 100%; padding: 7px; margin: 4px 0 10px; border-radius: 6px;">
      <optgroup label="Hot Drinks">
        <option value="Masala Tea">Masala Tea</option>
        <option value="Cappuccino">Cappuccino</option>
      </optgroup>
      <optgroup label="Snacks">
        <option value="Chicken Roll" selected>Chicken Roll</option>
        <option value="Veg Sandwich">Veg Sandwich</option>
      </optgroup>
    </select>

    <label for="hub"><strong>ডেলিভারি স্পট:</strong></label><br>
    <input id="hub" name="hub" list="spots" value="Main Gate" style="width: 100%; padding: 7px; margin: 4px 0 10px; border-radius: 6px;">
    <datalist id="spots">
      <option value="Main Gate">
      <option value="Library Corner">
      <option value="Lab Building 2">
    </datalist>

    <label for="instr"><strong>স্পেশাল নির্দেশনা:</strong></label><br>
    <textarea id="instr" name="instr" rows="2" placeholder="চিনি কম, বেশি ঝাল..." style="width: 100%; padding: 7px; margin: 4px 0 10px; border-radius: 6px;"></textarea>

    <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      অর্ডার কনফার্ম
    </button>
    <p id="orderOut" style="color: #22C55E; font-weight: bold; margin: 8px 0 0;"></p>
  </fieldset>
</form>`,
      hintBn: 'datalist-এর id এবং input-এর list অ্যাট্রিবিউট হুবহু এক হতে হবে।',
      hintEn: 'Make sure the <input list="..."> value matches the <datalist id="..."> exactly.',
    },
  },

  'input-types': {
    shortTitleBn: 'ইনপুট টাইপ',
    shortTitleEn: 'Input Types',
    exercise: {
      promptBn: `নিচের সবগুলো ইনপুট ভুলবশত \`type="text"\` হয়ে আছে! প্রথমটিকে \`password\`, দ্বিতীয়টিকে \`date\`, আর তৃতীয়টিকে \`color\` বানিয়ে রান করো।`,
      promptEn: `Upgrade all three plain \`type="text"\` controls into native HTML5 \`password\`, \`date\`, and \`color\` inputs.`,
      starterCode: `<div style="font-family: sans-serif; max-width: 300px; line-height: 1.8;">
  <label for="p1"><strong>গোপন কোড (password করো):</strong></label><br>
  <input id="p1" type="text" value="mySecret" style="width: 100%; padding: 6px;"><br>

  <label for="d1"><strong>মিটিং তারিখ (date করো):</strong></label><br>
  <input id="d1" type="text" style="width: 100%; padding: 6px;"><br>

  <label for="c1"><strong>থিমের রঙ (color করো):</strong></label><br>
  <input id="c1" type="text" value="#22C55E">
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 300px; line-height: 1.8;">
  <label for="p1"><strong>গোপন কোড:</strong></label><br>
  <input id="p1" type="password" value="mySecret" style="width: 100%; padding: 6px;"><br>

  <label for="d1"><strong>মিটিং তারিখ:</strong></label><br>
  <input id="d1" type="date" style="width: 100%; padding: 6px;"><br>

  <label for="c1"><strong>থিমের রঙ:</strong></label><br>
  <input id="c1" type="color" value="#22C55E">
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'মোবাইলে ফোন নম্বর বা ৬ ডিজিট OTP ইনপুট নেওয়ার সময় type="number"-এর বদলে type="tel" বা inputmode="numeric" ব্যবহার করা ভালো কেন?',
          questionEn: 'Why is type="tel" (or type="text" inputmode="numeric") preferred over type="number" for phone numbers and OTPs?',
          explanationBn: 'type="number" দিলে শুরুর শূন্য (যেমন 017...) হারিয়ে যেতে পারে এবং +/- স্পিনার অ্যারো দেখায়; type="tel" ডায়াল-প্যাড কিবোর্ড দেয় ও শূন্য অক্ষত রাখে।',
          explanationEn: 'type="number" can drop leading zeros like 017... and adds increment arrows, whereas type="tel" preserves exact digits and opens a phone keypad.',
          options: [
            { textBn: 'কারণ type="number" শুরুর ০ কেটে দিতে পারে এবং ফোনে ডায়াল প্যাডের বদলে স্পিনার অ্যারো দেয়', textEn: 'Because type="number" can strip leading zeros and adds awkward spinner arrows', isCorrect: true },
            { textBn: 'কারণ type="number" শুধু অক্ষর ইনপুট নেয়', textEn: 'Because type="number" only accepts letters', isCorrect: false },
            { textBn: 'কারণ type="tel" স্বয়ংক্রিয়ভাবে কল করে দেয়', textEn: 'Because type="tel" places a voice call', isCorrect: false },
            { textBn: 'কারণ HTML5-এ type="number" কাজ করে না', textEn: 'Because type="number" does not exist in HTML5', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ডিসকাউন্ট বা ভলিউমের মান ড্র্যাগ করে ১ থেকে ১০০-এর ভেতর সেট করার জন্য কোন ইনপুট টাইপ সেরা?',
          questionEn: 'Which <input> type creates a draggable horizontal slider bar for choosing a number within a range?',
          explanationBn: 'type="range" একটি স্লাইডার কন্ট্রোল তৈরি করে যা min ও max অ্যাট্রিবিউট মেনে ড্র্যাগ করা যায়।',
          explanationEn: 'type="range" renders a slider control bounded by min and max.',
          options: [
            { textBn: 'type="range"', textEn: 'type="range"', isCorrect: true },
            { textBn: 'type="slider"', textEn: 'type="slider"', isCorrect: false },
            { textBn: 'type="progress"', textEn: 'type="progress"', isCorrect: false },
            { textBn: 'type="meter"', textEn: 'type="meter"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **লাইভ ইভেন্ট কার্ড কাস্টমাইজার** বানাও যেখানে ইউজার রঙ (\`color\`), ফন্ট সাইজ (\`range\`) ও তারিখ (\`date\`) বেছে সাথে সাথে কার্ডের লুক বদলাতে পারবে।`,
      briefEn: `Build an interactive **Theme Swatch Card** powered solely by native \`color\`, \`range\`, and \`date\` HTML5 input types.`,
      tasksBn: [
        'রঙ বাছার জন্য `type="color"` রাখো, যা বদলালে নিচের কার্ডের বর্ডার রঙ বদলাবে।',
        'টেক্সট সাইজ ১৪px থেকে ২৮px পর্যন্ত স্লাইড করতে `type="range"` ব্যবহার করো।',
        'তারিখ সেট করার জন্য `type="date"` যোগ করো।',
      ],
      tasksEn: [
        'Add an `<input type="color">` that updates the card border color live.',
        'Add an `<input type="range" min="14" max="28">` that adjusts headline font size.',
        'Include an `<input type="date">` picker inside the control panel.',
      ],
      starterCode: `<div style="font-family: sans-serif; max-width: 340px;">
  <!-- color, range ও date কন্ট্রোল এবং লাইভ প্রিভিউ কার্ড বানাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 340px;">
  <div style="margin-bottom: 12px; line-height: 1.8;">
    <label>রঙ: <input type="color" value="#22C55E" oninput="document.getElementById('card').style.borderColor = this.value;"></label><br>
    <label>সাইজ: <input type="range" min="14" max="28" value="18" oninput="document.getElementById('cardTitle').style.fontSize = this.value + 'px';"></label><br>
    <label>তারিখ: <input type="date" oninput="document.getElementById('cardDate').textContent = this.value;"></label>
  </div>

  <div id="card" style="padding: 14px; border: 2px solid #22C55E; border-radius: 10px;">
    <strong id="cardTitle" style="font-size: 18px; display: block;">ডেভমিট ২০২৬</strong>
    <span id="cardDate" style="font-size: 13px; opacity: 0.75;">তারিখ নির্বাচন করো</span>
  </div>
</div>`,
      hintBn: 'oninput ইভেন্ট দিয়ে সহজেই target কার্ডের style.borderColor বা style.fontSize বদলে ফেলা যায়।',
      hintEn: 'Use oninput handlers on the color and range controls to update style properties live.',
    },
  },

  'input-attributes': {
    shortTitleBn: 'ইনপুট অ্যাট্রিবিউট',
    shortTitleEn: 'Input Attributes',
    exercise: {
      promptBn: `নিচের ইনভয়েস আইডি যেন ইউজার এডিট করতে না পারে অথচ ফর্মে সাবমিট হয়—সেজন্য \`readonly\` দাও, এবং ইউজারনেম বক্সে \`required\` ও কমপক্ষে/সর্বোচ্চ \`maxlength="12"\` সেট করো।`,
      promptEn: `Lock the invoice ID with \`readonly\` (so it still submits), and enforce \`required\` + \`maxlength="12"\` on the username field.`,
      starterCode: `<form style="font-family: sans-serif; max-width: 320px;" onsubmit="event.preventDefault(); document.getElementById('iaOut').textContent = this.inv.value + ' → ' + this.uname.value;">
  <label for="invBox"><strong>ইনভয়েস আইডি (readonly করো):</strong></label><br>
  <input id="invBox" name="inv" type="text" value="INV-2026-99" style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <label for="uBox"><strong>ইউজারনেম (required + maxlength=12):</strong></label><br>
  <input id="uBox" name="uname" type="text" placeholder="সর্বোচ্চ ১২ অক্ষর" style="width: 100%; padding: 6px; margin: 4px 0 12px;"><br>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">যাচাই করো</button>
  <p id="iaOut" style="color: #22C55E; font-weight: bold;"></p>
</form>`,
      solutionCode: `<form style="font-family: sans-serif; max-width: 320px;" onsubmit="event.preventDefault(); document.getElementById('iaOut').textContent = this.inv.value + ' → ' + this.uname.value;">
  <label for="invBox"><strong>ইনভয়েস আইডি:</strong></label><br>
  <input id="invBox" name="inv" type="text" value="INV-2026-99" readonly style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <label for="uBox"><strong>ইউজারনেম:</strong></label><br>
  <input id="uBox" name="uname" type="text" required maxlength="12" placeholder="সর্বোচ্চ ১২ অক্ষর" style="width: 100%; padding: 6px; margin: 4px 0 12px;"><br>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">যাচাই করো</button>
  <p id="iaOut" style="color: #22C55E; font-weight: bold;"></p>
</form>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বড় ফর্ম ডিজাইনের সময় <label> মুছে শুধু placeholder রাখলে ইউজার কী সমস্যায় পড়ে?',
          questionEn: 'Why is removing <label> and relying solely on placeholder bad practice for forms?',
          explanationBn: 'ইউজার টাইপ শুরু করার সাথে সাথে placeholder লেখাটি মুছে যায়, আর স্ক্রিন রিডারও লেবেল হিসেবে পুরোপুরি নির্ভর করতে পারে না।',
          explanationEn: 'Placeholders disappear as soon as typing begins, hurting usability and screen-reader accessibility.',
          options: [
            { textBn: 'টাইপ শুরু করলেই placeholder গায়েব হয়ে যায়, ফলে ইউজার ও স্ক্রিন-রিডার বিভ্রান্ত হয়', textEn: 'Placeholders vanish as soon as typing starts, hurting usability and accessibility', isCorrect: true },
            { textBn: 'placeholder দিলে ফর্ম সাবমিট হয় না', textEn: 'Placeholders prevent form submission', isCorrect: false },
            { textBn: 'placeholder সব অক্ষর বড় হাতের করে দেয়', textEn: 'Placeholders force uppercase text', isCorrect: false },
            { textBn: 'এতে ইনপুট ফিল্ড লুকানো থাকে', textEn: 'It hides the input field completely', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোন অ্যাট্রিবিউট দিলে <input type="number"> শুধু ৫, ১০, ১৫ এভাবে ৫ করে বাড়বে বা কমবে?',
          questionEn: 'Which attribute makes <input type="number"> increment or decrement in multiples of 5 (e.g. 5, 10, 15)?',
          explanationBn: 'step="5" সেট করলে নাম্বার বা রেঞ্জ ইনপুট ৫-এর গুণিতক অনুযায়ী বাড়ে-কমে ও ভ্যালিডেট হয়।',
          explanationEn: 'Setting step="5" specifies the legal number intervals for numeric and range controls.',
          options: [
            { textBn: 'step="5"', textEn: 'step="5"', isCorrect: true },
            { textBn: 'interval="5"', textEn: 'interval="5"', isCorrect: false },
            { textBn: 'maxlength="5"', textEn: 'maxlength="5"', isCorrect: false },
            { textBn: 'gap="5"', textEn: 'gap="5"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **টিকেট বুকিং চেকআউট ফর্ম** বানাও যেখানে প্রতি সিটের দাম \`readonly\`, সিটের সংখ্যা \`min="1" max="6"\`, আর ৬ অক্ষরের বুকিং পিন \`pattern\` দিয়ে ভ্যালিডেট হবে।`,
      briefEn: `Build a **Ticket Checkout Form** with a \`readonly\` unit price, bounded seat count (\`min="1" max="6"\`), a 6-character alphanumeric \`pattern\`, and a \`multiple\` attachment input.`,
      tasksBn: [
        'সিটের মূল্য ফিল্ডকে `readonly` রাখো (যেন বদলানো না যায়, কিন্তু সাবমিট হয়)।',
        'সিটের সংখ্যা `type="number"` দিয়ে `min="1"` এবং `max="6"` নির্ধারণ করো।',
        'রেফারেন্স কোডে `pattern="[A-Za-z0-9]{6}"` এবং সহায়ক `title` যোগ করো।',
      ],
      tasksEn: [
        'Lock the unit price input with `readonly` so it still appears in submissions.',
        'Restrict ticket count to `min="1"` and `max="6"`.',
        'Enforce a 6-character alphanumeric referral code via `pattern` and a helpful `title`.',
      ],
      starterCode: `<form style="font-family: sans-serif; max-width: 340px;">
  <!-- এখানে readonly, min/max ও pattern বসাও -->
</form>`,
      solutionCode: `<form
  style="font-family: sans-serif; max-width: 340px; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;"
  onsubmit="event.preventDefault(); document.getElementById('chkOut').textContent = 'বুকড: ' + this.seats.value + ' সিট × ' + this.price.value + ' (Code: ' + this.ref.value + ')';"
>
  <label for="uPrice"><strong>প্রতি সিট (readonly):</strong></label><br>
  <input id="uPrice" name="price" type="text" value="500 BDT" readonly style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <label for="seatNum"><strong>সিট সংখ্যা (১–৬):</strong></label><br>
  <input id="seatNum" name="seats" type="number" min="1" max="6" value="2" required style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <label for="refCode"><strong>৬ অক্ষরের রেফারেন্স কোড:</strong></label><br>
  <input id="refCode" name="ref" type="text" maxlength="6" pattern="[A-Za-z0-9]{6}" title="ঠিক ৬টি ইংরেজি অক্ষর বা সংখ্যা লেখো" placeholder="DEV99X" required style="width: 100%; padding: 6px; margin: 4px 0 12px;"><br>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">
    কনফার্ম করো
  </button>
  <p id="chkOut" style="color: #22C55E; font-weight: bold; margin: 8px 0 0;"></p>
</form>`,
      hintBn: 'pattern="[A-Za-z0-9]{6}" সাথে title দিলে ভুল করলে ব্রাউজার সুন্দর মেসেজ দেখায়।',
      hintEn: 'Pair pattern="[A-Za-z0-9]{6}" with title="..." so users know why invalid input was rejected.',
    },
  },

  'input-form-attributes': {
    shortTitleBn: 'ইনপুট ফর্ম অ্যাট্রিবিউট',
    shortTitleEn: 'Input Form Attributes',
    exercise: {
      promptBn: `নিচের ফর্মের বাইরে থাকা বাটনটি এখন ক্লিক করলেও ফর্ম সাবমিট করে না, আর "Save Draft" বাটনটি খালি বক্সেই আটকে দিচ্ছে! বাইরে থাকা ইনপুটে \`form="noteForm"\` এবং Draft বাটনে \`formnovalidate\` বসাও।`,
      promptEn: `Attach the external input below to \`noteForm\` using \`form="noteForm"\`, and give the "Save Draft" button \`formnovalidate\` + \`formaction="/draft"\`.`,
      starterCode: `<form id="noteForm" action="/publish" method="post" style="font-family: sans-serif; max-width: 320px;">
  <label for="nTitle"><strong>নোট শিরোনাম (required):</strong></label><br>
  <input id="nTitle" name="title" type="text" required style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <!-- এই বাটনে formaction="/draft" এবং formnovalidate যোগ করো -->
  <button type="submit" onclick="document.getElementById('nfOut').textContent = 'Draft saved!'; return false;">Save Draft</button>
  <button type="submit" onclick="if (document.getElementById('noteForm').checkValidity()) { document.getElementById('nfOut').textContent = 'Published!'; return false; }">Publish</button>
</form>

<!-- এই ইনপুটটি ফর্মের বাইরে — এখানে form="noteForm" যোগ করো -->
<div style="font-family: sans-serif; margin-top: 8px;">
  <label for="extCat">ক্যাটাগরি (বাইরে থেকে যুক্ত):</label>
  <input id="extCat" name="cat" type="text" value="tutorial" style="padding: 5px;">
  <p id="nfOut" style="color: #22C55E; font-weight: bold;"></p>
</div>`,
      solutionCode: `<form id="noteForm" action="/publish" method="post" style="font-family: sans-serif; max-width: 320px;">
  <label for="nTitle"><strong>নোট শিরোনাম (required):</strong></label><br>
  <input id="nTitle" name="title" type="text" required style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <button type="submit" formaction="/draft" formnovalidate onclick="document.getElementById('nfOut').textContent = 'Draft saved (/draft, skipped validation)!'; return false;">Save Draft</button>
  <button type="submit" onclick="if (document.getElementById('noteForm').checkValidity()) { document.getElementById('nfOut').textContent = 'Published (/publish)!'; return false; }">Publish</button>
</form>

<div style="font-family: sans-serif; margin-top: 8px;">
  <label for="extCat">ক্যাটাগরি (বাইরে থেকে যুক্ত):</label>
  <input id="extCat" name="cat" form="noteForm" type="text" value="tutorial" style="padding: 5px;">
  <p id="nfOut" style="color: #22C55E; font-weight: bold;"></p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'মূল <form> ট্যাগে method="get" দেওয়া থাকলে একটি বিশেষ সাবমিট বাটনে কোন অ্যাট্রিবিউট দিলে শুধু ওই বাটনটি POST রিকোয়েস্ট পাঠাবে?',
          questionEn: 'If the parent <form> specifies method="get", which attribute on a single submit button forces it to submit via POST?',
          explanationBn: 'সাবমিট বাটনের formmethod="post" অ্যাট্রিবিউট মূল ফর্মের method অ্যাট্রিবিউটকে ওভাররাইড করে।',
          explanationEn: 'formmethod="post" on a submit button overrides the parent form method just for that button.',
          options: [
            { textBn: 'formmethod="post"', textEn: 'formmethod="post"', isCorrect: true },
            { textBn: 'method="post"', textEn: 'method="post"', isCorrect: false },
            { textBn: 'formaction="post"', textEn: 'formaction="post"', isCorrect: false },
            { textBn: 'formtarget="_post"', textEn: 'formtarget="_post"', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'একই ফর্মের "Preview" সাবমিট বাটনের রেজাল্ট বর্তমান পেজ বদলে না ফেলে আলাদা নতুন ব্রাউজার ট্যাবে খুলতে কোন অ্যাট্রিবিউট ব্যবহার করবা?',
          questionEn: 'Which attribute opens the submission response of a "Preview" button inside a brand-new tab without affecting the other buttons?',
          explanationBn: 'বাটনে formtarget="_blank" দিলে শুধু ওই বাটনে চাপার রেজাল্ট নতুন ট্যাবে ওপেন হয়।',
          explanationEn: 'Setting formtarget="_blank" on a submit button opens only that button response in a new browsing tab.',
          options: [
            { textBn: 'formtarget="_blank"', textEn: 'formtarget="_blank"', isCorrect: true },
            { textBn: 'target="_new"', textEn: 'target="_new"', isCorrect: false },
            { textBn: 'formnovalidate="_blank"', textEn: 'formnovalidate="_blank"', isCorrect: false },
            { textBn: 'form="blank"', textEn: 'form="blank"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **এডিটর ড্যাশবোর্ড** বানাও যেখানে ৩টি আলাদা সাবমিট বাটন থাকবে: \`Save Draft\` (validation ছাড়া), \`Preview\` (নতুন ট্যাব), এবং \`Publish\` (সব যাচাই করে) — আর বাইরের হেডার বার থেকে একটি \`Submit\` বাটন ফর্মটিকে চালাবে!`,
      briefEn: `Create a **Multi-Action Editor Bar** featuring 3 submit overrides (\`Save Draft\`, \`Preview\`, \`Publish\`) plus an external button linked via \`form="editorForm"\`.`,
      tasksBn: [
        'মূল `<form id="editorForm" action="/publish" method="post">` বানাও ও একটি `required` ইনপুট রাখো।',
        'তিন বাটনে যথাক্রমে `formnovalidate` + `formaction="/draft"`, `formtarget="_blank"` + `formaction="/preview"`, এবং মূল সাবমিট রাখো।',
        'ফর্মের **বাইরে** একটি সাবমিট বাটন রাখো যেটা `form="editorForm"` দিয়ে ফর্মটির সাথে যুক্ত থাকবে।',
      ],
      tasksEn: [
        'Define `<form id="editorForm" action="/publish" method="post">` with at least one `required` field.',
        'Add override buttons using `formaction`, `formnovalidate`, and `formtarget="_blank"`.',
        'Place an external Submit button outside `</form>` connected via `form="editorForm"`.',
      ],
      starterCode: `<!-- বাইরে থাকা হেডার সাবমিট বাটন -->
<div style="font-family: sans-serif; margin-bottom: 10px;">
  <button type="submit">Header Publish</button>
</div>

<form id="editorForm" action="/publish" method="post" style="font-family: sans-serif; max-width: 340px;">
  <!-- এখানে required ইনপুট ও ৩টি ওভাররাইড বাটন বানাও -->
</form>`,
      solutionCode: `<div style="font-family: sans-serif; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; max-width: 340px;">
  <strong>টপ বার:</strong>
  <button
    type="submit"
    form="editorForm"
    onclick="if (document.getElementById('editorForm').checkValidity()) { document.getElementById('dashMsg').textContent = 'বাইরের হেডার বাটন থেকে Publish সফল!'; return false; }"
    style="background: #22C55E; color: #050806; border: none; padding: 6px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;"
  >
    Header Publish
  </button>
</div>

<form id="editorForm" action="/publish" method="post" style="font-family: sans-serif; max-width: 340px; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
  <label for="edTitle"><strong>গাইডের নাম (required):</strong></label><br>
  <input id="edTitle" name="title" type="text" required placeholder="শিরোনাম লেখো..." style="width: 100%; padding: 7px; margin: 5px 0 12px; border-radius: 6px;">

  <div style="display: flex; gap: 6px; flex-wrap: wrap;">
    <button type="submit" formaction="/draft" formnovalidate onclick="document.getElementById('dashMsg').textContent = 'Draft (/draft, no validation)'; return false;">
      Save Draft
    </button>
    <button type="submit" formaction="/preview" formtarget="_blank" onclick="if (document.getElementById('editorForm').checkValidity()) { document.getElementById('dashMsg').textContent = 'Preview opened (_blank)'; return false; }">
      Preview ↗
    </button>
    <button type="submit" onclick="if (document.getElementById('editorForm').checkValidity()) { document.getElementById('dashMsg').textContent = 'Published (/publish)!'; return false; }">
      Publish
    </button>
  </div>
  <p id="dashMsg" style="color: #22C55E; font-weight: bold; margin: 10px 0 0;"></p>
</form>`,
      hintBn: 'ফর্মের বাইরে থাকা বাটন বা ইনপুটে form="editorForm" দিলে তবেই তা ফর্মটির সাথে কাজ করবে।',
      hintEn: 'Any button or input outside </form> needs form="editorForm" matching the form id.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // Batch 10: canvas, svg, media, video, audio
  // ────────────────────────────────────────────────────────────
  canvas: {
    shortTitleBn: 'ক্যানভাস',
    shortTitleEn: 'Canvas',
    exercise: {
      promptBn: `নিচের \`<canvas>\` বোর্ডটি এখন একদম ফাঁকা! \`getContext('2d')\` ব্যবহার করে \`#22C55E\` রঙের একটি ভরাট আয়তক্ষেত্র (\`fillRect\`) এবং একটি সাদা লেখা (\`fillText\`) আঁকো।`,
      promptEn: `The \`<canvas>\` below is blank! Grab \`getContext('2d')\` and paint a \`#22C55E\` rectangle with \`fillRect\` plus crisp text with \`fillText\`.`,
      starterCode: `<canvas id="boxCanvas" width="300" height="140" style="border: 2px solid #22C55E; border-radius: 8px;"></canvas>
<script>
  const c = document.getElementById('boxCanvas');
  const ctx = c.getContext('2d');
  // এখানে fillStyle = '#22C55E' এবং ctx.fillRect(20, 20, 120, 70) লেখো
</script>`,
      solutionCode: `<canvas id="boxCanvas" width="300" height="140" style="border: 2px solid #22C55E; border-radius: 8px; background: #052e16;"></canvas>
<script>
  const c = document.getElementById('boxCanvas');
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#22C55E';
  ctx.fillRect(20, 25, 110, 80);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('Canvas 2D!', 150, 70);
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ক্যানভাসে একটি নতুন বৃত্ত বা জটিল পথ (path) আঁকার আগে কেন ctx.beginPath() কল করতে হয়?',
          questionEn: 'Why should you call ctx.beginPath() before starting a new circle or stroke path on a 2D canvas?',
          explanationBn: 'beginPath() কল না করলে নতুন আঁকাটি আগের পথের সাথে যুক্ত হয়ে যায় এবং stroke() দিলে সব পুরনো পথও আবার এঁকে ফেলে।',
          explanationEn: 'Without beginPath(), new sub-paths stay attached to previous shapes and ctx.stroke() redraws old paths too.',
          options: [
            { textBn: 'যাতে আগের পথের সাথে নতুন আঁকাটি জোড়া লেগে না যায়', textEn: 'To start a fresh path disconnected from previous shapes', isCorrect: true },
            { textBn: 'ক্যানভাসের ব্যাকগ্রাউন্ড সাদা করার জন্য', textEn: 'To turn the canvas background white', isCorrect: false },
            { textBn: 'SVG ফাইল ডাউনলোড করার জন্য', textEn: 'To export an SVG file automatically', isCorrect: false },
            { textBn: 'ক্যানভাস মুছে ফেলার জন্য', textEn: 'To erase the entire HTML element', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ক্যানভাসে গেমের অ্যানিমেশন চালানোর সময় প্রতিটি ফ্রেম আঁকার আগে স্ক্রিন পরিষ্কার করতে কোন মেথড ব্যবহার হয়?',
          questionEn: 'Which 2D context method clears a rectangular area of the canvas between animation frames?',
          explanationBn: 'ctx.clearRect(0, 0, canvas.width, canvas.height) পুরো ক্যানভাস পিক্সেল পরিষ্কার করে দেয়।',
          explanationEn: 'ctx.clearRect(0, 0, canvas.width, canvas.height) wipes pixels clean before drawing the next frame.',
          options: [
            { textBn: 'ctx.clearRect()', textEn: 'ctx.clearRect()', isCorrect: true },
            { textBn: 'ctx.deleteAll()', textEn: 'ctx.deleteAll()', isCorrect: false },
            { textBn: 'ctx.resetCSS()', textEn: 'ctx.resetCSS()', isCorrect: false },
            { textBn: 'ctx.eraseCanvas()', textEn: 'ctx.eraseCanvas()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `HTML \`<canvas>\` দিয়ে একটি **ট্রাফিক লাইট সিগন্যাল কার্ড** আঁকো, যেখানে কালো বক্সের ভেতর লাল, হলুদ ও সবুজ—এই ৩টি বৃত্ত থাকবে!`,
      briefEn: `Draw a classic **Traffic Signal Box** on \`<canvas>\` with a dark rounded housing and three stacked circles (red, yellow, green).`,
      tasksBn: [
        'HTML অ্যাট্রিবিউটে `width="180" height="240"` সেট করা একটি `<canvas>` নাও।',
        'মাঝখানে একটি গাঢ় `#0f172a` বক্স (`fillRect`) আঁকো।',
        '`beginPath()` + `arc(...)` ব্যবহার করে উপর-নিচ ৩টি (`#ef4444`, `#facc15`, `#22c55e`) বৃত্ত ভরাট করো।',
      ],
      tasksEn: [
        'Create a `<canvas>` with explicit HTML `width="180"` and `height="240"` attributes.',
        'Paint a dark `#0f172a` housing rectangle centered on the canvas.',
        'Use `beginPath()` + `arc()` to render red, yellow, and green signal lights vertically.',
      ],
      starterCode: `<canvas id="signal" width="180" height="240" style="border: 1px solid #22C55E; border-radius: 10px;"></canvas>
<script>
  const ctx = document.getElementById('signal').getContext('2d');
  // এখানে বক্স ও ৩টি arc বৃত্ত আঁকো
</script>`,
      solutionCode: `<canvas id="signal" width="180" height="240" style="border: 2px solid #22C55E; border-radius: 12px; background: #052e16;"></canvas>
<script>
  const ctx = document.getElementById('signal').getContext('2d');

  // সিগন্যাল বক্স
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(50, 20, 80, 200);

  const lights = [
    { y: 60, color: '#ef4444' },
    { y: 120, color: '#facc15' },
    { y: 180, color: '#22c55e' }
  ];

  for (const light of lights) {
    ctx.beginPath();
    ctx.arc(90, light.y, 22, 0, Math.PI * 2);
    ctx.fillStyle = light.color;
    ctx.fill();
  }
</script>`,
      hintBn: 'arc(x, y, radius, 0, Math.PI * 2) দিলে পূর্ণ গোল বৃত্ত তৈরি হয়।',
      hintEn: 'Pass startAngle = 0 and endAngle = Math.PI * 2 to ctx.arc() for a full circle.',
    },
  },

  svg: {
    shortTitleBn: 'SVG গ্রাফিক্স',
    shortTitleEn: 'SVG Graphics',
    exercise: {
      promptBn: `নিচের \`<svg>\` ক্যানভাসের ভেতরে একটি সবুজ বৃত্ত (\`<circle>\`) এবং মাঝখানে সাদা \`"OK"\` লেখা (\`<text>\`) যোগ করে একটা ক্লিন ব্যাজ বানাও।`,
      promptEn: `Complete the inline \`<svg>\` badge below by adding a centered green \`<circle>\` and bold white \`<text>\` saying \`"OK"\`.`,
      starterCode: `<svg width="140" height="140" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
  <!-- এখানে r="55" দিয়ে একটি <circle> এবং <text>OK</text> যোগ করো -->
</svg>`,
      solutionCode: `<svg width="140" height="140" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
  <circle cx="70" cy="70" r="55" fill="#22C55E" stroke="#052e16" stroke-width="5" />
  <text x="70" y="79" text-anchor="middle" fill="#050806" font-family="sans-serif" font-size="28" font-weight="bold">
    OK
  </text>
</svg>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনলাইন <svg> ট্যাগে viewBox="0 0 100 100" অ্যাট্রিবিউটটি কেন এত গুরুত্বপূর্ণ?',
          questionEn: 'Why is the viewBox attribute essential on responsive <svg> elements?',
          explanationBn: 'viewBox অভ্যন্তরীণ কো-অর্ডিনেট মাপ নির্ধারণ করে, যার ফলে পর্দা ছোট-বড় হলেও SVG আনুপাতিকভাবে সুন্দর স্কেল হয়।',
          explanationEn: 'viewBox defines the internal coordinate space so the vector graphic scales proportionally inside any container size.',
          options: [
            { textBn: 'এটি SVG-কে যেকোনো স্ক্রিনে সঠিকভাবে রিসাইজ ও স্কেল হতে সাহায্য করে', textEn: 'It defines the coordinate system so the SVG scales proportionally anywhere', isCorrect: true },
            { textBn: 'এটি SVG-এর অডিও চালু করে', textEn: 'It enables audio playback inside SVG', isCorrect: false },
            { textBn: 'এটি JPG ছবিকে SVG বানিয়ে দেয়', textEn: 'It converts JPEG files into vectors', isCorrect: false },
            { textBn: 'এটি সব কালার মুছে ফেলে', textEn: 'It removes all stroke colors', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোন কাজে HTML <svg>-এর চেয়ে <canvas> বেশি উপযুক্ত?',
          questionEn: 'Which use case is generally a better fit for <canvas> instead of <svg>?',
          explanationBn: 'SVG DOM-এর অংশ, তাই হাজার হাজার চলমান পার্টিকল বা 60fps গেম লুপে Canvas অনেক দ্রুত কাজ করে।',
          explanationEn: 'Because SVG puts every shape into the DOM, <canvas> handles thousands of fast-moving particles or 60fps game loops much better.',
          options: [
            { textBn: 'হাজার হাজার চলমান বস্তু নিয়ে 60fps HTML5 গেম তৈরি', textEn: 'A 60fps game animating thousands of moving sprites/particles', isCorrect: true },
            { textBn: 'ওয়েবসাইটের হেডারের রেসপনসিভ লোগো', textEn: 'A crisp responsive header logo', isCorrect: false },
            { textBn: 'বাটনের ভেতরে ছোট ডাউনলোড আইকন', textEn: 'Small UI icons inside buttons', isCorrect: false },
            { textBn: 'SEO ফ্রেন্ডলি ভেক্টর ব্যাজ', textEn: 'Scalable crisp badges', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `কোনো ছবি বা লাইব্রেরি ছাড়াই শুধু **\`<svg>\`** দিয়ে একটি **বাংলাদেশের পতাকা কার্ড** তৈরি করো—সবুজ \`<rect>\`-এর মাঝখানে লাল \`<circle>\` বসিয়ে।`,
      briefEn: `Craft a crisp vector **Badge Flag Card** using pure inline **\`<svg>\`** (` + '`rect`' + `, ` + '`circle`' + `, and ` + '`text`' + `) with zero external images.`,
      tasksBn: [
        'রেশিও ঠিক রাখতে `viewBox="0 0 240 160"` সহ `<svg>` বানাও।',
        'সবুজ (`#006a4e`) আয়তক্ষেত্র `<rect>` এবং ভেতরে লাল (`#f42a41`) `<circle>` আঁকো।',
        'নিচে একটি `<text>` ক্যাপশন যোগ করো।',
      ],
      tasksEn: [
        'Set up an `<svg>` with `viewBox="0 0 240 160"`.',
        'Render a `#006a4e` `<rect>` flag body and a slightly left-of-center `#f42a41` `<circle>`.',
        'Add a clean `<text>` caption beneath the flag inside the SVG.',
      ],
      starterCode: `<svg width="240" height="160" viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
  <!-- এখানে rect, circle এবং text বসাও -->
</svg>`,
      solutionCode: `<svg width="240" height="160" viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" style="border-radius: 10px;">
  <rect x="10" y="10" width="220" height="120" rx="10" fill="#006a4e" />
  <circle cx="110" cy="70" r="36" fill="#f42a41" />
  <text x="120" y="150" text-anchor="middle" fill="#22C55E" font-family="sans-serif" font-size="13" font-weight="bold">
    100% Pure SVG Vector
  </text>
</svg>`,
      hintBn: 'circle ট্যাগে cx="110" cy="70" আর rect-এ fill="#006a4e" দিলে দেখতে একদম নিখুঁত হবে।',
      hintEn: 'Place the red <circle> slightly toward the hoist side (cx="110") for authentic proportions.',
    },
  },

  media: {
    shortTitleBn: 'মিডিয়া গাইড',
    shortTitleEn: 'Multimedia',
    exercise: {
      promptBn: `নিচের কার্ডে একটি ভুল ফরম্যাটের পরামর্শ লেখা আছে (\`.avi\` আর \`.wav\`)! ওয়েবের উপযোগী আধুনিক ফরম্যাট (\`.mp4\` / \`.webm\` ও \`.mp3\`) দিয়ে তালিকাটি আপডেট করো এবং \`<figcaption>\` ঠিক করো।`,
      promptEn: `Update the outdated web-media checklist inside the \`<figure>\` below so it recommends modern \`MP4 (H.264)\`, \`WebM\`, and \`MP3\` formats instead of \`AVI\`/\`Flash\`.`,
      starterCode: `<figure style="font-family: sans-serif; max-width: 320px; margin: 0; padding: 12px; border: 1px solid #22C55E; border-radius: 8px;">
  <ul style="margin: 0 0 8px; padding-left: 18px;">
    <li>ভিডিও: শুধু .avi এবং .swf ব্যবহার করো</li>
    <li>অডিও: সব পডকাস্টে বিশাল .wav দাও</li>
  </ul>
  <figcaption>পুরনো প্লাগ-ইন গাইড</figcaption>
</figure>`,
      solutionCode: `<figure style="font-family: sans-serif; max-width: 320px; margin: 0; padding: 12px; border: 1px solid #22C55E; border-radius: 8px;">
  <ul style="margin: 0 0 8px; padding-left: 18px;">
    <li><strong>ভিডিও:</strong> <code>.mp4</code> (H.264) এবং ব্যাকআপ হিসেবে <code>.webm</code></li>
    <li><strong>অডিও:</strong> কম্প্রেসড <code>.mp3</code> বা <code>.ogg</code></li>
  </ul>
  <figcaption style="font-size: 13px; color: #22C55E;">HTML5 নেটিভ মিডিয়া স্ট্যান্ডার্ড — প্লাগ-ইন ছাড়াই চলে!</figcaption>
</figure>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML5 মিডিয়া ট্যাগ (<video>, <audio>) আসার আগে ওয়েবে ভিডিও চালানোর জন্য কোন পুরনো প্রযুক্তির ওপর নির্ভর করতে হতো?',
          questionEn: 'Which third-party browser plugin was widely required for web video before native HTML5 media elements replaced it?',
          explanationBn: 'HTML5 আসার আগে Adobe Flash (বা Silverlight) প্লাগ-ইন ছাড়া বেশিরভাগ ওয়েবসাইটে ভিডিও চলত না, যা এখন সম্পূর্ণ অচল।',
          explanationEn: 'Before HTML5 <video> and <audio>, sites relied heavily on plugins like Adobe Flash and Silverlight.',
          options: [
            { textBn: 'Adobe Flash / Silverlight প্লাগ-ইন', textEn: 'Adobe Flash / Silverlight plugins', isCorrect: true },
            { textBn: 'SVG ভেক্টর ইঞ্জিন', textEn: 'SVG vector engine', isCorrect: false },
            { textBn: 'HTML Canvas 2D', textEn: 'HTML Canvas 2D', isCorrect: false },
            { textBn: 'CSS Grid Layout', textEn: 'CSS Grid Layout', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'একই <video> এলিমেন্টের ভেতর .mp4 এবং .webm দুই ফরম্যাট রাখলে ব্রাউজার কী করে?',
          questionEn: 'When you stack both .mp4 and .webm <source> options inside one media tag, how does the browser choose?',
          explanationBn: 'ব্রাউজার উপর থেকে নিচে একেকটি <source> চেক করে এবং প্রথম যে ফরম্যাট/কোডেকটি সাপোর্ট করে সেটিই প্লে করে।',
          explanationEn: 'The browser scans <source> tags from top to bottom and plays the first format/codec it supports.',
          options: [
            { textBn: 'উপর থেকে প্রথম যে ফরম্যাটটি সে সাপোর্ট করে সেটিই চালায়', textEn: 'It plays the first source format it recognizes from top to bottom', isCorrect: true },
            { textBn: 'দুটো ভিডিও একসাথে ডাবল স্পিডে চালায়', textEn: 'It plays both files simultaneously', isCorrect: false },
            { textBn: 'সবসময় শেষ ফাইলটি চালায়', textEn: 'It always skips straight to the last source', isCorrect: false },
            { textBn: 'এরর দেখিয়ে পেজ বন্ধ করে', textEn: 'It throws an error and halts the page', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `Web Audio API এবং সিম্যান্টিক HTML দিয়ে একটি **মিনি সাউন্ড-বোর্ড (Soundboard Card)** তৈরি করো—যেখানে ২টি আলাদা মিডিয়া বাটনে চাপ দিলে দুটি ভিন্ন ফ্রিকোয়েন্সির সাউন্ড বাজবে!`,
      briefEn: `Build a plugin-free **Mini Web Soundboard** with two accessible buttons that play distinct tones via the browser AudioContext.`,
      tasksBn: [
        'একটি `<section>` কার্ডের ভেতরে পরিষ্কার শিরোনাম ও ২টি `<button>` রাখো।',
        'প্রথম বাটনে ক্লিক করলে `440Hz` ও দ্বিতীয় বাটনে ক্লিক করলে `660Hz` টোন বাজাও।',
        'কোন বাটনটি প্লে হলো তা স্ক্রিনে একটা স্ট্যাটাস `<p>`-এ দেখাও।',
      ],
      tasksEn: [
        'Create a `<section>` soundboard card with a clear heading and two `<button>` triggers.',
        'Play a `440Hz` note for the first button and a `660Hz` note for the second.',
        'Display which sound clip just played inside a live status paragraph.',
      ],
      starterCode: `<section style="font-family: sans-serif; max-width: 320px; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
  <h3 style="margin-top: 0;">সাউন্ডবোর্ড</h3>
  <!-- এখানে ২টি বাটন ও Web Audio স্ক্রিপ্ট যোগ করো -->
</section>`,
      solutionCode: `<section style="font-family: sans-serif; max-width: 320px; padding: 14px; border: 2px solid #22C55E; border-radius: 12px; background: #052e16; color: #f8fafc;">
  <h3 style="margin: 0 0 10px; color: #4ADE80;">🎧 ওয়েব সাউন্ডবোর্ড</h3>
  <div style="display: flex; gap: 8px;">
    <button onclick="beep(440, 'নোট A (440Hz)')" style="flex: 1; padding: 8px; border-radius: 6px; border: none; background: #22C55E; color: #050806; font-weight: bold; cursor: pointer;">নোট A</button>
    <button onclick="beep(660, 'নোট E (660Hz)')" style="flex: 1; padding: 8px; border-radius: 6px; border: none; background: #FACC15; color: #050806; font-weight: bold; cursor: pointer;">নোট E</button>
  </div>
  <p id="sbOut" style="margin: 10px 0 0; font-size: 13px; color: #cbd5e1;">যেকোনো বাটনে ট্যাপ করো</p>
</section>
<script>
  function beep(freq, label) {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.value = freq;
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.16);
    document.getElementById('sbOut').textContent = 'প্লে হচ্ছে: ' + label;
  }
</script>`,
      hintBn: 'AudioContext দিয়ে osc.frequency.value বদলেই আলাদা আলাদা মিউজিক নোট বাজানো যায়।',
      hintEn: 'Reuse one small helper function beep(freq, label) that sets osc.frequency.value dynamically.',
    },
  },

  video: {
    shortTitleBn: 'ভিডিও ট্যাগ',
    shortTitleEn: 'Video',
    exercise: {
      promptBn: `নিচের \`<video>\` ট্যাগে \`controls\` না থাকায় ইউজার ভিডিওটি চালাতেই পারছে না, এবং ব্যাকগ্রাউন্ড অটোপ্লে-ও বন্ধ হয়ে আছে! \`controls\`, \`muted\`, এবং \`playsinline\` যোগ করো।`,
      promptEn: `Fix the broken \`<video>\` tag below by adding \`controls\`, \`muted\`, and \`playsinline\` plus a friendly fallback message.`,
      starterCode: `<video width="300" height="170" autoplay style="border: 2px solid #22C55E; border-radius: 8px; background: #052e16;">
  <source src="demo.mp4" type="video/mp4">
</video>`,
      solutionCode: `<video width="300" height="170" controls autoplay muted loop playsinline style="border: 2px solid #22C55E; border-radius: 8px; background: #052e16;">
  <source src="demo.mp4" type="video/mp4">
  <source src="demo.webm" type="video/webm">
  তোমার ব্রাউজার HTML5 ভিডিও সাপোর্ট করে না।
</video>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'মোবাইল (বিশেষ করে iPhone Safari)-এ ভিডিও পেজের ভেতরেই প্লে না হয়ে জোর করে ফুল-স্ক্রিনে চলে যাওয়া আটকাতে কোন অ্যাট্রিবিউট লাগে?',
          questionEn: 'Which attribute prevents iOS Safari from forcing an inline webpage video into fullscreen automatically when played?',
          explanationBn: 'playsinline অ্যাট্রিবিউট থাকলে iPhone/iPad-এও ভিডিওটি পেজের ভেতরের নির্ধারিত জায়গাতেই প্লে হয়।',
          explanationEn: 'Adding playsinline tells mobile browsers like iOS Safari to play the video right inside the page layout.',
          options: [
            { textBn: 'playsinline', textEn: 'playsinline', isCorrect: true },
            { textBn: 'poster', textEn: 'poster', isCorrect: false },
            { textBn: 'loop', textEn: 'loop', isCorrect: false },
            { textBn: 'preload', textEn: 'preload', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ভিডিও প্লেয়ারের ভেতরে বাংলা বা ইংরেজি সাবটাইটেল (Closed Captions) যোগ করতে কোন HTML ট্যাগ ব্যবহার করা হয়?',
          questionEn: 'Which HTML element goes inside <video> to attach WebVTT subtitles or captions?',
          explanationBn: '<track src="subtitles.vtt" kind="subtitles" srclang="bn" label="বাংলা"> ব্যবহার করলে ভিডিওতে সাবটাইটেল যুক্ত হয়।',
          explanationEn: 'The <track> element attaches external .vtt subtitle or caption files directly to <video> and <audio>.',
          options: [
            { textBn: '<track>', textEn: '<track>', isCorrect: true },
            { textBn: '<caption>', textEn: '<caption>', isCorrect: false },
            { textBn: '<subtitle>', textEn: '<subtitle>', isCorrect: false },
            { textBn: '<source>', textEn: '<source>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `JavaScript ক্যানভাস স্ট্রিম ব্যবহার করে একটি সম্পূর্ণ **ইন্টারঅ্যাক্টিভ কাস্টম ভিডিও কন্ট্রোল প্যানেল** বানাও—যাতে নিজস্ব Play/Pause এবং Mute বাটন থাকবে!`,
      briefEn: `Build a custom **Mini Video Player** wired to a live canvas stream with dedicated Play/Pause and Mute toggle buttons.`,
      tasksBn: [
        'একটি `<video id="vPlayer" width="320" height="180" playsinline>` রাখো এবং ক্যানভাস স্ট্রিম (`captureStream`) যুক্ত করো।',
        'নিচে নিজস্ব **"Play / Pause"** এবং **"Mute / Unmute"** বাটন তৈরি করো।',
        'JavaScript-এ `vPlayer.play()`, `vPlayer.pause()`, এবং `vPlayer.muted` ব্যবহার করে কন্ট্রোল দাও।',
      ],
      tasksEn: [
        'Create `<video id="vPlayer" width="320" height="180" playsinline>` fed by a live canvas stream.',
        'Add custom **Play / Pause** and **Mute / Unmute** buttons below the player.',
        'Toggle `vPlayer.paused` and `vPlayer.muted` while updating an on-screen status label.',
      ],
      starterCode: `<video id="vPlayer" width="320" height="180" playsinline style="border: 2px solid #22C55E; border-radius: 10px; background: #052e16;"></video>
<div style="margin-top: 8px;">
  <!-- Play/Pause ও Mute বাটন ও স্ট্রিম স্ক্রিপ্ট লেখো -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 340px;">
  <video id="vPlayer" width="320" height="180" playsinline muted style="border: 2px solid #22C55E; border-radius: 10px; background: #052e16; max-width: 100%;"></video>
  <div style="display: flex; gap: 8px; margin-top: 8px;">
    <button onclick="togglePlay()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">Play / Pause</button>
    <button onclick="toggleMute()" style="background: transparent; color: #22C55E; border: 1px solid #22C55E; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">Mute / Unmute</button>
  </div>
  <p id="vpInfo" style="font-size: 13px; color: #4ADE80; margin-top: 6px;">Ready</p>
</div>
<canvas id="vc" width="320" height="180" style="display: none;"></canvas>
<script>
  const vc = document.getElementById('vc');
  const vcx = vc.getContext('2d');
  let x = 0;
  setInterval(() => {
    x = (x + 4) % 320;
    vcx.fillStyle = '#052e16';
    vcx.fillRect(0, 0, 320, 180);
    vcx.fillStyle = '#FACC15';
    vcx.beginPath();
    vcx.arc(x, 90, 22, 0, Math.PI * 2);
    vcx.fill();
  }, 40);

  const vp = document.getElementById('vPlayer');
  if (vc.captureStream) vp.srcObject = vc.captureStream(25);

  function togglePlay() {
    if (vp.paused) vp.play();
    else vp.pause();
    updateInfo();
  }
  function toggleMute() {
    vp.muted = !vp.muted;
    updateInfo();
  }
  function updateInfo() {
    document.getElementById('vpInfo').textContent = (vp.paused ? 'Paused' : 'Playing') + ' | ' + (vp.muted ? 'Muted' : 'Sound On');
  }
</script>`,
      hintBn: 'video এলিমেন্টে .paused প্রোপার্টি চেক করে .play() বা .pause() কল করতে হয়।',
      hintEn: 'Check vp.paused to decide whether to call vp.play() or vp.pause().',
    },
  },

  audio: {
    shortTitleBn: 'অডিও ট্যাগ',
    shortTitleEn: 'Audio',
    exercise: {
      promptBn: `নিচের \`<audio>\` ট্যাগটি পর্দায় একদমই দেখা যাচ্ছে না এবং MP3 ছাড়া ব্যাকআপ ফরম্যাটও নেই! এতে \`controls\`, \`preload="metadata"\`, এবং একটি \`.ogg\` ফলব্যাক \`<source>\` যোগ করো।`,
      promptEn: `Make the invisible \`<audio>\` element below visible and resilient by adding \`controls\`, \`preload="metadata"\`, and an \`audio/ogg\` fallback \`<source>\`.`,
      starterCode: `<audio>
  <source src="podcast.mp3" type="audio/mpeg">
</audio>`,
      solutionCode: `<audio controls preload="metadata" style="width: 100%; max-width: 320px;">
  <source src="podcast.mp3" type="audio/mpeg">
  <source src="podcast.ogg" type="audio/ogg">
  তোমার ব্রাউজার audio প্লেয়ার সাপোর্ট করে না।
</audio>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন <audio> অ্যাট্রিবিউট দিলে গান বা ভয়েস ক্লিপ শেষ হওয়ার সাথে সাথে বিরতি ছাড়া আবার প্রথম থেকে শুরু হয়?',
          questionEn: 'Which boolean attribute makes an <audio> track restart from the beginning automatically when it finishes?',
          explanationBn: 'loop অ্যাট্রিবিউট যোগ করলে অডিও শেষ হওয়া মাত্র স্বয়ংক্রিয়ভাবে আবার বাজতে শুরু করে।',
          explanationEn: 'The loop attribute restarts playback automatically once the track reaches the end.',
          options: [
            { textBn: 'loop', textEn: 'loop', isCorrect: true },
            { textBn: 'repeat', textEn: 'repeat', isCorrect: false },
            { textBn: 'controls', textEn: 'controls', isCorrect: false },
            { textBn: 'preload', textEn: 'preload', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'HTML5-এ OGG ফরম্যাটের অডিও <source> লিখতে সঠিক MIME type কোনটি?',
          questionEn: 'What is the correct MIME type attribute for an Ogg audio <source> element?',
          explanationBn: 'MP3-এর জন্য type="audio/mpeg" আর OGG-এর জন্য type="audio/ogg" ব্যবহার করা হয়।',
          explanationEn: 'Use type="audio/mpeg" for MP3 files and type="audio/ogg" for Ogg audio streams.',
          options: [
            { textBn: 'type="audio/ogg"', textEn: 'type="audio/ogg"', isCorrect: true },
            { textBn: 'type="audio/mp3"', textEn: 'type="audio/mp3"', isCorrect: false },
            { textBn: 'type="sound/ogg"', textEn: 'type="sound/ogg"', isCorrect: false },
            { textBn: 'type="media/ogg"', textEn: 'type="media/ogg"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **লার্নিং পডকাস্ট কার্ড** বানাও যেখানে নিজস্ব WAV অডিও জেনারেটরের মাধ্যমে \`<audio controls>\` চলবে এবং বাটনে চাপ দিলে অডিও \`0.5x\` থেকে \`1.5x\` স্পিডে বদলানো যাবে (` + '`playbackRate`' + `)!`,
      briefEn: `Create a **Podcast Speed Card** featuring a generated playable WAV inside \`<audio controls>\` and buttons to switch \`playbackRate\` between \`1x\` and \`1.5x\`.`,
      tasksBn: [
        'একটি `<audio id="pod" controls style="width: 100%;">` রাখো।',
        'JS দিয়ে ছোট একটি WAV ব্লব তৈরি করে `pod.src` হিসেবে সেট করো যেন অফলাইনেও প্লে হয়।',
        '`1x` ও `1.5x` বাটন যোগ করো যা ক্লিকে `pod.playbackRate` বদলাবে।',
      ],
      tasksEn: [
        'Add `<audio id="pod" controls style="width: 100%;">` inside a styled card.',
        'Generate a short playable WAV Blob URL in JS so playback works offline.',
        'Wire `1x` and `1.5x` speed buttons updating `pod.playbackRate`.',
      ],
      starterCode: `<div style="font-family: sans-serif; max-width: 330px;">
  <audio id="pod" controls style="width: 100%;"></audio>
  <!-- এখানে স্পিড বাটন ও WAV লোডার স্ক্রিপ্ট বসাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 330px; padding: 14px; border: 2px solid #22C55E; border-radius: 12px; background: #052e16; color: #f8fafc;">
  <strong style="display: block; margin-bottom: 8px; color: #4ADE80;">🎙️ DevSchool পডকাস্ট</strong>
  <audio id="pod" controls style="width: 100%;"></audio>
  <div style="display: flex; gap: 8px; margin-top: 8px;">
    <button onclick="setRate(1)" style="padding: 5px 12px; border-radius: 6px; border: none; background: #22C55E; color: #050806; font-weight: bold; cursor: pointer;">1x Normal</button>
    <button onclick="setRate(1.5)" style="padding: 5px 12px; border-radius: 6px; border: 1px solid #22C55E; background: transparent; color: #22C55E; font-weight: bold; cursor: pointer;">1.5x Fast</button>
  </div>
  <p id="rateMsg" style="margin: 8px 0 0; font-size: 13px; color: #cbd5e1;">স্পিড: 1x</p>
</div>
<script>
  (function () {
    const rate = 8000, len = rate * 2;
    const buf = new ArrayBuffer(44 + len);
    const v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + len, true); w(8, 'WAVEfmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
    w(36, 'data'); v.setUint32(40, len, true);
    for (let i = 0; i < len; i++) {
      v.setUint8(44 + i, 128 + Math.round(42 * Math.sin(2 * Math.PI * 392 * i / rate)));
    }
    document.getElementById('pod').src = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  })();
  function setRate(r) {
    document.getElementById('pod').playbackRate = r;
    document.getElementById('rateMsg').textContent = 'স্পিড: ' + r + 'x';
  }
</script>`,
      hintBn: 'HTML5 audio/video এলিমেন্টের playbackRate প্রোপার্টি বদলেই প্লেব্যাক স্পিড নিয়ন্ত্রণ করা যায়।',
      hintEn: 'Assign pod.playbackRate = 1.5 in JavaScript to speed up native audio playback.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // Batch 11: plug-ins, youtube, geolocation, drag-and-drop, web-storage
  // ────────────────────────────────────────────────────────────
  'plug-ins': {
    shortTitleBn: 'প্লাগ-ইন ও এমবেড',
    shortTitleEn: 'Plug-ins',
    exercise: {
      promptBn: `নিচের \`<embed>\` ট্যাগে কোনো ফলব্যাক মেসেজ রাখার সুযোগ নেই! এটিকে \`<object>\` ট্যাগে বদলে \`type="image/svg+xml"\` দাও এবং ভেতরে *"ডাউনলোড করুন"* ফলব্যাক লেখা যোগ করো।`,
      promptEn: `Convert the void \`<embed>\` below into an \`<object>\` element with \`type="image/svg+xml"\` and a clean nested fallback download link inside \`</object>\`.`,
      starterCode: `<embed
  type="image/svg+xml"
  src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='80'%3E%3Crect width='260' height='80' rx='10' fill='%23052e16'/%3E%3Ctext x='20' y='46' fill='%234ADE80' font-family='sans-serif' font-size='16'%3EEmbedded Resource%3C/text%3E%3C/svg%3E"
  width="260"
  height="80"
>`,
      solutionCode: `<object
  type="image/svg+xml"
  data="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='80'%3E%3Crect width='260' height='80' rx='10' fill='%23052e16'/%3E%3Ctext x='20' y='46' fill='%234ADE80' font-family='sans-serif' font-size='16'%3ESafe Object + Fallback%3C/text%3E%3C/svg%3E"
  width="260"
  height="80"
>
  প্রিভিউ লোড হয়নি — <a href="#download">ডকুমেন্ট ডাউনলোড করো</a>।
</object>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '<object> ট্যাগে ফাইল বা PDF-এর ঠিকানা (URL) বসানোর জন্য src-এর বদলে কোন অ্যাট্রিবিউট ব্যবহার করা হয়?',
          questionEn: 'Which attribute specifies the resource URL on an <object> element (instead of src)?',
          explanationBn: '<embed> বা <img>-এ src ব্যবহৃত হয়, কিন্তু <object> ট্যাগে ফাইলের ঠিকানা দিতে data="..." অ্যাট্রিবিউট ব্যবহার করতে হয়।',
          explanationEn: 'Unlike <img> or <embed>, the <object> tag takes the resource URL via its data attribute.',
          options: [
            { textBn: 'data="..."', textEn: 'data="..."', isCorrect: true },
            { textBn: 'href="..."', textEn: 'href="..."', isCorrect: false },
            { textBn: 'source="..."', textEn: 'source="..."', isCorrect: false },
            { textBn: 'link="..."', textEn: 'link="..."', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'মোবাইল ব্রাউজারে এমবেড করা PDF ফাইল না খুললে <object>-এর ভেতরে কী রাখা সবচেয়ে ভালো অভ্যাস?',
          questionEn: 'What should you place inside <object data="brochure.pdf" type="application/pdf">...</object> in case a mobile browser declines inline PDF rendering?',
          explanationBn: 'অনেক মোবাইল ব্রাউজার ইনলাইন PDF দেখায় না, তাই ভেতরে একটি <a> ডাউনলোড লিংক রাখলে ইউজার সরাসরি ফাইলটি নামিয়ে নিতে পারে।',
          explanationEn: 'Putting a clear download link inside <object> ensures mobile users can still view or download the PDF.',
          options: [
            { textBn: 'ফাইলটি ডাউনলোড করার একটি <a> লিংক', textEn: 'A fallback <a> download link for the PDF', isCorrect: true },
            { textBn: 'একটি <marquee> স্ক্রল টেক্সট', textEn: 'A scrolling <marquee> banner', isCorrect: false },
            { textBn: 'একটি ফাঁকা <embed> ট্যাগ', textEn: 'An empty <embed> tag', isCorrect: false },
            { textBn: 'কোনো কিছু রাখার প্রয়োজন নেই', textEn: 'Nothing—nested tags inside <object> are invalid', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **কোর্স সিলেবাস কার্ড** বানাও যেখানে \`<object>\`-এর ভেতর এমবেড করা ভেক্টর ব্যাজ থাকবে এবং নিচে \`type\` ও ফলব্যাক ডাউনলোড অপশন দেখাবে।`,
      briefEn: `Build a **Document Preview Card** using an \`<object>\` embed with explicit dimensions, \`type\`, nested fallback link, and caption box.`,
      tasksBn: [
        'একটি `<figure>` কার্ড তৈরি করে `<object data="..." type="image/svg+xml" width="280" height="100">` বসাও।',
        '`<object>` ও `</object>`-এর মাঝখানে ডাউনলোড লিংকসহ ফলব্যাক টেক্সট লেখো।',
        'নিচে `<figcaption>`-এ লিখো কেন ফ্ল্যাশের বদলে আধুনিক HTML এমবেড নিরাপদ।',
      ],
      tasksEn: [
        'Wrap `<object data="..." type="image/svg+xml" width="280" height="100">` inside a `<figure>` card.',
        'Include a helpful nested fallback `<a href="#">` link between `<object>` and `</object>`.',
        'Add a `<figcaption>` explaining why modern HTML replaced legacy plug-ins.',
      ],
      starterCode: `<figure style="font-family: sans-serif; max-width: 300px; margin: 0;">
  <!-- এখানে <object>...</object> ও <figcaption> বসাও -->
</figure>`,
      solutionCode: `<figure style="font-family: sans-serif; max-width: 300px; margin: 0; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
  <object
    type="image/svg+xml"
    data="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='270' height='95'%3E%3Crect width='270' height='95' rx='10' fill='%23052e16' stroke='%2322C55E' stroke-width='2'/%3E%3Ctext x='18' y='42' fill='%234ADE80' font-family='sans-serif' font-size='16' font-weight='bold'%3EHTML Syllabus v2%3C/text%3E%3Ctext x='18' y='68' fill='%23cbd5e1' font-family='sans-serif' font-size='12'%3EVector / PDF Object Preview%3C/text%3E%3C/svg%3E"
    width="270"
    height="95"
  >
    ব্রাউজার প্রিভিউ দেখাচ্ছে না — <a href="#pdf">PDF ডাউনলোড করো</a>
  </object>
  <figcaption style="margin-top: 8px; font-size: 12px; color: #22C55E;">
    নিরাপদ HTML5 এমবেড (কোনো Flash প্লাগ-ইন নেই)
  </figcaption>
</figure>`,
      hintBn: 'src নয়, <object>-এ অবশ্যই data অ্যাট্রিবিউট দিতে হবে এবং ভেতরে </object> দিয়ে বন্ধ করতে হবে।',
      hintEn: 'Use data="..." on <object> and close it with </object> after your fallback text.',
    },
  },

  youtube: {
    shortTitleBn: 'YouTube এমবেড',
    shortTitleEn: 'YouTube',
    exercise: {
      promptBn: `নিচের লিংকটি \`youtube.com/watch?v=...\` হওয়ায় \`<iframe>\`-এ চলবে না! এটিকে \`youtube-nocookie.com/embed/M7lc1UVf-VE?mute=1\` বানিয়ে এবং \`aspect-ratio: 16 / 9\` দিয়ে রেসপনসিভ করো।`,
      promptEn: `Fix the non-embeddable \`watch?v=\` URL below by converting it to \`youtube-nocookie.com/embed/M7lc1UVf-VE\` and styling it with \`aspect-ratio: 16 / 9\`.`,
      starterCode: `<!-- watch?v= পাল্টে /embed/ এবং width/height পাল্টে responsive করো -->
<iframe width="800" height="500" src="https://www.youtube.com/watch?v=M7lc1UVf-VE"></iframe>`,
      solutionCode: `<div style="max-width: 480px;">
  <iframe
    style="width: 100%; aspect-ratio: 16 / 9; border: 2px solid #22C55E; border-radius: 10px;"
    src="https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?mute=1"
    title="YouTube video player"
    loading="lazy"
    allowfullscreen
  ></iframe>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'YouTube ভিডিও এমবেড করার সময় গোপনীয়তা রক্ষার্থে ট্র্যাকিং কুকি কমাতে কোন ডোমেইন ব্যবহার করা হয়?',
          questionEn: 'Which official YouTube embed domain avoids setting tracking cookies until the visitor actively clicks Play?',
          explanationBn: 'youtube-nocookie.com/embed/VIDEO_ID ব্যবহার করলে ইউজার প্লে করার আগ পর্যন্ত কুকি সেট হয় না।',
          explanationEn: 'Using youtube-nocookie.com/embed/VIDEO_ID enables YouTube privacy-enhanced mode.',
          options: [
            { textBn: 'youtube-nocookie.com/embed/...', textEn: 'youtube-nocookie.com/embed/...', isCorrect: true },
            { textBn: 'youtube-private.org/watch/...', textEn: 'youtube-private.org/watch/...', isCorrect: false },
            { textBn: 'youtu.be/raw/...', textEn: 'youtu.be/raw/...', isCorrect: false },
            { textBn: 'youtube.com/mp4/...', textEn: 'youtube.com/mp4/...', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'মোবাইল ও ডেস্কটপ দুই স্ক্রিনেই YouTube <iframe> সুন্দর 16:9 রেশিওতে ফিট করতে কোন CSS প্রোপার্টি সেরা?',
          questionEn: 'Which modern CSS rule keeps an <iframe> YouTube player responsive at an exact widescreen 16:9 ratio on mobile screens?',
          explanationBn: 'width: 100%; এবং aspect-ratio: 16 / 9; দিলে হার্ডকোডেড পিক্সেল ছাড়াই সব স্ক্রিনে ১৬:৯ অনুপাত বজায় থাকে।',
          explanationEn: 'Pairing width: 100% with aspect-ratio: 16 / 9 scales the player fluidly while preserving the 16:9 widescreen ratio.',
          options: [
            { textBn: 'width: 100%; aspect-ratio: 16 / 9;', textEn: 'width: 100%; aspect-ratio: 16 / 9;', isCorrect: true },
            { textBn: 'width: 800px; overflow: hidden;', textEn: 'width: 800px; overflow: hidden;', isCorrect: false },
            { textBn: 'float: right; height: 999px;', textEn: 'float: right; height: 999px;', isCorrect: false },
            { textBn: 'display: inline; zoom: 2;', textEn: 'display: inline; zoom: 2;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **কাস্টম YouTube এমবেড লিংক ও কোড জেনারেটর** বানাও—যেখানে ইউজার যেকোনো ১১-অক্ষরের Video ID লিখে Start Time (সেকেন্ড) সেট করলে অটোমেটিক সম্পূর্ণ \`<iframe>\` HTML কোড তৈরি হবে!`,
      briefEn: `Build an **Interactive YouTube Embed Snippet Builder** where entering a video ID and start second generates the copy-ready responsive \`<iframe>\` markup.`,
      tasksBn: [
        'Video ID এবং Start Time (`start=`) নেওয়ার জন্য দুটি `<input>` রাখো।',
        'জেনারেট বাটন বা `oninput`-এ `/embed/{id}?start={sec}&rel=0` ইউআরএল বানাও।',
        'তৈরি হওয়া সম্পূর্ণ `<iframe ...>` কোডটি একটি `<pre>` বা `<code>` ব্লকে দেখাও।',
      ],
      tasksEn: [
        'Provide inputs for a 11-char YouTube Video ID and an optional start timestamp in seconds.',
        'Build the clean `https://www.youtube-nocookie.com/embed/{id}?start={sec}` string via JavaScript.',
        'Render the generated responsive `<iframe>` snippet inside a formatted `<pre>` block.',
      ],
      starterCode: `<div style="font-family: sans-serif; max-width: 350px;">
  <!-- Video ID, Start Time ইনপুট ও আউটপুট <pre> যোগ করো -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 350px; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
  <label for="vidId"><strong>Video ID:</strong></label><br>
  <input id="vidId" type="text" value="M7lc1UVf-VE" oninput="genCode()" style="width: 100%; padding: 6px; margin: 4px 0 8px;"><br>

  <label for="vidStart"><strong>শুরু হবে (সেকেন্ড):</strong></label><br>
  <input id="vidStart" type="number" min="0" value="30" oninput="genCode()" style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <pre id="ytCode" style="padding: 8px; background: #052e16; color: #4ADE80; border-radius: 6px; font-size: 11px; white-space: pre-wrap; margin: 0;"></pre>
</div>
<script>
  function genCode() {
    const id = document.getElementById('vidId').value.trim() || 'M7lc1UVf-VE';
    const sec = document.getElementById('vidStart').value || 0;
    const url = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?start=' + Number(sec);
    document.getElementById('ytCode').textContent = '<iframe style="width:100%;aspect-ratio:16/9" src="' + url + '" allowfullscreen></iframe>';
  }
  genCode();
</script>`,
      hintBn: 'encodeURIComponent(id) দিয়ে ইনপুট স্যানিটাইজ করে /embed/ লিংক বানাবে।',
      hintEn: 'Use encodeURIComponent(id) when interpolating the video ID into the embed URL.',
    },
  },

  geolocation: {
    shortTitleBn: 'জিওলোকেশন',
    shortTitleEn: 'Geolocation',
    exercise: {
      promptBn: `নিচের কোডে \`navigator.geolocation\` সাপোর্ট আছে কি না তা চেক করা হয়নি এবং এরর কলব্যাকও খালি! \`if (!navigator.geolocation)\` চেক আর পরিষ্কার এরর মেসেজ যোগ করো।`,
      promptEn: `Add proper feature detection (\`!navigator.geolocation\`) and an informative error callback inside \`getCurrentPosition()\` below.`,
      starterCode: `<button onclick="locate()" style="background: #22C55E; color: #050806; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold;">লোকেশন নাও</button>
<p id="gMsg" style="font-family: sans-serif;"></p>
<script>
  function locate() {
    const p = document.getElementById('gMsg');
    // এখানে !navigator.geolocation চেক এবং error callback বসাও
    navigator.geolocation.getCurrentPosition((pos) => {
      p.textContent = pos.coords.latitude + ', ' + pos.coords.longitude;
    });
  }
</script>`,
      solutionCode: `<button onclick="locate()" style="background: #22C55E; color: #050806; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">লোকেশন নাও</button>
<p id="gMsg" style="font-family: sans-serif; color: #22C55E; font-weight: bold;"></p>
<script>
  function locate() {
    const p = document.getElementById('gMsg');
    if (!navigator.geolocation) {
      p.textContent = 'Geolocation সাপোর্টেড নয়।';
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        p.textContent = pos.coords.latitude.toFixed(4) + ', ' + pos.coords.longitude.toFixed(4);
      },
      (err) => {
        p.textContent = 'পাওয়া যায়নি (Code ' + err.code + '): ' + err.message;
      }
    );
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ব্রাউজার Geolocation API-তে getCurrentPosition() সফল হলে রেজাল্ট অবজেক্টের কোন দুটি প্রোপার্টি থেকে অক্ষাংশ ও দ্রাঘিমাংশ পাওয়া যায়?',
          questionEn: 'In a Geolocation success callback receiving `pos`, which two properties return latitude and longitude?',
          explanationBn: 'pos.coords.latitude দিয়ে অক্ষাংশ এবং pos.coords.longitude দিয়ে দ্রাঘিমাংশ পাওয়া যায়।',
          explanationEn: 'Coordinates live under pos.coords.latitude and pos.coords.longitude.',
          options: [
            { textBn: 'pos.coords.latitude এবং pos.coords.longitude', textEn: 'pos.coords.latitude and pos.coords.longitude', isCorrect: true },
            { textBn: 'pos.gps.lat এবং pos.gps.lng', textEn: 'pos.gps.lat and pos.gps.lng', isCorrect: false },
            { textBn: 'pos.x এবং pos.y', textEn: 'pos.x and pos.y', isCorrect: false },
            { textBn: 'window.location.lat এবং window.location.lon', textEn: 'window.location.lat and window.location.lon', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ইউজার লোকেশন পারমিশন "Block" বা "Deny" করে দিলে এরর অবজেক্টের কোন err.code আসে?',
          questionEn: 'If a visitor denies location permission, what error code is passed to the Geolocation error callback?',
          explanationBn: 'err.code === 1 মানে PERMISSION_DENIED (২ = POSITION_UNAVAILABLE, ৩ = TIMEOUT)।',
          explanationEn: 'Error code 1 corresponds to PERMISSION_DENIED (while 2 = POSITION_UNAVAILABLE and 3 = TIMEOUT).',
          options: [
            { textBn: '1 (PERMISSION_DENIED)', textEn: '1 (PERMISSION_DENIED)', isCorrect: true },
            { textBn: '404 (NOT_FOUND)', textEn: '404 (NOT_FOUND)', isCorrect: false },
            { textBn: '500 (SERVER_ERROR)', textEn: '500 (SERVER_ERROR)', isCorrect: false },
            { textBn: '0 (SUCCESS)', textEn: '0 (SUCCESS)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **কো-অর্ডিনেট ও ম্যাপ লিংক কার্ড** বানাও—যা লাইভ \`Geolocation\` দিয়ে অবস্থান নেবে অথবা স্যান্ডবক্স/অফলাইন টেস্টের জন্য "ঢাকা ডেমো কো-অর্ডিনেট" বাটন দিয়ে \`Google Maps / OpenStreetMap\` লিংক তৈরি করে দেখাবে!`,
      briefEn: `Build a **Location Pin Card** that tries \`navigator.geolocation\` and also offers a fallback sample-city button to generate a clickable OpenStreetMap coordinate link.`,
      tasksBn: [
        '"লাইভ লোকেশন নাও" এবং "ডেমো ঢাকা (23.8103, 90.4125)" — দুটি বাটন রাখো।',
        'যেকোনো কো-অর্ডিনেট পেলে সেটিকে স্ক্রিনে দেখাও এবং একটি OpenStreetMap লিংক তৈরি করো।',
        '`err` কলব্যাকে পরিষ্কার বাংলা/ইংরেজি বার্তা দেখাও।',
      ],
      tasksEn: [
        'Add both a "Get Live Location" button and a "Use Demo Coords" test button.',
        'Display latitude/longitude cleanly and generate a dynamic OpenStreetMap URL.',
        'Handle permission denial gracefully without throwing console errors.',
      ],
      starterCode: `<div style="font-family: sans-serif; max-width: 340px;">
  <!-- দুটি বাটন ও রেজাল্ট কার্ড বানাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 340px; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <button onclick="getLive()" style="background: #22C55E; color: #050806; border: none; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">📍 লাইভ লোকেশন</button>
    <button onclick="showPin(23.8103, 90.4125, 'Dhaka Demo')" style="background: transparent; color: #22C55E; border: 1px solid #22C55E; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">ঢাকা ডেমো</button>
  </div>
  <div id="pinOut" style="margin-top: 10px; font-size: 13px;">যেকোনো একটি বাটন চাপো।</div>
</div>
<script>
  function showPin(lat, lon, label) {
    const mapUrl = 'https://www.openstreetmap.org/?mlat=' + lat + '&mlon=' + lon + '#map=14/' + lat + '/' + lon;
    document.getElementById('pinOut').innerHTML =
      '<strong>' + label + ':</strong> ' + lat.toFixed(4) + ', ' + lon.toFixed(4) +
      '<br><a href="' + mapUrl + '" target="_blank" rel="noopener" style="color:#22C55E;">ম্যাপে দেখো ↗</a>';
  }
  function getLive() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (p) => showPin(p.coords.latitude, p.coords.longitude, 'Live GPS'),
      () => { document.getElementById('pinOut').textContent = 'অনুমতি ব্লক করা আছে — ঢাকা ডেমো চাপো!'; }
    );
  }
</script>`,
      hintBn: 'https://www.openstreetmap.org/?mlat=LAT&mlon=LON দিয়ে সহজেই ফ্রি ম্যাপ লিংক তৈরি হয়।',
      hintEn: 'Interpolate latitude and longitude cleanly into an OpenStreetMap URL.',
    },
  },

  'drag-and-drop': {
    shortTitleBn: 'ড্র্যাগ ও ড্রপ',
    shortTitleEn: 'Drag & Drop',
    exercise: {
      promptBn: `নিচের কার্ডটি ড্র্যাগ করা যাচ্ছে না এবং ড্রপ জোনে \`event.preventDefault()\` না থাকায় ছাড়াও যাচ্ছে না! কার্ডে \`draggable="true"\` ও \`allowDrop\` ফাংশনে \`ev.preventDefault()\` যোগ করো।`,
      promptEn: `Fix the broken drag-and-drop board below by making the item \`draggable="true"\` and adding \`ev.preventDefault()\` inside \`allowDrop(ev)\`.`,
      starterCode: `<div style="display: flex; gap: 10px; font-family: sans-serif;">
  <div id="src" ondragover="allowDrop(event)" ondrop="dropIt(event)" style="width: 140px; height: 90px; padding: 8px; border: 2px dashed #64748b; border-radius: 8px;">
    <span id="chip" ondragstart="dragIt(event)" style="display: inline-block; padding: 6px 10px; background: #22C55E; color: #050806; border-radius: 6px; font-weight: bold;">টেনে আনো</span>
  </div>
  <div id="dst" ondragover="allowDrop(event)" ondrop="dropIt(event)" style="width: 140px; height: 90px; padding: 8px; border: 2px dashed #22C55E; border-radius: 8px;">Target</div>
</div>
<script>
  function dragIt(ev) { ev.dataTransfer.setData('text', ev.target.id); }
  function allowDrop(ev) { /* এখানে ev.preventDefault() দাও */ }
  function dropIt(ev) {
    ev.preventDefault();
    const el = document.getElementById(ev.dataTransfer.getData('text'));
    if (el) ev.currentTarget.appendChild(el);
  }
</script>`,
      solutionCode: `<div style="display: flex; gap: 10px; font-family: sans-serif;">
  <div id="src" ondragover="allowDrop(event)" ondrop="dropIt(event)" style="width: 140px; height: 90px; padding: 8px; border: 2px dashed #64748b; border-radius: 8px;">
    <span id="chip" draggable="true" ondragstart="dragIt(event)" style="display: inline-block; padding: 6px 10px; background: #22C55E; color: #050806; border-radius: 6px; font-weight: bold; cursor: grab;">টেনে আনো</span>
  </div>
  <div id="dst" ondragover="allowDrop(event)" ondrop="dropIt(event)" style="width: 140px; height: 90px; padding: 8px; border: 2px dashed #22C55E; border-radius: 8px;">Target</div>
</div>
<script>
  function dragIt(ev) { ev.dataTransfer.setData('text', ev.target.id); }
  function allowDrop(ev) { ev.preventDefault(); }
  function dropIt(ev) {
    ev.preventDefault();
    const el = document.getElementById(ev.dataTransfer.getData('text'));
    if (el) ev.currentTarget.appendChild(el);
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ondrop হ্যান্ডলারে কোন এলিমেন্টের ID সেভ করা হয়েছিল তা ফিরে পেতে ev.dataTransfer-এর কোন মেথড কল করতে হয়?',
          questionEn: 'Inside an ondrop handler, which method reads back the dragged element ID stored during ondragstart?',
          explanationBn: 'ondragstart-এ setData() দিয়ে সেভ করা মান ondrop-এ ev.dataTransfer.getData("text") দিয়ে পাওয়া যায়।',
          explanationEn: 'ev.dataTransfer.getData() retrieves the payload saved via ev.dataTransfer.setData().',
          options: [
            { textBn: 'ev.dataTransfer.getData(...)', textEn: 'ev.dataTransfer.getData(...)', isCorrect: true },
            { textBn: 'ev.dataTransfer.readId()', textEn: 'ev.dataTransfer.readId()', isCorrect: false },
            { textBn: 'ev.target.fetchData()', textEn: 'ev.target.fetchData()', isCorrect: false },
            { textBn: 'localStorage.getDrag()', textEn: 'localStorage.getDrag()', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ondrop ফাংশনে ev.target.appendChild(el)-এর বদলে ev.currentTarget.appendChild(el) লেখা নিরাপদ কেন?',
          questionEn: 'Why is using ev.currentTarget.appendChild(el) safer than ev.target.appendChild(el) inside a drop container?',
          explanationBn: 'যদি ড্রপ বক্সের ভেতর আরেকটি কার্ড বা শিরোনাম থাকে, ev.target ওই ভেতরের টেক্সটকে ধরে ফেলতে পারে; কিন্তু ev.currentTarget সবসময় মূল ড্রপ জোন বক্সকেই বোঝায়।',
          explanationEn: 'ev.target can point to an inner heading or sibling card inside the drop box, while ev.currentTarget always refers to the drop box itself.',
          options: [
            { textBn: 'কারণ ev.currentTarget সবসময় মূল ড্রপ বক্সকেই বোঝায়, ভেতরের শিশু ট্যাগকে নয়', textEn: 'Because ev.currentTarget always targets the drop container rather than nested child elements', isCorrect: true },
            { textBn: 'কারণ ev.target শুধু Chrome-এ কাজ করে', textEn: 'Because ev.target only works in Chrome', isCorrect: false },
            { textBn: 'কারণ currentTarget ডাটা সেভ করে রাখে', textEn: 'Because currentTarget writes to localStorage', isCorrect: false },
            { textBn: 'কারণ ev.target.appendChild HTML5-এ নেই', textEn: 'Because ev.target lacks appendChild', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **৩-টাস্ক স্কিল বোর্ড (Skills Sorter)** বানাও যেখানে ৩টি ট্যাগ (\`HTML\`, \`CSS\`, \`JS\`) বাম পাশের **"Learning"** বক্স থেকে ডান পাশের **"Mastered"** বক্সে ড্র্যাগ করা যাবে এবং রিয়েল-টাইম কাউন্টার আপডেট হবে!`,
      briefEn: `Create a **3-Tag Skills Sorter** where learners drag \`HTML\`, \`CSS\`, and \`JS\` badges from "Learning" into "Mastered" while a counter updates live.`,
      tasksBn: [
        '৩টি আলাদা `id` যুক্ত ব্যাজকে `draggable="true"` বানাও।',
        'উভয় বক্সে `ondragover` (`preventDefault()`) এবং `ondrop` রাখো।',
        'প্রতিবার ড্রপের পর "Mastered" বক্সে কতগুলো ট্যাগ আছে তা গুনে `<span id="mCount">` আপডেট করো।',
      ],
      tasksEn: [
        'Mark three skill badges (`HTML`, `CSS`, `JS`) with unique IDs and `draggable="true"`.',
        'Configure `ondragover` (`preventDefault()`) and `ondrop` on both containers.',
        'Update a live counter showing how many skills are currently inside the Mastered box.',
      ],
      starterCode: `<div style="font-family: sans-serif; max-width: 360px;">
  <p>Mastered: <strong id="mCount">0</strong>/3</p>
  <!-- ২টি ড্রপ জোন ও ৩টি draggable ব্যাজ তৈরি করো -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 360px;">
  <p style="margin-top: 0;">Mastered: <strong id="mCount" style="color: #22C55E;">0</strong> / 3</p>
  <div style="display: flex; gap: 10px;">
    <div id="learnBox" ondragover="allow(event)" ondrop="dropSkill(event)" style="flex: 1; min-height: 110px; padding: 8px; border: 2px dashed #64748b; border-radius: 10px; display: flex; flex-direction: column; gap: 6px;">
      <small style="font-weight: bold;">Learning</small>
      <span id="sk1" draggable="true" ondragstart="dragSkill(event)" style="padding: 5px 8px; background: #1e293b; color: #fff; border-radius: 6px; cursor: grab;">HTML5</span>
      <span id="sk2" draggable="true" ondragstart="dragSkill(event)" style="padding: 5px 8px; background: #1e293b; color: #fff; border-radius: 6px; cursor: grab;">CSS3</span>
      <span id="sk3" draggable="true" ondragstart="dragSkill(event)" style="padding: 5px 8px; background: #1e293b; color: #fff; border-radius: 6px; cursor: grab;">JavaScript</span>
    </div>
    <div id="masterBox" ondragover="allow(event)" ondrop="dropSkill(event)" style="flex: 1; min-height: 110px; padding: 8px; border: 2px dashed #22C55E; border-radius: 10px; display: flex; flex-direction: column; gap: 6px;">
      <small style="font-weight: bold; color: #22C55E;">Mastered</small>
    </div>
  </div>
</div>
<script>
  function dragSkill(ev) { ev.dataTransfer.setData('text/plain', ev.target.id); }
  function allow(ev) { ev.preventDefault(); }
  function dropSkill(ev) {
    ev.preventDefault();
    const item = document.getElementById(ev.dataTransfer.getData('text/plain'));
    if (item) ev.currentTarget.appendChild(item);
    document.getElementById('mCount').textContent = document.querySelectorAll('#masterBox span').length;
  }
</script>`,
      hintBn: 'document.querySelectorAll("#masterBox span").length দিয়ে খুব সহজে Mastered বক্সের ট্যাগ গোনা যায়।',
      hintEn: 'Count badges inside the Mastered column using document.querySelectorAll("#masterBox span").length.',
    },
  },

  'web-storage': {
    shortTitleBn: 'ওয়েব স্টোরেজ',
    shortTitleEn: 'Web Storage',
    exercise: {
      promptBn: `নিচের কোডে কাউন্টারটি প্রতি ক্লিকে বাড়ে ঠিকই, কিন্তু স্টোরেজে সেভ হচ্ছে না! \`localStorage.setItem('visits', count)\` এবং শুরুতে \`localStorage.getItem('visits')\` দিয়ে মানটি ধরে রাখো।`,
      promptEn: `Persist the click counter below using \`localStorage.getItem('visits')\` on startup and \`localStorage.setItem('visits', count)\` inside \`addClick()\`.`,
      starterCode: `<div style="font-family: sans-serif;">
  <p>ক্লিক সংখ্যা: <strong id="cnt">0</strong></p>
  <button onclick="addClick()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">+১ বাড়াও</button>
</div>
<script>
  let count = 0; // localStorage থেকে আগের মান পড়ো
  document.getElementById('cnt').textContent = count;
  function addClick() {
    count++;
    document.getElementById('cnt').textContent = count;
    // এখানে localStorage.setItem দিয়ে সেভ করো
  }
</script>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <p>ক্লিক সংখ্যা: <strong id="cnt" style="color: #22C55E;">0</strong></p>
  <button onclick="addClick()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">+১ বাড়াও</button>
</div>
<script>
  let count = 0;
  try { count = Number(localStorage.getItem('visits')) || 0; } catch (e) {}
  document.getElementById('cnt').textContent = count;

  function addClick() {
    count++;
    document.getElementById('cnt').textContent = count;
    try { localStorage.setItem('visits', String(count)); } catch (e) {}
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কেন ইউজারের পাসওয়ার্ড বা ব্যাংক কার্ড তথ্য কখনো localStorage-এ সেভ করে রাখা উচিত নয়?',
          questionEn: 'Why should you NEVER store passwords or sensitive auth secrets inside localStorage?',
          explanationBn: 'ওয়েবপেজে চলা যেকোনো JavaScript বা XSS আক্রমণকারীর স্ক্রিপ্ট সরাসরি localStorage পড়তে পারে; তাই গোপন সেশন টোকেন HttpOnly কুকিতে রাখা নিরাপদ।',
          explanationEn: 'Any JavaScript running on the origin (including XSS scripts) can read localStorage directly, whereas HttpOnly cookies cannot be read by JS.',
          options: [
            { textBn: 'কারণ পেজের যেকোনো JavaScript (বা XSS স্ক্রিপ্ট) সরাসরি localStorage পড়তে পারে', textEn: 'Because any JavaScript or XSS payload on the page can read localStorage', isCorrect: true },
            { textBn: 'কারণ localStorage শুধু সংখ্যা সেভ করতে পারে', textEn: 'Because localStorage only accepts integers', isCorrect: false },
            { textBn: 'কারণ ব্রাউজার বন্ধ করলে localStorage মুছে যায়', textEn: 'Because localStorage deletes itself on tab close', isCorrect: false },
            { textBn: 'কারণ প্রতিটি ক্লিকে ডাটা ডিলিট হয়', textEn: 'Because data expires after 1 minute', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'localStorage থেকে সেভ করা সমস্ত কী-ভ্যালু একসাথে মুছে ফেলতে কোন মেথড ব্যবহার করা হয়?',
          questionEn: 'Which Web Storage method deletes every stored key/value pair for the current website origin?',
          explanationBn: 'শুধু একটি কী মুছতে removeItem(key) আর পুরো স্টোরেজ খালি করতে localStorage.clear() ব্যবহৃত হয়।',
          explanationEn: 'removeItem(key) deletes a single entry, while clear() wipes all keys for that origin.',
          options: [
            { textBn: 'localStorage.clear()', textEn: 'localStorage.clear()', isCorrect: true },
            { textBn: 'localStorage.deleteAll()', textEn: 'localStorage.deleteAll()', isCorrect: false },
            { textBn: 'localStorage.reset()', textEn: 'localStorage.reset()', isCorrect: false },
            { textBn: 'localStorage.drop()', textEn: 'localStorage.drop()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **JSON প্রোফাইল সেভার কার্ড** বানাও—যেখানে ইউজারের \`name\` এবং পছন্দের \`theme\` একটি JavaScript অবজেক্ট হিসেবে \`JSON.stringify()\` করে \`localStorage\`-এ সেভ হবে এবং \`JSON.parse()\` করে পড়া হবে!`,
      briefEn: `Build a **JSON Settings Saver** that stores a JavaScript settings object (\`{ name, theme }\`) via \`JSON.stringify()\` and restores it via \`JSON.parse()\`.`,
      tasksBn: [
        'নাম লেখার ইনপুট ও থিম (`Dark` / `Light`) বাছাই করার `<select>` রাখো।',
        'সেভ বাটনে `{ name, theme }` অবজেক্ট বানিয়ে `JSON.stringify` করে স্টোরেজে রাখো।',
        'স্টোরেজ থেকে `JSON.parse` করে প্রিভিউ কার্ডের রঙ ও নাম আপডেট করো।',
      ],
      tasksEn: [
        'Create inputs for a display name and a theme choice (`dark` vs `light`).',
        'Store `{ name, theme }` serialized with `JSON.stringify` in `localStorage`.',
        'Read and `JSON.parse` the object to style the live preview card.',
      ],
      starterCode: `<div style="font-family: sans-serif; max-width: 340px;">
  <!-- ইনপুট, সিলেক্ট এবং JSON.stringify/parse লজিক যোগ করো -->
</div>`,
      solutionCode: `<div id="cardBox" style="font-family: sans-serif; max-width: 340px; padding: 14px; border: 2px solid #22C55E; border-radius: 12px; background: #052e16; color: #f8fafc;">
  <label><strong>নাম:</strong></label>
  <input id="pName" type="text" value="Naiem" style="width: 100%; padding: 6px; margin: 4px 0 8px;">

  <label><strong>থিম:</strong></label>
  <select id="pTheme" style="width: 100%; padding: 6px; margin: 4px 0 10px;">
    <option value="dark">Dark Mode</option>
    <option value="light">Light Mode</option>
  </select>

  <button onclick="savePrefs()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">প্রোফাইল সেভ</button>
  <p id="pView" style="margin: 10px 0 0; font-size: 13px;"></p>
</div>
<script>
  const SKEY = 'dev_prefs_v1';
  function applyPrefs(obj) {
    const box = document.getElementById('cardBox');
    const isLight = obj.theme === 'light';
    box.style.background = isLight ? '#f0fdf4' : '#052e16';
    box.style.color = isLight ? '#052e16' : '#f8fafc';
    document.getElementById('pView').textContent = 'লোডেড: ' + obj.name + ' (' + obj.theme + ')';
  }
  function savePrefs() {
    const prefs = {
      name: document.getElementById('pName').value || 'Learner',
      theme: document.getElementById('pTheme').value
    };
    try { localStorage.setItem(SKEY, JSON.stringify(prefs)); } catch (e) {}
    applyPrefs(prefs);
  }
  try {
    const raw = localStorage.getItem(SKEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      document.getElementById('pName').value = parsed.name;
      document.getElementById('pTheme').value = parsed.theme;
      applyPrefs(parsed);
    }
  } catch (e) {}
</script>`,
      hintBn: 'অবজেক্ট স্ট্রিং বানাতে JSON.stringify(prefs) এবং আবার অবজেক্টে ফিরিয়ে আনতে JSON.parse(raw) ব্যবহার করো।',
      hintEn: 'Wrap prefs with JSON.stringify(prefs) on setItem, and JSON.parse(raw) after getItem.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // Batch 12: web-workers, sse (Final W3 HTML Batch!)
  // ────────────────────────────────────────────────────────────
  'web-workers': {
    shortTitleBn: 'ওয়েব ওয়ার্কার',
    shortTitleEn: 'Web Workers',
    exercise: {
      promptBn: `নিচের Blob Web Worker কোডে \`postMessage\` পাঠানোর পর মেইন পেজে \`w.onmessage\` লিসেনার না থাকায় উত্তর পর্দায় দেখা যাচ্ছে না! \`w.onmessage\` যোগ করো এবং কাজ শেষে \`w.terminate()\` দাও।`,
      promptEn: `Wire up the missing \`w.onmessage\` listener below so the worker's \`postMessage(sum)\` result updates \`#wRes\`, then call \`w.terminate()\` to clean up.`,
      starterCode: `<button onclick="runCalc()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">ব্যাকগ্রাউন্ড যোগফল</button>
<p id="wRes" style="font-family: sans-serif;"></p>
<script>
  function runCalc() {
    const code = "let s = 0; for (let i = 1; i <= 1000; i++) s += i; postMessage(s);";
    const w = new Worker(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })));
    // এখানে w.onmessage = (e) => { ... w.terminate(); } লেখো
  }
</script>`,
      solutionCode: `<button onclick="runCalc()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">ব্যাকগ্রাউন্ড যোগফল</button>
<p id="wRes" style="font-family: sans-serif; color: #22C55E; font-weight: bold;"></p>
<script>
  function runCalc() {
    const out = document.getElementById('wRes');
    try {
      const code = "let s = 0; for (let i = 1; i <= 1000; i++) s += i; postMessage(s);";
      const w = new Worker(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })));
      w.onmessage = (e) => {
        out.textContent = 'Worker উত্তর: ' + e.data;
        w.terminate();
      };
    } catch (e) {
      out.textContent = 'Sandbox limited — syntax valid!';
    }
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'মেইন পেজ ও Web Worker পরস্পরের মধ্যে ডাটা বা ফলাফল আদান-প্রদান করার জন্য কোন মেথড ও ইভেন্ট ব্যবহার করে?',
          questionEn: 'How do the main page and a Web Worker exchange data safely without sharing memory?',
          explanationBn: 'উভয় পক্ষই postMessage() দিয়ে ডাটা পাঠায় এবং onmessage ইভেন্ট হ্যান্ডলারের event.data দিয়ে তা গ্রহণ করে।',
          explanationEn: 'Both sides send payloads via postMessage() and receive them inside the onmessage listener via event.data.',
          options: [
            { textBn: 'postMessage() এবং onmessage (event.data)', textEn: 'postMessage() and onmessage (event.data)', isCorrect: true },
            { textBn: 'সরাসরি গ্লোবাল window ভেরিয়েবল পরিবর্তন করে', textEn: 'By mutating shared window globals', isCorrect: false },
            { textBn: 'localStorage.sendWorker() দিয়ে', textEn: 'Via localStorage.sendWorker()', isCorrect: false },
            { textBn: 'document.write() দিয়ে', textEn: 'Via document.write()', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোন ধরনের কাজের জন্য HTML Web Worker ব্যবহার করা সবচেয়ে যুক্তিসংগত?',
          questionEn: 'Which task benefits the most from running inside a background Web Worker?',
          explanationBn: 'ভারী CPU ক্যালকুলেশন, বড় ডেটাসেট সর্টিং বা ইমেজ ফিল্টারিং Worker-এ দিলে মেইন UI থ্রেড আটকে যায় না।',
          explanationEn: 'Heavy CPU tasks like image pixel processing or sorting huge datasets run cleanly in a Worker without freezing UI clicks.',
          options: [
            { textBn: 'বড় JSON প্রসেসিং, এনক্রিপশন বা ইমেজ ফিল্টারের মতো ভারী হিসাব', textEn: 'Heavy number crunching, large dataset parsing, or pixel processing', isCorrect: true },
            { textBn: 'কোনো বাটনের ব্যাকগ্রাউন্ড রঙ লাল করা', textEn: 'Changing a button background color', isCorrect: false },
            { textBn: 'প্যারাগ্রাফের innerHTML বদলানো', textEn: 'Updating paragraph innerHTML directly', isCorrect: false },
            { textBn: 'নতুন <title> ট্যাগ বসানো', textEn: 'Setting the document title', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **প্রাইম-নাম্বার ফ্যাক্টরি Worker** বানাও—যেখানে ইউজার একটি সংখ্যা N দেবে, আর Blob Web Worker ব্যাকগ্রাউন্ড থ্রেডে গুনে বলবে ১ থেকে N-এর মধ্যে কয়টি মৌলিক সংখ্যা (Prime) আছে!`,
      briefEn: `Build a **Prime Counter Worker App** that passes an upper limit N to a background Blob Web Worker via \`w.postMessage(N)\` and displays the total prime count cleanly.`,
      tasksBn: [
        'সংখ্যা N দেওয়ার ইনপুট ও "হিসাব করো" বাটন বানাও।',
        'একটি Blob Web Worker তৈরি করে `w.postMessage(N)` দিয়ে সংখ্যাটি Worker-এ পাঠাও।',
        'Worker ভেতরে `onmessage` দিয়ে `N` নিয়ে প্রাইম গুনে `postMessage(count)` ফেরত পাঠাও এবং `w.terminate()` করো।',
      ],
      tasksEn: [
        'Create a numeric input for upper limit N and a "Count Primes" button.',
        'Send N into an inline Blob Web Worker using `worker.postMessage(N)`.',
        'Receive the prime count in `worker.onmessage`, update the UI, and call `worker.terminate()`.',
      ],
      starterCode: `<div style="font-family: sans-serif; max-width: 340px;">
  <input id="limitN" type="number" value="5000" style="padding: 6px; width: 120px;">
  <button onclick="countPrimes()" style="background: #22C55E; color: #050806; border: none; padding: 7px 12px; border-radius: 6px; font-weight: bold;">প্রাইম গুনো</button>
  <p id="pOut"></p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 340px; padding: 12px; border: 1px solid #22C55E; border-radius: 10px;">
  <label for="limitN"><strong>কত পর্যন্ত প্রাইম গুনবে?</strong></label><br>
  <div style="display: flex; gap: 8px; margin-top: 6px;">
    <input id="limitN" type="number" value="5000" min="2" max="50000" style="flex: 1; padding: 6px; border-radius: 6px;">
    <button onclick="countPrimes()" style="background: #22C55E; color: #050806; border: none; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">গুনো</button>
  </div>
  <p id="pOut" style="margin: 10px 0 0; color: #22C55E; font-weight: bold;"></p>
</div>
<script>
  function countPrimes() {
    const n = Number(document.getElementById('limitN').value) || 100;
    const out = document.getElementById('pOut');
    out.textContent = 'ব্যাকগ্রাউন্ডে চলছে...';
    const workerSrc = \`
      onmessage = function(e) {
        const max = e.data;
        let primes = 0;
        for (let x = 2; x <= max; x++) {
          let ok = true;
          for (let d = 2; d * d <= x; d++) {
            if (x % d === 0) { ok = false; break; }
          }
          if (ok) primes++;
        }
        postMessage(primes);
      };
    \`;
    try {
      const w = new Worker(URL.createObjectURL(new Blob([workerSrc], { type: 'application/javascript' })));
      w.postMessage(n);
      w.onmessage = (ev) => {
        out.textContent = '২ থেকে ' + n + '-এর মধ্যে প্রাইম আছে: ' + ev.data + 'টি ✔';
        w.terminate();
      };
    } catch (e) {
      out.textContent = 'Sandbox worker restricted';
    }
  }
</script>`,
      hintBn: 'মেইন স্ক্রিপ্ট থেকে w.postMessage(n) কল করে Worker-এর ভেতর onmessage দিয়ে সেই n গ্রহণ করবে।',
      hintEn: 'Send the input number via w.postMessage(n) and read e.data inside the worker onmessage handler.',
    },
  },

  sse: {
    shortTitleBn: 'SSE (ইভেন্ট স্ট্রিম)',
    shortTitleEn: 'SSE',
    exercise: {
      promptBn: `নিচের কোডে ক্লায়েন্ট থেকে \`EventSource\` তৈরি করার সঠিক প্যাটার্ন অসম্পূর্ণ আছে এবং \`data:\` প্যাকেটের শেষে দুটো নিউলাইন না থাকায় পার্সিং ঠিকমতো কাজ করছে না! \`onopen\`/\`onmessage\` ইভেন্ট এবং সঠিক \`data: ...\\n\\n\` ফরম্যাট ঠিক করো।`,
      promptEn: `Complete the \`EventSource\` simulator below by fixing the \`data:\` packet format and handling \`es.close()\` cleanly inside \`stopStream()\`.`,
      starterCode: `<button onclick="pushFrame()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold;">নতুন SSE ইভেন্ট পাঠাও</button>
<p id="sseLog" style="font-family: sans-serif;"></p>
<script>
  let step = 1;
  // নিচের স্ট্রিং-এর শুরুতে 'data: ' এবং শেষে \\n\\n ঠিক করো
  function pushFrame() {
    const packet = 'Message #' + step++;
    document.getElementById('sseLog').textContent = packet;
  }
</script>`,
      solutionCode: `<button onclick="pushFrame()" style="background: #22C55E; color: #050806; border: none; padding: 7px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">নতুন SSE ইভেন্ট পাঠাও</button>
<p id="sseLog" style="font-family: monospace; color: #22C55E; font-weight: bold;"></p>
<script>
  let step = 1;
  // বাস্তব সার্ভারে: new EventSource('/api/events').onmessage = ...
  function pushFrame() {
    const rawPacket = 'data: Message #' + step++ + ' (OK)\\n\\n';
    const parsed = rawPacket.replace(/^data:\s*/, '').trim();
    document.getElementById('sseLog').textContent = 'Received → ' + parsed;
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'SSE সার্ভারে প্রতিটি data: মেসেজ পাঠানোর পর ব্রাউজার যেন সেটি সাথে সাথে প্রসেস করে—তার জন্য মেসেজের শেষে কী দিতে হয়?',
          questionEn: 'In a Server-Sent Events response stream, what must terminate every event message before the browser fires onmessage?',
          explanationBn: 'প্রতিটি SSE ইভেন্ট অবশ্যই দুটি নিউলাইন (\\n\\n অর্থাৎ একটি ফাঁকা লাইন) দিয়ে শেষ করতে হয়।',
          explanationEn: 'Every SSE frame must end with two newlines (\\n\\n) so the browser recognizes the end of that message.',
          options: [
            { textBn: 'দুটি নিউলাইন (\\n\\n)', textEn: 'Two newline characters (\\n\\n)', isCorrect: true },
            { textBn: 'একটি সেমিকোলন (;)', textEn: 'A trailing semicolon (;)', isCorrect: false },
            { textBn: '</sse> ক্লোজিং ট্যাগ', textEn: 'A closing </sse> tag', isCorrect: false },
            { textBn: 'HTTP 404 স্ট্যাটাস কোড', textEn: 'An HTTP 404 status code', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'অ্যাক্টিভ থাকা একটি EventSource স্ট্রিম কানেকশন ক্লায়েন্ট থেকে পুরোপুরি বন্ধ করতে কোন মেথড ব্যবহার করা হয়?',
          questionEn: 'Which method stops an active EventSource connection from the client browser so it stops reconnecting?',
          explanationBn: 'source.close() কল করলে SSE কানেকশন সম্পূর্ণ বন্ধ হয় এবং ব্রাউজার আর অটো-রিকানেক্ট করার চেষ্টা করে না।',
          explanationEn: 'Calling source.close() closes the stream and prevents the browser from auto-reconnecting.',
          options: [
            { textBn: 'source.close()', textEn: 'source.close()', isCorrect: true },
            { textBn: 'source.terminate()', textEn: 'source.terminate()', isCorrect: false },
            { textBn: 'source.disconnect()', textEn: 'source.disconnect()', isCorrect: false },
            { textBn: 'source.stopStream()', textEn: 'source.stopStream()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **AI টোকেন স্ট্রিমিং প্রিভিউ বক্স (SSE Chat Simulator)** তৈরি করো—যেখানে বাটনে ক্লিক করলে SSE সার্ভারের মতো একে একে শব্দ-বাই-শব্দ \`data:\` প্যাকেট এসে সুন্দর টাইপরাইটার ইফেক্ট তৈরি করবে, এবং "Stop (\`close()\`) " বাটনে চাপ দিলে সাথে সাথে থেমে যাবে!`,
      briefEn: `Build an **SSE AI Token Streamer Card** that mimics \`EventSource\` streaming words one chunk at a time until complete or stopped via \`close()\`.`,
      tasksBn: [
        'একটি আউটপুট কার্ড বক্স ও **"Stream Reply"** ও **"Stop (close)"** বাটন তৈরি করো।',
        'প্রতি ১৪০ মিলিসেকেন্ডে একেকটি শব্দকে `data: word\\n\\n` ফরম্যাটে পার্স করে আউটপুটে যোগ করো।',
        'সব শব্দ শেষ হলে বা Stop চাপলে টাইমার পরিষ্কার করে স্ট্যাটাস `"Stream Closed"` দেখাও।',
      ],
      tasksEn: [
        'Create an output card with **Stream Reply** and **Stop (close)** buttons.',
        'Emit words sequentially as mock `data: chunk\\n\\n` SSE frames and append them smoothly.',
        'Allow halting mid-stream while updating status cleanly to `Stream Closed`.',
      ],
      starterCode: `<div style="font-family: sans-serif; max-width: 350px;">
  <!-- Stream / Stop বাটন এবং আউটপুট বক্স বানাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; max-width: 350px; padding: 14px; border: 2px solid #22C55E; border-radius: 12px; background: #052e16; color: #f8fafc;">
  <div style="display: flex; gap: 8px; margin-bottom: 10px;">
    <button onclick="startStream()" style="background: #22C55E; color: #050806; border: none; padding: 6px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">▶ Stream Reply</button>
    <button onclick="closeStream()" style="background: transparent; color: #ef4444; border: 1px solid #ef4444; padding: 6px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">⏹ close()</button>
  </div>
  <p id="aiText" style="min-height: 48px; margin: 0 0 8px; line-height: 1.5; color: #e2e8f0;"></p>
  <small id="sStatus" style="color: #4ADE80;">Ready</small>
</div>
<script>
  const tokens = ['অভিনন্দন!', 'তুমি', 'HTML5-এর', 'সব', '৫৭টি', 'অধ্যায়', 'সফলভাবে', 'শেষ', 'করেছ! 🎉'];
  let tid = null;
  let idx = 0;

  function startStream() {
    closeStream();
    idx = 0;
    document.getElementById('aiText').textContent = '';
    document.getElementById('sStatus').textContent = 'Streaming (text/event-stream)...';
    tid = setInterval(() => {
      if (idx >= tokens.length) {
        closeStream('Completed ✔');
        return;
      }
      const frame = 'data: ' + tokens[idx++] + '\\n\\n';
      const word = frame.replace(/^data:\s*/, '').trim();
      document.getElementById('aiText').textContent += (idx > 1 ? ' ' : '') + word;
    }, 180);
  }

  function closeStream(label) {
    if (tid) clearInterval(tid);
    tid = null;
    document.getElementById('sStatus').textContent = label || 'Stream Closed (es.close())';
  }
</script>`,
      hintBn: 'setInterval দিয়ে শব্দগুলো data: token\\n\\n আকারে পাঠিয়ে clearInterval দিয়ে es.close() অনুকরণ করো।',
      hintEn: 'Clear the interval timer inside closeStream() to mirror source.close().',
    },
  },
}
