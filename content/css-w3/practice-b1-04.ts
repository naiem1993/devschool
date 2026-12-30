import type { CssPracticeDef } from './types'

/**
 * Tailored Exercises + Code Challenges for CSS Batch 1–4.
 * Batch 1 covered here: introduction, syntax, selectors, how-to (home is single-page).
 */
export const CSS_PRACTICE_B1_04: Record<string, CssPracticeDef> = {
  introduction: {
    shortTitleBn: 'পরিচিতি (Introduction)',
    shortTitleEn: 'Introduction',
    exercise: {
      promptBn:
        'HTML কাঠামোতে হাত না দিয়ে শুধু `<style>` অংশে `body`-এর `background` আর `h1`-এর `color` বদলে পেজটিকে ডার্ক থিমে সাজাও।',
      promptEn:
        'Leave the HTML unchanged and update only the `<style>` block so the page uses a dark slate background (`#0f172a`), light text (`#f8fafc`), and an emerald heading (`#4ade80`).',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        background: #ffffff;
        color: #111827;
        font-family: sans-serif;
        padding: 16px;
      }
      h1 {
        color: #111827;
      }
    </style>
  </head>
  <body>
    <h1>DevSchool CSS</h1>
    <p>HTML কাঠামো ঠিক রেখেই শুধু CSS বদলে পুরো থিম বদলানো যায়।</p>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        background: #0f172a;
        color: #f8fafc;
        font-family: sans-serif;
        padding: 16px;
      }
      h1 {
        color: #4ade80;
      }
    </style>
  </head>
  <body>
    <h1>DevSchool CSS</h1>
    <p>HTML কাঠামো ঠিক রেখেই শুধু CSS বদলে পুরো থিম বদলানো যায়।</p>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'উপরের অনুশীলনীতে থিম বদলাতে আমরা HTML ট্যাগগুলোর ভেতর হাত দিইনি কেন?',
          questionEn: 'Why did we avoid editing the HTML tags inside `<body>` during the theme swap?',
          explanationBn: 'কারণ HTML শুধু কনটেন্ট ও কাঠামো ধরে রাখে; রঙ ও থিমের পুরো দায়িত্ব CSS স্টাইলশিটের।',
          explanationEn: 'HTML holds meaning and structure, while CSS handles visual themes independently.',
          options: [
            {
              textBn: 'কারণ রঙ ও থিম CSS থেকে নিয়ন্ত্রণ করাই নিয়ম',
              textEn: 'Because visual theme and colors belong cleanly in CSS',
              isCorrect: true,
            },
            {
              textBn: 'কারণ HTML-এ background লেখা যায় না',
              textEn: 'Because HTML forbids editing body text',
              isCorrect: false,
            },
            {
              textBn: 'কারণ <p> ট্যাগ ডার্ক মোডে কাজ করে না',
              textEn: 'Because <p> tags break on dark backgrounds',
              isCorrect: false,
            },
            {
              textBn: 'কারণ ব্রাউজার HTML পড়ে না',
              textEn: 'Because browsers ignore HTML files',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'তোমার প্রিয় একটি নিউজলেটার বা ব্লগ প্রিভিউ কার্ড বানাও যেখানে কোনো HTML ইনলাইন স্টাইল বা `<br>` স্পেসিং ছাড়াই শুধু `<style>` ব্যবহার করে সুন্দর লেআউট তৈরি হবে।',
      briefEn:
        'Style a crisp newsletter announcement box without adding `<br>` spacers or inline attributes—drive 100% of the visual polish from `<style>`.',
      tasksBn: [
        '`.card` ক্লাসে ব্যাকগ্রাউন্ড `#1e293b`, টেক্সট `#e2e8f0` এবং `padding: 20px` দাও।',
        '`.card` কে `border-radius: 12px` এবং বাম পাশে `border-left: 4px solid #22c55e` যোগ করো।',
        '`.cta` লিংকটিকে সবুজ বাটনের মতো (`background: #22c55e`, `color: #052e16`, `padding`, `border-radius`) সাজাও।',
      ],
      tasksEn: [
        'Give `.card` a `#1e293b` background, `#e2e8f0` text, and `padding: 20px`.',
        'Add `border-radius: 12px` and a left accent stripe `border-left: 4px solid #22c55e`.',
        'Turn `.cta` into a clean pill button with `#22c55e` fill, dark text, padding, and no underline.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; }
      /* এখানে তোমার CSS লেখো */
    </style>
  </head>
  <body>
    <div class="card">
      <h2>সাপ্তাহিক কোড আপডেট</h2>
      <p>প্রতি শুক্রবার ছোট ছোট CSS প্রজেক্ট ও লাইভ টিপস।</p>
      <a class="cta" href="#join">ফ্রি জয়েন করো</a>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; }
      .card {
        background: #1e293b;
        color: #e2e8f0;
        padding: 20px;
        border-radius: 12px;
        border-left: 4px solid #22c55e;
        max-width: 340px;
      }
      .card h2 { margin: 0 0 8px; color: #ffffff; }
      .card p { margin: 0 0 14px; line-height: 1.6; }
      .cta {
        display: inline-block;
        background: #22c55e;
        color: #052e16;
        padding: 8px 14px;
        border-radius: 999px;
        font-weight: bold;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h2>সাপ্তাহিক কোড আপডেট</h2>
      <p>প্রতি শুক্রবার ছোট ছোট CSS প্রজেক্ট ও লাইভ টিপস।</p>
      <a class="cta" href="#join">ফ্রি জয়েন করো</a>
    </div>
  </body>
</html>`,
      hintBn: 'লিংককে বাটনের মতো প্যাডিং দিতে `display: inline-block;` এবং আন্ডারলাইন সরাতে `text-decoration: none;` ব্যবহার করো।',
      hintEn: 'Use `display: inline-block;` so padding works cleanly around the link, plus `text-decoration: none;`.',
    },
  },

  syntax: {
    shortTitleBn: 'সিনট্যাক্স (Syntax)',
    shortTitleEn: 'Syntax',
    exercise: {
      promptBn:
        'নিচের CSS কোডে ৩টি ইচ্ছাকৃত সিনট্যাক্স ভুল (`=`, বাদ পড়া `;`, আর ভুল ব্র্যাকেট) লুকানো আছে। ভুলগুলো ঠিক করে `Run` চাপো যেন নোট কার্ডটি সুন্দর দেখায়!',
      promptEn:
        'There are 3 broken CSS syntax typos hidden below (`=`, a missing semicolon, and wrong brackets). Fix them and hit `Run` until the card renders cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .alert-box {
        background = #fef3c7;
        color: #92400e
        padding: 14px;
        border-radius: 10px;
        font-family: sans-serif;
      }
      .alert-box strong (
        color: #b45309;
      )
    </style>
  </head>
  <body>
    <div class="alert-box">
      <strong>সতর্কতা:</strong> CSS সিনট্যাক্স ঠিক হলেই এই বক্সের রঙ ও প্যাডিং কাজ করবে!
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .alert-box {
        background: #fef3c7;
        color: #92400e;
        padding: 14px;
        border-radius: 10px;
        font-family: sans-serif;
      }
      .alert-box strong {
        color: #b45309;
      }
    </style>
  </head>
  <body>
    <div class="alert-box">
      <strong>সতর্কতা:</strong> CSS সিনট্যাক্স ঠিক হলেই এই বক্সের রঙ ও প্যাডিং কাজ করবে!
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'স্টার্টার কোডের `color: #92400e` লাইনের শেষে সেমিকোলন না থাকায় কোন পরের প্রোপার্টি অকার্যকর হয়ে যাচ্ছিল?',
          questionEn: 'When `color: #92400e` missed its trailing semicolon in the starter code, which declaration broke next?',
          explanationBn: 'আগের লাইনের সেমিকোলন বাদ পড়ায় ব্রাউজার পরের `padding: 14px;` লাইনটিকেও একসাথে মিশিয়ে বাতিল করে দেয়।',
          explanationEn: 'Without `;` after `#92400e`, the parser merges it with `padding: 14px;` and discards both.',
          options: [
            { textBn: 'padding: 14px;', textEn: 'padding: 14px;', isCorrect: true },
            { textBn: 'HTML-এর <body> ট্যাগ', textEn: 'The HTML <body> tag', isCorrect: false },
            { textBn: 'সব <style> ট্যাগ ডিলিট হয়ে যায়', textEn: 'All HTML tags get deleted', isCorrect: false },
            { textBn: 'ব্রাউজার ক্র্যাশ করে', textEn: 'The browser shuts down', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একদম নির্ভুল CSS সিনট্যাক্স ব্যবহার করে একটি স্ট্যাটাস প্যানেল স্টাইল করো—যেখানে `h1`, `.status`, আর `button` প্রতিটিতেই আলাদা রুলসেট থাকবে।',
      briefEn:
        'Write clean, bug-free CSS rulesets for a mini deploy-status panel styling `h1`, `.status`, and `button` from scratch.',
      tasksBn: [
        '`h1`-এর `color: #0ea5e9;` এবং `font-size: 22px;` সেট করো।',
        '`.status`-এ `background: #ecfdf5;`, `color: #065f46;`, এবং `padding: 10px 14px;` বসাও।',
        '`button`-এ `background: #0ea5e9;`, `color: #ffffff;`, `border: none;`, এবং `border-radius: 6px;` দাও।',
      ],
      tasksEn: [
        'Style `h1` with `color: #0ea5e9;` and `font-size: 22px;`.',
        'Give `.status` `background: #ecfdf5;`, `color: #065f46;`, and `padding: 10px 14px;`.',
        'Give `button` `background: #0ea5e9;`, `color: #ffffff;`, `border: none;`, and `border-radius: 6px;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      /* পরিষ্কার সিনট্যাক্সে তোমার ৩টি নিয়ম লেখো */
    </style>
  </head>
  <body>
    <h1>সার্ভার স্ট্যাটাস</h1>
    <p class="status">সব সার্ভিস সচল আছে (Uptime 99.9%)</p>
    <button type="button">রিফ্রেশ করো</button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      h1 {
        color: #0ea5e9;
        font-size: 22px;
      }
      .status {
        background: #ecfdf5;
        color: #065f46;
        padding: 10px 14px;
        border-radius: 8px;
      }
      button {
        background: #0ea5e9;
        color: #ffffff;
        border: none;
        padding: 8px 14px;
        border-radius: 6px;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <h1>সার্ভার স্ট্যাটাস</h1>
    <p class="status">সব সার্ভিস সচল আছে (Uptime 99.9%)</p>
    <button type="button">রিফ্রেশ করো</button>
  </body>
</html>`,
      hintBn: 'প্রতিটি লাইনের মাঝে `:` আর শেষে `;` আছে কি না একবার চোখ বুলিয়ে নিলেই কোনো রুল মিস হবে না।',
      hintEn: 'Scan each line for a colon between property and value plus a semicolon at the end.',
    },
  },

  selectors: {
    shortTitleBn: 'সিলেক্টর (Selectors)',
    shortTitleEn: 'Selectors',
    exercise: {
      promptBn:
        'স্টার্টার কোডের HTML-এ `#featured`, `.pill`, আর `h2, p` আছে, কিন্তু CSS-এ সিলেক্টরগুলো ফাঁকা (`???`) রাখা হয়েছে। সঠিক সিলেক্টর বসিয়ে কার্ডটা ঠিক করো!',
      promptEn:
        'Replace the `???` selector placeholders with `#featured`, `.pill`, and `h2, p` so the feature banner styles properly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      ??? {
        background: #0f172a;
        color: #f8fafc;
        padding: 16px;
        border-radius: 12px;
      }
      ??? {
        font-family: sans-serif;
      }
      ??? {
        display: inline-block;
        background: #22c55e;
        color: #052e16;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div id="featured">
      <h2>প্রো প্ল্যান</h2>
      <p>আনলিমিটেড প্রজেক্ট ও লাইভ প্রিভিউ সুবিধা।</p>
      <span class="pill">জনপ্রিয়</span>
      <span class="pill">৫০% ছাড়</span>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      #featured {
        background: #0f172a;
        color: #f8fafc;
        padding: 16px;
        border-radius: 12px;
      }
      h2, p {
        font-family: sans-serif;
      }
      .pill {
        display: inline-block;
        background: #22c55e;
        color: #052e16;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div id="featured">
      <h2>প্রো প্ল্যান</h2>
      <p>আনলিমিটেড প্রজেক্ট ও লাইভ প্রিভিউ সুবিধা।</p>
      <span class="pill">জনপ্রিয়</span>
      <span class="pill">৫০% ছাড়</span>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'যদি দুটি `<span>` ট্যাগকে একই ব্যাজ স্টাইল দিতে হয়, তবে `#pill` নাকি `.pill` ব্যবহার করা উচিত?',
          questionEn: 'If two `<span>` tags share the same badge style, should you use `#pill` or `.pill`?',
          explanationBn: 'একই স্টাইল একাধিক এলিমেন্টে বারবার ব্যবহার করতে সবসময় ক্লাস সিলেক্টর (`.pill`) ব্যবহার করতে হয়—ID কেবল ইউনিক একটির জন্য।',
          explanationEn: 'Classes (`.pill`) are built for reuse across multiple elements, whereas IDs (`#`) should stay unique on a page.',
          options: [
            { textBn: '.pill (Class সিলেক্টর)', textEn: '.pill (Class selector)', isCorrect: true },
            { textBn: '#pill (ID সিলেক্টর)', textEn: '#pill (ID selector)', isCorrect: false },
            { textBn: '* (Universal সিলেক্টর)', textEn: '* (Universal selector)', isCorrect: false },
            { textBn: 'span#1 (সংখ্যাওয়ালা ID)', textEn: 'span#1', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোফাইল সামারি কার্ড সাজাও যেখানে Universal সিলেক্টর (`*`), Grouping সিলেক্টর (`h1, p`), এবং অন্তত ২টি Class সিলেক্টর থাকবে।',
      briefEn:
        'Style a compact profile summary using the universal selector (`*`), a grouped selector (`h1, p`), and two reusable class selectors.',
      tasksBn: [
        '`* { box-sizing: border-box; }` যোগ করো।',
        '`h1, p` গ্রুপ করে `margin: 0 0 8px;` আর ফন্ট সেট করো।',
        '`.profile` বক্সে বর্ডার-প্যাডিং এবং `.role` ব্যাজে আলাদা হাইলাইট রঙ দাও।',
      ],
      tasksEn: [
        'Start with `* { box-sizing: border-box; }`.',
        'Group `h1, p` to share `margin: 0 0 8px;` and `font-family: sans-serif;`.',
        'Style `.profile` as a clean card and `.role` as an inline pill badge.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      /* সিলেক্টরগুলো ব্যবহার করে স্টাইল লেখো */
    </style>
  </head>
  <body>
    <div class="profile">
      <h1>সাব্বির আহমেদ</h1>
      <p>ফ্রন্টএন্ড ওয়েব ডেভেলপার — ঢাকা</p>
      <span class="role">CSS মেন্টর</span>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      * {
        box-sizing: border-box;
      }
      h1, p {
        font-family: sans-serif;
        margin: 0 0 8px;
      }
      .profile {
        max-width: 320px;
        padding: 16px;
        border: 1px solid #cbd5e1;
        border-radius: 12px;
        background: #f8fafc;
        color: #0f172a;
      }
      .role {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 6px;
        background: #dbeafe;
        color: #1d4ed8;
        font-size: 13px;
        font-weight: bold;
        font-family: sans-serif;
      }
    </style>
  </head>
  <body>
    <div class="profile">
      <h1>সাব্বির আহমেদ</h1>
      <p>ফ্রন্টএন্ড ওয়েব ডেভেলপার — ঢাকা</p>
      <span class="role">CSS মেন্টর</span>
    </div>
  </body>
</html>`,
      hintBn: 'ক্লাস নামগুলোর আগে ডট (`.`) দিতে ভুলো না: `.profile` আর `.role`।',
      hintEn: 'Make sure both class selectors start with a dot: `.profile` and `.role`.',
    },
  },

  'how-to': {
    shortTitleBn: 'যুক্ত করার উপায় (How To)',
    shortTitleEn: 'How To',
    exercise: {
      promptBn:
        'নিচের উদাহরণে ২টি `.msg` বক্সই একই Internal ক্লাস পাচ্ছে, কিন্তু প্রথমটির গায়ে থাকা Inline `style` সেটিকে আটকে রেখেছে। প্রথম প্যারাগ্রাফের Inline স্টাইল সরিয়ে দেখো দুটোই একই থিমে ফিরে আসে কি না!',
      promptEn:
        'Both `.msg` boxes below share the internal `<style>` rule, except the first one overrides it with an inline `style`. Remove the inline override on the first paragraph and run to watch them match.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .msg {
        padding: 12px;
        border-radius: 8px;
        background: #dcfce7;
        color: #166534;
        font-family: sans-serif;
        margin-bottom: 10px;
      }
    </style>
  </head>
  <body>
    <p class="msg" style="background: #fee2e2; color: #991b1b;">
      প্রথম মেসেজ — আমার গায়ে ইনলাইন লাল রঙ আটকে আছে!
    </p>
    <p class="msg">
      দ্বিতীয় মেসেজ — আমি সুন্দর সবুজ রঙ পাচ্ছি।
    </p>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .msg {
        padding: 12px;
        border-radius: 8px;
        background: #dcfce7;
        color: #166534;
        font-family: sans-serif;
        margin-bottom: 10px;
      }
    </style>
  </head>
  <body>
    <p class="msg">
      প্রথম মেসেজ — এখন আমি Internal স্টাইলের সবুজ রঙ পাচ্ছি!
    </p>
    <p class="msg">
      দ্বিতীয় মেসেজ — আমি সুন্দর সবুজ রঙ পাচ্ছি।
    </p>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML-এ External CSS ফাইল `theme.css` যুক্ত করার সঠিক ট্যাগ কোনটি?',
          questionEn: 'Which tag correctly links an external stylesheet named `theme.css` inside `<head>`?',
          explanationBn: 'External CSS-এ `<link>` ট্যাগের ভেতর `rel="stylesheet"` এবং `href="theme.css"`—দুটোই থাকা বাধ্যতামূলক।',
          explanationEn: 'An external CSS `<link>` needs both `rel="stylesheet"` and `href="theme.css"`.',
          options: [
            { textBn: '<link rel="stylesheet" href="theme.css">', textEn: '<link rel="stylesheet" href="theme.css">', isCorrect: true },
            { textBn: '<style src="theme.css"></style>', textEn: '<style src="theme.css"></style>', isCorrect: false },
            { textBn: '<css href="theme.css">', textEn: '<css href="theme.css">', isCorrect: false },
            { textBn: '<link href="theme.css">', textEn: '<link href="theme.css">', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'ক্যাসকেড অর্ডার পরীক্ষা করার জন্য একটি ছোট্ট পেজ বানাও যেখানে Internal `<style>` দিয়ে সব `.box` নীল হবে, আর শুধুমাত্র দ্বিতীয় `.box`-টিকে শেষে আলাদা বা ইনলাইন দিয়ে সবুজ (highlight) করতে হবে।',
      briefEn:
        'Demonstrate CSS cascade priority by styling all `.box` cards blue in `<style>`, then highlighting only the second card green.',
      tasksBn: [
        '`<head>`-এ `<style>` দিয়ে সব `.box` কার্ডকে `#dbeafe` ব্যাকগ্রাউন্ড ও `#1e3a8a` লেখা দাও।',
        'প্রথম কার্ডটি যেন Internal স্টাইল থেকেই নীল থাকে।',
        'দ্বিতীয় কার্ডটিকে ইনলাইন `style="..."` অথবা পরের একটি `.highlight` ক্লাস দিয়ে `#dcfce7` সবুজে বদলে দাও।',
      ],
      tasksEn: [
        'Style all `.box` elements in `<style>` with `#dbeafe` background and `#1e3a8a` text.',
        'Keep the first `.box` using that base internal style.',
        'Override only the second `.box` to `#dcfce7` background and `#166534` text.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      /* .box ক্লাসের বেস স্টাইল এখানে দাও */
    </style>
  </head>
  <body>
    <div class="box">বেসিক কার্ড</div>
    <div class="box">হাইলাইট কার্ড</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .box {
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 10px;
        background: #dbeafe;
        color: #1e3a8a;
        font-weight: bold;
      }
      .highlight {
        background: #dcfce7;
        color: #166534;
      }
    </style>
  </head>
  <body>
    <div class="box">বেসিক কার্ড</div>
    <div class="box highlight">হাইলাইট কার্ড</div>
  </body>
</html>`,
      hintBn: 'তুমি চাইলে দ্বিতীয় `<div>`-এ `class="box highlight"` যোগ করে পরের লাইনে `.highlight` রুল লিখতে পারো, অথবা `style="..."` ব্যবহার করতে পারো।',
      hintEn: 'Add `class="box highlight"` on the second card and declare `.highlight` below `.box`, or test an inline `style="..."` override.',
    },
  },

  comments: {
    shortTitleBn: 'কমেন্টস (Comments)',
    shortTitleEn: 'Comments',
    exercise: {
      promptBn:
        'নিচের কোডে ডার্ক কার্ডের CSS-টি কমেন্ট (`/* ... */`) দিয়ে অফ রাখা আছে। শুধু কমেন্টের `/*` আর `*/` চিহ্ন সরিয়ে কার্ডটিকে অ্যাক্টিভ ডার্ক লুক দাও!',
      promptEn:
        'A dark accent ruleset is currently commented out below. Remove the `/*` and `*/` delimiters around `.dark-theme` and add a clean one-line comment above `.card` to finish the drill.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .card {
        padding: 16px;
        border-radius: 10px;
        background: #f1f5f9;
        color: #1e293b;
      }
      /* নিচের ব্লকটি আনকমেন্ট করো:
      .card {
        background: #0f172a;
        color: #4ade80;
        border: 2px solid #22c55e;
      }
      */
    </style>
  </head>
  <body>
    <div class="card">কমেন্ট সরালেই ডার্ক কার্ড চালু হবে!</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      /* Card base layout */
      .card {
        padding: 16px;
        border-radius: 10px;
        background: #0f172a;
        color: #4ade80;
        border: 2px solid #22c55e;
      }
    </style>
  </head>
  <body>
    <div class="card">কমেন্ট সরালেই ডার্ক কার্ড চালু হবে!</div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'স্টাইলশিটে কোন লাইনটি ব্রাউজারে এরর তৈরি না করে নিরাপদে নোট হিসেবে থাকবে?',
          questionEn: 'Which comment line stays safe inside a CSS block without breaking surrounding declarations?',
          explanationBn: 'CSS কেবল `/* ... */` কমেন্ট সমর্থন করে; `//` বা HTML-এর `<!-- -->` ব্যবহার করলে পার্সার ভুল ধরে।',
          explanationEn: 'CSS only recognizes `/* ... */` comments; `//` or HTML `<!-- -->` can break declarations inside `<style>`.',
          options: [
            { textBn: '/* Button spacing section */', textEn: '/* Button spacing section */', isCorrect: true },
            { textBn: '// Button spacing section', textEn: '// Button spacing section', isCorrect: false },
            { textBn: '<!-- Button spacing section -->', textEn: '<!-- Button spacing section -->', isCorrect: false },
            { textBn: '## Button spacing section', textEn: '## Button spacing section', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি পরিষ্কার ও গোছানো স্টাইলশিট লেখো যেখানে লেআউট ও বাটন সেকশনের আলাদা CSS কমেন্ট হেডার থাকবে এবং একটি অপ্রয়োজনীয় পুরোনো রুল কমেন্ট-আউট করে রাখা থাকবে।',
      briefEn:
        'Organize a small stylesheet using clean `/* ... */` section headers and keep one legacy debug style safely commented out.',
      tasksBn: [
        'ব্যানারের স্টাইলের ওপরে `/* Banner Section */` এক-লাইনের কমেন্ট দাও।',
        '`.banner` কে সুন্দর ডার্ক ব্যাকগ্রাউন্ড ও সাদা টেক্সট দাও।',
        'কোডের শেষে একটি পুরোনো `.old-warning` রুলকে `/* ... */` দিয়ে নিষ্ক্রিয় রাখো।',
      ],
      tasksEn: [
        'Add a `/* Banner Section */` comment header above `.banner`.',
        'Style `.banner` with a dark background, white copy, padding, and rounded corners.',
        'Comment out an unused `.old-warning` rule at the bottom with `/* ... */`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      /* এখানে কমেন্ট ও স্টাইল লেখো */
    </style>
  </head>
  <body>
    <div class="banner">পরিষ্কার CSS কোড মানেই সহজ রক্ষণাবেক্ষণ।</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }

      /* Banner Section */
      .banner {
        background: #0f172a;
        color: #f8fafc;
        padding: 16px;
        border-radius: 10px;
        border-left: 4px solid #22c55e;
      }

      /* Legacy style kept off for now:
      .old-warning { background: red; color: yellow; }
      */
    </style>
  </head>
  <body>
    <div class="banner">পরিষ্কার CSS কোড মানেই সহজ রক্ষণাবেক্ষণ।</div>
  </body>
</html>`,
      hintBn: 'সব কমেন্ট `/*` দিয়ে শুরু ও `*/` দিয়ে শেষ করো, এবং ভেতরে কখনো আরেকটা `/*` দিও না।',
      hintEn: 'Wrap every note cleanly in `/* ... */` and never nest one comment inside another.',
    },
  },

  colors: {
    shortTitleBn: 'রঙ (Colors)',
    shortTitleEn: 'Colors',
    exercise: {
      promptBn:
        'স্টার্টার কোডের ৩টি স্ট্যাটাস ব্যাজে `HEX`, `RGBA`, আর `HSL` রঙ বসিয়ে রঙিন ড্যাশবোর্ড চিপ তৈরি করো!',
      promptEn:
        'Replace the plain gray fills on `.chip-hex`, `.chip-rgba`, and `.chip-hsl` using HEX, RGBA, and HSL color syntax.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .chip {
        display: inline-block;
        padding: 8px 14px;
        margin: 4px;
        border-radius: 8px;
        font-weight: bold;
        background: #e2e8f0;
        color: #334155;
      }
      .chip-hex { /* #0f172a ব্যাকগ্রাউন্ড ও #4ade80 লেখা দাও */ }
      .chip-rgba { /* হালকা স্বচ্ছ সবুজ ব্যাকগ্রাউন্ড rgba(...) দাও */ }
      .chip-hsl { /* hsl(217, 91%, 60%) ব্যাকগ্রাউন্ড ও সাদা লেখা দাও */ }
    </style>
  </head>
  <body>
    <span class="chip chip-hex">HEX Badge</span>
    <span class="chip chip-rgba">RGBA Soft</span>
    <span class="chip chip-hsl">HSL Bright</span>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .chip {
        display: inline-block;
        padding: 8px 14px;
        margin: 4px;
        border-radius: 8px;
        font-weight: bold;
      }
      .chip-hex { background: #0f172a; color: #4ade80; }
      .chip-rgba { background: rgba(34, 197, 94, 0.2); color: #166534; }
      .chip-hsl { background: hsl(217, 91%, 60%); color: #ffffff; }
    </style>
  </head>
  <body>
    <span class="chip chip-hex">HEX Badge</span>
    <span class="chip chip-rgba">RGBA Soft</span>
    <span class="chip chip-hsl">HSL Bright</span>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`rgba(0, 0, 0, 0.5)`-এর মাধ্যমে কেমন রঙ তৈরি হয়?',
          questionEn: 'What visual effect does `rgba(0, 0, 0, 0.5)` produce?',
          explanationBn: 'RGB (0, 0, 0) মানে কালো, আর 0.5 alpha মানে ৫০% স্বচ্ছ—অর্থাৎ আধা-স্বচ্ছ কালো ওভারলে।',
          explanationEn: 'Black RGB channels `(0, 0, 0)` paired with `0.5` alpha creates a 50% translucent dark tint.',
          options: [
            { textBn: '৫০% স্বচ্ছ কালো রঙ', textEn: '50% translucent black', isCorrect: true },
            { textBn: 'পুরো গাঢ় সাদা রঙ', textEn: 'Solid opaque white', isCorrect: false },
            { textBn: '৫০% স্বচ্ছ সবুজ রঙ', textEn: '50% translucent green', isCorrect: false },
            { textBn: 'কোনো রঙই দেখাবে না', textEn: 'Completely invisible', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি নোটিফিকেশন কার্ড বক্স ডিজাইন করো যেখানে প্রাইমারি HEX রঙের পাশাপাশি আধা-স্বচ্ছ `rgba(...)` ব্যাকগ্রাউন্ডের সাব-ব্যাজ এবং উচ্চ-কনট্রাস্ট টেক্সট থাকবে।',
      briefEn:
        'Build an accessible alert panel pairing a HEX surface fill, an `rgba(...)` tinted status tag, and crisp high-contrast text.',
      tasksBn: [
        '`.panel`-এ গাঢ় HEX ব্যাকগ্রাউন্ড (`#0f172a`) ও পরিষ্কার হালকা টেক্সট দাও।',
        '`.pill`-এ `rgba(34, 197, 94, 0.2)` ব্যাকগ্রাউন্ড ও `#4ade80` লেখা দাও।',
        'বাটনে `hsl(142, 71%, 45%)` রঙ ব্যবহার করো।',
      ],
      tasksEn: [
        'Give `.panel` a dark HEX background (`#0f172a`) and high-contrast light text.',
        'Style `.pill` with translucent `rgba(34, 197, 94, 0.2)` fill and `#4ade80` text.',
        'Color `.btn` using `hsl(142, 71%, 45%)` and readable dark text.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      /* HEX, RGBA এবং HSL রঙ দিয়ে কার্ড সাজাও */
    </style>
  </head>
  <body>
    <div class="panel">
      <span class="pill">Live Update</span>
      <h2>নতুন CSS মডিউল যোগ হয়েছে</h2>
      <button class="btn" type="button">এখনই দেখো</button>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .panel {
        max-width: 320px;
        padding: 18px;
        border-radius: 12px;
        background: #0f172a;
        color: #f8fafc;
      }
      .pill {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(34, 197, 94, 0.2);
        color: #4ade80;
        font-size: 12px;
        font-weight: bold;
      }
      .panel h2 { margin: 10px 0 14px; font-size: 18px; }
      .btn {
        background: hsl(142, 71%, 45%);
        color: #052e16;
        border: none;
        padding: 8px 16px;
        border-radius: 8px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="panel">
      <span class="pill">Live Update</span>
      <h2>নতুন CSS মডিউল যোগ হয়েছে</h2>
      <button class="btn" type="button">এখনই দেখো</button>
    </div>
  </body>
</html>`,
      hintBn: 'হালকা-সবুজ ব্যাজের ভেতর `color: #4ade80;` দিলে গাঢ় কার্ডের ওপর অনায়াসে পড়া যাবে।',
      hintEn: 'Pairing `rgba(34, 197, 94, 0.2)` with `#4ade80` text pops clearly against `#0f172a`.',
    },
  },

  backgrounds: {
    shortTitleBn: 'ব্যাকগ্রাউন্ড (Backgrounds)',
    shortTitleEn: 'Backgrounds',
    exercise: {
      promptBn:
        'নিচের `.badge-bg` বক্সে ইনলাইন SVG লোগোটা বারবার টাইলসের মতো ছড়িয়ে পড়েছে। `background-repeat` এবং `background-position` যোগ করে লোগোটিকে শুধু একবার এবং বাম কোণায় রাখো!',
      promptEn:
        'The SVG emblem inside `.badge-bg` is tiling across the whole card. Add `background-repeat: no-repeat;` and position it cleanly at `14px center` with left text padding.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .badge-bg {
        padding: 16px 16px 16px 48px;
        border-radius: 10px;
        color: #f8fafc;
        background-color: #0f172a;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22'%3E%3Ccircle cx='11' cy='11' r='9' fill='%2322c55e'/%3E%3C/svg%3E");
        /* এখানে repeat ও position ঠিক করো */
      }
    </style>
  </head>
  <body>
    <div class="badge-bg">ভেরিফায়েড CSS ব্যাকগ্রাউন্ড কার্ড!</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .badge-bg {
        padding: 16px 16px 16px 48px;
        border-radius: 10px;
        color: #f8fafc;
        background-color: #0f172a;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22'%3E%3Ccircle cx='11' cy='11' r='9' fill='%2322c55e'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: 14px center;
      }
    </style>
  </head>
  <body>
    <div class="badge-bg">ভেরিফায়েড CSS ব্যাকগ্রাউন্ড কার্ড!</div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো লোগো বা প্রোডাক্টের ছবি যেন বক্সের ভেতর একটুও না কেটে পুরোটা দেখা যায়, সেজন্য `background-size`-এর কোন মান সঠিক?',
          questionEn: 'Which `background-size` value ensures the entire logo stays visible inside the box without cropping any edge?',
          explanationBn: '`contain` পুরো ছবিটিকে অনুপাত বজায় রেখে বক্সের ভেতরে এঁটে দেয়, কোনো অংশ কেটে বাদ দেয় না।',
          explanationEn: '`contain` fits the entire image inside the box proportionally with zero edge cropping.',
          options: [
            { textBn: 'contain', textEn: 'contain', isCorrect: true },
            { textBn: 'cover', textEn: 'cover', isCorrect: false },
            { textBn: 'repeat-all', textEn: 'repeat-all', isCorrect: false },
            { textBn: 'stretch-x', textEn: 'stretch-x', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোমো হিরো কার্ড তৈরি করো যেখানে সলিড ফলব্যাক `background-color`, একটি `linear-gradient` ব্যাকড্রপ এবং উচ্চ-কনট্রাস্ট সাদা লেখা থাকবে।',
      briefEn:
        'Create a promo hero box featuring a dark fallback `background-color`, a diagonal `linear-gradient`, and readable white text.',
      tasksBn: [
        '`.hero`-তে আগে `background-color: #0f172a;` (ফলব্যাক) দাও।',
        'সাথে `background-image: linear-gradient(135deg, #047857, #0f172a);` যোগ করো।',
        '`padding: 24px`, `border-radius: 14px`, ও সাদা রঙের টেক্সট দিয়ে সাজাও।',
      ],
      tasksEn: [
        'Set `background-color: #0f172a;` on `.hero` as a safe fallback.',
        'Layer `background-image: linear-gradient(135deg, #047857, #0f172a);`.',
        'Finish with `padding: 24px`, `border-radius: 14px`, and crisp light text.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      /* .hero ক্লাসে ব্যাকগ্রাউন্ড স্টাইল দাও */
    </style>
  </head>
  <body>
    <section class="hero">
      <h2>DevSchool CSS বুটক্যাম্প</h2>
      <p>একদম প্রজেক্ট করে করে আধুনিক ওয়েব ডিজাইন শেখো।</p>
    </section>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .hero {
        padding: 24px;
        border-radius: 14px;
        color: #ffffff;
        background-color: #0f172a;
        background-image: linear-gradient(135deg, #047857, #0f172a);
      }
      .hero h2 { margin: 0 0 8px; }
      .hero p { margin: 0; color: #d1fae5; }
    </style>
  </head>
  <body>
    <section class="hero">
      <h2>DevSchool CSS বুটক্যাম্প</h2>
      <p>একদম প্রজেক্ট করে করে আধুনিক ওয়েব ডিজাইন শেখো।</p>
    </section>
  </body>
</html>`,
      hintBn: 'খেয়াল রাখবে `background-image`-এর আগে বা সাথে `background-color` লিখলে তবেই উভয়ই একসাথে কাজ করে (`background:` শর্টহ্যান্ড লিখলে আগের colour মুছে যায়)।',
      hintEn: 'Use `background-image` instead of shorthand `background:` if you declared `background-color` above it, or put `background-color` inside after.',
    },
  },

  borders: {
    shortTitleBn: 'বর্ডার (Borders)',
    shortTitleEn: 'Borders',
    exercise: {
      promptBn:
        'নিচের `.box` কার্ডে `border-width` এবং `border-color` লেখা থাকলেও `border-style` না থাকায় বর্ডারটি অদৃশ্য! `border-style: dashed;` এবং `border-radius: 12px;` যোগ করে বক্সটি দৃশ্যমান করো।',
      promptEn:
        'Notice `.box` has `border-width` and `border-color`, yet no border appears! Add `border-style: dashed;` and `border-radius: 12px;` so the border shows up cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .box {
        padding: 18px;
        border-width: 3px;
        border-color: #22c55e;
        /* border-style আর border-radius যোগ করো */
      }
    </style>
  </head>
  <body>
    <div class="box">ড্যাশড বর্ডার পেলেই এই কুপন বক্স সম্পূর্ণ হবে!</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .box {
        padding: 18px;
        border-width: 3px;
        border-style: dashed;
        border-color: #22c55e;
        border-radius: 12px;
      }
    </style>
  </head>
  <body>
    <div class="box">ড্যাশড বর্ডার পেলেই এই কুপন বক্স সম্পূর্ণ হবে!</div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বর্ডারের তিনটি অংশ (`2px`, `solid`, `#0ea5e9`) এক লাইনে লেখার সঠিক Shorthand কোনটি?',
          questionEn: 'Which CSS shorthand sets a 2px, solid, `#0ea5e9` border cleanly in one line?',
          explanationBn: '`border: <width> <style> <color>;`—এই ক্রম বা তিন মান এক লাইনে লিখলে কোড সবচেয়ে পরিষ্কার থাকে।',
          explanationEn: 'The shorthand `border: 2px solid #0ea5e9;` applies width, style, and color cleanly at once.',
          options: [
            { textBn: 'border: 2px solid #0ea5e9;', textEn: 'border: 2px solid #0ea5e9;', isCorrect: true },
            { textBn: 'border-all: 2px, solid, #0ea5e9;', textEn: 'border-all: 2px, solid, #0ea5e9;', isCorrect: false },
            { textBn: 'border: 2px #0ea5e9;', textEn: 'border: 2px #0ea5e9;', isCorrect: false },
            { textBn: 'outline-style: 2px solid;', textEn: 'outline-style: 2px solid;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি কোটেশন বা টিপস বক্স এবং একটি পিল-শেপ বাটন সাজাও যেখানে সিঙ্গেল-সাইড `border-left` ও `border-radius: 999px` ব্যবহার হবে।',
      briefEn:
        'Style a tip card with a thick `border-left` accent plus a pill-shaped button with `border-radius: 999px` and no jagged default outline.',
      tasksBn: [
        '`.tip-card`-এ বাম পাশে `border-left: 5px solid #22c55e;` এবং হালকা সবুজ ব্যাকগ্রাউন্ড দাও।',
        '`.tip-card`-এর ডানের কোণাগুলো `border-radius: 0 12px 12px 0;` দিয়ে গোল করো।',
        '`.pill-btn`-এ `border: 2px solid #22c55e;` ও `border-radius: 999px;` যোগ করো।',
      ],
      tasksEn: [
        'Style `.tip-card` with `border-left: 5px solid #22c55e;` and a soft tinted background.',
        'Round only the right corners of `.tip-card` using `border-radius: 0 12px 12px 0;`.',
        'Style `.pill-btn` with `border: 2px solid #22c55e;` and `border-radius: 999px;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      /* .tip-card এবং .pill-btn সাজাও */
    </style>
  </head>
  <body>
    <div class="tip-card">
      <strong>প্রো টিপ:</strong> শর্টহ্যান্ড <code>border</code> ব্যবহার করলে কোড কম লিখতে হয়।
    </div>
    <button class="pill-btn" type="button">বুঝেছি</button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .tip-card {
        padding: 14px 16px;
        margin-bottom: 14px;
        background: #ecfdf5;
        color: #065f46;
        border-left: 5px solid #22c55e;
        border-radius: 0 12px 12px 0;
      }
      .pill-btn {
        padding: 8px 18px;
        background: #ffffff;
        color: #166534;
        border: 2px solid #22c55e;
        border-radius: 999px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="tip-card">
      <strong>প্রো টিপ:</strong> শর্টহ্যান্ড <code>border</code> ব্যবহার করলে কোড কম লিখতে হয়।
    </div>
    <button class="pill-btn" type="button">বুঝেছি</button>
  </body>
</html>`,
      hintBn: '`border-radius: 999px;` যেকোনো বাটনকে একদম ক্যাপসুল বা পিল-শেপ করে ফেলে।',
      hintEn: '`border-radius: 999px;` smoothly curves both ends into a perfect pill shape.',
    },
  },

  margins: {
    shortTitleBn: 'মার্জিন (Margins)',
    shortTitleEn: 'Margins',
    exercise: {
      promptBn:
        'নিচের `.wrapper` বক্সটিকে `max-width: 300px;` ও `margin: 24px auto;` দিয়ে পেজের ঠিক মাঝখানে নিয়ে এসো, আর কার্ড দুটির মাঝে `margin-bottom: 16px;` দিয়ে ফাঁকা জায়গা তৈরি করো!',
      promptEn:
        'Center `.wrapper` horizontally using `max-width: 300px;` and `margin: 24px auto;`, then add `margin-bottom: 16px;` to `.item` so the items stop touching.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #0f172a; padding: 12px; }
      .wrapper {
        background: #1e293b;
        padding: 16px;
        border-radius: 12px;
        /* max-width ও margin দিয়ে মাঝখানে আনো */
      }
      .item {
        background: #334155;
        color: #f8fafc;
        padding: 10px 12px;
        border-radius: 8px;
        /* নিচের আইটেম থেকে ফাঁকা করো */
      }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="item">প্রথম আইটেম</div>
      <div class="item">দ্বিতীয় আইটেম</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #0f172a; padding: 12px; }
      .wrapper {
        max-width: 300px;
        margin: 24px auto;
        background: #1e293b;
        padding: 16px;
        border-radius: 12px;
      }
      .item {
        background: #334155;
        color: #f8fafc;
        padding: 10px 12px;
        border-radius: 8px;
        margin-bottom: 16px;
      }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="item">প্রথম আইটেম</div>
      <div class="item">দ্বিতীয় আইটেম</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`margin: 0 auto;` কাজ করার জন্য সেই ব্লক এলিমেন্টে কোন জিনিসটি থাকা জরুরি?',
          questionEn: 'What must a block `<div>` also have for `margin: 0 auto;` to center it horizontally?',
          explanationBn: 'ব্লক এলিমেন্টের নিজস্ব প্রস্থ পুরো ১০০% থাকে—তাই `width` বা `max-width` না দিলে অটো-মার্জিন করার মতো ফাঁকা জায়গাই থাকে না।',
          explanationEn: 'Without a constrained `width` or `max-width`, a block element spans 100% of the row, leaving zero margin space to balance.',
          options: [
            { textBn: 'একটি নির্দিষ্ট width বা max-width', textEn: 'A set width or max-width', isCorrect: true },
            { textBn: 'কমপক্ষে ৫px border-radius', textEn: 'At least 5px border-radius', isCorrect: false },
            { textBn: 'দুটি <br> ট্যাগ ওপরে থাকা', textEn: 'Two <br> tags above it', isCorrect: false },
            { textBn: 'শুধুমাত্র HEX ব্যাকগ্রাউন্ড', textEn: 'A HEX background color', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মাঝখানে-সাজানো প্রাইসিং কার্ড লেআউট তৈরি করো যেখানে `.pricing-box` `margin: 20px auto` ব্যবহার করবে এবং ভেতরের এলিমেন্টগুলোর মাঝে ঘড়ির কাঁটার শর্টহ্যান্ড মার্জিন থাকবে।',
      briefEn:
        'Build a horizontally centered pricing summary card using `margin: 20px auto;` and clean vertical spacing between blocks.',
      tasksBn: [
        '`.pricing-box`-এ `max-width: 280px; margin: 20px auto;` দিয়ে মাঝখানে বসাও।',
        '`.title`-এ `margin: 0 0 8px;` দিয়ে বাড়তি ডিফল্ট মার্জিন কমাও।',
        '`.price`-এ `margin: 12px 0 16px;` দিয়ে ওপর-নিচে সুন্দর গ্যাপ রাখো।',
      ],
      tasksEn: [
        'Center `.pricing-box` with `max-width: 280px; margin: 20px auto;`.',
        'Give `.title` `margin: 0 0 8px;` to tighten default heading spacing.',
        'Give `.price` `margin: 12px 0 16px;` above the CTA button.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #f1f5f9; }
      /* .pricing-box, .title এবং .price মার্জিন ঠিক করো */
    </style>
  </head>
  <body>
    <div class="pricing-box">
      <h2 class="title">স্টার্টার প্ল্যান</h2>
      <p class="price">ফ্রি / মাস</p>
      <button type="button">শুরু করো</button>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #f1f5f9; }
      .pricing-box {
        max-width: 280px;
        margin: 20px auto;
        padding: 20px;
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 14px;
        text-align: center;
      }
      .title {
        margin: 0 0 8px;
        color: #0f172a;
      }
      .price {
        margin: 12px 0 16px;
        font-size: 20px;
        font-weight: bold;
        color: #16a34a;
      }
      button {
        background: #22c55e;
        color: #052e16;
        border: none;
        padding: 8px 18px;
        border-radius: 8px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="pricing-box">
      <h2 class="title">স্টার্টার প্ল্যান</h2>
      <p class="price">ফ্রি / মাস</p>
      <button type="button">শুরু করো</button>
    </div>
  </body>
</html>`,
      hintBn: 'শিরোনাম ও প্যারাগ্রাফে ব্রাউজার ডিফল্ট হিসেবেই অনেক `margin` দেয়—তাই `margin: 0 0 8px;` দিয়ে শুরু করা সবচেয়ে ভালো অভ্যাস।',
      hintEn: 'Headings and paragraphs come with large browser default margins—resetting them with `margin: 0 0 8px;` gives you exact control.',
    },
  },

  padding: {
    shortTitleBn: 'প্যাডিং (Padding)',
    shortTitleEn: 'Padding',
    exercise: {
      promptBn:
        'নিচের `.cta-btn` বাটনে কোনো প্যাডিং না থাকায় লেখাটি একেবারে কিনারায় লেগে আছে। `padding: 10px 22px;` যোগ করো এবং `.card`-এর ভেতর `padding: 18px;` দাও!',
      promptEn:
        '`.cta-btn` currently has zero padding so its label touches the edges. Add `padding: 10px 22px;` to `.cta-btn` and `padding: 18px;` inside `.card`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .card {
        background: #0f172a;
        color: #f8fafc;
        border-radius: 12px;
        /* এখানে padding দাও */
      }
      .cta-btn {
        background: #22c55e;
        color: #052e16;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        /* এখানে বাটনের padding দাও */
      }
    </style>
  </head>
  <body>
    <div class="card">
      <p>ভেতরে আরামদায়ক প্যাডিং দিলে লেখা বর্ডার থেকে দূরে থাকে।</p>
      <button class="cta-btn" type="button">ক্লিক করো</button>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .card {
        background: #0f172a;
        color: #f8fafc;
        border-radius: 12px;
        padding: 18px;
      }
      .cta-btn {
        background: #22c55e;
        color: #052e16;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        padding: 10px 22px;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <p>ভেতরে আরামদায়ক প্যাডিং দিলে লেখা বর্ডার থেকে দূরে থাকে।</p>
      <button class="cta-btn" type="button">ক্লিক করো</button>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'তুমি যদি একটি এলিমেন্টে `padding: -12px;` লেখো, তাহলে ব্রাউজার কী করবে?',
          questionEn: 'What happens when you write a negative value like `padding: -12px;` in CSS?',
          explanationBn: 'প্যাডিং কখনো শূন্যের চেয়ে কম হতে পারে না—ব্রাউজার ঋণাত্মক প্যাডিং ডিক্লেয়ারেশনটি অবৈধ ধরে উপেক্ষা করে।',
          explanationEn: 'Negative padding values are invalid in CSS, so the browser simply ignores that declaration.',
          options: [
            { textBn: 'নিয়মটি অবৈধ ধরে ব্রাউজার বাতিল করে দেয়', textEn: 'The declaration is invalid and ignored', isCorrect: true },
            { textBn: 'লেখাটা উল্টো হয়ে যায়', textEn: 'The text flips upside down', isCorrect: false },
            { textBn: 'মার্জিনের মতো বক্সটা বাইরে সরে যায়', textEn: 'It behaves like negative margin', isCorrect: false },
            { textBn: 'বর্ডার মোটা হয়ে যায়', textEn: 'The border grows thicker', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ড্যাশবোর্ড নোটিশ কার্ড এবং দুইটি অ্যাকশন বাটন সাজাও যেখানে বাটন ও কার্ডের ভেতরে ভিন্ন অনুভূমিক ও উল্লম্ব প্যাডিং থাকবে।',
      briefEn:
        'Style a sleek notification card with balanced interior padding and a pair of comfortably spaced action buttons.',
      tasksBn: [
        '`.notice-card`-এ `padding: 20px 24px;` ও গোলাকার কোণা দাও।',
        '`.btn-primary`-এ `padding: 10px 20px;` এবং `.btn-sm`-এ `padding: 6px 14px;` ব্যবহার করো।',
        'বাটন দুটোর মাঝে ডানে-বামে গ্যাপ রাখতে `margin-right: 8px;` দাও।',
      ],
      tasksEn: [
        'Give `.notice-card` `padding: 20px 24px;` and rounded corners.',
        'Style `.btn-primary` with `padding: 10px 20px;` and `.btn-sm` with `padding: 6px 14px;`.',
        'Keep the buttons cleanly separated with `margin-right: 8px;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      /* .notice-card ও বাটনের প্যাডিং ঠিক করো */
    </style>
  </head>
  <body>
    <div class="notice-card">
      <h2>নতুন আপডেট প্রস্তুত</h2>
      <p>সিস্টেমের গতি ৪০% বেড়েছে এবং নতুন থিম যুক্ত হয়েছে।</p>
      <button class="btn-primary" type="button">আপডেট করো</button>
      <button class="btn-sm" type="button">পরে দেখবো</button>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .notice-card {
        max-width: 340px;
        padding: 20px 24px;
        background: #0f172a;
        color: #f8fafc;
        border-radius: 12px;
      }
      .notice-card h2 { margin: 0 0 8px; font-size: 18px; }
      .notice-card p { margin: 0 0 14px; color: #cbd5e1; line-height: 1.6; }
      .btn-primary {
        padding: 10px 20px;
        margin-right: 8px;
        background: #22c55e;
        color: #052e16;
        border: none;
        border-radius: 8px;
        font-weight: bold;
      }
      .btn-sm {
        padding: 6px 14px;
        background: transparent;
        color: #cbd5e1;
        border: 1px solid #475569;
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <div class="notice-card">
      <h2>নতুন আপডেট প্রস্তুত</h2>
      <p>সিস্টেমের গতি ৪০% বেড়েছে এবং নতুন থিম যুক্ত হয়েছে।</p>
      <button class="btn-primary" type="button">আপডেট করো</button>
      <button class="btn-sm" type="button">পরে দেখবো</button>
    </div>
  </body>
</html>`,
      hintBn: 'সবসময় বাটনে উপর-নিচে ছোট (যেমন `10px`) আর ডানে-বামে প্রায় দ্বিগুণ (`20px`) প্যাডিং দিলে প্রফেশনাল অনুপাত আসে।',
      hintEn: 'Buttons look balanced when horizontal padding is roughly double the vertical padding (like `10px 20px`).',
    },
  },

  'height-width': {
    shortTitleBn: 'উচ্চতা ও প্রস্থ (Height/Width)',
    shortTitleEn: 'Height / Width',
    exercise: {
      promptBn:
        'নিচের `.panel` কার্ডটি `width: 720px;` আর `height: 55px;` দেওয়ার কারণে স্ক্রিন ভেঙে বাইরে যাচ্ছে এবং লেখা কেটে যাচ্ছে! `width: 100%; max-width: 380px;` এবং `min-height: 90px;` দিয়ে এটিকে নিরাপদ করো।',
      promptEn:
        'Fix the broken `.panel` sizing: replace `width: 720px;` with `width: 100%; max-width: 380px;`, and replace rigid `height: 55px;` with `min-height: 90px;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; }
      .panel {
        width: 720px;
        height: 55px;
        padding: 14px;
        background: #1e293b;
        color: #f8fafc;
        border: 2px solid #ef4444;
        border-radius: 10px;
        box-sizing: border-box;
      }
    </style>
  </head>
  <body>
    <div class="panel">
      এই কার্ডে দুই-তিন লাইন লেখা থাকলে ফিক্সড height-এর কারণে লেখা তলা ভেদ করে বেরিয়ে যাচ্ছে!
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; }
      .panel {
        width: 100%;
        max-width: 380px;
        min-height: 90px;
        padding: 14px;
        background: #1e293b;
        color: #f8fafc;
        border: 2px solid #22c55e;
        border-radius: 10px;
        box-sizing: border-box;
      }
    </style>
  </head>
  <body>
    <div class="panel">
      এই কার্ডে দুই-তিন লাইন লেখা থাকলে ফিক্সড height না থাকায় এখন সুন্দরভাবে এঁটে গেছে!
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'পুরো স্ক্রিন জুড়ে লম্বা একটা ল্যান্ডিং হিরো সেকশন বানাতে `height: 100vh;` নাকি `min-height: 100vh;` বেশি নিরাপদ?',
          questionEn: 'For a full-screen hero section, why is `min-height: 100vh;` safer than `height: 100vh;`?',
          explanationBn: 'ছোট মোবাইল স্ক্রিনে কনটেন্ট লম্বা হলে `height: 100vh` দিলে লেখা কেটে বাইরে চলে যাবে, কিন্তু `min-height: 100vh` প্রয়োজনে সেকশনকে আরও নিচে লম্বা হতে দেয়।',
          explanationEn: 'On small screens with tall content, `min-height: 100vh` lets the hero expand instead of clipping or overflowing.',
          options: [
            { textBn: 'min-height: 100vh; (প্রয়োজনে লম্বা হতে পারে)', textEn: 'min-height: 100vh; (expands safely if needed)', isCorrect: true },
            { textBn: 'height: 100vh; (সবসময় কঠোরভাবে আটকে রাখে)', textEn: 'height: 100vh; (hard-locks height)', isCorrect: false },
            { textBn: 'max-height: 50vh;', textEn: 'max-height: 50vh;', isCorrect: false },
            { textBn: 'width: 100vh;', textEn: 'width: 100vh;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোফাইল কার্ড বক্স তৈরি করো যেখানে `max-width: 340px`, ফিক্সড প্রস্থের একটি প্রোগ্রেস বার (`width: 75%; height: 10px;`), এবং `min-height` ব্যবহার থাকবে।',
      briefEn:
        'Create a responsive progress card combining `max-width: 340px`, `min-height: 100px`, and an inner percentage bar (`width: 75%; height: 10px;`).',
      tasksBn: [
        '`.card`-এ `width: 100%; max-width: 340px; min-height: 100px; box-sizing: border-box;` দাও।',
        '`.track`-এ `width: 100%; height: 10px;` দিয়ে ট্র্যাক বানাও।',
        '`.fill`-এ `width: 75%; height: 100%;` এবং `#22c55e` রঙ দাও।',
      ],
      tasksEn: [
        'Style `.card` with `width: 100%; max-width: 340px; min-height: 100px; box-sizing: border-box;`.',
        'Create `.track` with `width: 100%; height: 10px;`.',
        'Fill `.fill` inside it with `width: 75%; height: 100%;` in `#22c55e`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      /* .card, .track এবং .fill সাইজ সেট করো */
    </style>
  </head>
  <body>
    <div class="card">
      <strong>CSS অগ্রগতি: ৭৫%</strong>
      <div class="track"><div class="fill"></div></div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .card {
        width: 100%;
        max-width: 340px;
        min-height: 100px;
        padding: 16px;
        background: #0f172a;
        color: #f8fafc;
        border-radius: 12px;
        box-sizing: border-box;
      }
      .track {
        margin-top: 14px;
        width: 100%;
        height: 10px;
        background: #334155;
        border-radius: 999px;
        overflow: hidden;
      }
      .fill {
        width: 75%;
        height: 100%;
        background: #22c55e;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <strong>CSS অগ্রগতি: ৭৫%</strong>
      <div class="track"><div class="fill"></div></div>
    </div>
  </body>
</html>`,
      hintBn: 'প্রোগ্রেস বারের মতো পাতলা স্ট্রিপে ফিক্সড `height: 10px;` পুরোপুরি ঠিক আছে—কারণ ওর ভেতর কোনো টেক্সট থাকে না।',
      hintEn: 'Fixed pixel height (`10px`) works cleanly for progress bars because they never wrap text.',
    },
  },

  'box-model': {
    shortTitleBn: 'বক্স মডেল (Box Model)',
    shortTitleEn: 'Box Model',
    exercise: {
      promptBn:
        'নিচের `.card` দুটোরই প্রস্থ `240px` রাখা হয়েছে, কিন্তু প্রথম কার্ড `content-box`-এর কারণে বড় হয়ে গেছে। প্রথমটিকেও `box-sizing: border-box;` দিয়ে দুটোকে সমান মাপে আনো!',
      promptEn:
        'Both `.card` panels below declare `width: 240px;`, yet the first stretches wider because of `content-box`. Add `box-sizing: border-box;` on `.card` so both align identically.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .card {
        width: 240px;
        padding: 20px;
        border: 6px solid #0ea5e9;
        margin-bottom: 12px;
        background: #f0f9ff;
        color: #0369a1;
      }
      .card-fixed {
        box-sizing: border-box;
        border-color: #22c55e;
        background: #ecfdf5;
        color: #065f46;
      }
    </style>
  </head>
  <body>
    <div class="card">আমি এখনও বড় (২৯২px)!</div>
    <div class="card card-fixed">আমি ঠিক ২৪০px!</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .card {
        box-sizing: border-box;
        width: 240px;
        padding: 20px;
        border: 6px solid #0ea5e9;
        margin-bottom: 12px;
        background: #f0f9ff;
        color: #0369a1;
      }
      .card-fixed {
        border-color: #22c55e;
        background: #ecfdf5;
        color: #065f46;
      }
    </style>
  </head>
  <body>
    <div class="card">এখন আমিও ঠিক ২৪০px!</div>
    <div class="card card-fixed">আমি ঠিক ২৪০px!</div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`box-sizing: border-box;` ব্যবহার করলে একটি `width: 300px; padding: 20px; border: 4px solid;` বক্সের মোট প্রস্থ কত হবে?',
          questionEn: 'With `box-sizing: border-box;`, what is the final rendered width of `width: 300px; padding: 20px; border: 4px solid;`?',
          explanationBn: '`border-box` প্যাডিং ও বর্ডারকে নির্ধারিত ৩০০px প্রস্থের ভেতরেই ধরে রাখে—তাই মোট প্রস্থ ৩০০px-ই থাকে।',
          explanationEn: 'Under `border-box`, padding and border absorb inward so total width stays strictly `300px`.',
          options: [
            { textBn: 'ঠিক 300px', textEn: 'Exactly 300px', isCorrect: true },
            { textBn: '348px', textEn: '348px', isCorrect: false },
            { textBn: '324px', textEn: '324px', isCorrect: false },
            { textBn: '252px', textEn: '252px', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'বক্স মডেলের চারটি স্তর পরিষ্কারভাবে দেখাতে ইউজার-পছন্দের `* { box-sizing: border-box; }` সেটআপসহ ২ কলামের মতো পরপর সমান-চওড়া দুটি কার্ড বানাও।',
      briefEn:
        'Apply global `* { box-sizing: border-box; }` and align two equal-width 280px cards using distinct padding and borders without either card overflowing past 280px.',
      tasksBn: [
        '`* { box-sizing: border-box; }` দিয়ে শুরু করো।',
        '`.card-a` এবং `.card-b` দুটোতেই `width: 280px;` দাও, কিন্তু `.card-a`-তে `padding: 12px; border: 2px solid;` ও `.card-b`-তে `padding: 28px; border: 8px solid;` দাও।',
        'দুটোর মাঝে `margin-bottom: 14px;` দিয়ে পরিচ্ছন্ন গ্যাপ রাখো।',
      ],
      tasksEn: [
        'Start with `* { box-sizing: border-box; }`.',
        'Give both `.card-a` and `.card-b` `width: 280px;`, yet test different padding/borders (`12px/2px` vs `28px/8px`).',
        'Verify both still line up at the exact same right edge!',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      /* global border-box আর .card-a / .card-b লেখো */
    </style>
  </head>
  <body>
    <div class="card-a">কার্ড A — হালকা প্যাডিং ও চিকন বর্ডার</div>
    <div class="card-b">কার্ড B — মোটা বর্ডার ও বড় প্যাডিং (তবুও সমান চওড়া!)</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      * { box-sizing: border-box; }
      body { font-family: sans-serif; padding: 12px; }
      .card-a {
        width: 280px;
        padding: 12px;
        border: 2px solid #22c55e;
        margin-bottom: 14px;
        border-radius: 10px;
        background: #ecfdf5;
        color: #065f46;
      }
      .card-b {
        width: 280px;
        padding: 28px;
        border: 8px solid #0ea5e9;
        border-radius: 10px;
        background: #f0f9ff;
        color: #0369a1;
      }
    </style>
  </head>
  <body>
    <div class="card-a">কার্ড A — হালকা প্যাডিং ও চিকন বর্ডার</div>
    <div class="card-b">কার্ড B — মোটা বর্ডার ও বড় প্যাডিং (তবুও সমান চওড়া!)</div>
  </body>
</html>`,
      hintBn: '`* { box-sizing: border-box; }` যোগ করলে দুইটি বক্সই বাইরের প্রস্থ সমান ২৮০px রাখবে।',
      hintEn: 'Once `* { box-sizing: border-box; }` is set, both cards line up edge-to-edge at 280px.',
    },
  },

  outline: {
    shortTitleBn: 'আউটলাইন (Outline)',
    shortTitleEn: 'Outline',
    exercise: {
      promptBn:
        'নিচের `.focus-btn` ও `.email-box`-এ সুন্দর কাস্টম `outline: 3px solid #22c55e;` আর `outline-offset: 4px;` যোগ করো—যেন ফোকাস করলেও বাটন নড়ে না যায়!',
      promptEn:
        'Add a visible green focus ring (`outline: 3px solid #22c55e; outline-offset: 4px;`) on `.focus-btn` and `.email-box:focus` so keyboard focus looks crisp without shifting layout.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; }
      .focus-btn {
        background: #0f172a;
        color: #ffffff;
        border: 2px solid #334155;
        padding: 10px 18px;
        border-radius: 8px;
        margin-right: 14px;
        /* এখানে outline ও outline-offset দাও */
      }
      .email-box {
        padding: 9px 12px;
        border: 2px solid #cbd5e1;
        border-radius: 8px;
      }
      .email-box:focus {
        /* ফোকাসে সুন্দর সবুজ রিং দাও */
      }
    </style>
  </head>
  <body>
    <button class="focus-btn" type="button">অ্যাক্টিভ বাটন</button>
    <input class="email-box" type="text" placeholder="ইমেইল লেখো..." />
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; }
      .focus-btn {
        background: #0f172a;
        color: #ffffff;
        border: 2px solid #334155;
        padding: 10px 18px;
        border-radius: 8px;
        margin-right: 14px;
        outline: 3px solid #22c55e;
        outline-offset: 4px;
      }
      .email-box {
        padding: 9px 12px;
        border: 2px solid #cbd5e1;
        border-radius: 8px;
      }
      .email-box:focus {
        outline: 3px solid #22c55e;
        outline-offset: 2px;
      }
    </style>
  </head>
  <body>
    <button class="focus-btn" type="button">অ্যাক্টিভ বাটন</button>
    <input class="email-box" type="text" placeholder="ইমেইল লেখো..." />
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কেন কোনো ইনপুটে বা বাটনে পুরোপুরি `:focus { outline: none; }` দিয়ে রাখা খারাপ অভ্যাস?',
          questionEn: 'Why is stripping `:focus { outline: none; }` without a custom ring bad practice?',
          explanationBn: 'যারা কীবোর্ডের Tab কী দিয়ে নেভিগেট করেন, ফোকাস আউটলাইন মুছে ফেললে তারা বুঝতেই পারেন না কোন বাটন বা ইনপুটে কার্সার আছে।',
          explanationEn: 'Keyboard users rely on the focus ring to see which interactive control is currently selected.',
          options: [
            {
              textBn: 'কীবোর্ড ব্যবহারকারীরা কোথায় ফোকাস আছে তা দেখতে পান না',
              textEn: 'Keyboard users can no longer see where focus is on the page',
              isCorrect: true,
            },
            {
              textBn: 'এতে HTML ফর্ম সাবমিট হওয়া বন্ধ হয়ে যায়',
              textEn: 'It prevents forms from submitting',
              isCorrect: false,
            },
            {
              textBn: 'বর্ডারের রঙ কালো হয়ে যায়',
              textEn: 'All borders turn black',
              isCorrect: false,
            },
            {
              textBn: 'ফন্ট সাইজ ছোট হয়ে যায়',
              textEn: 'Font sizes shrink automatically',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোফাইল প্ল্যান বাছাইয়ের ২টি বাটন কার্ড সাজাও যেখানে সিলেক্টেড (`.selected`) বাটনে `outline: 3px solid #22c55e; outline-offset: 3px;` দিয়ে হাইলাইট করা থাকবে, আর hover করলেও কোনো বাটন এক পিক্সেল নড়বে না।',
      briefEn:
        'Build two plan selector buttons where `.selected` gets an accessible outer ring (`outline` + `outline-offset`) without shifting neighboring buttons.',
      tasksBn: [
        '`.plan-btn`-এ বেসিক প্যাডিং, `border: 2px solid #cbd5e1;`, ও `border-radius: 10px;` দাও।',
        '`.plan-btn.selected`-এ `outline: 3px solid #22c55e;` এবং `outline-offset: 3px;` যোগ করো।',
        '`.plan-btn:hover`-এ `outline: 2px solid #38bdf8;` দাও যেন হোভারেও কার্ড না নড়ে।',
      ],
      tasksEn: [
        'Style `.plan-btn` with clean padding, `border: 2px solid #cbd5e1;`, and `border-radius: 10px;`.',
        'Highlight `.plan-btn.selected` using `outline: 3px solid #22c55e; outline-offset: 3px;`.',
        'Add `.plan-btn:hover` with an outline color change that causes zero layout movement.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; }
      /* .plan-btn, .selected এবং :hover রুল লেখো */
    </style>
  </head>
  <body>
    <button class="plan-btn" type="button">ফ্রি প্ল্যান</button>
    <button class="plan-btn selected" type="button">প্রো প্ল্যান</button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; }
      .plan-btn {
        padding: 12px 18px;
        margin-right: 12px;
        background: #ffffff;
        color: #0f172a;
        border: 2px solid #cbd5e1;
        border-radius: 10px;
        font-weight: bold;
      }
      .plan-btn:hover {
        outline: 2px solid #38bdf8;
        outline-offset: 2px;
      }
      .plan-btn.selected {
        border-color: #22c55e;
        outline: 3px solid #22c55e;
        outline-offset: 3px;
      }
    </style>
  </head>
  <body>
    <button class="plan-btn" type="button">ফ্রি প্ল্যান</button>
    <button class="plan-btn selected" type="button">প্রো প্ল্যান</button>
  </body>
</html>`,
      hintBn: 'যদি হোভার বা সিলেক্টেড অবস্থায় বর্ডারের পুরুত্ব (`border-width`) বদলাও, তাহলে বাটন কেঁপে উঠবে—তাই শুধু রঙ বদলানো আর `outline` যোগ করাই সঠিক উপায়।',
      hintEn: 'Avoid changing `border-width` on hover; using `outline` adds the ring with zero layout shift.',
    },
  },

  text: {
    shortTitleBn: 'টেক্সট (Text)',
    shortTitleEn: 'Text',
    exercise: {
      promptBn:
        'নিচের আর্টিকেল কার্ডের টেক্সটগুলো একদম গাদাগাদি হয়ে আছে আর লিংকে আন্ডারলাইন রয়ে গেছে। `.tag`-কে `uppercase` ও `letter-spacing: 2px`, `.story`-কে `line-height: 1.7`, আর `.read-more`-এর আন্ডারলাইন সরাও!',
      promptEn:
        'Polish the article preview: uppercase `.tag` with `letter-spacing: 2px;`, loosen `.story` using `line-height: 1.7;`, and remove the underline on `.read-more`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tag {
        color: #4ade80;
        font-size: 12px;
        font-weight: bold;
        /* uppercase ও letter-spacing দাও */
      }
      .story {
        color: #cbd5e1;
        /* পঠনযোগ্য line-height দাও */
      }
      .read-more {
        color: #4ade80;
        /* আন্ডারলাইন সরাও */
      }
    </style>
  </head>
  <body>
    <span class="tag">web guide</span>
    <h2>পরিষ্কার টাইপোগ্রাফি কীভাবে পড়ার আগ্রহ বাড়ায়</h2>
    <p class="story">লাইনগুলোর মাঝে যথেষ্ট ফাঁকা থাকলে চোখের ওপর চাপ পড়ে না এবং পাঠক পুরো লেখা শেষ করেন।</p>
    <a class="read-more" href="#more">সম্পূর্ণ পড়ো →</a>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tag {
        color: #4ade80;
        font-size: 12px;
        font-weight: bold;
        text-transform: uppercase;
        letter-spacing: 2px;
      }
      .story {
        color: #cbd5e1;
        line-height: 1.7;
      }
      .read-more {
        color: #4ade80;
        text-decoration: none;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <span class="tag">web guide</span>
    <h2>পরিষ্কার টাইপোগ্রাফি কীভাবে পড়ার আগ্রহ বাড়ায়</h2>
    <p class="story">লাইনগুলোর মাঝে যথেষ্ট ফাঁকা থাকলে চোখের ওপর চাপ পড়ে না এবং পাঠক পুরো লেখা শেষ করেন।</p>
    <a class="read-more" href="#more">সম্পূর্ণ পড়ো →</a>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML-এ ছোট হাতের অক্ষরে লেখা `new release`-কে শুধু CSS দিয়ে `NEW RELEASE` বানাতে কোন প্রোপার্টি ব্যবহার করবে?',
          questionEn: 'Which CSS declaration turns lowercase HTML text `new release` into `NEW RELEASE`?',
          explanationBn: '`text-transform: uppercase;` HTML লেখা পরিবর্তন না করেই ব্রাউজারে সব অক্ষর বড় হাতের দেখায়।',
          explanationEn: '`text-transform: uppercase;` transforms rendered characters cleanly in CSS without altering the HTML source.',
          options: [
            { textBn: 'text-transform: uppercase;', textEn: 'text-transform: uppercase;', isCorrect: true },
            { textBn: 'font-case: upper;', textEn: 'font-case: upper;', isCorrect: false },
            { textBn: 'text-align: uppercase;', textEn: 'text-align: uppercase;', isCorrect: false },
            { textBn: 'text-decoration: caps;', textEn: 'text-decoration: caps;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মিনি ব্লগ কার্ড বানাও যেখানে মাঝখানে-সাজানো শিরোনাম না রেখে পরিষ্কার বাম-এলাইনড টেক্সট, ১.৭ লাইন-হাইট, ছোট আপারকেস ক্যাটাগরি ব্যাজ এবং আন্ডারলাইন-মুক্ত অ্যাকশন লিংক থাকবে।',
      briefEn:
        'Style an editorial post card featuring a tracked uppercase category tag, readable `1.7` line-height body copy, and a clean underline-free CTA link.',
      tasksBn: [
        '`.badge`-এ `text-transform: uppercase; letter-spacing: 1.5px;` দাও।',
        '`.excerpt`-এ `line-height: 1.7;` এবং হালকা রঙ (`#cbd5e1`) ব্যবহার করো।',
        '`.cta-link`-এ `text-decoration: none; font-weight: bold;` দাও।',
      ],
      tasksEn: [
        'Style `.badge` with `text-transform: uppercase; letter-spacing: 1.5px;`.',
        'Set `.excerpt` to `line-height: 1.7;` in a comfortable muted tone (`#cbd5e1`).',
        'Remove link underlining on `.cta-link` with `text-decoration: none;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; }
      /* .post-card, .badge, .excerpt ও .cta-link স্টাইল করো */
    </style>
  </head>
  <body>
    <article class="post-card">
      <span class="badge">css tips</span>
      <h2>সহজ বক্স মডেল ও টেক্সট স্পেসিং</h2>
      <p class="excerpt">ভালো ফন্ট সাইজ আর পর্যাপ্ত লাইন-হাইট থাকলেই সাদামাটা পেজও প্রফেশনাল হয়ে ওঠে।</p>
      <a class="cta-link" href="#article">বিস্তারিত দেখো →</a>
    </article>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; }
      .post-card {
        max-width: 340px;
        padding: 20px;
        background: #1e293b;
        color: #f8fafc;
        border-radius: 12px;
        border: 1px solid #334155;
      }
      .badge {
        display: inline-block;
        color: #4ade80;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        font-size: 12px;
        font-weight: bold;
      }
      .post-card h2 {
        margin: 8px 0 10px;
        font-size: 19px;
      }
      .excerpt {
        margin: 0 0 14px;
        color: #cbd5e1;
        line-height: 1.7;
      }
      .cta-link {
        color: #4ade80;
        text-decoration: none;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <article class="post-card">
      <span class="badge">css tips</span>
      <h2>সহজ বক্স মডেল ও টেক্সট স্পেসিং</h2>
      <p class="excerpt">ভালো ফন্ট সাইজ আর পর্যাপ্ত লাইন-হাইট থাকলেই সাদামাটা পেজও প্রফেশনাল হয়ে ওঠে।</p>
      <a class="cta-link" href="#article">বিস্তারিত দেখো →</a>
    </article>
  </body>
</html>`,
      hintBn: '`line-height: 1.7;` পিক্সেল না দিয়ে শুধু সংখ্যা দিলে ফন্টের সাইজের সাথে মানিয়ে সুন্দর ফাঁকা রাখে।',
      hintEn: 'Keep `line-height: 1.7` unitless so vertical spacing scales cleanly with the paragraph font size.',
    },
  },

  fonts: {
    shortTitleBn: 'ফন্টস (Fonts)',
    shortTitleEn: 'Fonts',
    exercise: {
      promptBn:
        'নিচের কার্ডে `.quote` লেখাকে ক্ল্যাসিক `serif` ইটালিক ফন্ট দাও, আর `.cmd` ট্যাগকে সম-প্রস্থের `monospace` ফন্টে সাজাও যেন দুটোর পার্থক্য চোখে পড়ে!',
      promptEn:
        'Give `.quote` a classic italic `serif` stack and set `.cmd` to a clean `monospace` stack with `0.9rem` sizing.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: system-ui, sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .quote {
        color: #cbd5e1;
        /* Georgia, serif আর italic যোগ করো */
      }
      .cmd {
        display: inline-block;
        padding: 4px 10px;
        background: #1e293b;
        color: #38bdf8;
        border-radius: 6px;
        /* monospace ফন্ট ও 0.9rem সাইজ দাও */
      }
    </style>
  </head>
  <body>
    <p class="quote">“প্রতিদিন মাত্র ৩০ মিনিট কোড চর্চাই যথেষ্ট।”</p>
    <span class="cmd">npm run dev</span>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: system-ui, sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .quote {
        font-family: Georgia, "Times New Roman", serif;
        font-style: italic;
        color: #cbd5e1;
      }
      .cmd {
        display: inline-block;
        padding: 4px 10px;
        background: #1e293b;
        color: #38bdf8;
        border-radius: 6px;
        font-family: ui-monospace, Consolas, monospace;
        font-size: 0.9rem;
      }
    </style>
  </head>
  <body>
    <p class="quote">“প্রতিদিন মাত্র ৩০ মিনিট কোড চর্চাই যথেষ্ট।”</p>
    <span class="cmd">npm run dev</span>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফন্ট স্ট্যাকে `Times New Roman`-এর মতো একাধিক শব্দের ফন্ট নাম কীভাবে লেখা নিরাপদ?',
          questionEn: 'How should multi-word font names like `Times New Roman` be written inside `font-family`?',
          explanationBn: 'মাঝে স্পেস থাকা ফন্টের নাম সবসময় ডাবল বা সিঙ্গেল কোটেশনের (`"Times New Roman"`) ভেতর রাখা নিয়ম।',
          explanationEn: 'Font names containing spaces should always be wrapped in quotes, like `"Times New Roman"`.',
          options: [
            { textBn: '"Times New Roman" (কোটেশনসহ)', textEn: '"Times New Roman" (quoted)', isCorrect: true },
            { textBn: 'Times_New_Roman', textEn: 'Times_New_Roman', isCorrect: false },
            { textBn: 'Times-New-Roman', textEn: 'Times-New-Roman', isCorrect: false },
            { textBn: 'শুধু Times লিখলেই হবে', textEn: 'Write just Times', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি কোড ডকুমেন্টেশন কার্ড তৈরি করো যেখানে শিরোনাম (`1.4rem`, bold `sans-serif`), কোড স্নিপেট (`monospace`), ও নোট প্যারাগ্রাফের আলাদা ফন্ট স্ট্যাক এবং generic fallback থাকবে।',
      briefEn:
        'Style a developer docs snippet card combining a `1.4rem` sans-serif heading, a `monospace` code pill, and readable `1rem` body copy with safe fallbacks.',
      tasksBn: [
        'মূল `body`-তে `"Segoe UI", system-ui, sans-serif` স্ট্যাক দাও।',
        '`.title`-এ `font-size: 1.4rem; font-weight: 700;` ব্যবহার করো।',
        '`.snippet`-এ `font-family: ui-monospace, Consolas, monospace;` দাও।',
      ],
      tasksEn: [
        'Set `"Segoe UI", system-ui, sans-serif` on `body`.',
        'Give `.title` `font-size: 1.4rem; font-weight: 700;`.',
        'Style `.snippet` with `font-family: ui-monospace, Consolas, monospace;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      /* ফন্ট স্ট্যাক ও rem সাইজ দিয়ে কার্ড সাজাও */
    </style>
  </head>
  <body>
    <div class="doc-card">
      <h2 class="title">দ্রুত ডেভ সার্ভার চালু করো</h2>
      <p>টার্মিনালে নিচের কমান্ডটি চালাও:</p>
      <code class="snippet">npm run dev</code>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: "Segoe UI", system-ui, sans-serif;
        padding: 14px;
        background: #0f172a;
        color: #e2e8f0;
      }
      .doc-card {
        max-width: 340px;
        padding: 18px;
        background: #1e293b;
        border-radius: 12px;
        border: 1px solid #334155;
      }
      .title {
        margin: 0 0 8px;
        font-size: 1.4rem;
        font-weight: 700;
        color: #ffffff;
      }
      .snippet {
        display: inline-block;
        padding: 6px 12px;
        background: #050806;
        color: #4ade80;
        border-radius: 6px;
        font-family: ui-monospace, Consolas, monospace;
        font-size: 0.9rem;
      }
    </style>
  </head>
  <body>
    <div class="doc-card">
      <h2 class="title">দ্রুত ডেভ সার্ভার চালু করো</h2>
      <p>টার্মিনালে নিচের কমান্ডটি চালাও:</p>
      <code class="snippet">npm run dev</code>
    </div>
  </body>
</html>`,
      hintBn: 'যেকোনো `font-family`-এর সবার শেষে `sans-serif`, `serif`, অথবা `monospace` দিতে ভুলবে না।',
      hintEn: 'Always keep a generic keyword (`sans-serif` or `monospace`) at the end of every stack.',
    },
  },

  icons: {
    shortTitleBn: 'আইকন (Icons)',
    shortTitleEn: 'Icons',
    exercise: {
      promptBn:
        'নিচের বাটনে SVG আইকন ও লেখাটি উপর-নিচ অগোছালো হয়ে আছে এবং রঙ আলাদা। `.save-btn`-এ `display: inline-flex; align-items: center; gap: 8px;` দিয়ে এক লাইনে সাজাও এবং `.icon`-এর আকার `18px × 18px` করো!',
      promptEn:
        'Align the checkmark SVG and label cleanly in one row: apply `display: inline-flex; align-items: center; gap: 8px;` on `.save-btn` and size `.icon` to `18px`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .save-btn {
        background: #22c55e;
        color: #052e16;
        border: none;
        padding: 10px 16px;
        border-radius: 8px;
        font-weight: bold;
        /* এখানে inline-flex, align-items ও gap দাও */
      }
      .icon {
        width: 36px;
        height: 36px;
      }
    </style>
  </head>
  <body>
    <button class="save-btn" type="button">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      <span>সেভ করো</span>
    </button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .save-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: #22c55e;
        color: #052e16;
        border: none;
        padding: 10px 16px;
        border-radius: 8px;
        font-weight: bold;
      }
      .icon {
        width: 18px;
        height: 18px;
      }
    </style>
  </head>
  <body>
    <button class="save-btn" type="button">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      <span>সেভ করো</span>
    </button>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'শুধুমাত্র আইকন থাকা (ভেতরে কোনো টেক্সট না থাকা) বাটনে কোন HTML অ্যাট্রিবিউট দেওয়া উচিত?',
          questionEn: 'Which HTML attribute should always be added to an icon-only button that has no visible text?',
          explanationBn: '`aria-label="..."` দিলে স্ক্রিন রিডার সহজেই অন্ধ বা দৃষ্টিপ্রতিবন্ধী ব্যবহারকারীদের বলে দেয় বাটনটির কাজ কী।',
          explanationEn: 'Adding `aria-label="..."` ensures screen readers announce what the icon button does.',
          options: [
            { textBn: 'aria-label="..."', textEn: 'aria-label="..."', isCorrect: true },
            { textBn: 'font-icon="true"', textEn: 'font-icon="true"', isCorrect: false },
            { textBn: 'placeholder="..."', textEn: 'placeholder="..."', isCorrect: false },
            { textBn: 'currentColor="yes"', textEn: 'currentColor="yes"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি স্ট্যাটাস ব্যাজ ও একটি আইকন-বাটন সাজাও যেখানে ইনলাইন SVG আইকনগুলো `currentColor` মেনে প্যারেন্টের `:hover` রঙের সাথে রঙ বদলাবে।',
      briefEn:
        'Style an interactive icon toolbar button and status tag whose inline SVGs inherit `currentColor` and flip accent color cleanly on `:hover`.',
      tasksBn: [
        '`.tool-btn`-এ `display: inline-flex; align-items: center; gap: 8px;` দাও।',
        '`.tool-btn:hover`-এ `color: #4ade80; border-color: #22c55e;` দাও।',
        '`.svg-ic`-এ `width: 18px; height: 18px;` সেট করো।',
      ],
      tasksEn: [
        'Style `.tool-btn` using `display: inline-flex; align-items: center; gap: 8px;`.',
        'Add `.tool-btn:hover` changing `color: #4ade80; border-color: #22c55e;`.',
        'Size `.svg-ic` to `18px` by `18px`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      /* .tool-btn ও .svg-ic স্টাইল লেখো */
    </style>
  </head>
  <body>
    <button class="tool-btn" type="button">
      <svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 5v14M5 12h14" />
      </svg>
      <span>নতুন প্রজেক্ট</span>
    </button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .tool-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
        background: #1e293b;
        color: #e2e8f0;
        border: 1px solid #334155;
        border-radius: 10px;
        font-weight: bold;
        cursor: pointer;
      }
      .tool-btn:hover {
        color: #4ade80;
        border-color: #22c55e;
      }
      .svg-ic {
        width: 18px;
        height: 18px;
      }
    </style>
  </head>
  <body>
    <button class="tool-btn" type="button">
      <svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 5v14M5 12h14" />
      </svg>
      <span>নতুন প্রজেক্ট</span>
    </button>
  </body>
</html>`,
      hintBn: 'SVG-তে `stroke="currentColor"` দেওয়াই আছে—তাই বাটনে `:hover` করলে `color` বদলালেই আইকনও সবুজ হয়ে যাবে।',
      hintEn: 'Since `stroke="currentColor"` is already on the SVG, hovering the parent button recolors both icon and text.',
    },
  },

  links: {
    shortTitleBn: 'লিংক (Links)',
    shortTitleEn: 'Links',
    exercise: {
      promptBn:
        'নিচের CSS-এ `:hover`-এর পরে `:link` ও `:visited` লেখায় লিংকের হোভার রঙ কাজ করছে না! LoVe HAte (`LVHA`) সিরিয়াল ঠিক করে লিংকটিকে সচল করো।',
      promptEn:
        'Hovering `.menu-link` below fails because `:link` and `:visited` are declared AFTER `:hover`. Reorder the pseudo-classes following **LVHA** so hover turns green cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .menu-link:hover {
        color: #4ade80;
        text-decoration: underline;
      }
      .menu-link:link,
      .menu-link:visited {
        color: #93c5fd;
        text-decoration: none;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <a class="menu-link" href="#demo">মাউস নিয়ে দেখো (এখন রঙ বদলায় না)</a>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .menu-link:link,
      .menu-link:visited {
        color: #93c5fd;
        text-decoration: none;
        font-weight: bold;
      }
      .menu-link:hover {
        color: #4ade80;
        text-decoration: underline;
      }
      .menu-link:active {
        color: #ffffff;
      }
    </style>
  </head>
  <body>
    <a class="menu-link" href="#demo">এখন মাউস নিলেই সবুজ হোভার কাজ করবে!</a>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো লিংকের ওপর ক্লিক করে মাউস চেপে ধরার ঠিক মুহূর্তটিকে স্টাইল করতে কোন pseudo-class ব্যবহৃত হয়?',
          questionEn: 'Which pseudo-class styles a link at the exact instant the user presses down on it?',
          explanationBn: '`:active` লিংকে ক্লিক বা ট্যাপ করে চেপে ধরার মুহূর্তে সক্রিয় হয়।',
          explanationEn: '`:active` applies while the link is being actively pressed or clicked.',
          options: [
            { textBn: 'a:active', textEn: 'a:active', isCorrect: true },
            { textBn: 'a:visited', textEn: 'a:visited', isCorrect: false },
            { textBn: 'a:link', textEn: 'a:link', isCorrect: false },
            { textBn: 'a:pressed', textEn: 'a:pressed', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি হেডার লিংক বার বানাও যেখানে একটি সাধারণ টেক্সট-লিংক আর একটি `display: inline-block` প্রাইমারি CTA বাটন-লিংক থাকবে—দুটোতেই সঠিক LVHA অর্ডার ও হোভার এফেক্ট থাকতে হবে।',
      briefEn:
        'Style a compact link pair containing one clean text link and one pill button link (`display: inline-block;`), both following proper `:link/:visited/:hover/:active` cascade order.',
      tasksBn: [
        '`.text-link`-এ `text-decoration: none;` এবং `:hover` আন্ডারলাইন দাও।',
        '`.btn-link`-এ `display: inline-block; padding: 10px 18px; border-radius: 999px; text-decoration: none;` ব্যবহার করো।',
        '`.btn-link:hover`-এ উজ্জ্বল সবুজ (`#4ade80`) ব্যাকগ্রাউন্ড দাও।',
      ],
      tasksEn: [
        'Style `.text-link` without default underline, showing an underline only on `:hover`.',
        'Turn `.btn-link` into a pill button with `display: inline-block; padding: 10px 18px; border-radius: 999px; text-decoration: none;`.',
        'Brighten `.btn-link:hover` to `#4ade80`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      /* .text-link ও .btn-link সাজাও */
    </style>
  </head>
  <body>
    <a class="text-link" href="#pricing">প্রাইসিং দেখো</a>
    <a class="btn-link" href="#start">শুরু করো</a>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .text-link:link,
      .text-link:visited {
        color: #cbd5e1;
        text-decoration: none;
        margin-right: 16px;
        font-weight: bold;
      }
      .text-link:hover {
        color: #4ade80;
        text-decoration: underline;
      }
      .btn-link:link,
      .btn-link:visited {
        display: inline-block;
        padding: 10px 18px;
        background: #22c55e;
        color: #052e16;
        text-decoration: none;
        border-radius: 999px;
        font-weight: bold;
      }
      .btn-link:hover {
        background: #4ade80;
      }
    </style>
  </head>
  <body>
    <a class="text-link" href="#pricing">প্রাইসিং দেখো</a>
    <a class="btn-link" href="#start">শুরু করো</a>
  </body>
</html>`,
      hintBn: 'সবসময় `:link, :visited` গ্রুপ আগে লিখে নিচে `:hover` এবং `:active` লিখবে।',
      hintEn: 'Declare `:link, :visited` rules first, then place `:hover` and `:active` underneath.',
    },
  },

  lists: {
    shortTitleBn: 'লিস্ট (Lists)',
    shortTitleEn: 'Lists',
    exercise: {
      promptBn:
        'নিচের `.menu` লিস্টটিতে বুলেটগুলো এখনো দেখা যাচ্ছে এবং বাম দিকে বাড়তি ফাঁকা রয়ে গেছে। `list-style: none; padding: 0; margin: 0;` যোগ করে প্রতিটি `<li>` কে পরিষ্কার কার্ড আইটেম বানাও!',
      promptEn:
        'Remove the default bullets and 40px left indent from `.menu` using `list-style: none; padding: 0; margin: 0;` so every item aligns cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .menu {
        max-width: 260px;
        /* বুলেট ও ডিফল্ট প্যাডিং সরাও */
      }
      .menu li {
        background: #1e293b;
        padding: 10px 14px;
        margin-bottom: 8px;
        border-radius: 8px;
        border-left: 3px solid #22c55e;
      }
    </style>
  </head>
  <body>
    <ul class="menu">
      <li>হোম</li>
      <li>HTML কোর্স</li>
      <li>CSS কোর্স</li>
    </ul>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .menu {
        max-width: 260px;
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .menu li {
        background: #1e293b;
        padding: 10px 14px;
        margin-bottom: 8px;
        border-radius: 8px;
        border-left: 3px solid #22c55e;
      }
    </style>
  </head>
  <body>
    <ul class="menu">
      <li>হোম</li>
      <li>HTML কোর্স</li>
      <li>CSS কোর্স</li>
    </ul>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অর্ডার্ড লিস্ট `<ol>`-এ `1, 2, 3`-এর বদলে রোমান সংখ্যা (`I, II, III`) দেখাতে `list-style-type` কী হবে?',
          questionEn: 'Which `list-style-type` switches `<ol>` numbers into uppercase Roman numerals (`I, II, III`)?',
          explanationBn: '`upper-roman` দিলে বড় হাতের রোমান সংখ্যা আর `lower-alpha` দিলে `a, b, c` দেখা যায়।',
          explanationEn: '`list-style-type: upper-roman;` renders items with `I, II, III` markers.',
          options: [
            { textBn: 'upper-roman', textEn: 'upper-roman', isCorrect: true },
            { textBn: 'roman-num', textEn: 'roman-num', isCorrect: false },
            { textBn: 'decimal', textEn: 'decimal', isCorrect: false },
            { textBn: 'square', textEn: 'square', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ভার্টিক্যাল সাইডবার মেনু কার্ড তৈরি করো যেখানে `<ul>`-এর বুলেট ও প্যাডিং রিসেট করা থাকবে এবং `.active` আইটেমে সবুজ হাইলাইট থাকবে।',
      briefEn:
        'Turn a plain `<ul>` into a sleek sidebar navigation panel with cleared markers and a highlighted `.active` item.',
      tasksBn: [
        '`.sidebar`-এ `list-style: none; padding: 0; margin: 0;` এবং `max-width: 240px;` দাও।',
        '`.sidebar li`-এ প্যাডিং, গোলাকার কোণা এবং হোভার রঙ দাও।',
        '`.sidebar li.active`-এ `#22c55e` ব্যাকগ্রাউন্ড ও গাঢ় সবুজ বোল্ড টেক্সট দাও।',
      ],
      tasksEn: [
        'Reset `.sidebar` with `list-style: none; padding: 0; margin: 0; max-width: 240px;`.',
        'Style `.sidebar li` with padding, rounded corners, and hover feedback.',
        'Highlight `.sidebar li.active` with `#22c55e` fill and bold dark text.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      /* .sidebar মেনু সাজাও */
    </style>
  </head>
  <body>
    <ul class="sidebar">
      <li>পরিচিতি</li>
      <li class="active">CSS লিস্ট</li>
      <li>CSS টেবিল</li>
    </ul>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #cbd5e1; }
      .sidebar {
        list-style: none;
        padding: 8px;
        margin: 0;
        max-width: 240px;
        background: #1e293b;
        border-radius: 12px;
      }
      .sidebar li {
        padding: 10px 12px;
        margin-bottom: 4px;
        border-radius: 8px;
        cursor: pointer;
      }
      .sidebar li:hover {
        background: #334155;
      }
      .sidebar li.active {
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <ul class="sidebar">
      <li>পরিচিতি</li>
      <li class="active">CSS লিস্ট</li>
      <li>CSS টেবিল</li>
    </ul>
  </body>
</html>`,
      hintBn: 'যদি প্যারেন্ট `.sidebar`-এ `padding: 8px;` দাও, তবে মেনুর ভেতর সুন্দর বক্স-ফ্রেম তৈরি হবে।',
      hintEn: 'Giving `.sidebar` a subtle `8px` outer padding frames the inner list items cleanly.',
    },
  },

  tables: {
    shortTitleBn: 'টেবিল (Tables)',
    shortTitleEn: 'Tables',
    exercise: {
      promptBn:
        'নিচের টেবিলের ঘরগুলোতে ডাবল দাগ দেখা যাচ্ছে এবং সারিগুলো ঘিঞ্জি হয়ে আছে। `border-collapse: collapse;`, `th, td { padding: 10px 14px; }`, আর `tr:nth-child(even)` জেব্রা রঙ যোগ করো!',
      promptEn:
        'Fix the cramped table with double borders: add `border-collapse: collapse;`, give cells `padding: 10px 14px;`, and apply zebra striping via `tbody tr:nth-child(even)`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; color: #f8fafc; }
      table {
        width: 100%;
        /* border-collapse যোগ করো */
      }
      th, td {
        border: 1px solid #334155;
        /* এখানে padding দাও */
      }
      th { background: #065f46; text-align: left; }
    </style>
  </head>
  <body>
    <table>
      <thead><tr><th>নাম</th><th>পয়েন্ট</th></tr></thead>
      <tbody>
        <tr><td>রাফি</td><td>৯৫</td></tr>
        <tr><td>তানিয়া</td><td>৮৮</td></tr>
        <tr><td>আরিফ</td><td>৯২</td></tr>
      </tbody>
    </table>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; color: #f8fafc; }
      table {
        width: 100%;
        border-collapse: collapse;
        background: #1e293b;
      }
      th, td {
        border: 1px solid #334155;
        padding: 10px 14px;
        text-align: left;
      }
      th { background: #065f46; }
      tbody tr:nth-child(even) { background: #172033; }
    </style>
  </head>
  <body>
    <table>
      <thead><tr><th>নাম</th><th>পয়েন্ট</th></tr></thead>
      <tbody>
        <tr><td>রাফি</td><td>৯৫</td></tr>
        <tr><td>তানিয়া</td><td>৮৮</td></tr>
        <tr><td>আরিফ</td><td>৯২</td></tr>
      </tbody>
    </table>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'টেবিলের প্রতি এক সারি পরপর (জোড় সারিতে) ভিন্ন ব্যাকগ্রাউন্ড রঙ দেওয়ার সিলেক্টর কোনটি?',
          questionEn: 'Which CSS selector targets every even row in a table for zebra striping?',
          explanationBn: '`tr:nth-child(even)` টেবিলের ২য়, ৪র্থ, ৬ষ্ঠ ইত্যাদি জোড় সারিগুলোকে আলাদাভাবে স্টাইল করতে দেয়।',
          explanationEn: '`tr:nth-child(even)` matches rows 2, 4, 6, and so on for clean alternating row colors.',
          options: [
            { textBn: 'tr:nth-child(even)', textEn: 'tr:nth-child(even)', isCorrect: true },
            { textBn: 'tr:every-two', textEn: 'tr:every-two', isCorrect: false },
            { textBn: 'table:zebra', textEn: 'table:zebra', isCorrect: false },
            { textBn: 'td:odd-row', textEn: 'td:odd-row', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি রেসপনসিভ ওভারফ্লো-সেফ লিডারবোর্ড টেবিল তৈরি করো যেখানে `.scroll-wrap` (`overflow-x: auto;`), `border-collapse: collapse;`, হেডার থিম ও রো হোভার হাইলাইট থাকবে।',
      briefEn:
        'Style a responsive leaderboard table inside an `overflow-x: auto` wrapper with collapsed borders, crisp padding, and row hover highlights.',
      tasksBn: [
        '`.scroll-wrap`-এ `overflow-x: auto;` সেট করো।',
        '`table`-এ `width: 100%; border-collapse: collapse;` দাও।',
        '`th, td`-এ `padding: 10px 14px;` এবং `tbody tr:hover`-এ হালকা হাইলাইট ব্যাকগ্রাউন্ড যোগ করো।',
      ],
      tasksEn: [
        'Add `overflow-x: auto;` to `.scroll-wrap`.',
        'Set `width: 100%; border-collapse: collapse;` on `table`.',
        'Give `th, td` generous padding and add `tbody tr:hover` feedback.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; color: #f8fafc; }
      /* .scroll-wrap ও table স্টাইল লেখো */
    </style>
  </head>
  <body>
    <div class="scroll-wrap">
      <table>
        <thead>
          <tr><th>র‍্যাংক</th><th>শিক্ষার্থী</th><th>চ্যালেঞ্জ</th></tr>
        </thead>
        <tbody>
          <tr><td>#1</td><td>তানভীর</td><td>২০/২০</td></tr>
          <tr><td>#2</td><td>সাদিয়া</td><td>১৯/২০</td></tr>
          <tr><td>#3</td><td>মাহিন</td><td>১৮/২০</td></tr>
        </tbody>
      </table>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; color: #f8fafc; }
      .scroll-wrap {
        overflow-x: auto;
        border-radius: 10px;
        border: 1px solid #334155;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        background: #1e293b;
      }
      th, td {
        padding: 10px 14px;
        text-align: left;
        border-bottom: 1px solid #334155;
      }
      th {
        background: #065f46;
        color: #ecfdf5;
      }
      tbody tr:nth-child(even) {
        background: #172033;
      }
      tbody tr:hover {
        background: #273549;
      }
    </style>
  </head>
  <body>
    <div class="scroll-wrap">
      <table>
        <thead>
          <tr><th>র‍্যাংক</th><th>শিক্ষার্থী</th><th>চ্যালেঞ্জ</th></tr>
        </thead>
        <tbody>
          <tr><td>#1</td><td>তানভীর</td><td>২০/২০</td></tr>
          <tr><td>#2</td><td>সাদিয়া</td><td>১৯/২০</td></tr>
          <tr><td>#3</td><td>মাহিন</td><td>১৮/২০</td></tr>
        </tbody>
      </table>
    </div>
  </body>
</html>`,
      hintBn: '`.scroll-wrap`-এ `border-radius: 10px; overflow-x: auto;` দিলে টেবিলের চারপাশ গোলাকার ও মোবাইল-সেফ থাকবে।',
      hintEn: 'Putting `border-radius: 10px` and `overflow-x: auto` on `.scroll-wrap` gives clean rounded corners even with wide columns.',
    },
  },
}
