import type { HtmlPracticeDef } from './types'

/**
 * Practice Exercises & Code Challenges for Batches 1–4 nested chapters:
 * introduction, basic, elements, attributes, headings, paragraphs, styles,
 * formatting, quotations, comments, colors, css, links, images, favicon,
 * page-title, tables, lists.
 */
export const PRACTICE_B1_04: Record<string, HtmlPracticeDef> = {
  introduction: {
    shortTitleBn: 'পরিচিতি',
    shortTitleEn: 'Introduction',
    exercise: {
      promptBn: `নিচের কোডটিতে একটি সম্পূর্ণ HTML5 পেজের মৌলিক অংশ (\`<!DOCTYPE html>\` ও একটি \`<p>\` ট্যাগ) অনুপস্থিত আছে। ফাঁকা জায়গাগুলো পূরণ করে **Run** চাপো।`,
      promptEn: `Complete the missing \`<!DOCTYPE html>\` declaration and closing tag in the skeleton below, then hit **Run**.`,
      starterCode: `<!-- ১. এখানে HTML5 ঘোষণা (DOCTYPE) যোগ করো -->
<html>
<head>
  <title>আমার প্রথম পেজ</title>
</head>
<body>
  <h1>স্বাগতম DevSchool-এ!</h1>
  <p>আমি আজ HTML দিয়ে ওয়েব পেজ বানানো শুরু করলাম।
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <title>আমার প্রথম পেজ</title>
</head>
<body>
  <h1>স্বাগতম DevSchool-এ!</h1>
  <p>আমি আজ HTML দিয়ে ওয়েব পেজ বানানো শুরু করলাম।</p>
</body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ব্রাউজারকে আধুনিক HTML5 নিয়মে পেজ রেন্ডার করতে নির্দেশ দেয় কোন লাইনটি?',
          questionEn: 'Which declaration at the very top tells the browser to render the document using modern HTML5 standards?',
          explanationBn: '<!DOCTYPE html> কোনো ট্যাগ নয়, বরং ডকুমেন্টের ধরন ঘোষণার লাইন—এটি না দিলে ব্রাউজার পুরোনো Quirks Mode-এ চলে যেতে পারে।',
          explanationEn: '<!DOCTYPE html> is the standard document declaration that prevents browsers from falling back to quirks mode.',
          options: [
            { textBn: '<!DOCTYPE html>', textEn: '<!DOCTYPE html>', isCorrect: true },
            { textBn: '<html version="5">', textEn: '<html version="5">', isCorrect: false },
            { textBn: '<head html5>', textEn: '<head html5>', isCorrect: false },
            { textBn: '<meta type="html">', textEn: '<meta type="html">', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ইউজার ব্রাউজারের মূল স্ক্রিনে যা কিছু দেখে (শিরোনাম, প্যারাগ্রাফ, ছবি), সব কোন ট্যাগের ভেতর থাকে?',
          questionEn: 'All visible content rendered inside the main browser viewport goes inside which container element?',
          explanationBn: '<head> অংশে মেটাডাটা থাকে, আর স্ক্রিনে দৃশ্যমান সব কন্টেন্ট থাকে <body>-এর ভেতরে।',
          explanationEn: '<head> holds metadata and page configuration, whereas visible page content belongs inside <body>.',
          options: [
            { textBn: '<body>', textEn: '<body>', isCorrect: true },
            { textBn: '<head>', textEn: '<head>', isCorrect: false },
            { textBn: '<title>', textEn: '<title>', isCorrect: false },
            { textBn: '<meta>', textEn: '<meta>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি সম্পূর্ণ HTML5 "Hello Web" কার্ড তৈরি করো, যেখানে ব্রাউজার ট্যাবের শিরোনাম থেকে শুরু করে ভিজ্যুয়াল কন্টেন্ট সব থাকবে।`,
      briefEn: `Build a complete minimal HTML5 "Hello Web" page from top to bottom with proper document structure.`,
      tasksBn: [
        'সবার উপরে `<!DOCTYPE html>` এবং `<html lang="bn">` ব্যবহার করো।',
        '`<head>`-এর ভেতর `<meta charset="UTF-8">` ও একটি অর্থবহ `<title>` দাও।',
        '`<body>`-এর ভেতর একটি `<h1>` এবং দুটি `<p>` ট্যাগে নিজের লক্ষ্য লেখো।',
      ],
      tasksEn: [
        'Start with `<!DOCTYPE html>` and `<html lang="en">`.',
        'Include `<meta charset="UTF-8">` and a clear `<title>` inside `<head>`.',
        'Render one `<h1>` headline and two `<p>` paragraphs inside `<body>`.',
      ],
      starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- এখানে charset ও title দাও -->
</head>
<body>
  <!-- এখানে একটি <h1> ও দুটি <p> লেখো -->
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>আমার প্রথম ওয়েব পেজ</title>
</head>
<body>
  <h1>হ্যালো ওয়েব ডেভেলপমেন্ট!</h1>
  <p>এটা আমার তৈরি করা প্রথম কাঠামোবদ্ধ HTML5 ডকুমেন্ট।</p>
  <p>প্রতিদিন একটু একটু করে অনুশীলন করলে পুরো ফ্রন্টএন্ড আয়ত্ত করা সম্ভব।</p>
</body>
</html>`,
      hintBn: 'সবকিছু <html> ট্যাগের ভেতর দুটি মূল অংশে ভাগ থাকে: <head> আর <body>।',
      hintEn: 'Every HTML5 page splits neatly into two children inside <html>: <head> for metadata and <body> for visible UI.',
    },
  },

  basic: {
    shortTitleBn: 'বেসিক',
    shortTitleEn: 'Basic',
    exercise: {
      promptBn: `নিচের কোডে হেডিং, প্যারাগ্রাফ, লিংক এবং ছবির মূল ট্যাগগুলো অসম্পূর্ণ আছে। ঠিক করে **Run** দাও।`,
      promptEn: `Fix the missing heading, link \`href\`, and image \`alt\` text in the starter markup below.`,
      starterCode: `<!-- ১. <h1> দিয়ে প্রধান শিরোনাম তৈরি করো -->
<h2>আমার পছন্দের সাইট</h2>

<p>বিস্তারিত জানতে নিচের লিংকে ক্লিক করো:</p>

<!-- ২. নিচে href অ্যাট্রিবিউট যোগ করো -->
<a>DevSchool টিউটোরিয়াল</a>

<br><br>

<!-- ৩. ছবির জন্য alt বর্ণনা যোগ করো -->
<img src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='36'%3E%3Crect width='120' height='36' rx='6' fill='%23052e16'/%3E%3Ctext x='14' y='23' fill='%234ADE80' font-family='sans-serif' font-size='14' font-weight='bold'%3EDevSchool%3C/text%3E%3C/svg%3E" width="120" height="36">`,
      solutionCode: `<h1>আমার পছন্দের সাইট</h1>

<p>বিস্তারিত জানতে নিচের লিংকে ক্লিক করো:</p>

<a href="https://devschool.example.com">DevSchool টিউটোরিয়াল</a>

<br><br>

<img src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='36'%3E%3Crect width='120' height='36' rx='6' fill='%23052e16'/%3E%3Ctext x='14' y='23' fill='%234ADE80' font-family='sans-serif' font-size='14' font-weight='bold'%3EDevSchool%3C/text%3E%3C/svg%3E" alt="DevSchool লোগো" width="120" height="36">`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'সবচেয়ে বড় এবং সবচেয়ে গুরুত্বপূর্ণ প্রধান শিরোনামের জন্য কোন HTML ট্যাগ ব্যবহৃত হয়?',
          questionEn: 'Which HTML heading tag represents the largest and most important page title?',
          explanationBn: 'হেডিং ট্যাগগুলো <h1> থেকে <h6> পর্যন্ত হয়—এর মধ্যে <h1> হলো সবচেয়ে বড় ও প্রধান শিরোনাম।',
          explanationEn: 'HTML defines six heading levels from <h1> to <h6>, with <h1> as the primary top-level heading.',
          options: [
            { textBn: '<h1>', textEn: '<h1>', isCorrect: true },
            { textBn: '<h6>', textEn: '<h6>', isCorrect: false },
            { textBn: '<head>', textEn: '<head>', isCorrect: false },
            { textBn: '<big>', textEn: '<big>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোন HTML ট্যাগ ব্যবহার করে ওয়েব পেজে একটি হাইপারলিংক (clickable link) তৈরি করা হয়?',
          questionEn: 'Which HTML element defines a clickable hyperlink?',
          explanationBn: '<a> (anchor) ট্যাগ ও তার href অ্যাট্রিবিউট দিয়ে যেকোনো ওয়েব লিংক তৈরি করা হয়।',
          explanationEn: 'The anchor element <a> combined with the href attribute creates clickable links.',
          options: [
            { textBn: '<a href="...">', textEn: '<a href="...">', isCorrect: true },
            { textBn: '<link href="...">', textEn: '<link href="...">', isCorrect: false },
            { textBn: '<url>', textEn: '<url>', isCorrect: false },
            { textBn: '<href>', textEn: '<href>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি ছোট্ট **ইভেন্ট নোটিশ বোর্ড** বানাও যেখানে শিরোনাম, বিবরণ, রেজিস্ট্রেশন লিংক এবং লাইন ডিভাইডার থাকবে।`,
      briefEn: `Create a clean **Event Announcement Snippet** combining a headline, two paragraphs, a divider, and a registration link.`,
      tasksBn: [
        '`<h1>` ট্যাগে ওয়ার্কশপের নাম লেখো।',
        'দুটি আলাদা `<p>` ট্যাগে তারিখ ও স্থান লিখো।',
        'শেষে `<hr>` ও একটি কার্যকর `<a>` রেজিস্ট্রেশন লিংক দাও।',
      ],
      tasksEn: [
        'Display the event name with `<h1>`.',
        'Show the date and venue using two separate `<p>` paragraphs.',
        'Add an `<hr>` divider followed by an `<a>` registration link with a valid `href`.',
      ],
      starterCode: `<div>
  <!-- এখানে ইভেন্ট নোটিশ লিখো -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <h1>ফ্রি HTML ওয়েব ক্যাম্প ২০২৬</h1>
  <p>তারিখ: আগামী শুক্রবার, রাত ৮টা</p>
  <p>স্থান: অনলাইন লাইভ (DevSchool)</p>
  <hr>
  <a href="https://devschool.example.com">এখনই আসন বুক করো →</a>
</div>`,
      hintBn: 'মূল ট্যাগগুলো হলো <h1>, <p>, <hr> এবং <a href="...">।',
      hintEn: 'Use <h1>, two <p> tags, an <hr>, and an <a href="..."> link.',
    },
  },

  elements: {
    shortTitleBn: 'এলিমেন্টস',
    shortTitleEn: 'Elements',
    exercise: {
      promptBn: `নিচের HTML কোডে নেস্টিং (ট্যাগের ভেতর ট্যাগ) এবং ক্লোজিং ট্যাগে ভুল রয়েছে। ভুলগুলো শুধরে **Run** করো।`,
      promptEn: `Repair the broken nested closing order and missing \`<br>\` line break below.`,
      starterCode: `<div>
  <h2>দোকানের বাজার লিস্ট</h2>
  <!-- নিচের লাইনে <strong> এবং <p> উল্টোভাবে বন্ধ হয়েছে, ঠিক করো -->
  <p>আজ অবশ্যই <strong>চাল ও ডাল</p></strong> আনতে হবে।
  <p>প্রথম লাইন
  <!-- এখানে একটি লাইন ব্রেক <br> দাও -->
  দ্বিতীয় লাইন</p>
</div>`,
      solutionCode: `<div>
  <h2>দোকানের বাজার লিস্ট</h2>
  <p>আজ অবশ্যই <strong>চাল ও ডাল</strong> আনতে হবে।</p>
  <p>প্রথম লাইন<br>দ্বিতীয় লাইন</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ট্যাগটিকে "Empty Element" (বা Void Element) বলা হয়, যার কোনো ক্লোজিং ট্যাগ লাগে না?',
          questionEn: 'Which of these is an empty (void) HTML element with no closing tag?',
          explanationBn: '<br>, <hr>, <img> এগুলোর ভেতর কোনো টেক্সট থাকে না, তাই এদের কোনো </img> বা </br> ক্লোজিং ট্যাগ নেই।',
          explanationEn: '<br> has no inner content and no closing tag—it is a void HTML element.',
          options: [
            { textBn: '<br>', textEn: '<br>', isCorrect: true },
            { textBn: '<p>', textEn: '<p>', isCorrect: false },
            { textBn: '<div>', textEn: '<div>', isCorrect: false },
            { textBn: '<strong>', textEn: '<strong>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'নেস্টেড এলিমেন্ট লেখার সঠিক নিয়ম কোনটি?',
          questionEn: 'Which nested markup follows proper HTML tag-closing order?',
          explanationBn: 'যে ট্যাগ ভেতরে পরে শুরু হয় (<i>), সেটিই আগে বন্ধ (</i>) হতে হবে।',
          explanationEn: 'Always close the innermost tag first before closing the outer parent element.',
          options: [
            { textBn: '<p><b>হ্যালো</b></p>', textEn: '<p><b>Hello</b></p>', isCorrect: true },
            { textBn: '<p><b>হ্যালো</p></b>', textEn: '<p><b>Hello</p></b>', isCorrect: false },
            { textBn: '<b><p>হ্যালো</b></p>', textEn: '<b><p>Hello</b></p>', isCorrect: false },
            { textBn: '<p><b>হ্যালো</p>', textEn: '<p><b>Hello</p>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **তিন লাইনের ঠিকানা ও সতর্কবার্তা বক্স** তৈরি করো, যেখানে সঠিক নেস্টিং এবং void element (\`<br>\`, \`<hr>\`) থাকবে।`,
      briefEn: `Build a properly nested **Shipping Address Card** using block elements, inline emphasis, \`<br>\`, and \`<hr>\`.`,
      tasksBn: [
        'একটি প্যারেন্ট `<div>`-এর ভেতর সবকিছু রাখো।',
        'একই `<p>` ট্যাগের ভেতর `<br>` দিয়ে বাড়ি, এলাকা ও শহর আলাদা লাইনে দেখাও।',
        'সঠিকভাবে নেস্টেড `<strong>` ও `<em>` ট্যাগ দিয়ে ডেলিভারি নোট যোগ করো।',
      ],
      tasksEn: [
        'Wrap the card inside a parent `<div>`.',
        'Format a 3-line address inside a single `<p>` using `<br>` tags.',
        'Add an `<hr>` and a delivery note using properly nested `<strong>` and `<em>` tags.',
      ],
      starterCode: `<div>
  <!-- এখানে নেস্টেড এলিমেন্টগুলো সাজাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; padding: 14px; border-radius: 10px;">
  <h3>ডেলিভারি ঠিকানা</h3>
  <p>
    বাসা ১২, রোড ৪<br>
    ধানমন্ডি, ঢাকা ১২০৯<br>
    বাংলাদেশ
  </p>
  <hr>
  <p>নোট: <strong>অবশ্যই <em>পৌঁছানোর আগে</em> কল করবেন।</strong></p>
</div>`,
      hintBn: 'যখন <p>-এর ভেতর <strong> খুলবে আর তার ভেতর <em> খুলবে, তখন বন্ধ করার সময় আগে </em> তারপর </strong> ও শেষে </p> দেবে।',
      hintEn: 'Think last-opened, first-closed: <p><strong><em>...</em></strong></p>.',
    },
  },

  attributes: {
    shortTitleBn: 'অ্যাট্রিবিউটস',
    shortTitleEn: 'Attributes',
    exercise: {
      promptBn: `নিচের লিংক ও ইনপুটে প্রয়োজনীয় অ্যাট্রিবিউট (\`href\`, \`title\`, \`target\`) বসিয়ে সম্পূর্ণ করো।`,
      promptEn: `Add the missing \`href\`, \`title\`, and \`target="_blank"\` attributes to make these elements informative and interactive.`,
      starterCode: `<p>মাউস নিলে যেন টুলটিপ দেখায়, তাই নিচের প্যারাগ্রাফে <code>title</code> যোগ করো:</p>
<p>আমি একটি টুলটিপ সহ প্যারাগ্রাফ!</p>

<!-- লিংকটি নতুন ট্যাবে খুলতে target এবং href যোগ করো -->
<a>নতুন ট্যাবে উদাহরণ দেখো</a>`,
      solutionCode: `<p title="আমি হলো HTML title অ্যাট্রিবিউট টুলটিপ!">
  আমার ওপর মাউস ধরো — টুলটিপ দেখতে পাবে!
</p>

<a href="https://devschool.example.com" target="_blank" rel="noopener noreferrer">
  নতুন ট্যাবে উদাহরণ দেখো ↗
</a>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '<img> ট্যাগে ছবি লোড হতে ব্যর্থ হলে বিকল্প লেখা দেখাতে এবং স্ক্রিন রিডারকে সাহায্য করতে কোন অ্যাট্রিবিউট লাগে?',
          questionEn: 'Which attribute provides descriptive fallback text when an <img> fails to load?',
          explanationBn: 'alt অ্যাট্রিবিউট ছবির বর্ণনা ধারণ করে—এটি SEO ও Accessibility-র জন্য অপরিহার্য।',
          explanationEn: 'The alt attribute supplies accessible alternate text for screen readers and broken images.',
          options: [
            { textBn: 'alt', textEn: 'alt', isCorrect: true },
            { textBn: 'title', textEn: 'title', isCorrect: false },
            { textBn: 'src', textEn: 'src', isCorrect: false },
            { textBn: 'href', textEn: 'href', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'যেকোনো HTML এলিমেন্টের ওপর মাউস রাখলে ছোট বক্সে তথ্য (tooltip) দেখাতে কোন গ্লোবাল অ্যাট্রিবিউট কাজ করে?',
          questionEn: 'Which global attribute displays extra information as a tooltip when you hover over an element?',
          explanationBn: 'title অ্যাট্রিবিউট যোগ করলে ডেসকটপে মাউস হোভার করার সাথে সাথে ব্রাউজার টুলটিপ দেখায়।',
          explanationEn: 'The title attribute instructs browsers to show a small tooltip on hover.',
          options: [
            { textBn: 'title', textEn: 'title', isCorrect: true },
            { textBn: 'tooltip', textEn: 'tooltip', isCorrect: false },
            { textBn: 'hint', textEn: 'hint', isCorrect: false },
            { textBn: 'alt', textEn: 'alt', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **এক্সটার্নাল রিসোর্স লিংক কার্ড** বানাও যেখানে \`href\`, \`title\`, \`target\`, এবং \`data-*\` বা \`style\` অ্যাট্রিবিউট সঠিকভাবে কোটেড থাকবে।`,
      briefEn: `Create a **Resource Link Card** demonstrating properly quoted attributes (\`href\`, \`title\`, \`target\`, \`lang\`).`,
      tasksBn: [
        'মূল `<div>` বা `<p>`-এ একটি তথ্যপূর্ণ `title="..."` অ্যাট্রিবিউট দাও।',
        'একটি `<a>` লিংক বানাও যাতে `href`, `target="_blank"`, এবং `rel="noopener noreferrer"` থাকে।',
        'সব অ্যাট্রিবিউট ভ্যালু ডাবল কোটেশনের ভেতর ছোট হাতের অক্ষরে রাখো।',
      ],
      tasksEn: [
        'Add a helpful `title="..."` tooltip attribute to your description paragraph.',
        'Include an `<a>` link with `href`, `target="_blank"`, and `rel="noopener noreferrer"`.',
        'Keep all attribute names lowercase with double quotes around values.',
      ],
      starterCode: `<div>
  <h3>দরকারি HTML ডকুমেন্টেশন</h3>
  <p>হোভার করলে টুলটিপ দেখাবে।</p>
  <a>MDN ওয়েব ডক্স খুলুন</a>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;">
  <h3>দরকারি HTML ডকুমেন্টেশন</h3>
  <p title="ওয়েব স্ট্যান্ডার্ড শেখার সেরা রেফারেন্স">
    মাউস নিলে আমার গোপন টুলটিপ দেখতে পাবে!
  </p>
  <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer" style="color: #22C55E; font-weight: bold;">
    MDN ওয়েব ডক্স খুলুন ↗
  </a>
</div>`,
      hintBn: 'অ্যাট্রিবিউট সবসময় ওপেনিং ট্যাগের ভেতরে থাকে: <tag name="value">।',
      hintEn: 'Attributes always live inside the opening tag as name="value" pairs.',
    },
  },

  headings: {
    shortTitleBn: 'হেডিংস',
    shortTitleEn: 'Headings',
    exercise: {
      promptBn: `নিচের ব্লগের শিরোনামের ক্রম (\`<h1>\` → \`<h3>\` এলোমেলো হয়েছে) সঠিক হায়ারার্কিতে (\`<h1>\` → \`<h2>\` → \`<h3>\`) সাজাও।`,
      promptEn: `Fix the heading hierarchy below so sections follow logical order (\`<h1>\` → \`<h2>\` → \`<h3>\`) without skipping levels.`,
      starterCode: `<h1>বাংলাদেশের দর্শনীয় স্থান</h1>

<!-- ১. এটি মূল বিভাগের শিরোনাম, তাই h2 হওয়া উচিত -->
<h4>সিলেট বিভাগ</h4>
<p>চা বাগান আর পাহাড়ের শহর সিলেট।</p>

<!-- ২. সিলেটের ভেতরে উপ-বিভাগ, তাই h3 হওয়া উচিত -->
<h6>রাতারগুল সোয়াম্প ফরেস্ট</h6>
<p>বাংলাদেশের একমাত্র মিঠা পানির জলারবন।</p>`,
      solutionCode: `<h1>বাংলাদেশের দর্শনীয় স্থান</h1>

<h2>সিলেট বিভাগ</h2>
<p>চা বাগান আর পাহাড়ের শহর সিলেট।</p>

<h3>রাতারগুল সোয়াম্প ফরেস্ট</h3>
<p>বাংলাদেশের একমাত্র মিঠা পানির জলারবন।</p>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'SEO এবং স্ক্রিন রিডারের জন্য একটি পেজের মূল শিরোনাম \`<h1>\`-এর পর কোন হেডিং ব্যবহার করা সঠিক নিয়ম?',
          questionEn: 'For clean SEO and accessibility, which heading level should follow directly under an <h1>?',
          explanationBn: 'হেডিংয়ের ধাপ কখনো লাফিয়ে পার হওয়া উচিত নয়—<h1>-এর অধীনে মূল সেকশন সবসময় <h2> দিয়ে শুরু হয়।',
          explanationEn: 'Never skip heading levels—main sections directly under <h1> should use <h2>.',
          options: [
            { textBn: '<h2>', textEn: '<h2>', isCorrect: true },
            { textBn: '<h4>', textEn: '<h4>', isCorrect: false },
            { textBn: '<h6>', textEn: '<h6>', isCorrect: false },
            { textBn: '<title>', textEn: '<title>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'সাধারণ টেক্সটকে কেবল বড় ফন্টে দেখানোর জন্য কি <h1> ব্যবহার করা উচিত?',
          questionEn: 'Should you use an <h1> tag purely to make a normal sentence look big?',
          explanationBn: 'না! হেডিং ট্যাগ শুধু স্টাইলিংয়ের জন্য নয়, লেখার কাঠামো ও গুরুত্ব বোঝানোর জন্য—বড় টেক্সটের জন্য CSS font-size ব্যবহার করাই সঠিক।',
          explanationEn: 'No—headings define document outline and SEO hierarchy. Use CSS font-size when you just want bigger text.',
          options: [
            { textBn: 'না, লেখা বড় করার জন্য CSS font-size ব্যবহার করা উচিত', textEn: 'No, use CSS font-size for visual sizing only', isCorrect: true },
            { textBn: 'হ্যাঁ, প্রতিটা বড় লাইনে <h1> দেওয়া ভালো', textEn: 'Yes, use <h1> for any large text', isCorrect: false },
            { textBn: 'হ্যাঁ, কিন্তু শুধু লাল রঙে', textEn: 'Yes, as long as it is colored', isCorrect: false },
            { textBn: '<h6> দিলে লেখা সবচেয়ে বড় হয়', textEn: '<h6> makes text the biggest anyway', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **তিন-স্তরের ডকুমেন্টেশন সূচি** তৈরি করো (\`<h1>\`, \`<h2>\`, \`<h3>\` ও কাস্টম CSS \`font-size\` সহ)।`,
      briefEn: `Build a structured **Course Outline** using \`<h1>\`, \`<h2>\`, and \`<h3>\` cleanly without skipping heading ranks.`,
      tasksBn: [
        'মূল শিরোনাম দাও একটি `<h1>` ট্যাগে।',
        'অন্তত দুটি প্রধান মডিউল রাখো `<h2>` দিয়ে।',
        'প্রতিটি `<h2>`-এর অধীনে কমপক্ষে দুটি উপ-টপিক রাখো `<h3>` দিয়ে এবং `style="font-size: ..."` ব্যবহার করে একটি বিশেষ হেডিং কাস্টমাইজ করো।',
      ],
      tasksEn: [
        'Create one top-level `<h1>` course title.',
        'Add two major modules using `<h2>`.',
        'Nest at least two `<h3>` subtopics under a module and customize one heading size with CSS `font-size`.',
      ],
      starterCode: `<section style="font-family: sans-serif;">
  <!-- তোমার হেডিং কাঠামো এখানে সাজাও -->
</section>`,
      solutionCode: `<section style="font-family: sans-serif;">
  <h1 style="font-size: 32px; color: #22C55E;">ফ্রন্টএন্ড রোডম্যাপ</h1>

  <h2>১. HTML ফাউন্ডেশন</h2>
  <h3>ট্যাগ ও অ্যাট্রিবিউট</h3>
  <h3>সেমান্টিক লেআউট</h3>

  <h2>২. CSS স্টাইলিং</h2>
  <h3>ফ্লেক্সবক্স ও গ্রিড</h3>
</section>`,
      hintBn: 'ক্রমটি রাখো h1 -> h2 -> h3; কখনোই h1-এর পর সরাসরি h4 ব্যবহার করবে না।',
      hintEn: 'Keep the ladder intact: h1 -> h2 -> h3 with zero skipped rungs.',
    },
  },

  paragraphs: {
    shortTitleBn: 'প্যারাগ্রাফ',
    shortTitleEn: 'Paragraphs',
    exercise: {
      promptBn: `নিচের কবিতাটি সাধারণ \`<p>\`-এ লেখা থাকায় সব লাইন একসাথে জুড়ে যাচ্ছে! সঠিক ট্যাগ ব্যবহার করে কবিতার আসল লাইন ব্রেক ফিরিয়ে আনো।`,
      promptEn: `The poem below collapses onto a single line inside \`<p>\`. Fix it using \`<pre>\` (or \`<br>\`) so every line break renders properly.`,
      starterCode: `<!-- কবিতার লাইন ভেঙে দেখাতে <p>-এর বদলে <pre> ব্যবহার করো অথবা <br> যোগ করো -->
<p>
আমার সোনার বাংলা,
আমি তোমায় ভালোবাসি।
চিরদিন তোমার আকাশ, তোমার বাতাস,
আমার প্রাণে বাজায় বাঁশি।
</p>`,
      solutionCode: `<pre style="font-family: sans-serif; line-height: 1.8;">
আমার সোনার বাংলা,
আমি তোমায় ভালোবাসি।
চিরদিন তোমার আকাশ, তোমার বাতাস,
আমার প্রাণে বাজায় বাঁশি।
</pre>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML কোডের ভেতর ৫ বার Enter আর ১০টা Space দিলেও সাধারণ <p> ট্যাগে ব্রাউজার কয়টি স্পেস দেখায়?',
          questionEn: 'If you type 5 line breaks and 10 extra spaces inside a <p> tag, how does the browser render them?',
          explanationBn: 'HTML সব বাড়তি whitespace ও নতুন লাইনকে সংকুচিত (collapse) করে মাত্র একটি স্পেসে পরিণত করে।',
          explanationEn: 'HTML collapses consecutive spaces and newlines inside <p> into a single space.',
          options: [
            { textBn: 'মাত্র ১টি স্পেস', textEn: 'A single space', isCorrect: true },
            { textBn: 'হুবহু ১০টি স্পেস ও ৫টি লাইন', textEn: 'Exact 10 spaces and 5 lines', isCorrect: false },
            { textBn: 'কোনো লেখাই দেখাবে না', textEn: 'The paragraph disappears', isCorrect: false },
            { textBn: 'বোল্ড হয়ে যাবে', textEn: 'Turns bold automatically', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোন ট্যাগ ব্যবহার করলে কোডের ভেতরের আসল স্পেস এবং নতুন লাইনগুলো হুবহু ব্রাউজারে প্রদর্শিত হয়?',
          questionEn: 'Which HTML element preserves exact line breaks and spaces written inside your code?',
          explanationBn: '<pre> (Preformatted text) ট্যাগ কোডের আসল স্পেস, ইন্ডেন্টেশন ও নতুন লাইন ধরে রাখে।',
          explanationEn: 'The <pre> (preformatted text) element preserves whitespace and line breaks as written.',
          options: [
            { textBn: '<pre>', textEn: '<pre>', isCorrect: true },
            { textBn: '<p>', textEn: '<p>', isCorrect: false },
            { textBn: '<hr>', textEn: '<hr>', isCorrect: false },
            { textBn: '<text>', textEn: '<text>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **দুই-অনুচ্ছেদের নিউজ পোস্ট + কবিতার অংশ** তৈরি করো যাতে \`<p>\`, \`<hr>\`, \`<br>\` এবং \`<pre>\` চারটিই অর্থবহভাবে থাকে।`,
      briefEn: `Build a **Mini Literary Snippet** combining \`<p>\`, \`<hr>\`, \`<br>\`, and \`<pre>\` cleanly.`,
      tasksBn: [
        'উপরে একটি প্যারাগ্রাফে লেখকের পরিচিতি দাও (`<p>`)।',
        'মাঝে `<hr>` দিয়ে বিষয়বস্তু আলাদা করো।',
        '`<pre>` ট্যাগে ৪ লাইনের একটি ছড়া বা কোড রাখো এবং শেষে `<br>` দিয়ে স্বাক্ষর বসাও।',
      ],
      tasksEn: [
        'Introduce the piece inside a `<p>` paragraph.',
        'Insert an `<hr>` thematic break below the intro.',
        'Render a 4-line verse inside `<pre>`, plus an author sign-off split with `<br>`.',
      ],
      starterCode: `<article style="font-family: sans-serif;">
  <!-- এখানে <p>, <hr>, <pre> ও <br> সাজাও -->
</article>`,
      solutionCode: `<article style="font-family: sans-serif;">
  <h2>সকালের কবিতা</h2>
  <p>দিনের শুরুতে ছোট্ট দুটি ছন্দ কোড লেখার ক্লান্তি দূর করে দেয়।</p>
  <hr>
  <pre style="font-family: inherit; line-height: 1.7;">
নতুন সকাল, নতুন আলো,
এক লাইন কোড লিখি আজও ভালো।
ভুল হলে থেমে যাবো না আর,
সব বাগ খুঁজবো বারবার।</pre>
  <p>সংগ্রহে:<br><strong>DevSchool লার্নার</strong></p>
</article>`,
      hintBn: 'কবিতার স্ট্যানজা <pre>-তে আর ঠিকানা বা স্বাক্ষরের লাইন ভাঙা <br> দিয়ে খুব পরিষ্কার দেখায়।',
      hintEn: 'Keep multi-line verses in <pre>, and use <br> for short line breaks inside a <p>.',
    },
  },

  styles: {
    shortTitleBn: 'স্টাইলস',
    shortTitleEn: 'Styles',
    exercise: {
      promptBn: `নিচের বাটন ও কার্ডের \`style="..."\` অ্যাট্রিবিউট সম্পূর্ণ করে রং, ফন্ট এবং প্যাডিং বসাও।`,
      promptEn: `Complete the inline \`style="..."\` attribute to give this notice card background color, padding, and readable text alignment.`,
      starterCode: `<!-- এখানে background-color, color, padding এবং text-align যোগ করো -->
<div style="border-radius: 10px;">
  <h2>অভিনন্দন!</h2>
  <p>তুমি HTML Styles অধ্যায়ের অর্ধেক পেরিয়ে এসেছো।</p>
</div>`,
      solutionCode: `<div style="background-color: #050806; color: #4ADE80; padding: 20px; text-align: center; border-radius: 10px; border: 1px solid #22C55E;">
  <h2 style="margin-top: 0;">অভিনন্দন!</h2>
  <p style="color: #e2e8f0; margin-bottom: 0;">তুমি HTML Styles অধ্যায়ের প্র্যাকটিস দারুণভাবে শেষ করলে।</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML-এ ইনলাইন \`style\` অ্যাট্রিবিউট লেখার সঠিক সিনট্যাক্স কোনটি?',
          questionEn: 'Which syntax is valid for setting both color and font size inside an HTML style attribute?',
          explanationBn: 'প্রতিটি CSS property এবং value-র মাঝে কোলন (:) এবং প্রপার্টিগুলোর শেষে সেমিকোলন (;) দিতে হয়।',
          explanationEn: 'Separate property and value with a colon (:) and separate declarations with a semicolon (;).',
          options: [
            { textBn: 'style="color: red; font-size: 18px;"', textEn: 'style="color: red; font-size: 18px;"', isCorrect: true },
            { textBn: 'style="color = red, font-size = 18px"', textEn: 'style="color = red, font-size = 18px"', isCorrect: false },
            { textBn: 'style="color: red font-size: 18px"', textEn: 'style="color: red font-size: 18px"', isCorrect: false },
            { textBn: 'css="color: red; font-size: 18px;"', textEn: 'css="color: red; font-size: 18px;"', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোনো টেক্সটের ফন্টের রং (Text Color) বদলানোর জন্য কোন CSS প্রপার্টি ব্যবহৃত হয়?',
          questionEn: 'Which CSS property changes only the text color of an HTML element?',
          explanationBn: 'color টেক্সটের রং বদলায়, আর background-color বদলায় পেছনের ব্যাকগ্রাউন্ডের রং।',
          explanationEn: 'color styles the foreground text, whereas background-color fills the box background.',
          options: [
            { textBn: 'color', textEn: 'color', isCorrect: true },
            { textBn: 'text-color', textEn: 'text-color', isCorrect: false },
            { textBn: 'font-color', textEn: 'font-color', isCorrect: false },
            { textBn: 'background-color', textEn: 'background-color', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **প্রোডাক্ট ডিসকাউন্ট ব্যানার** সাজাও শুধু ইনলাইন \`style="..."\` ব্যবহার করে।`,
      briefEn: `Design a crisp **Promo Alert Banner** using only inline \`style="..."\` rules.`,
      tasksBn: [
        'ব্যানারের `background-color` ও পর্যাপ্ত `padding` দাও।',
        'শিরোনামের `font-size` অন্তত `24px` ও `text-align: center` করো।',
        'নিচে একটি রঙিন ভুয়া বাটন বা লিংক (`<a>`) বসাও যার ব্যাকগ্রাউন্ড `#22C55E` এবং লেখা গাঢ় কালো (`#050806`) হবে।',
      ],
      tasksEn: [
        'Style the banner box with a custom `background-color` and generous `padding`.',
        'Center-align the headline with `text-align: center` and set `font-size` to at least `24px`.',
        'Add a styled CTA `<a>` link with `#22C55E` background and dark `#050806` text.',
      ],
      starterCode: `<div>
  <h2>আজকের স্পেশাল অফার!</h2>
  <p>সব কোর্সে ৫০% ছাড় চলছে।</p>
  <a href="#">এখনই শুরু করো</a>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; background-color: #0f172a; color: #f8fafc; padding: 24px; border-radius: 12px; text-align: center;">
  <h2 style="font-size: 26px; margin: 0 0 8px; color: #4ADE80;">আজকের স্পেশাল অফার!</h2>
  <p style="margin: 0 0 16px; color: #cbd5e1;">সব ওয়েব ডেভেলপমেন্ট প্রজেক্টে বিনামূল্যে গাইডলাইন পাও।</p>
  <a href="#start" style="display: inline-block; background-color: #22C55E; color: #050806; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold;">
    এখনই শুরু করো →
  </a>
</div>`,
      hintBn: 'লিংককে বাটনের মতো দেখাতে display: inline-block, padding আর text-decoration: none দারুণ কাজ করে।',
      hintEn: 'Combine display: inline-block, padding, and text-decoration: none to turn any <a> into a clean button.',
    },
  },

  formatting: {
    shortTitleBn: 'ফরম্যাটিং',
    shortTitleEn: 'Formatting',
    exercise: {
      promptBn: `নিচের বাক্যগুলোতে সঠিক ফরম্যাটিং ট্যাগ (\`<strong>\`, \`<mark>\`, \`<del>\`, \`<sub>\`, \`<sup>\`) বসাও।`,
      promptEn: `Apply the exact semantic formatting tags: \`<del>\` for old price, \`<mark>\` for highlights, \`<sub>\` for H2O, and \`<sup>\` for exponents.`,
      starterCode: `<div style="font-family: sans-serif; line-height: 1.9;">
  <p>সতর্কতা: পাসওয়ার্ড কখনো শেয়ার কোরো না!</p>
  <p>কোর্স ফি: ৳২০০০ এখন মাত্র ৳৯৯৯!</p>
  <p>পানির রাসায়নিক সংকেত: H2O এবং সূত্র: x2 + y2</p>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; line-height: 1.9;">
  <p><strong>সতর্কতা:</strong> <mark>পাসওয়ার্ড</mark> কখনো শেয়ার কোরো না!</p>
  <p>কোর্স ফি: <del>৳২০০০</del> এখন মাত্র <strong>৳৯৯৯</strong>!</p>
  <p>পানির রাসায়নিক সংকেত: H<sub>2</sub>O এবং সূত্র: x<sup>2</sup> + y<sup>2</sup></p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'H₂O বা CO₂-এর মতো নিচে নামানো ছোট সংখ্যা লেখার জন্য কোন ট্যাগ লাগে?',
          questionEn: 'Which tag lowers text below the baseline as subscript (such as the 2 in H₂O)?',
          explanationBn: '<sub> (Subscript) নিচে নামায় (H₂O) এবং <sup> (Superscript) উপরে তোলে (x²)।',
          explanationEn: '<sub> renders subscript text below the baseline, whereas <sup> raises superscript text above.',
          options: [
            { textBn: '<sub>', textEn: '<sub>', isCorrect: true },
            { textBn: '<sup>', textEn: '<sup>', isCorrect: false },
            { textBn: '<small>', textEn: '<small>', isCorrect: false },
            { textBn: '<low>', textEn: '<low>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ই-কমার্স সাইটে পুরোনো দাম কেটে দেখানোর জন্য (\`৳১২০০\`) কোন সেমান্টিক ট্যাগ সবচেয়ে উপযুক্ত?',
          questionEn: 'Which HTML element marks deleted/outdated text like an old crossed-out price?',
          explanationBn: '<del> বোঝায় লেখাটি ডিলিট বা পরিবর্তন করা হয়েছে—এটি স্ক্রিন রিডারেও পুরোনো তথ্য হিসেবে পড়া হয়।',
          explanationEn: '<del> marks removed or outdated text semantically, rendering with a strikethrough.',
          options: [
            { textBn: '<del>', textEn: '<del>', isCorrect: true },
            { textBn: '<mark>', textEn: '<mark>', isCorrect: false },
            { textBn: '<em>', textEn: '<em>', isCorrect: false },
            { textBn: '<cut>', textEn: '<cut>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **প্রোডাক্ট প্রাইসিং ও বিজ্ঞান ফ্যাক্ট কার্ড** বানাও, যেখানে ৫টি আলাদা ফরম্যাটিং ট্যাগ কাজে লাগবে।`,
      briefEn: `Build a **Flash Sale & Spec Card** using at least 5 semantic formatting elements together.`,
      tasksBn: [
        'মূল দামে `<del>` এবং নতুন দামে `<ins>` বা `<strong>` ব্যবহার করো।',
        'অফারটির নাম `<mark>` দিয়ে হাইলাইট করো।',
        'উপাদান বা ফর্মুলা অংশে `<sub>` ও `<sup>` ব্যবহার করো।',
      ],
      tasksEn: [
        'Show an original price in `<del>` next to a discounted price in `<strong>`.',
        'Highlight a key tag word using `<mark>`.',
        'Include at least one `<sub>` and one `<sup>` expression.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <h3>ল্যাব স্টার্টার কিট</h3>
  <!-- এখানে তোমার কোড সাজাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif; border: 1px solid #22C55E; padding: 16px; border-radius: 10px;">
  <h3>স্টুডেন্ট কেমিস্ট্রি নোটস <mark>নতুন সংস্করণ</mark></h3>
  <p>মূল্য: <del>৳৫০০</del> <ins><strong>৳২৯৯</strong></ins> <small>(সীমিত সময়ের জন্য)</small></p>
  <p>গুরুত্বপূর্ণ সূত্র: <em>বিশুদ্ধ পানি</em> হলো H<sub>2</sub>O এবং আলোর বেগ c<sup>2</sup> সমীকরণে থাকে।</p>
</div>`,
      hintBn: '<mark> দিয়ে হাইলাইট, <del> দিয়ে কাটা দাগ আর <sup>/<sub> দিয়ে ঘাত ও পদ লেখা যায়।',
      hintEn: 'Mix <del>, <ins>, <mark>, <sub>, and <sup> smoothly inside clear sentences.',
    },
  },

  quotations: {
    shortTitleBn: 'কোটেশন',
    shortTitleEn: 'Quotations',
    exercise: {
      promptBn: `নিচের উক্তি, সংক্ষিপ্ত রূপ (\`abbr\`) ও যোগাযোগ ঠিকানা (\`address\`) সঠিক ট্যাগ দিয়ে ঘিরে দাও।`,
      promptEn: `Wrap the long quote in \`<blockquote>\`, the inline quote in \`<q>\`, and the abbreviation in \`<abbr>\` with a \`title\`.`,
      starterCode: `<div style="font-family: sans-serif;">
  <!-- ১. W3C পূর্ণরূপ টুলটিপ হিসেবে দাও -->
  <p>ওয়েব স্ট্যান্ডার্ড তৈরি করে W3C সংস্থা।</p>

  <!-- ২. দীর্ঘ উক্তিটিকে blockquote দিয়ে ঘেরো -->
  কোড একবার লেখার চেয়ে দশবার পড়া সহজ হওয়া জরুরি।

  <!-- ৩. নিচে ইনলাইন ছোট উক্তিতে q ট্যাগ দাও -->
  আমাদের টিমের মূলমন্ত্র হলো: সহজ রাখো, পরিষ্কার রাখো।
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <p>ওয়েব স্ট্যান্ডার্ড তৈরি করে <abbr title="World Wide Web Consortium">W3C</abbr> সংস্থা।</p>

  <blockquote cite="https://devschool.example.com" style="border-left: 3px solid #22C55E; padding-left: 12px;">
    কোড একবার লেখার চেয়ে দশবার পড়া সহজ হওয়া জরুরি।
  </blockquote>

  <p>আমাদের টিমের মূলমন্ত্র হলো: <q>সহজ রাখো, পরিষ্কার রাখো</q>।</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাক্যের মাঝখানে ছোট উদ্ধৃতি ("..." কোটেশন মার্কসহ) স্বয়ংক্রিয়ভাবে বসানোর জন্য কোন ট্যাগ ব্যবহার হয়?',
          questionEn: 'Which element automatically adds quotation marks around a short inline quote inside a sentence?',
          explanationBn: 'বড় উক্তির জন্য <blockquote> এবং প্যারাগ্রাফের ভেতর ছোট ইনলাইন উক্তির জন্য <q> ব্যবহৃত হয়।',
          explanationEn: '<q> wraps short inline quotations and prompts browsers to insert quotation marks automatically.',
          options: [
            { textBn: '<q>', textEn: '<q>', isCorrect: true },
            { textBn: '<blockquote>', textEn: '<blockquote>', isCorrect: false },
            { textBn: '<cite>', textEn: '<cite>', isCorrect: false },
            { textBn: '<abbr>', textEn: '<abbr>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোন ট্যাগ ব্যবহার করলে লেখার ওপর হোভার করে সংক্ষিপ্ত শব্দের (যেমন HTML, WHO) পূর্ণরূপ দেখানো যায়?',
          questionEn: 'Which element pairs with a title attribute to explain acronyms like WHO or API on hover?',
          explanationBn: '<abbr title="World Health Organization">WHO</abbr> — এটি SEO ও ব্যবহারকারীর জন্য সংক্ষিপ্ত শব্দের পূর্ণরূপ প্রকাশ করে।',
          explanationEn: '<abbr title="..."> marks abbreviations and shows the expanded meaning on hover.',
          options: [
            { textBn: '<abbr>', textEn: '<abbr>', isCorrect: true },
            { textBn: '<bdo>', textEn: '<bdo>', isCorrect: false },
            { textBn: '<address>', textEn: '<address>', isCorrect: false },
            { textBn: '<q>', textEn: '<q>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **লেখক ও বই রিভিউ কার্ড** তৈরি করো, যেখানে উক্তি (\`<blockquote>\`), বইয়ের নাম (\`<cite>\`), সংক্ষিপ্ত রূপ (\`<abbr>\`), ও লেখকের যোগাযোগ (\`<address>\`) সব থাকবে।`,
      briefEn: `Build a **Book Review & Author Card** using \`<blockquote>\`, \`<cite>\`, \`<abbr>\`, and \`<address>\`.`,
      tasksBn: [
        '`<blockquote cite="...">` দিয়ে বই থেকে একটি উক্তি দাও।',
        'বইয়ের নাম `<cite>` ট্যাগে রাখো।',
        '`<abbr title="...">` দিয়ে অন্তত একটি টেক শব্দের পূর্ণরূপ দাও এবং নিচে `<address>` ট্যাগে লেখকের তথ্য রাখো।',
      ],
      tasksEn: [
        'Feature a quote inside `<blockquote cite="...">`.',
        'Wrap the book title in `<cite>`.',
        'Add one `<abbr title="...">` expansion and an `<address>` contact block at the bottom.',
      ],
      starterCode: `<article style="font-family: sans-serif;">
  <!-- রিভিউ কার্ড সাজাও -->
</article>`,
      solutionCode: `<article style="font-family: sans-serif; border: 1px solid #22C55E; border-radius: 10px; padding: 16px;">
  <p>পড়ছিলাম <cite>Clean Code</cite> বইটি — প্রতিটি <abbr title="Application Programming Interface">API</abbr> ডিজাইনারের পড়া উচিত।</p>
  <blockquote cite="https://devschool.example.com" style="margin: 12px 0; padding-left: 12px; border-left: 3px solid #22C55E;">
    <q>পরবর্তী পাঠকই যেন কোডের অর্থ সাথে সাথে বুঝে নেয়—এটাই ভালো কোডের মাপকাঠি।</q>
  </blockquote>
  <address>
    রিভিউ দিয়েছেন: তানভীর ইসলাম<br>
    hello@devschool.example.com
  </address>
</article>`,
      hintBn: '<blockquote>-এর ভেতরে ছোট অংশে <q> ব্যবহার করতে পারো, আর কন্টাক্টের জন্য <address> সেরা।',
      hintEn: 'Use <blockquote> for the main excerpt, <cite> for the work title, and <address> for contact lines.',
    },
  },

  comments: {
    shortTitleBn: 'কমেন্টস',
    shortTitleEn: 'Comments',
    exercise: {
      promptBn: `নিচের কোডে ব্রাউজার একটি অপ্রয়োজনীয় \`TODO\` নোটিশ স্ক্রিনে দেখিয়ে দিচ্ছে। সঠিক HTML কমেন্ট ট্যাগ দিয়ে সেটি লুকাও, আর ভেতরের আসল নোটিশটি সক্রিয় রাখো।`,
      promptEn: `Comment out the internal \`TODO\` note so it disappears from the rendered output, while leaving the real heading visible.`,
      starterCode: `<div style="font-family: sans-serif;">
  <p>TODO: এই লাইনটা কেবল ডেভেলপারদের জন্য, ব্রাউজারে দেখাবে না!</p>
  <h2>আজকের লাইভ আপডেট</h2>
  <!-- <p>এই লাইনটিকে কমেন্ট থেকে মুক্ত করো যেন স্ক্রিনে দেখা যায়!</p> -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <!-- TODO: এই লাইনটা কেবল ডেভেলপারদের জন্য, ব্রাউজারে দেখাবে না! -->
  <h2>আজকের লাইভ আপডেট</h2>
  <p>এই লাইনটি এখন কমেন্ট থেকে মুক্ত হয়ে স্ক্রিনে দেখা যাচ্ছে!</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML-এ সঠিক কমেন্ট লেখার সিনট্যাক্স কোনটি?',
          questionEn: 'What is the correct syntax for an HTML comment?',
          explanationBn: 'HTML কমেন্ট শুরু হয় <!-- (শুরুতে ! থাকে) এবং শেষ হয় --> (শেষে ! থাকে না)।',
          explanationEn: 'HTML comments start with <!-- (exclamation mark on opening) and end with -->.',
          options: [
            { textBn: '<!-- কমেন্ট -->', textEn: '<!-- comment -->', isCorrect: true },
            { textBn: '// কমেন্ট', textEn: '// comment', isCorrect: false },
            { textBn: '/* কমেন্ট */', textEn: '/* comment */', isCorrect: false },
            { textBn: '<! কমেন্ট !>', textEn: '<! comment !>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ব্রাউজারের "View Page Source" করলে কি HTML কমেন্টগুলো দেখা যায়?',
          questionEn: 'Are HTML comments visible if a visitor inspects the page source in browser DevTools?',
          explanationBn: 'হ্যাঁ! HTML কমেন্ট স্ক্রিনে রেন্ডার না হলেও ব্রাউজারের Source Code-এ ঠিকই যায়—তাই কখনো পাসওয়ার্ড বা গোপন কী কমেন্টে রাখা উচিত নয়।',
          explanationEn: 'Yes! Comments are hidden from the rendered page, but anyone viewing source can read them—never store secrets there.',
          options: [
            { textBn: 'হ্যাঁ, View Source বা Inspect করলে দেখা যায়', textEn: 'Yes, anyone viewing page source can still see them', isCorrect: true },
            { textBn: 'না, সার্ভার ওগুলো পুরোপুরি ডিলিট করে দেয়', textEn: 'No, browsers strip comments from page source', isCorrect: false },
            { textBn: 'শুধু এডমিন ছাড়া কেউ দেখে না', textEn: 'Only site admins can inspect them', isCorrect: false },
            { textBn: 'পাসওয়ার্ড রাখলে ব্রাউজার লুকিয়ে রাখে', textEn: 'Browsers auto-encrypt passwords inside comments', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **ডিবাগ-রেডি সেকশন কোড** সাজাও যেখানে সেকশন শুরুর কমেন্ট, শেষের কমেন্ট এবং সাময়িকভাবে হাইড করা একটি ফিচার ব্লক থাকবে।`,
      briefEn: `Clean up a **Feature Block** with section start/end comments and temporarily comment out an upcoming beta banner.`,
      tasksBn: [
        'প্রাইসিং কার্ডের উপরে `<!-- Pricing Start -->` এবং নিচে `<!-- Pricing End -->` দাও।',
        'নিচের "Beta Feature" ব্লকটিকে মাল্টি-লাইন কমেন্ট দিয়ে হাইড করো।',
        'কমেন্টের ভেতর কখনো `--` দুইবার লিখবে না যাতে সিনট্যাক্স না ভাঙে।',
      ],
      tasksEn: [
        'Wrap the active section with clear start and end HTML comments.',
        'Comment out the "Upcoming Beta" `<div>` using a multi-line HTML comment.',
        'Avoid double dashes (`--`) inside comment text.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <h3>স্ট্যান্ডার্ড প্ল্যান</h3>
  <p>সকল ফ্রি HTML ও CSS কোর্স।</p>

  <div style="background: #fef3c7; padding: 10px;">
    <h4>আসছে শিগগিরই (লুকিয়ে রাখো)</h4>
    <p>এই ব্যানারটা এখনো পাবলিশ করার সময় হয়নি।</p>
  </div>
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <!-- Pricing Plan Section Start -->
  <h3>স্ট্যান্ডার্ড প্ল্যান</h3>
  <p>সকল ফ্রি HTML ও CSS কোর্স।</p>
  <!-- Pricing Plan Section End -->

  <!--
  <div style="background: #fef3c7; padding: 10px;">
    <h4>আসছে শিগগিরই</h4>
    <p>এটি সাময়িকভাবে বন্ধ রাখা হয়েছে।</p>
  </div>
  -->
</div>`,
      hintBn: '<!-- দিয়ে শুরু করে একাধিক লাইন নিচে --> দিয়ে শেষ করলেই পুরো ব্লক সাময়িকভাবে হাইড হয়ে যায়।',
      hintEn: 'Wrap multiple lines cleanly between <!-- and -->.',
    },
  },

  colors: {
    shortTitleBn: 'কালারস',
    shortTitleEn: 'Colors',
    exercise: {
      promptBn: `নিচের ৩টি কালার বক্সে **HEX** (\`#22C55E\`), **RGB** (\`rgb(...)\`) ও **RGBA** (\`rgba(..., 0.25)\`) বসিয়ে দেখো।`,
      promptEn: `Fill in valid **HEX**, **RGB**, and **RGBA** values for these three color swatches and hit **Run**.`,
      starterCode: `<div style="font-family: sans-serif; display: grid; gap: 10px;">
  <!-- ১. HEX কালার: সবুজ (#22C55E) দাও -->
  <div style="padding: 12px; border-radius: 8px;">HEX বক্স</div>

  <!-- ২. RGB কালার: নীল rgb(59, 130, 246) দাও -->
  <div style="padding: 12px; border-radius: 8px; color: white;">RGB বক্স</div>

  <!-- ৩. RGBA স্বচ্ছ কালার: rgba(34, 197, 94, 0.2) দাও -->
  <div style="padding: 12px; border-radius: 8px;">RGBA স্বচ্ছ বক্স</div>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; display: grid; gap: 10px;">
  <div style="background-color: #22C55E; color: #050806; padding: 12px; border-radius: 8px; font-weight: bold;">HEX বক্স (#22C55E)</div>
  <div style="background-color: rgb(59, 130, 246); color: white; padding: 12px; border-radius: 8px; font-weight: bold;">RGB বক্স rgb(59, 130, 246)</div>
  <div style="background-color: rgba(34, 197, 94, 0.2); border: 1px solid #22C55E; padding: 12px; border-radius: 8px;">RGBA স্বচ্ছ বক্স (Alpha 0.2)</div>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HEX কালার কোড \`#FFFFFF\` দিয়ে ব্রাউজারে কোন রং বোঝানো হয়?',
          questionEn: 'Which color does the hexadecimal code #FFFFFF represent?',
          explanationBn: 'Red (FF), Green (FF), Blue (FF) — তিনটিই সর্বোচ্চ (255) হলে বিশুদ্ধ সাদা তৈরি হয়, আর #000000 হলো কালো।',
          explanationEn: 'Full Red, Green, and Blue intensity (FF, FF, FF) produces pure white; #000000 produces black.',
          options: [
            { textBn: 'সাদা (White)', textEn: 'Pure White', isCorrect: true },
            { textBn: 'কালো (Black)', textEn: 'Pure Black', isCorrect: false },
            { textBn: 'গাঢ় লাল (Red)', textEn: 'Bright Red', isCorrect: false },
            { textBn: 'স্বচ্ছ (Transparent)', textEn: 'Transparent', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'কোনো রঙের ভেতর হালকা স্বচ্ছতা (transparency) আনতে CSS-এ নিচের কোন ফরম্যাটটি সবচেয়ে সহজ?',
          questionEn: 'Which color format lets you adjust transparency directly with a fourth alpha parameter?',
          explanationBn: 'RGBA বা HSLA-র শেষ সংখ্যা (0.0 থেকে 1.0) দিয়ে সহজেই রঙের স্বচ্ছতা কমানো-বাড়ানো যায়।',
          explanationEn: 'RGBA (and HSLA) accepts a 4th alpha argument between 0.0 and 1.0 for transparency.',
          options: [
            { textBn: 'rgba(34, 197, 94, 0.3)', textEn: 'rgba(34, 197, 94, 0.3)', isCorrect: true },
            { textBn: 'rgb(34, 197, 94)', textEn: 'rgb(34, 197, 94)', isCorrect: false },
            { textBn: '#22C55E', textEn: '#22C55E', isCorrect: false },
            { textBn: 'color-alpha(green)', textEn: 'color-alpha(green)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **৩-স্টেটাস ড্যাশবোর্ড অ্যালার্ট লিস্ট** বানাও, যেখানে Success, Warning ও Info কার্ডে যথাক্রমে **HEX, RGB এবং HSLA** ব্যবহার হবে।`,
      briefEn: `Build a **3-Alert Palette Strip** (Success, Warning, Info) using **HEX**, **RGB**, and **HSLA** with readable contrast.`,
      tasksBn: [
        'তিনটি আলাদা `<div>` বক্সে প্লেইন নাম (\`red\`) নয়—HEX, RGB/RGBA এবং HSLA ব্যবহার করো।',
        'প্রতিটি বক্সে লেখার রং এবং ব্যাকগ্রাউন্ডের মাঝে যথেষ্ট কনট্রাস্ট নিশ্চিত করো।',
        'অন্তত একটিতে `rgba(...)` বা `hsla(...)` দিয়ে হালকা স্বচ্ছ বর্ডার/ব্যাকগ্রাউন্ড দাও।',
      ],
      tasksEn: [
        'Use HEX in box 1, RGB/RGBA in box 2, and HSL/HSLA in box 3 (no bare named colors).',
        'Ensure clear readable contrast between background and text.',
        'Include an alpha-tinted backdrop on at least one card.',
      ],
      starterCode: `<div style="font-family: sans-serif; display: grid; gap: 10px;">
  <div>Success: পেমেন্ট সম্পন্ন হয়েছে</div>
  <div>Warning: পাসওয়ার্ড মেয়াদ শেষ হচ্ছে</div>
  <div>Info: নতুন আপডেট পাওয়া গেছে</div>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; display: grid; gap: 10px;">
  <div style="background: #dcfce7; color: #166534; border: 1px solid #22c55e; padding: 12px; border-radius: 8px;">
    <strong>সফল:</strong> পেমেন্ট সম্পন্ন হয়েছে (#dcfce7 / #166534)
  </div>
  <div style="background: rgba(245, 158, 11, 0.15); color: rgb(217, 119, 6); border: 1px solid rgb(245, 158, 11); padding: 12px; border-radius: 8px;">
    <strong>সতর্কতা:</strong> পাসওয়ার্ড শীঘ্রই পরিবর্তন করো (RGBA/RGB)
  </div>
  <div style="background: hsla(200, 90%, 50%, 0.15); color: hsl(200, 85%, 45%); border: 1px solid hsl(200, 90%, 50%); padding: 12px; border-radius: 8px;">
    <strong>তথ্য:</strong> নতুন আপডেট পাওয়া গেছে (HSL/HSLA)
  </div>
</div>`,
      hintBn: 'হালকা স্বচ্ছ ব্যাকগ্রাউন্ডের সাথে গাঢ় টেক্সট ও সলিড বর্ডার দিলে যেকোনো থিমেই ব্যানার খুব চমৎকার দেখায়।',
      hintEn: 'Pairing a 15% alpha background with a solid matching border looks clean in both Light and Dark mode.',
    },
  },

  css: {
    shortTitleBn: 'CSS',
    shortTitleEn: 'CSS',
    exercise: {
      promptBn: `নিচের কোডে **Internal CSS (\`<style>\`)** ফাঁকা আছে। \`.badge\` ক্লাস আর \`#hero-title\`-এ CSS নিয়ম লিখে স্টাইল করো।`,
      promptEn: `Complete the \`<style>\` block below to style both \`.card\` and \`.btn\` using Internal CSS.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    .card {
      font-family: sans-serif;
      padding: 18px;
      border-radius: 10px;
      /* এখানে border এবং background দাও */
    }
    .btn {
      /* বাটনের জন্য ব্যাকগ্রাউন্ড #22C55E ও text-decoration: none যোগ করো */
    }
  </style>
</head>
<body>
  <div class="card">
    <h2>Internal CSS প্র্যাকটিস</h2>
    <p>ইনলাইনের বদলে হেডে স্টাইল লিখলে কোড অনেক পরিষ্কার থাকে।</p>
    <a href="#" class="btn">চালিয়ে যাও</a>
  </div>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    .card {
      font-family: sans-serif;
      padding: 18px;
      border-radius: 10px;
      border: 1px solid #22C55E;
      background: rgba(34, 197, 94, 0.08);
    }
    .btn {
      display: inline-block;
      background: #22C55E;
      color: #050806;
      padding: 8px 16px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="card">
    <h2>Internal CSS প্র্যাকটিস</h2>
    <p>ইনলাইনের বদলে হেডে স্টাইল লিখলে কোড অনেক পরিষ্কার থাকে।</p>
    <a href="#next" class="btn">চালিয়ে যাও</a>
  </div>
</body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি HTML পেজের ভেতর **External CSS** ফাইল (`style.css`) লিংক করার সঠিক ট্যাগ কোনটি?',
          questionEn: 'Which tag inside <head> links an external stylesheet file like style.css?',
          explanationBn: '<link rel="stylesheet" href="style.css"> দিয়ে বাইরের CSS ফাইল যুক্ত করা হয়—এটি <head>-এর ভেতর বসে।',
          explanationEn: '<link rel="stylesheet" href="style.css"> inside <head> loads an external CSS file.',
          options: [
            { textBn: '<link rel="stylesheet" href="style.css">', textEn: '<link rel="stylesheet" href="style.css">', isCorrect: true },
            { textBn: '<style src="style.css">', textEn: '<style src="style.css">', isCorrect: false },
            { textBn: '<stylesheet>style.css</stylesheet>', textEn: '<stylesheet>style.css</stylesheet>', isCorrect: false },
            { textBn: '<a href="style.css">', textEn: '<a href="style.css">', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'বাস্তব ওয়েবসাইটে একাধিক পেজের ডিজাইন এক জায়গায় নিয়ন্ত্রণ করতে কোন CSS পদ্ধতি সবচেয়ে সেরা?',
          questionEn: 'For styling an entire multi-page website cleanly from one file, which CSS method should you use?',
          explanationBn: 'External CSS ব্যবহার করলে একটি style.css বদলালেই পুরো সাইটের সব পেজ সাথে সাথে আপডেট হয়ে যায়।',
          explanationEn: 'External CSS lets a single stylesheet control typography, colors, and layout across every page.',
          options: [
            { textBn: 'External CSS (<link>)', textEn: 'External CSS (<link>)', isCorrect: true },
            { textBn: 'Inline CSS (প্রতিটি ট্যাগে style)', textEn: 'Inline CSS on every tag', isCorrect: false },
            { textBn: '<font> ট্যাগ', textEn: 'Legacy <font> tags', isCorrect: false },
            { textBn: 'HTML কমেন্ট', textEn: 'HTML comments', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `শুধু **Internal \`<style>\`** ও ক্লাস সিলেক্টর ব্যবহার করে একটি **২-কার্ড ফিচার তালিকা** বানাও, যেখানে বাটনে হোভার (\`:hover\`) করলে রং বদলাবে!`,
      briefEn: `Style a **2-Card Feature List** using Internal \`<style>\` classes plus a working \`:hover\` state on buttons.`,
      tasksBn: [
        '`.feature-box` ক্লাসে `padding`, `margin-bottom`, `border` ও `border-radius` দাও।',
        '`.cta-link` ক্লাস দিয়ে লিংকগুলোকে বাটন রূপ দাও।',
        '`.cta-link:hover` দিয়ে মাউস নিলে ব্যাকগ্রাউন্ড রং হালকা পরিবর্তন করো।',
      ],
      tasksEn: [
        'Define `.feature-box` with clean `padding`, `margin-bottom`, `border`, and `border-radius`.',
        'Style `.cta-link` buttons consistently.',
        'Add `.cta-link:hover` to shift the button shade on hover.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; }
    /* এখানে .feature-box এবং .cta-link স্টাইল লিখো */
  </style>
</head>
<body>
  <div class="feature-box">
    <h3>দ্রুত লোডিং</h3>
    <p>অপ্রয়োজনীয় কোড না থাকলে সাইট রকেটের মতো খোলে।</p>
    <a href="#fast" class="cta-link">আরও জানো</a>
  </div>
  <div class="feature-box">
    <h3>ক্লিন ডিজাইন</h3>
    <p>External CSS পুরো টিমে কোড রক্ষণাবেক্ষণ সহজ করে।</p>
    <a href="#clean" class="cta-link">আরও জানো</a>
  </div>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; }
    .feature-box {
      border: 1px solid #22C55E;
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 12px;
    }
    .feature-box h3 { margin: 0 0 6px; color: #22C55E; }
    .cta-link {
      display: inline-block;
      background: #22C55E;
      color: #050806;
      padding: 7px 14px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: bold;
    }
    .cta-link:hover { background: #4ADE80; }
  </style>
</head>
<body>
  <div class="feature-box">
    <h3>দ্রুত লোডিং</h3>
    <p>অপ্রয়োজনীয় কোড না থাকলে সাইট রকেটের মতো খোলে।</p>
    <a href="#fast" class="cta-link">আরও জানো</a>
  </div>
  <div class="feature-box">
    <h3>ক্লিন ডিজাইন</h3>
    <p>External CSS পুরো টিমে কোড রক্ষণাবেক্ষণ সহজ করে।</p>
    <a href="#clean" class="cta-link">আরও জানো</a>
  </div>
</body>
</html>`,
      hintBn: 'ক্লাস লিখতে CSS-এ নামের আগে ডট (.) বসে, যেমন .feature-box { ... } এবং হোভার করতে .cta-link:hover { ... }।',
      hintEn: 'Prefix class selectors with a dot (.feature-box) and add :hover for interactive mouse feedback.',
    },
  },

  links: {
    shortTitleBn: 'লিংকস',
    shortTitleEn: 'Links',
    exercise: {
      promptBn: `নিচের ৩টি লিংকে—(১) নতুন ট্যাব (\`_blank\`), (২) ইমেইল (\`mailto:\`), ও (৩) পেজের নির্দিষ্ট সেকশনে জাম্প (\`#section2\`)—সঠিক অ্যাট্রিবিউট বসাও।`,
      promptEn: `Complete all 3 hyperlink patterns below: external new-tab link, \`mailto:\` link, and an in-page bookmark jump (\`#bottom\`).`,
      starterCode: `<div style="font-family: sans-serif; line-height: 2;">
  <!-- ১. নতুন ট্যাবে খুলতে target ও rel যোগ করো -->
  <p><a href="https://devschool.example.com">নতুন ট্যাবে DevSchool খুলো</a></p>

  <!-- ২. ইমেইল অ্যাপ খুলতে mailto: ব্যবহার করো -->
  <p><a href="hello@devschool.example.com">আমাদের ইমেইল করো</a></p>

  <!-- ৩. নিচের অংশে জাম্প করতে #bottom দাও -->
  <p><a href="">নিচের নোট অংশে লাফ দাও ↓</a></p>

  <div style="height: 120px;"></div>
  <h3 id="bottom">বুকমার্ক গন্তব্যস্থল!</h3>
</div>`,
      solutionCode: `<div style="font-family: sans-serif; line-height: 2;">
  <p><a href="https://devschool.example.com" target="_blank" rel="noopener noreferrer">নতুন ট্যাবে DevSchool খুলো ↗</a></p>
  <p><a href="mailto:hello@devschool.example.com">আমাদের ইমেইল করো</a></p>
  <p><a href="#bottom">নিচের নোট অংশে লাফ দাও ↓</a></p>

  <div style="height: 120px;"></div>
  <h3 id="bottom" style="color: #22C55E;">বুকমার্ক গন্তব্যস্থল!</h3>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো লিংক ক্লিক করলে সেটি যেন নতুন ব্রাউজার ট্যাবে খোলে, সেজন্য কোন অ্যাট্রিবিউট ব্যবহার করতে হয়?',
          questionEn: 'Which attribute opens a link in a brand-new browser tab or window?',
          explanationBn: 'target="_blank" দিলে লিংক নতুন ট্যাবে খোলে, এবং নিরাপত্তার জন্য সাথে rel="noopener noreferrer" দেওয়া সেরা অভ্যাস।',
          explanationEn: 'target="_blank" opens the URL in a new tab (pair it with rel="noopener noreferrer" for security).',
          options: [
            { textBn: 'target="_blank"', textEn: 'target="_blank"', isCorrect: true },
            { textBn: 'target="_self"', textEn: 'target="_self"', isCorrect: false },
            { textBn: 'open="newtab"', textEn: 'open="newtab"', isCorrect: false },
            { textBn: 'tab="new"', textEn: 'tab="new"', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'একই পেজের ভেতর `id="contact"` দেওয়া অংশে স্ক্রল করে যাওয়ার জন্য `href`-এ কী লিখতে হয়?',
          questionEn: 'What href value scrolls directly to an element on the same page that has id="contact"?',
          explanationBn: 'আইডির আগে হ্যাশ (#) বসিয়ে href="#contact" লিখলে ব্রাউজার সাথে সাথে ওই অংশে স্ক্রল করে।',
          explanationEn: 'Prefix the target element ID with a hash symbol: href="#contact".',
          options: [
            { textBn: 'href="#contact"', textEn: 'href="#contact"', isCorrect: true },
            { textBn: 'href=".contact"', textEn: 'href=".contact"', isCorrect: false },
            { textBn: 'href="id:contact"', textEn: 'href="id:contact"', isCorrect: false },
            { textBn: 'href="/contact"', textEn: 'href="/contact"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **মিনি সূচিপত্র (Table of Contents) সহ আর্টিকেল** তৈরি করো, যাতে উপরে ৩টি বুকমার্ক লিংক এবং প্রতিটি সেকশন থেকে *"উপরে ফিরে যাও ↑"* লিংক কাজ করবে!`,
      briefEn: `Build a working **In-Page Table of Contents** with 3 jump links plus a *"Back to top ↑"* anchor.`,
      tasksBn: [
        'শীর্ষে `id="top"` রেখে ৩টি সেকশনে (`#intro`, `#setup`, `#faq`) জাম্প লিংক দাও।',
        'প্রতিটি সেকশনের শেষে `<a href="#top">উপরে যাও ↑</a>` বসাও।',
        'অন্তত একটি বহিরাগত লিংক রাখো `target="_blank" rel="noopener noreferrer"` সহ।',
      ],
      tasksEn: [
        'Place `id="top"` at the start and create 3 bookmark jump links (`#intro`, `#setup`, `#faq`).',
        'Include a `<a href="#top">Back to top ↑</a>` link inside the bottom section.',
        'Include one external link with `target="_blank" rel="noopener noreferrer"`.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <h2 id="top">সূচিপত্র</h2>
  <!-- এখানে জাম্প লিংক ও সেকশন বানাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <h2 id="top">সূচিপত্র</h2>
  <p>
    <a href="#intro">১. সূচনা</a> •
    <a href="#setup">২. সেটআপ</a> •
    <a href="#faq">৩. প্রশ্নোত্তর</a>
  </p>

  <section id="intro" style="padding: 40px 0;">
    <h3>১. সূচনা</h3>
    <p>ইন-পেজ বুকমার্ক বড় ডকুমেন্টেশন পড়া অনেক সহজ করে।</p>
  </section>

  <section id="setup" style="padding: 40px 0;">
    <h3>২. সেটআপ</h3>
    <p>আরও জানতে <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN গাইড দেখো ↗</a>।</p>
  </section>

  <section id="faq" style="padding: 40px 0;">
    <h3>৩. প্রশ্নোত্তর</h3>
    <p>প্রশ্ন: # লিংক কি রিলোড করে? উত্তর: না, স্মুথ স্ক্রল করে।</p>
    <a href="#top">উপরে ফিরে যাও ↑</a>
  </section>
</div>`,
      hintBn: 'যেকোনো ট্যাগে id="name" দিয়ে তারপর href="#name" লিংক বসালেই বুকমার্ক কাজ করে।',
      hintEn: 'Give any section an id="slug", then point an anchor to href="#slug".',
    },
  },

  images: {
    shortTitleBn: 'ইমেজ',
    shortTitleEn: 'Images',
    exercise: {
      promptBn: `নিচের ছবি কোডে **SVG ডেটা/সোর্স**, অর্থবহ \`alt\`, ও \`width\`/\`height\` দিয়ে লেআউট জাম্প বন্ধ করো, সাথে ক্যাপশন দিতে \`<figure>\` ব্যবহার করো।`,
      promptEn: `Fix the image tag below by adding \`alt\`, explicit \`width\`/\`height\`, and wrapping it cleanly inside \`<figure>\` + \`<figcaption>\`.`,
      starterCode: `<div style="font-family: sans-serif;">
  <!-- নিচে alt এবং width/height বসাও, আর ক্যাপশন দিন figcaption দিয়ে -->
  <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='90' viewBox='0 0 180 90'><rect width='180' height='90' rx='10' fill='%2322C55E'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='%23050806' font-family='sans-serif' font-weight='bold' font-size='16'>HTML Image</text></svg>">
  <p>ছবি: DevSchool ভেক্টর কার্ড</p>
</div>`,
      solutionCode: `<figure style="font-family: sans-serif; margin: 0;">
  <img
    src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='90' viewBox='0 0 180 90'><rect width='180' height='90' rx='10' fill='%2322C55E'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='%23050806' font-family='sans-serif' font-weight='bold' font-size='16'>HTML Image</text></svg>"
    alt="সবুজ ব্যাকগ্রাউন্ডে HTML Image লেখা ব্যাজ"
    width="180"
    height="90"
    loading="lazy"
  >
  <figcaption style="font-size: 13px; margin-top: 6px;">ছবি: DevSchool ভেক্টর কার্ড</figcaption>
</figure>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বড় ওয়েব পেজে নিচের দিকের ছবিগুলো স্ক্রল না করা পর্যন্ত যেন ডাউনলোড না হয়, সেজন্য কোন অ্যাট্রিবিউট ব্যবহার হয়?',
          questionEn: 'Which attribute defers downloading off-screen images until the user scrolls near them?',
          explanationBn: 'loading="lazy" দিলে স্ক্রিনের বাইরে থাকা ছবিগুলো প্রথমে ডাউনলোড হয় না—পেজ অনেক দ্রুত লোড হয়!',
          explanationEn: 'loading="lazy" tells the browser to fetch off-screen images only as the user scrolls closer.',
          options: [
            { textBn: 'loading="lazy"', textEn: 'loading="lazy"', isCorrect: true },
            { textBn: 'defer="true"', textEn: 'defer="true"', isCorrect: false },
            { textBn: 'async="image"', textEn: 'async="image"', isCorrect: false },
            { textBn: 'preload="none"', textEn: 'preload="none"', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'ছবি লোড হওয়ার সময় যেন পেজের লেখা হঠাৎ নিচে সরে না যায় (CLS / Layout Shift), সেজন্য `<img>`-এ কী দেওয়া উচিত?',
          questionEn: 'What attributes on <img> let the browser reserve space beforehand so page text doesn\'t jump while loading?',
          explanationBn: 'width ও height অ্যাট্রিবিউট থাকলে ব্রাউজার ছবি আসার আগেই জায়গাটা রিজার্ভ করে রাখে।',
          explanationEn: 'Setting width and height lets the browser compute aspect ratio and reserve space immediately.',
          options: [
            { textBn: 'width এবং height', textEn: 'width and height', isCorrect: true },
            { textBn: 'alt এবং title', textEn: 'alt and title', isCorrect: false },
            { textBn: 'href এবং target', textEn: 'href and target', isCorrect: false },
            { textBn: 'align এবং float', textEn: 'align and float', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **ক্লিকেবল ইমেজ ব্যানার কার্ড** বানাও, যেখানে ইনলাইন SVG ছবি, \`<figure>\` ক্যাপশন, এবং পুরো ছবিটাকে একটি লিংকে (\`<a>\`) রূপান্তর করা হবে।`,
      briefEn: `Build a **Clickable Image Showcase** inside \`<figure>\` with an inline SVG graphic, \`alt\`, \`width/height\`, and \`<figcaption>\`.`,
      tasksBn: [
        '<img> ট্যাগে `alt`, `width`, `height`, ও `loading="lazy"` রাখো।',
        'ছবিটিকে `<a>` দিয়ে মুড়ে ক্লিকেবল বানাও।',
        '`<figure>` ও `<figcaption>` দিয়ে অর্থবহ ক্যাপশন দাও।',
      ],
      tasksEn: [
        'Include `alt`, `width`, `height`, and `loading="lazy"` on the `<img>`.',
        'Wrap the `<img>` inside an `<a>` link so clicking the image navigates.',
        'Wrap both in `<figure>` with a clean `<figcaption>`.',
      ],
      starterCode: `<!-- ইনলাইন ডেটা SVG ছবি ব্যবহার করো যেন ইন্টারনেট ছাড়াই প্রিভিউ কাজ করে -->
<figure style="font-family: sans-serif; margin: 0;">
  <!-- এখানে লিংক, img ও figcaption সাজাও -->
</figure>`,
      solutionCode: `<figure style="font-family: sans-serif; margin: 0;">
  <a href="#preview">
    <img
      src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='100' viewBox='0 0 220 100'><rect width='220' height='100' rx='12' fill='%23050806' stroke='%2322C55E' stroke-width='2'/><text x='50%' y='53%' dominant-baseline='middle' text-anchor='middle' fill='%234ADE80' font-family='sans-serif' font-weight='bold' font-size='16'>ক্লিক করো →</text></svg>"
      alt="ক্লিকেবল DevSchool প্রিভিউ কার্ড"
      width="220"
      height="100"
      loading="lazy"
      style="border-radius: 12px;"
    >
  </a>
  <figcaption style="font-size: 13px; margin-top: 6px;">ছবির ওপর ক্লিক করলে লিংকে যাবে।</figcaption>
</figure>`,
      hintBn: '<a> ট্যাগের ভেতরে টেক্সটের পরিবর্তে <img ...> বসিয়ে দিলেই ছবি ক্লিকেবল লিংক হয়ে যায়।',
      hintEn: 'Place the <img> directly inside <a href="...">...</a> to turn an image into a link.',
    },
  },

  favicon: {
    shortTitleBn: 'ফ্যাভিকন',
    shortTitleEn: 'Favicon',
    exercise: {
      promptBn: `ব্রাউজার ট্যাবের ছোট্ট আইকন (**Favicon**) সেট করতে নিচের \`<head>\`-এ সঠিক \`<link>\` ট্যাগ যোগ করো।`,
      promptEn: `Add the missing \`<link rel="icon">\` tag inside \`<head>\` to attach an inline SVG favicon.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>আমার ফ্যাভিকন টেস্ট</title>
  <!-- নিচে rel="icon" এবং type="image/svg+xml" সহ link ট্যাগ যোগ করো -->
</head>
<body>
  <p>ফ্যাভিকন সবসময় &lt;head&gt; অংশের ভেতর লিংক করতে হয়!</p>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <title>আমার ফ্যাভিকন টেস্ট</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%2322C55E'/><text x='50' y='68' font-size='60' text-anchor='middle' fill='%23050806' font-weight='bold'>D</text></svg>">
</head>
<body>
  <p>ফ্যাভিকন সঠিকভাবে &lt;head&gt; অংশে যুক্ত হয়েছে!</p>
</body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML পেজে Favicon (ব্রাউজার ট্যাবের আইকন) যুক্ত করার জন্য সঠিক `<link>` ট্যাগ কোনটি?',
          questionEn: 'Which <link> tag attaches a browser-tab favicon inside <head>?',
          explanationBn: '<link rel="icon" type="image/png" href="/favicon.png"> (অথবা .ico / .svg) দিয়ে ফ্যাভিকন যুক্ত হয়।',
          explanationEn: '<link rel="icon" ... href="..."> points browsers to the tab icon file.',
          options: [
            { textBn: '<link rel="icon" href="favicon.ico">', textEn: '<link rel="icon" href="favicon.ico">', isCorrect: true },
            { textBn: '<meta name="icon" content="favicon.ico">', textEn: '<meta name="icon" content="favicon.ico">', isCorrect: false },
            { textBn: '<img rel="favicon" src="favicon.ico">', textEn: '<img rel="favicon" src="favicon.ico">', isCorrect: false },
            { textBn: '<icon src="favicon.ico">', textEn: '<icon src="favicon.ico">', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'বড় ডকুমেন্টে `<link rel="icon">` কোন অংশের ভেতরে লেখা বাধ্যতামূলক?',
          questionEn: 'Where in the HTML document should <link rel="icon"> be placed?',
          explanationBn: 'Favicon একটি ডকুমেন্ট মেটাডাটা—তাই এটি সবসময় <head> ট্যাগের ভেতরে (<title>-এর নিচে) বসে।',
          explanationEn: 'Always place favicon links inside the <head> element alongside <title>.',
          options: [
            { textBn: '<head> ট্যাগের ভেতরে', textEn: 'Inside the <head> element', isCorrect: true },
            { textBn: '<body>-র সবার শেষে', textEn: 'At the bottom of <body>', isCorrect: false },
            { textBn: '<header> ন্যাভবারের ভেতর', textEn: 'Inside <header> navbar', isCorrect: false },
            { textBn: '<footer> অংশে', textEn: 'Inside <footer>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি সম্পূর্ণ **ব্র্যান্ডেড \`<head>\` সেটআপ** তৈরি করো, যেখানে SVG ফ্যাভিকন, PNG ফলব্যাক লিংক ও Apple Touch Icon সঠিকভাবে থাকবে।`,
      briefEn: `Write a complete **Multi-Device Icon Setup** inside \`<head>\` supporting modern SVG favicons plus PNG and iOS fallback icons.`,
      tasksBn: [
        'মূল SVG ফ্যাভিকন (`rel="icon" type="image/svg+xml"`) যোগ করো।',
        'iPhone হোম-স্ক্রিন শর্টকাটের জন্য `rel="apple-touch-icon"` যোগ করো।',
        'সবগুলোর নিচে পরিষ্কার `<title>` দাও।',
      ],
      tasksEn: [
        'Add an inline or file SVG icon using `rel="icon" type="image/svg+xml"`.',
        'Include an iOS bookmark link using `rel="apple-touch-icon"`.',
        'Set a crisp `<title>` matching the brand.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <!-- এখানে সব আইকন ও টাইটেল যোগ করো -->
</head>
<body>
  <p>মাল্টি-ডিভাইস ফ্যাভিকন রেডি!</p>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>DevSchool — ফ্যাভিকন সেটআপ</title>
  <link rel="icon" type="image/svg+xml" href="/icon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
</head>
<body>
  <p>SVG, PNG এবং Apple Touch Icon সবগুলো &lt;head&gt;-এ সংযুক্ত হয়েছে।</p>
</body>
</html>`,
      hintBn: 'আধুনিক ওয়েবসাইটে SVG ফ্যাভিকন + iOS-এর জন্য apple-touch-icon দিলে ডার্ক ও লাইট দুই মোডেই ক্রিস্প দেখায়।',
      hintEn: 'Modern sites pair an SVG rel="icon" with an apple-touch-icon link for iOS home screens.',
    },
  },

  'page-title': {
    shortTitleBn: 'পেজ টাইটেল',
    shortTitleEn: 'Page Title',
    exercise: {
      promptBn: `নিচের পেজে \`<title>\` ট্যাগটি খুব সাধারণ ("Untitled") রাখা আছে। SEO-বান্ধব ও স্পষ্ট পেজ টাইটেল বসাও।`,
      promptEn: `Replace the vague \`"Document"\` title with a descriptive, SEO-friendly page title inside \`<head>\`.`,
      starterCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <!-- "Document" বদলে একটি অর্থবহ টাইটেল লেখো (৫০-৬০ অক্ষরের মধ্যে) -->
  <title>Document</title>
</head>
<body>
  <h1>কম্পিউটার সাইন্স নোটস</h1>
  <p>সঠিক পেজ টাইটেল Google সার্চ রেজাল্ট ও ব্রাউজার ট্যাবে সবার আগে চোখে পড়ে।</p>
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>HTML পেজ টাইটেল গাইড — DevSchool</title>
</head>
<body>
  <h1>HTML পেজ টাইটেল গাইড</h1>
  <p>সঠিক পেজ টাইটেল ব্রাউজার ট্যাব, বুকমার্ক ও Google সার্চ রেজাল্টে স্পষ্ট পরিচয় দেয়।</p>
</body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML-এ `<title>` ট্যাগের লেখা সাধারণত কোথায় প্রদর্শিত হয়?',
          questionEn: 'Where does the text inside <title> show up for users?',
          explanationBn: '<title>-এর লেখা ব্রাউজার ট্যাবে, বুকমার্কে এবং Google সার্চ রেজাল্টের নীল শিরোনামে দেখায়।',
          explanationEn: 'The <title> text appears in the browser tab, bookmarks, and search engine results.',
          options: [
            { textBn: 'ব্রাউজার ট্যাব, বুকমার্ক ও Google সার্চ রেজাল্টে', textEn: 'Browser tab, bookmarks, and Google search results', isCorrect: true },
            { textBn: 'ওয়েব পেজের একদম মাঝখানে বড় ফন্টে', textEn: 'Large in the middle of the page body', isCorrect: false },
            { textBn: 'শুধুমাত্র ফুটারে', textEn: 'Only inside the footer', isCorrect: false },
            { textBn: 'কোনো জায়গায় দেখায় না', textEn: 'Hidden everywhere', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'একটি আর্টিকেল বা প্রোডাক্ট পেজের `<title>` আনুমানিক কত অক্ষরের ভেতর রাখা SEO-এর জন্য সবচেয়ে ভালো?',
          questionEn: 'Roughly how long should a clean SEO <title> stay before search engines truncate it?',
          explanationBn: 'সাধারণত ৫০–৬০ অক্ষরের মধ্যে মূল বিষয় + সাইটের নাম রাখলে Google-এ টাইটেল কেটে যায় না।',
          explanationEn: 'Keeping titles around 50–60 characters prevents search snippets from cutting off key words.',
          options: [
            { textBn: '৫০–৬০ অক্ষরের মধ্যে', textEn: 'Around 50–60 characters', isCorrect: true },
            { textBn: 'কমপক্ষে ৫০০ অক্ষর', textEn: 'At least 500 characters', isCorrect: false },
            { textBn: 'মাত্র ৩ অক্ষর', textEn: 'Maximum 3 characters', isCorrect: false },
            { textBn: 'খালি রাখা উচিত', textEn: 'Always leave it empty', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **প্রোডাক্ট পেজের SEO হেড** তৈরি করো যার \`<title>\` ৫০-৬০ অক্ষরের মধ্যে থাকবে এবং **বডি-র \`<h1>\`**-এর সাথে বিষয়বস্তুর মিল থাকবে।`,
      briefEn: `Craft an SEO-friendly **Product Page Head** keeping \`<title>\` under 60 characters and aligned with the main \`<h1>\`.`,
      tasksBn: [
        '`<title>` ট্যাগে `"প্রোডাক্টের নাম — ব্র্যান্ড"` ফরম্যাটে পরিষ্কার শিরোনাম লেখো।',
        '`<meta name="description" content="...">` যোগ করো।',
        'বডির ভেতরে একই প্রোডাক্ট নিয়ে `<h1>` দাও।',
      ],
      tasksEn: [
        'Write a `<title>` formatted as `Product Name — Brand` under 60 chars.',
        'Include `<meta name="description" content="...">`.',
        'Match the topic with a single `<h1>` inside `<body>`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <!-- এখানে title ও meta description দাও -->
</head>
<body>
  <!-- এখানে প্রোডাক্টের h1 লেখো -->
</body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>মেকানিক্যাল কিবোর্ড K2 — TechShop</title>
  <meta name="description" content="হট-সোয়াপেবল সুইচ ও RGB ব্যাকলাইটসহ ওয়্যারলেস মেকানিক্যাল কিবোর্ড।">
</head>
<body>
  <h1>মেকানিক্যাল কিবোর্ড K2</h1>
  <p>ক্লিক আর টাইপিংয়ের জন্য আরামদায়ক ওয়্যারলেস কিবোর্ড।</p>
</body>
</html>`,
      hintBn: 'সবসময় "নির্দিষ্ট বিষয় — ব্র্যান্ড নাম" ফরম্যাট ব্যবহার করলে ব্রাউজারে অনেক ট্যাব খোলা থাকলেও পেজ চেনা সহজ হয়।',
      hintEn: 'Putting the specific page topic first ("Topic — Brand") makes browser tabs instantly scannable.',
    },
  },

  tables: {
    shortTitleBn: 'টেবিলস',
    shortTitleEn: 'Tables',
    exercise: {
      promptBn: `নিচের টেবিলে হেডার রো (\`<thead>\`), বডি (\`<tbody>\`), এবং ২ কলাম জুড়ে থাকা \`colspan="2"\` সেলটি ঠিক করো।`,
      promptEn: `Fix the table markup using \`<th>\` for column headers and \`colspan="2"\` on the summary row below.`,
      starterCode: `<table border="1" cellpadding="8" style="border-collapse: collapse; font-family: sans-serif;">
  <tr>
    <!-- ১. হেডারের জন্য td বদলে th ব্যবহার করো -->
    <td>পণ্য</td>
    <td>দাম</td>
  </tr>
  <tr>
    <td>HTML বই</td>
    <td>৳৩৫০</td>
  </tr>
  <tr>
    <!-- ২. এখানে ২ কলাম এক করতে colspan="2" দাও -->
    <td>মোট: ৳৩৫০</td>
  </tr>
</table>`,
      solutionCode: `<table border="1" cellpadding="8" style="border-collapse: collapse; font-family: sans-serif;">
  <thead>
    <tr>
      <th>পণ্য</th>
      <th>দাম</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML বই</td>
      <td>৳৩৫০</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="2"><strong>মোট: ৳৩৫০</strong></td>
    </tr>
  </tfoot>
</table>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML টেবিলের হেডার সেল (যা ডিফল্টভাবে মোটা ও মাঝখানে দেখায়) তৈরি করতে কোন ট্যাগ লাগে?',
          questionEn: 'Which tag creates a table header cell (bold and centered by default)?',
          explanationBn: '<th> হলো Table Header cell, <tr> হলো Table Row এবং <td> হলো সাধারণ ডেটা সেল।',
          explanationEn: '<th> creates a semantic table header cell, <tr> creates a row, and <td> holds standard cells.',
          options: [
            { textBn: '<th>', textEn: '<th>', isCorrect: true },
            { textBn: '<td>', textEn: '<td>', isCorrect: false },
            { textBn: '<tr>', textEn: '<tr>', isCorrect: false },
            { textBn: '<header>', textEn: '<header>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: 'পাশাপাশি ২টি কলাম একসাথে জোড়া লাগাতে (merge horizontally) সেলে কোন অ্যাট্রিবিউট ব্যবহার হয়?',
          questionEn: 'Which attribute merges a table cell across multiple horizontal columns?',
          explanationBn: 'অনুভূমিকভাবে কলাম জুড়তে colspan="2" এবং উল্লম্বভাবে সারি জুড়তে rowspan="2" ব্যবহার হয়।',
          explanationEn: 'colspan merges cells horizontally across columns; rowspan merges cells vertically across rows.',
          options: [
            { textBn: 'colspan="2"', textEn: 'colspan="2"', isCorrect: true },
            { textBn: 'rowspan="2"', textEn: 'rowspan="2"', isCorrect: false },
            { textBn: 'merge="2"', textEn: 'merge="2"', isCorrect: false },
            { textBn: 'span-cols="2"', textEn: 'span-cols="2"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **৩-দিনের ক্লাস রুটিন বা সাপ্তাহিক পড়াশোনার টেবিল** বানাও, যাতে \`<caption>\`, \`<thead>\`, \`<tbody>\` এবং \`border-collapse: collapse\` থাকবে।`,
      briefEn: `Build a clean **Weekly Study Schedule Table** using \`<caption>\`, \`<thead>\`, \`<tbody>\`, \`<th>\`, and \`border-collapse: collapse\`.`,
      tasksBn: [
        'টেবিলের শিরোনাম দাও `<caption>` দিয়ে।',
        '`<thead>` অংশে কলামের নাম (দিন, বিষয়, সময়) `<th>` দিয়ে লেখো।',
        'কমপক্ষে ৩টি সারি ও একটি `colspan` বা `rowspan` সেল ব্যবহার করো।',
      ],
      tasksEn: [
        'Add a descriptive `<caption>` at the top of the table.',
        'Place column headers inside `<thead>` using `<th>`.',
        'Add at least 3 data rows and merge one cell with `colspan` or `rowspan`.',
      ],
      starterCode: `<table style="border-collapse: collapse; font-family: sans-serif; width: 100%;">
  <!-- রুটিন টেবিল এখানে তৈরি করো -->
</table>`,
      solutionCode: `<table style="border-collapse: collapse; font-family: sans-serif; width: 100%; border: 1px solid #22C55E;">
  <caption style="font-weight: bold; margin-bottom: 8px;">সাপ্তাহিক কোডিং রুটিন</caption>
  <thead>
    <tr style="background: rgba(34, 197, 94, 0.15);">
      <th style="border: 1px solid #22C55E; padding: 8px;">দিন</th>
      <th style="border: 1px solid #22C55E; padding: 8px;">বিষয়</th>
      <th style="border: 1px solid #22C55E; padding: 8px;">সময়</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid #22C55E; padding: 8px;">শনিবার</td>
      <td style="border: 1px solid #22C55E; padding: 8px;">HTML টেবিল ও লিস্ট</td>
      <td style="border: 1px solid #22C55E; padding: 8px;">১ ঘণ্টা</td>
    </tr>
    <tr>
      <td style="border: 1px solid #22C55E; padding: 8px;">রবিবার</td>
      <td style="border: 1px solid #22C55E; padding: 8px;">CSS স্টাইলিং</td>
      <td style="border: 1px solid #22C55E; padding: 8px;">১ ঘণ্টা</td>
    </tr>
    <tr>
      <td colspan="3" style="border: 1px solid #22C55E; padding: 8px; text-align: center;">শুক্রবার: সম্পূর্ণ প্রজেক্ট রিভিশন</td>
    </tr>
  </tbody>
</table>`,
      hintBn: '<table>-এ border-collapse: collapse দিলে ডাবল বর্ডার দূর হয়ে একদম ছিমছাম দাগ দেখায়।',
      hintEn: 'border-collapse: collapse removes ugly double borders between adjacent table cells.',
    },
  },

  lists: {
    shortTitleBn: 'লিস্টস',
    shortTitleEn: 'Lists',
    exercise: {
      promptBn: `নিচের ৩ ধরনের লিস্ট—**Unordered (\`<ul>\`)**, **Ordered (\`<ol>\`)** এবং **Description (\`<dl>\`)**—সঠিক ট্যাগ দিয়ে পূরণ করো।`,
      promptEn: `Complete the Unordered list (\`<ul>\`), Ordered list (\`<ol>\`), and Description list (\`<dl>/<dt>/<dd>\`) below.`,
      starterCode: `<div style="font-family: sans-serif;">
  <h3>কেনার তালিকা</h3>
  <ul>
    <!-- ২টি <li> আইটেম যোগ করো -->
  </ul>

  <h3>চা বানানোর ধাপ</h3>
  <!-- এখানে ক্রমানুসারে নম্বর দিতে ol ব্যবহার করো -->
  <ul>
    <li>পানি ফোটাও</li>
    <li>চাপাতা ও চিনি দাও</li>
  </ul>
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <h3>কেনার তালিকা</h3>
  <ul>
    <li>খাতা</li>
    <li>কলম</li>
  </ul>

  <h3>চা বানানোর ধাপ</h3>
  <ol>
    <li>পানি ফোটাও</li>
    <li>চাপাতা ও চিনি দাও</li>
    <li>ছেঁকে গরম গরম পরিবেশন করো</li>
  </ol>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ধারাবাহিক ধাপ (১, ২, ৩...) দেখানোর জন্য কোন লিস্ট ট্যাগ ব্যবহার করতে হয়?',
          questionEn: 'Which list tag automatically renders numbered steps (1, 2, 3...)?',
          explanationBn: '<ol> হলো Ordered List (নম্বরযুক্ত), আর <ul> হলো Unordered List (বুলেট পয়েন্ট)।',
          explanationEn: '<ol> stands for Ordered List and renders numbered items automatically.',
          options: [
            { textBn: '<ol>', textEn: '<ol>', isCorrect: true },
            { textBn: '<ul>', textEn: '<ul>', isCorrect: false },
            { textBn: '<dl>', textEn: '<dl>', isCorrect: false },
            { textBn: '<list>', textEn: '<list>', isCorrect: false },
          ],
        },
        {
          orderIndex: 1,
          questionBn: '`<ul>` বা `<ol>`-এর সরাসরি শিশু হিসেবে কোন ট্যাগ থাকা বাধ্যতামূলক?',
          questionEn: 'Which element must be the direct child items inside <ul> or <ol>?',
          explanationBn: 'বৈধ HTML অনুযায়ী <ul> ও <ol>-এর ভেতর সরাসরি শুধু <li> (list item) বসে।',
          explanationEn: 'Valid HTML requires direct children of <ul> or <ol> to be <li> list items.',
          options: [
            { textBn: '<li>', textEn: '<li>', isCorrect: true },
            { textBn: '<p>', textEn: '<p>', isCorrect: false },
            { textBn: '<dt>', textEn: '<dt>', isCorrect: false },
            { textBn: '<div>', textEn: '<div>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: `একটি **নেস্টেড রেসিপি ও শব্দকোষ** তৈরি করো, যেখানে \`<ol>\`-এর ভেতর একটি সাব-\`<ul>\` এবং আলাদা একটি \`<dl>\` সংজ্ঞা তালিকা থাকবে।`,
      briefEn: `Create a **Nested Course Syllabus + Glossary** combining a nested \`<ul>\` inside an \`<ol>\` plus a \`<dl>\` definition list.`,
      tasksBn: [
        '`<ol>` দিয়ে ২টি প্রধান ধাপ লেখো এবং প্রথম `<li>`-এর ভেতরে ২টি সাব-পয়েন্ট `<ul>` হিসেবে নেস্ট করো।',
        'নিচে একটি `<dl>` ট্যাগে `<dt>` (টার্ম) ও `<dd>` (ব্যাখ্যা) দিয়ে ২টি শব্দের অর্থ দাও।',
      ],
      tasksEn: [
        'Write a 2-step `<ol>` where step 1 nests a sub-`<ul>` inside its closing `</li>`.',
        'Add a `<dl>` glossary below with 2 `<dt>`/`<dd>` pairs.',
      ],
      starterCode: `<div style="font-family: sans-serif;">
  <h3>ওয়েব শেখার ধাপ</h3>
  <!-- এখানে নেস্টেড লিস্ট ও dl বানাও -->
</div>`,
      solutionCode: `<div style="font-family: sans-serif;">
  <h3>ওয়েব শেখার ধাপ</h3>
  <ol>
    <li>
      HTML মৌলিক কাঠামো
      <ul>
        <li>ট্যাগ ও অ্যাট্রিবিউট</li>
        <li>লিস্ট ও টেবিল</li>
      </ul>
    </li>
    <li>CSS স্টাইলিং ও লেআউট</li>
  </ol>

  <h3>শব্দকোষ</h3>
  <dl>
    <dt><strong>HTML</strong></dt>
    <dd>ওয়েব পেজের কাঠামো তৈরির মার্কআপ ভাষা।</dd>
    <dt><strong>DOM</strong></dt>
    <dd>ব্রাউজারের মেমোরিতে তৈরি হওয়া ডকুমেন্টের ট্রি মডেল।</dd>
  </dl>
</div>`,
      hintBn: 'নেস্টেড <ul> সবসময় প্যারেন্ট <li> বন্ধ হওয়ার ঠিক আগে বসবে: <li>মূল<ul><li>সাব</li></ul></li>।',
      hintEn: 'Place the nested <ul> inside the parent <li> before its closing </li> tag.',
    },
  },
}
