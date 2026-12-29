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
}
