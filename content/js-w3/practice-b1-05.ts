import type { JsPracticeDef } from './types'

/**
 * Tailored Exercises & Code Challenges for JavaScript Batches 1–5.
 * Each key matches a chapter slug in /content/js-w3/batch-*.ts.
 */
export const JS_PRACTICE_B1_05: Record<string, JsPracticeDef> = {
  introduction: {
    shortTitleBn: 'পরিচিতি (Introduction)',
    shortTitleEn: 'Introduction',
    exercise: {
      promptBn:
        'নিচের বাটনে ক্লিক করলে `#greet` হেডিংটির লেখা বদলে `"স্বাগতম DevSchool!"` এবং রঙ `#4ade80` করে দাও।',
      promptEn:
        'Make clicking the button change `#greet` text to `"Welcome to DevSchool!"` and its color to `#4ade80`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <h3 id="greet">হ্যালো শিক্ষার্থী!</h3>
    <button id="btn" type="button">বদলে দাও</button>

    <script>
      const greet = document.getElementById('greet');
      document.getElementById('btn').addEventListener('click', () => {
        // এখানে textContent ও style.color বদলাও
      });
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <h3 id="greet">হ্যালো শিক্ষার্থী!</h3>
    <button id="btn" type="button">বদলে দাও</button>

    <script>
      const greet = document.getElementById('greet');
      document.getElementById('btn').addEventListener('click', () => {
        greet.textContent = 'স্বাগতম DevSchool!';
        greet.style.color = '#4ade80';
      });
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো HTML এলিমেন্টের রঙ JavaScript দিয়ে বদলাতে কোন কোডটি সঠিক?',
          questionEn: 'Which JS line updates an element text color inline?',
          explanationBn: 'JavaScript-এ স্টাইল প্রোপার্টি `style.color` ব্যবহার করে রঙ বদলানো হয়।',
          explanationEn: 'Use `element.style.color` to update CSS text color via JavaScript.',
          options: [
            { textBn: 'el.style.color = "#4ade80";', textEn: 'el.style.color = "#4ade80";', isCorrect: true },
            { textBn: 'el.color = "#4ade80";', textEn: 'el.color = "#4ade80";', isCorrect: false },
            { textBn: 'el.css("color") = "#4ade80";', textEn: 'el.css("color") = "#4ade80";', isCorrect: false },
            { textBn: 'el.textStyle.color = "#4ade80";', textEn: 'el.textStyle.color = "#4ade80";', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সিক্রেট বক্স টগল বানাও: বাটনে ক্লিক করলে `#secret` লেখাটি লুকাবে (`display: none`) অথবা দেখা যাবে (`display: block`), এবং বাটনের লেখাও `"লুকাও"` / `"দেখাও"` বদলে যাবে।',
      briefEn:
        'Build a toggle button that hides/shows `#secret` using `style.display` and flips the button label between `"Hide"` and `"Show"`.',
      tasksBn: [
        'একটি `isOpen = true` ভ্যারিয়েবল নাও।',
        'ক্লিক করলে `isOpen` উল্টে দাও (`isOpen = !isOpen`)।',
        '`isOpen` অনুযায়ী `#secret`-এর `style.display` এবং বাটনের `textContent` আপডেট করো।',
      ],
      tasksEn: [
        'Track visibility with `let isOpen = true;`.',
        'Flip `isOpen = !isOpen;` on each button click.',
        'Update `#secret.style.display` and the button label accordingly.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #secret { margin-top: 10px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #22c55e; }
      button { padding: 7px 14px; border: none; border-radius: 8px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <button id="toggleBtn" type="button">লুকাও</button>
    <div id="secret">সিক্রেট কোড: JS-HERO-2026</div>

    <script>
      let isOpen = true;
      const btn = document.getElementById('toggleBtn');
      const box = document.getElementById('secret');
      // ক্লিক ইভেন্ট লিসেনার যোগ করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #secret { margin-top: 10px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #22c55e; }
      button { padding: 7px 14px; border: none; border-radius: 8px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <button id="toggleBtn" type="button">লুকাও</button>
    <div id="secret">সিক্রেট কোড: JS-HERO-2026</div>

    <script>
      let isOpen = true;
      const btn = document.getElementById('toggleBtn');
      const box = document.getElementById('secret');

      btn.addEventListener('click', () => {
        isOpen = !isOpen;
        box.style.display = isOpen ? 'block' : 'none';
        btn.textContent = isOpen ? 'লুকাও' : 'দেখাও';
      });
    </script>
  </body>
</html>`,
      hintBn: 'টার্নারি অপারেটর `isOpen ? "block" : "none"` দিয়ে মাত্র এক লাইনেই show/hide কাজ হয়ে যাবে!',
      hintEn: 'A ternary (`isOpen ? "block" : "none"`) keeps the toggle handler crisp and readable.',
    },
  },

  'where-to': {
    shortTitleBn: 'কোথায় লিখবো (Where To)',
    shortTitleEn: 'Where To',
    exercise: {
      promptBn:
        'নিচের `<script>` ট্যাগটি ভুল করে `<p id="msg">` তৈরি হওয়ার আগেই `<head>`-এ পড়ে আছে—তাই বাগ হচ্ছে! স্ক্রিপ্টটি সরিয়ে `</body>`-এর ঠিক আগে নিয়ে যাও এবং **Run** চাপো।',
      promptEn:
        'The `<script>` tag runs too early in `<head>`, before `#msg` exists! Move the `<script>` right before `</body>` so it updates `#msg` cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
    <script>
      const el = document.getElementById('msg');
      el.textContent = 'স্ক্রিপ্ট সফলভাবে চলেছে!';
      el.style.color = '#4ade80';
    </script>
  </head>
  <body>
    <p id="msg">এখনো বদলায়নি (বাগ!)</p>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="msg">এখনো বদলায়নি</p>
    <script>
      const el = document.getElementById('msg');
      el.textContent = 'স্ক্রিপ্ট সফলভাবে চলেছে!';
      el.style.color = '#4ade80';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনলাইন `<script>` ট্যাগটি `</head>`-এর আগে রাখলে `document.getElementById("msg")` সাধারণত কী রিটার্ন করে?',
          questionEn: 'What does `document.getElementById("msg")` return if run inside `<head>` without `defer`?',
          explanationBn: 'তখনো `<body>`-এর `<p id="msg">` তৈরি হয়নি, তাই ব্রাউজার `null` রিটার্ন করে।',
          explanationEn: 'Because `<body>` has not been parsed yet, the DOM lookup returns `null`.',
          options: [
            { textBn: 'null', textEn: 'null', isCorrect: true },
            { textBn: 'true', textEn: 'true', isCorrect: false },
            { textBn: '"" (খালি স্ট্রিং)', textEn: '"" (empty string)', isCorrect: false },
            { textBn: '0', textEn: '0', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি পেজে দুইটি আলাদা `<script>` ব্লক সাজাও: প্রথমটিতে একটি `setThemeColor(color)` ফাংশন তৈরি থাকবে, আর দ্বিতীয়টি `</body>`-এর আগে থেকে সেটি কল করে `#card`-এর বর্ডার রঙ সবুজ (`#22c55e`) করবে।',
      briefEn:
        'Organize two `<script>` tags cleanly: define a reusable `setCardAccent(color)` helper in the first, and call it after `#card` renders in the second.',
      tasksBn: [
        'প্রথম `<script>`-এ `function setCardAccent(color)` লেখো।',
        'HTML `<div id="card">` তৈরি করো।',
        'দ্বিতীয় `<script>` থেকে `setCardAccent("#22c55e")` কল করো।',
      ],
      tasksEn: [
        'Define `setCardAccent(color)` in the first `<script>`.',
        'Place `<div id="card">` inside `<body>`.',
        'Call `setCardAccent("#22c55e")` inside a `<script>` at the end of `<body>`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #card { padding: 14px; border-radius: 10px; background: #1e293b; border: 2px solid #475569; }
    </style>
    <script>
      // এখানে setCardAccent(color) ফাংশন লেখো
    </script>
  </head>
  <body>
    <div id="card">অ্যাকসেন্ট বর্ডার টেস্ট কার্ড</div>
    <script>
      // এখানে ফাংশনটি কল করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #card { padding: 14px; border-radius: 10px; background: #1e293b; border: 2px solid #475569; }
    </style>
    <script>
      function setCardAccent(color) {
        const card = document.getElementById('card');
        card.style.borderColor = color;
        card.textContent = 'বর্ডার রঙ বদলে হয়েছে: ' + color;
      }
    </script>
  </head>
  <body>
    <div id="card">অ্যাকসেন্ট বর্ডার টেস্ট কার্ড</div>
    <script>
      setCardAccent('#22c55e');
    </script>
  </body>
</html>`,
      hintBn: 'ফাংশন সংজ্ঞায়ন `<head>`-এ থাকলেও সমস্যা নেই, কারণ সেটি রান হয় তখনই যখন `<body>`-এর নিচ থেকে কল করা হয়!',
      hintEn: 'Defining a function in `<head>` is completely safe as long as you only invoke it after the DOM elements exist.',
    },
  },

  output: {
    shortTitleBn: 'আউটপুট (Output)',
    shortTitleEn: 'Output',
    exercise: {
      promptBn:
        'দুটো সংখ্যা (`a = 14`, `b = 28`) যোগ করে `#sum`-এ `textContent` দিয়ে দেখাও এবং `console.log()`-এও প্রিন্ট করো।',
      promptEn:
        'Add `a = 14` and `b = 28`, display the result inside `#sum` using `textContent`, and log it with `console.log()`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>যোগফল: <strong id="sum">?</strong></p>
    <script>
      const a = 14;
      const b = 28;
      // এখানে যোগ করে #sum-এ দেখাও ও console.log করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>যোগফল: <strong id="sum">?</strong></p>
    <script>
      const a = 14;
      const b = 28;
      const total = a + b;
      document.getElementById('sum').textContent = total;
      console.log('Sum =', total);
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো HTML ট্যাগসহ (`<strong>৪২</strong>`) আউটপুট রেন্ডার করতে কোন প্রোপার্টি প্রয়োজন?',
          questionEn: 'Which property parses and renders HTML tags like `<strong>42</strong>` inside an element?',
          explanationBn: '`innerHTML` HTML ট্যাগগুলোকে পার্স করে রেন্ডার করে, যেখানে `textContent` সেগুলোকে সাধারণ লেখা হিসেবে দেখায়।',
          explanationEn: '`innerHTML` parses HTML markup, whereas `textContent` renders tags as literal text.',
          options: [
            { textBn: 'innerHTML', textEn: 'innerHTML', isCorrect: true },
            { textBn: 'textContent', textEn: 'textContent', isCorrect: false },
            { textBn: 'console.log', textEn: 'console.log', isCorrect: false },
            { textBn: 'plainText', textEn: 'plainText', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মিনি ইনলাইন কনসোল তৈরি করো: বাটনে ক্লিক করলে একটি করে লগ লাইন (`"ধাপ #1 সম্পন্ন"`, `"ধাপ #2 সম্পন্ন"`) `#log` বক্সে যোগ হতে থাকবে এবং একই সাথে `console.log()`-এও যাবে।',
      briefEn:
        'Build an on-page mini console box: each button click appends a new numbered log line (`"Step #1 done"`, `"Step #2 done"`) inside `#log` and calls `console.log()`.',
      tasksBn: [
        'একটি `step = 0` কাউন্টার রাখো।',
        'প্রতি ক্লিকে `step++` বাড়িয়ে একটি নতুন `<p>` তৈরি বা `textContent` লাইন যোগ করো।',
        'একই বার্তা `console.log()`-এও পাঠাও।',
      ],
      tasksEn: [
        'Track clicks with `let step = 0;`.',
        'Increment `step` and append a new line inside `#log`.',
        'Mirror each message to `console.log()`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; border: none; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #log { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; font-family: monospace; color: #4ade80; min-height: 50px; white-space: pre-line; }
    </style>
  </head>
  <body>
    <button id="addLog" type="button">লগ যোগ করো</button>
    <div id="log"></div>

    <script>
      let step = 0;
      const logBox = document.getElementById('log');
      // ক্লিক হ্যান্ডলার লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; border: none; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #log { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; font-family: monospace; color: #4ade80; min-height: 50px; white-space: pre-line; }
    </style>
  </head>
  <body>
    <button id="addLog" type="button">লগ যোগ করো</button>
    <div id="log"></div>

    <script>
      let step = 0;
      const logBox = document.getElementById('log');

      document.getElementById('addLog').addEventListener('click', () => {
        step++;
        const line = '> ধাপ #' + step + ' সম্পন্ন';
        console.log(line);
        logBox.textContent += (step > 1 ? '\\n' : '') + line;
      });
    </script>
  </body>
</html>`,
      hintBn: '`white-space: pre-line;` দেওয়া আছে—তাই `\\n` দিয়ে নতুন লাইন যোগ করলেই সুন্দরভাবে নিচে নিচে দেখাবে!',
      hintEn: 'Because `#log` sets `white-space: pre-line;`, appending `\\n` cleanly breaks each entry onto its own line.',
    },
  },

  statements: {
    shortTitleBn: 'স্টেটমেন্ট (Statements)',
    shortTitleEn: 'Statements',
    exercise: {
      promptBn:
        'নিচের `getDiscount()` ফাংশনে `return`-এর পর ভুল করে নতুন লাইন দেওয়ায় `undefined` আসছে! সেটি ঠিক করে `150` রিটার্ন করাও।',
      promptEn:
        'Fix the Automatic Semicolon Insertion bug in `getDiscount()` so it returns `150` instead of `undefined`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>ছাড়: <strong id="disc">?</strong> টাকা</p>
    <script>
      function getDiscount() {
        return
          150;
      }
      document.getElementById('disc').textContent = getDiscount();
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>ছাড়: <strong id="disc">?</strong> টাকা</p>
    <script>
      function getDiscount() {
        return 150;
      }
      document.getElementById('disc').textContent = getDiscount();
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো একটি লাইনে একাধিক JavaScript স্টেটমেন্ট লিখতে হলে মাঝখানে কী দিতে হবে?',
          questionEn: 'What separates two JavaScript statements placed on the exact same line?',
          explanationBn: 'এক লাইনে একাধিক স্টেটমেন্ট লিখতে হলে সেমিকোলন `;` দিয়ে আলাদা করা বাধ্যতামূলক।',
          explanationEn: 'A semicolon (`;`) separates multiple statements written on one line.',
          options: [
            { textBn: '; (সেমিকোলন)', textEn: '; (semicolon)', isCorrect: true },
            { textBn: ': (কোলন)', textEn: ': (colon)', isCorrect: false },
            { textBn: '. (ডট)', textEn: '. (period)', isCorrect: false },
            { textBn: '/ (স্ল্যাশ)', textEn: '/ (slash)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `calculateBill()` ফাংশন ব্লক লেখো যেখানে ৩টি আলাদা স্টেটমেন্টে `itemPrice`, `qty`, ও `deliveryFee` হিসাব করে মোট টাকা `#out`-এ দেখাবে।',
      briefEn:
        'Write a `calculateBill()` block with separate, semicolon-terminated statements for subtotal, delivery fee, and final total rendered inside `#out`.',
      tasksBn: [
        '`itemPrice = 250; qty = 2; deliveryFee = 60;` ডিক্লেয়ার করো।',
        '`subtotal = itemPrice * qty;` ও `total = subtotal + deliveryFee;` হিসাব করো।',
        '`#out`-এর `textContent`-এ মোট বিল প্রদর্শন করো।',
      ],
      tasksEn: [
        'Declare `itemPrice = 20;`, `qty = 3;`, and `deliveryFee = 5;`.',
        'Compute `subtotal = itemPrice * qty;` and `total = subtotal + deliveryFee;`.',
        'Display the final total inside `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <button id="btn" type="button">বিল দেখাও</button>
    <div id="out">অপেক্ষায়...</div>

    <script>
      function calculateBill() {
        // এখানে স্টেটমেন্টগুলো লেখো
      }
      document.getElementById('btn').addEventListener('click', calculateBill);
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #22c55e; }
    </style>
  </head>
  <body>
    <button id="btn" type="button">বিল দেখাও</button>
    <div id="out">অপেক্ষায়...</div>

    <script>
      function calculateBill() {
        const itemPrice = 250;
        const qty = 2;
        const deliveryFee = 60;
        const subtotal = itemPrice * qty;
        const total = subtotal + deliveryFee;
        document.getElementById('out').textContent = 'মোট বিল (ডেলিভারিসহ): ' + total + ' টাকা';
      }
      document.getElementById('btn').addEventListener('click', calculateBill);
    </script>
  </body>
</html>`,
      hintBn: 'প্রতিটি লাইনের শেষে `;` এবং `{ }` ব্লকের ভেতরে ২ স্পেস ইন্ডেন্টেশন রাখলে কোড পড়তে খুব আরাম লাগে।',
      hintEn: 'Keep each calculation on its own semicolon-terminated line inside `{ }` for effortless readability.',
    },
  },

  syntax: {
    shortTitleBn: 'সিনট্যাক্স (Syntax)',
    shortTitleEn: 'Syntax',
    exercise: {
      promptBn:
        'নিচের কোডে দুটি অবৈধ ভ্যারিয়েবল নাম (`1stPrice` ও `tax-amount`) রয়েছে! সেগুলোকে `firstPrice` ও `taxAmount` (camelCase)-এ ঠিক করে মোট দাম দেখাও।',
      promptEn:
        'Fix the two invalid variable names (`1stPrice` and `tax-amount`) to valid camelCase identifiers (`firstPrice` and `taxAmount`) so the script runs cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out">ভুল সিনট্যাক্স!</p>
    <script>
      const 1stPrice = 200;
      const tax-amount = 30;
      const total = 1stPrice + tax-amount;
      document.getElementById('out').textContent = 'মোট: ' + total + ' টাকা';
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out">হিসাব চলছে...</p>
    <script>
      const firstPrice = 200;
      const taxAmount = 30;
      const total = firstPrice + taxAmount;
      document.getElementById('out').textContent = 'মোট: ' + total + ' টাকা';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন নামটি JavaScript-এ lower camelCase রীতির সঠিক উদাহরণ?',
          questionEn: 'Which identifier correctly follows JavaScript lower camelCase naming?',
          explanationBn: 'lower camelCase-এ প্রথম শব্দ ছোট হাতের এবং পরের প্রতিটি শব্দের প্রথম অক্ষর বড় হাতের হয়—যেমন `totalCartPrice`।',
          explanationEn: 'Lower camelCase starts lowercase and capitalizes each subsequent word (`totalCartPrice`).',
          options: [
            { textBn: 'totalCartPrice', textEn: 'totalCartPrice', isCorrect: true },
            { textBn: 'total-cart-price', textEn: 'total-cart-price', isCorrect: false },
            { textBn: 'TotalCartPrice', textEn: 'TotalCartPrice', isCorrect: false },
            { textBn: '2totalCart', textEn: '2totalCart', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট্ট স্টোর রসিদ বানাও যেখানে ৩টি পরিষ্কার `camelCase` ভ্যারিয়েবল (`itemName`, `unitPrice`, `itemQty`) এবং একটি এক্সপ্রেশন (`unitPrice * itemQty`) ব্যবহার করে রসিদ `#receipt`-এ দেখাবে।',
      briefEn:
        'Build a mini receipt using three clean camelCase variables (`itemName`, `unitPrice`, `itemQty`) and compute the line total inside `#receipt`.',
      tasksBn: [
        '`itemName`, `unitPrice`, ও `itemQty` ডিক্লেয়ার করো।',
        '`lineTotal = unitPrice * itemQty` এক্সপ্রেশন হিসাব করো।',
        'সুন্দর করে `#receipt`-এ দেখাও।',
      ],
      tasksEn: [
        'Declare `itemName`, `unitPrice`, and `itemQty`.',
        'Compute `const lineTotal = unitPrice * itemQty;`.',
        'Render the formatted receipt string inside `#receipt`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #receipt { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="receipt">রসিদ লোড হয়নি...</div>
    <script>
      // এখানে camelCase ভ্যারিয়েবল ও এক্সপ্রেশন লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #receipt { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; }
    </style>
  </head>
  <body>
    <div id="receipt"></div>
    <script>
      const itemName = 'নোটবুক';
      const unitPrice = 85;
      const itemQty = 4;
      const lineTotal = unitPrice * itemQty;
      document.getElementById('receipt').textContent =
        itemName + ' × ' + itemQty + ' = ' + lineTotal + ' টাকা';
    </script>
  </body>
</html>`,
      hintBn: 'হাইফেন বা শুরুতে সংখ্যা কখনোই ব্যবহার কোরো না—সবসময় পরিষ্কার camelCase বেছে নাও।',
      hintEn: 'Avoid hyphens and leading digits; stick with descriptive camelCase names.',
    },
  },

  comments: {
    shortTitleBn: 'কমেন্ট (Comments)',
    shortTitleEn: 'Comments',
    exercise: {
      promptBn:
        'নিচের কোডে ভুল করে ডিসকাউন্ট লাইনটি কমেন্ট (`//`) করে রাখা হয়েছে! সেটি আনকমেন্ট করে এবং অপ্রয়োজনীয় বাগ লাইনটি (`price = 0;`) কমেন্ট করে ঠিক দাম দেখাও।',
      promptEn:
        'Uncomment the discount line and comment out the buggy `price = 0;` line so `#final` displays the correct discounted total (`450`).',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>চূড়ান্ত দাম: <strong id="final">?</strong> টাকা</p>
    <script>
      let price = 500;
      price = 0; // বাগ! এই লাইনটি কমেন্ট করে দাও
      // price = price - 50; // এই লাইনটি চালু করো
      document.getElementById('final').textContent = price;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>চূড়ান্ত দাম: <strong id="final">?</strong> টাকা</p>
    <script>
      let price = 500;
      // price = 0; // বাগ বন্ধ করা হলো
      price = price - 50; // ফ্ল্যাট ৫০ টাকা ছাড়
      document.getElementById('final').textContent = price;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একাধিক লাইন একসাথে কমেন্ট করে রাখতে কোন জোড়া চিহ্ন ব্যবহার হয়?',
          questionEn: 'Which delimiter pair wraps a multi-line JavaScript comment?',
          explanationBn: '`/*` দিয়ে শুরু এবং `*/` দিয়ে শেষ করে একাধিক লাইন কমেন্ট করা যায়।',
          explanationEn: 'Wrap multi-line comments between `/*` and `*/`.',
          options: [
            { textBn: '/* ... */', textEn: '/* ... */', isCorrect: true },
            { textBn: '// ... //', textEn: '// ... //', isCorrect: false },
            { textBn: '<!-- ... -->', textEn: '<!-- ... -->', isCorrect: false },
            { textBn: '""" ... """', textEn: '""" ... """', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট্ট ডেলিভারি ফি হিসাব করার স্ক্রিপ্টে উপরের হেডারে `/* ... */` দিয়ে সংক্ষিপ্ত ব্যাখ্যা এবং শর্তের পাশে `//` দিয়ে *"কেন এই নিয়ম"* নোট লেখো।',
      briefEn:
        'Document a delivery fee script with one concise `/* ... */` header note and one `//` comment explaining *why* the threshold applies.',
      tasksBn: [
        'উপরে একটি মাল্টি-লাইন `/* ... */` কমেন্ট যোগ করো।',
        'ডেলিভারি ফি লাইনের পাশে `//` দিয়ে কারণ লেখো।',
        '`#out`-এ মোট বিল দেখাও।',
      ],
      tasksEn: [
        'Add a multi-line `/* ... */` summary above the calculation.',
        'Add a single-line `//` comment explaining why the fee is applied or waived.',
        'Display the total inside `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const orderTotal = 850;
      const deliveryFee = orderTotal >= 1000 ? 0 : 60;
      document.getElementById('out').textContent = 'মোট পরিশোধ: ' + (orderTotal + deliveryFee) + ' টাকা';
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      /*
        অর্ডারের মোট বিল ও ডেলিভারি চার্জ হিসাব করে।
        ভবিষ্যতে ফ্রি-ডেলিভারি সীমা বদলাতে নিচের 1000 সংখ্যাটি পরিবর্তন করো।
      */
      const orderTotal = 850;
      // ১,০০০ টাকা বা বেশি হলে ফ্রি ডেলিভারি ক্যাম্পেইন চালু
      const deliveryFee = orderTotal >= 1000 ? 0 : 60;
      document.getElementById('out').textContent = 'মোট পরিশোধ: ' + (orderTotal + deliveryFee) + ' টাকা';
    </script>
  </body>
</html>`,
      hintBn: 'কমেন্ট সবসময় কোডের উদ্দেশ্য বা ব্যবসায়িক নিয়ম ("কেন") বোঝানোর জন্য লেখো।',
      hintEn: 'Focus comments on the business rule or reasoning behind the number, not restating the code.',
    },
  },

  variables: {
    shortTitleBn: 'ভ্যারিয়েবল (Variables)',
    shortTitleEn: 'Variables',
    exercise: {
      promptBn:
        'ভ্যারিয়েবল `name`, `city`, ও `score` তৈরি করো (`const` ও `let` দিয়ে), তারপর `score`-এর মান `10` বাড়িয়ে `#card`-এ একসাথে দেখাও।',
      promptEn:
        'Declare `name`, `city`, and `score` using `const`/`let`, increment `score` by `10`, and render all three inside `#card`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #card { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="card"></div>
    <script>
      // এখানে ভ্যারিয়েবল তৈরি করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #card { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; }
    </style>
  </head>
  <body>
    <div id="card"></div>
    <script>
      const name = 'রাফি';
      const city = 'রাজশাহী';
      let score = 40;
      score = score + 10;
      document.getElementById('card').textContent =
        name + ' (' + city + ') — স্কোর: ' + score;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো কীওয়ার্ড ছাড়া `points = 5;` লিখলে কোন সমস্যাটি হতে পারে?',
          questionEn: 'What risk comes from writing `points = 5;` without `const`, `let`, or `var`?',
          explanationBn: 'কীওয়ার্ড ছাড়া লিখলে ভ্যারিয়েবলটি দুর্ঘটনাবশত গ্লোবাল স্কোপে ছড়িয়ে পড়ে এবং strict mode-এ এরর দেয়।',
          explanationEn: 'Omitting the declaration keyword leaks a global variable or throws a `ReferenceError` in strict mode.',
          options: [
            { textBn: 'অজান্তেই গ্লোবাল ভ্যারিয়েবল তৈরি হয় বা strict mode-এ এরর দেয়', textEn: 'It leaks a global variable or errors in strict mode', isCorrect: true },
            { textBn: 'মানটি স্বয়ংক্রিয়ভাবে const হয়ে যায়', textEn: 'It automatically becomes a `const`', isCorrect: false },
            { textBn: 'ভ্যারিয়েবলটি 0 হয়ে যায়', textEn: 'It resets to `0`', isCorrect: false },
            { textBn: 'কোড দ্বিগুণ দ্রুত চলে', textEn: 'It runs twice as fast', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'দুটো ভ্যারিয়েবল `a = 10` এবং `b = 20`-এর মান অদল-বদল (Swap) করো একটি অস্থায়ী `temp` ভ্যারিয়েবল ব্যবহার করে, তারপর `#out`-এ দেখাও!',
      briefEn:
        'Swap the values of `let a = 10;` and `let b = 20;` using a third `temp` variable, then display the swapped values inside `#out`.',
      tasksBn: [
        '`let a = 10;` ও `let b = 20;` নাও।',
        '`const temp = a; a = b; b = temp;` দিয়ে মান বদল করো।',
        '`#out`-এ নতুন `a` ও `b` প্রিন্ট করো।',
      ],
      tasksEn: [
        'Start with `let a = 10;` and `let b = 20;`.',
        'Use `const temp = a;` to swap both values without losing either.',
        'Display the updated values inside `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      let a = 10;
      let b = 20;
      // এখানে temp দিয়ে swap করো
      document.getElementById('out').textContent = 'a = ' + a + ', b = ' + b;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      let a = 10;
      let b = 20;
      const temp = a;
      a = b;
      b = temp;
      document.getElementById('out').textContent = 'a = ' + a + ', b = ' + b;
    </script>
  </body>
</html>`,
      hintBn: 'দুই গ্লাসের শরবত অদল-বদল করতে যেমন তৃতীয় খালি গ্লাস লাগে, এখানে `temp` ঠিক সেই কাজটাই করছে!',
      hintEn: '`temp` holds `a` safely while `b` overwrites `a`.',
    },
  },

  let: {
    shortTitleBn: 'let কীওয়ার্ড',
    shortTitleEn: 'Let',
    exercise: {
      promptBn:
        'নিচের কোডে `var` ব্যবহার করায় বাইরের `mode`-এর মান বদলে `"dark"` হয়ে গেছে! ভেতরের ও বাইরের দুটি `var`-কেই `let` করে বাগটি ঠিক করো।',
      promptEn:
        'Because `var` leaks out of `{ }`, the outer `mode` gets overwritten to `"dark"`. Switch both declarations to `let` to isolate the block.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      var mode = 'light';
      {
        var mode = 'dark';
      }
      document.getElementById('out').textContent = 'বাইরের mode: ' + mode;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      let mode = 'light';
      {
        let mode = 'dark';
      }
      document.getElementById('out').textContent = 'বাইরের mode: ' + mode;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`let score = 10;` লাইনের ঠিক আগেই `console.log(score)` চালালে কী হবে?',
          questionEn: 'What happens if you call `console.log(score)` right before `let score = 10;`?',
          explanationBn: 'Temporal Dead Zone-এর কারণে ডিক্লেয়ারেশনের আগে `let` পড়তে গেলে `ReferenceError` ছুড়ে দেয়।',
          explanationEn: 'Accessing a `let` binding inside its Temporal Dead Zone throws a `ReferenceError`.',
          options: [
            { textBn: 'ReferenceError', textEn: 'ReferenceError', isCorrect: true },
            { textBn: 'undefined প্রিন্ট হবে', textEn: 'It logs `undefined`', isCorrect: false },
            { textBn: '10 প্রিন্ট হবে', textEn: 'It logs `10`', isCorrect: false },
            { textBn: 'null প্রিন্ট হবে', textEn: 'It logs `null`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্লাস/মাইনাস কাউন্টার তৈরি করো: `let count = 0;` থাকবে, **+১** বাটনে বাড়বে এবং **-১** বাটনে কমবে (শূন্যের নিচে যাবে না!)।',
      briefEn:
        'Build a +/- counter powered by `let count = 0;` where clicking `+` increments and clicking `-` decrements without dropping below `0`.',
      tasksBn: [
        '`let count = 0;` ডিক্লেয়ার করো।',
        '`+1` বাটনে `count++` করে `#num` আপডেট করো।',
        '`-1` বাটনে `if (count > 0) count--;` দিয়ে `#num` আপডেট করো।',
      ],
      tasksEn: [
        'Track state with `let count = 0;`.',
        'Increment `count` inside the `+1` click handler.',
        'Guard the `-1` click handler so `count` never goes negative.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
      #num { font-size: 26px; font-weight: bold; margin: 10px 0; color: #4ade80; }
    </style>
  </head>
  <body>
    <div id="num">0</div>
    <button id="minus" type="button" style="background:#334155;color:#f8fafc;">-1</button>
    <button id="plus" type="button" style="background:#22c55e;color:#052e16;">+1</button>
    <script>
      let count = 0;
      const numEl = document.getElementById('num');
      // দুটি বাটনের ক্লিক ইভেন্ট যুক্ত করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
      #num { font-size: 26px; font-weight: bold; margin: 10px 0; color: #4ade80; }
    </style>
  </head>
  <body>
    <div id="num">0</div>
    <button id="minus" type="button" style="background:#334155;color:#f8fafc;">-1</button>
    <button id="plus" type="button" style="background:#22c55e;color:#052e16;">+1</button>
    <script>
      let count = 0;
      const numEl = document.getElementById('num');

      document.getElementById('plus').addEventListener('click', () => {
        count++;
        numEl.textContent = count;
      });
      document.getElementById('minus').addEventListener('click', () => {
        if (count > 0) count--;
        numEl.textContent = count;
      });
    </script>
  </body>
</html>`,
      hintBn: 'যখন কোনো মানের পরিবর্তন দরকার (`count`), তখনই `let`; আর DOM এলিমেন্টের রেফারেন্স (`numEl`) সবসময় `const`!',
      hintEn: 'Use `let` for changing state (`count`) and `const` for fixed DOM element references (`numEl`).',
    },
  },

  const: {
    shortTitleBn: 'const কীওয়ার্ড',
    shortTitleEn: 'Const',
    exercise: {
      promptBn:
        'নিচের `const cart = ["চা"]` অ্যারেটিকে ভুল করে রি-অ্যাসাইন (`cart = ...`) করায় এরর হচ্ছে! রি-অ্যাসাইনের বদলে `cart.push("বিস্কুট")` ব্যবহার করে ঠিক করো।',
      promptEn:
        'Replace the failing reassignment `cart = [...]` with `cart.push("Biscuit")` so the `const` array updates cleanly without throwing.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out">এরর!</p>
    <script>
      const cart = ['চা'];
      cart = ['চা', 'বিস্কুট']; // এই লাইনটি TypeError দেবে!
      document.getElementById('out').textContent = cart.join(' + ');
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      const cart = ['চা'];
      cart.push('বিস্কুট');
      document.getElementById('out').textContent = cart.join(' + ');
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`const user = { name: "Ali" };` লেখার পর `user.name = "Rafi";` করলে কী ঘটবে?',
          questionEn: 'What happens if you run `user.name = "Rafi";` after `const user = { name: "Ali" };`?',
          explanationBn: '`const` শুধু অবজেক্টের রেফারেন্স লক করে—ভেতরের প্রোপার্টির মান পরিবর্তন করা সম্পূর্ণ বৈধ।',
          explanationEn: 'Mutating a property inside a `const` object is completely allowed; only reassigning `user` fails.',
          options: [
            { textBn: 'সফলভাবে user.name বদলে "Rafi" হবে', textEn: '`user.name` updates cleanly to `"Rafi"`', isCorrect: true },
            { textBn: 'TypeError ছুড়ে দেবে', textEn: 'It throws a `TypeError`', isCorrect: false },
            { textBn: 'SyntaxError ছুড়ে দেবে', textEn: 'It throws a `SyntaxError`', isCorrect: false },
            { textBn: 'user মুছে যাবে', textEn: 'It deletes `user`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `const student = { name: "তানিয়া", score: 70 };` অবজেক্ট বানাও এবং **+৫ নম্বর যোগ করো** বাটনে ক্লিক করলে `student.score` আপডেট করে `#info`-এ দেখাও।',
      briefEn:
        'Create `const student = { name: "Tania", score: 70 };` and increment `student.score` by `5` each time the button is clicked.',
      tasksBn: [
        '`const student` অবজেক্ট ডিক্লেয়ার করো।',
        'ক্লিক করলে `student.score += 5;` করো (রি-অ্যাসাইন নয়!)।',
        '`#info`-তে নাম ও নতুন স্কোর দেখাও।',
      ],
      tasksEn: [
        'Declare `const student = { name: "Tania", score: 70 };`.',
        'On button click, mutate `student.score += 5;`.',
        'Render the updated name and score inside `#info`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { margin-top: 8px; padding: 7px 14px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="info"></div>
    <button id="bonusBtn" type="button">+৫ নম্বর যোগ করো</button>
    <script>
      const student = { name: 'তানিয়া', score: 70 };
      const info = document.getElementById('info');
      // স্কোর দেখাও ও বাটন ক্লিকে ৫ যোগ করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { margin-top: 8px; padding: 7px 14px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="info"></div>
    <button id="bonusBtn" type="button">+৫ নম্বর যোগ করো</button>
    <script>
      const student = { name: 'তানিয়া', score: 70 };
      const info = document.getElementById('info');
      info.textContent = student.name + ' — স্কোর: ' + student.score;

      document.getElementById('bonusBtn').addEventListener('click', () => {
        student.score += 5;
        info.textContent = student.name + ' — স্কোর: ' + student.score;
      });
    </script>
  </body>
</html>`,
      hintBn: 'খেয়াল রাখো: `student = ...` না লিখে `student.score += 5` লিখলেই `const` কোনো অভিযোগ করবে না!',
      hintEn: 'Mutate the nested property (`student.score += 5`) instead of reassigning `student`.',
    },
  },

  operators: {
    shortTitleBn: 'অপারেটর (Operators)',
    shortTitleEn: 'Operators',
    exercise: {
      promptBn:
        'নিচের কোডে `"মোট: " + 10 + 5` ভুল করে `"মোট: 105"` দেখাচ্ছে এবং `5 == "5"` ঢিলা তুলনা করছে! ব্র্যাকেট ও কঠোর তুলনা (`===`) দিয়ে ঠিক করো।',
      promptEn:
        'Fix `"Total: " + 10 + 5` so it displays `15` and switch `==` to strict `===` so `5 === "5"` reports `false`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const sumText = 'মোট: ' + 10 + 5; // ঠিক করে 15 বানাও
      const isSame = 5 == '5'; // === ব্যবহার করো
      document.getElementById('out').innerHTML = sumText + '<br>5 ও "5" কি একই? ' + isSame;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const sumText = 'মোট: ' + (10 + 5);
      const isSame = 5 === '5';
      document.getElementById('out').innerHTML = sumText + '<br>5 ও "5" কি একই? ' + isSame;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন লজিক্যাল অপারেটরটি দুটো শর্তই সত্য (`true`) হলে তবেই `true` রিটার্ন করে?',
          questionEn: 'Which logical operator returns `true` only when BOTH conditions are true?',
          explanationBn: 'লজিক্যাল AND (`&&`) তখনই `true` দেয় যখন বাম ও ডান উভয় পাশের শর্তই সত্য হয়।',
          explanationEn: 'Logical AND (`&&`) returns `true` only if both operands evaluate to truthy.',
          options: [
            { textBn: '&&', textEn: '&&', isCorrect: true },
            { textBn: '||', textEn: '||', isCorrect: false },
            { textBn: '!', textEn: '!', isCorrect: false },
            { textBn: '===', textEn: '===', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মুভি টিকিট যাচাইকারী বানাও: বয়স `>= 18` এবং (`&&`) পাস থাকলে তবেই `"প্রবেশের অনুমতি আছে"`, নইলে `"অনুমতি নেই"` দেখাও।',
      briefEn:
        'Build an entry checker: allow access only when `age >= 18 && hasPass === true`.',
      tasksBn: [
        '`age` ও `hasPass` চেকবক্সের মান পড়ো।',
        '`&&` দিয়ে দুটি শর্ত একসাথে যাচাই করো।',
        '`#msg`-এ সবুজ বা লাল রঙসহ ফলাফল দেখাও।',
      ],
      tasksEn: [
        'Read the numeric `age` input and `hasPass` checkbox.',
        'Combine both checks with `&&`.',
        'Render the verdict inside `#msg`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input[type="number"] { width: 70px; padding: 5px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #msg { margin-top: 10px; font-weight: bold; }
    </style>
  </head>
  <body>
    বয়স: <input id="age" type="number" value="19">
    <label style="margin:0 8px;"><input id="pass" type="checkbox" checked> পাস আছে</label>
    <button id="check" type="button">যাচাই</button>
    <div id="msg"></div>
    <script>
      document.getElementById('check').addEventListener('click', () => {
        // এখানে && দিয়ে শর্ত চেক করো
      });
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input[type="number"] { width: 70px; padding: 5px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #msg { margin-top: 10px; font-weight: bold; }
    </style>
  </head>
  <body>
    বয়স: <input id="age" type="number" value="19">
    <label style="margin:0 8px;"><input id="pass" type="checkbox" checked> পাস আছে</label>
    <button id="check" type="button">যাচাই</button>
    <div id="msg"></div>
    <script>
      document.getElementById('check').addEventListener('click', () => {
        const age = Number(document.getElementById('age').value);
        const hasPass = document.getElementById('pass').checked;
        const msg = document.getElementById('msg');
        if (age >= 18 && hasPass) {
          msg.textContent = 'প্রবেশের অনুমতি আছে!';
          msg.style.color = '#4ade80';
        } else {
          msg.textContent = 'অনুমতি নেই।';
          msg.style.color = '#f87171';
        }
      });
    </script>
  </body>
</html>`,
      hintBn: 'চেকবক্সের বুলিয়ান মান সরাসরি `.checked` প্রোপার্টি থেকেই পাওয়া যায়।',
      hintEn: 'A checkbox returns a true boolean directly from `.checked`.',
    },
  },

  arithmetic: {
    shortTitleBn: 'অ্যারিথমেটিক (Arithmetic)',
    shortTitleEn: 'Arithmetic',
    exercise: {
      promptBn:
        'একটি বৃত্তের ব্যাসার্ধ `r = 7` দেওয়া আছে। `const area = Math.PI * (r ** 2);` ব্যবহার করে ক্ষেত্রফল দুই দশমিক পর্যন্ত `#out`-এ দেখাও।',
      promptEn:
        'Given radius `r = 7`, compute the circle area using `**` (`Math.PI * (r ** 2)`) and display it rounded to 2 decimal places.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      const r = 7;
      // ** অপারেটর দিয়ে ক্ষেত্রফল বের করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      const r = 7;
      const area = Math.PI * (r ** 2);
      document.getElementById('out').textContent = 'ক্ষেত্রফল: ' + area.toFixed(2);
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি সংখ্যা `n` জোড় (Even) কি না তা চেক করার সঠিক শর্ত কোনটি?',
          questionEn: 'Which condition checks whether integer `n` is even?',
          explanationBn: 'কোনো সংখ্যাকে ২ দিয়ে ভাগ করে ভাগশেষ `0` হলে (`n % 2 === 0`) সেটি জোড় সংখ্যা।',
          explanationEn: 'An integer is even when dividing by 2 leaves remainder `0` (`n % 2 === 0`).',
          options: [
            { textBn: 'n % 2 === 0', textEn: 'n % 2 === 0', isCorrect: true },
            { textBn: 'n / 2 === 0', textEn: 'n / 2 === 0', isCorrect: false },
            { textBn: 'n ** 2 === 0', textEn: 'n ** 2 === 0', isCorrect: false },
            { textBn: 'n % 2 === 2', textEn: 'n % 2 === 2', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **মিনিট → ঘণ্টা ও মিনিট** কনভার্টার বানাও: যেমন `135` মিনিট দিলে দেখাবে `"২ ঘণ্টা ১৫ মিনিট"` (`Math.floor(m / 60)` এবং `m % 60`)।',
      briefEn:
        'Build a minutes-to-hours converter where `135` minutes prints `"2 hr 15 min"` using division and `%`.',
      tasksBn: [
        '`totalMinutes` ইনপুট পড়ো।',
        '`hours = Math.floor(totalMinutes / 60)` বের করো।',
        '`mins = totalMinutes % 60` বের করে `#out`-এ দেখাও।',
      ],
      tasksEn: [
        'Read `totalMinutes` from the input.',
        'Compute `Math.floor(totalMinutes / 60)` for hours.',
        'Compute `totalMinutes % 60` for leftover minutes.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 85px; padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; font-weight: bold; color: #4ade80; }
    </style>
  </head>
  <body>
    মিনিট: <input id="mins" type="number" value="135">
    <button id="conv" type="button">রূপান্তর</button>
    <div id="out"></div>
    <script>
      document.getElementById('conv').addEventListener('click', () => {
        // এখানে ঘণ্টা ও অবশিষ্ট মিনিট হিসাব করো
      });
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 85px; padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; font-weight: bold; color: #4ade80; }
    </style>
  </head>
  <body>
    মিনিট: <input id="mins" type="number" value="135">
    <button id="conv" type="button">রূপান্তর</button>
    <div id="out"></div>
    <script>
      document.getElementById('conv').addEventListener('click', () => {
        const total = Number(document.getElementById('mins').value);
        const hours = Math.floor(total / 60);
        const rem = total % 60;
        document.getElementById('out').textContent = hours + ' ঘণ্টা ' + rem + ' মিনিট';
      });
    </script>
  </body>
</html>`,
      hintBn: 'পূর্ণ ঘণ্টা পেতে `Math.floor(total / 60)` এবং বাড়তি মিনিটের জন্য `total % 60` ব্যবহার করো।',
      hintEn: 'Pair `Math.floor(total / 60)` with `total % 60` for clean clock splitting.',
    },
  },

  assignment: {
    shortTitleBn: 'অ্যাসাইনমেন্ট (Assignment)',
    shortTitleEn: 'Assignment',
    exercise: {
      promptBn:
        'একটি `wallet = 500` ভ্যারিয়েবল নিয়ে পরপর `wallet -= 120`, `wallet += 50`, এবং `wallet *= 2` চালাও এবং শেষ ব্যালেন্স `#out`-এ দেখাও।',
      promptEn:
        'Start with `wallet = 500`, apply `-= 120`, `+= 50`, and `*= 2`, then display the final balance (`860`).',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      let wallet = 500;
      // -=, +=, *= প্রয়োগ করো
      document.getElementById('out').textContent = 'ব্যালেন্স: ' + wallet + ' টাকা';
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      let wallet = 500;
      wallet -= 120;
      wallet += 50;
      wallet *= 2;
      document.getElementById('out').textContent = 'ব্যালেন্স: ' + wallet + ' টাকা';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`let count = 0; count ||= 10;` এবং `let num = 0; num ??= 10;`—দুটির ফলাফল কী হবে?',
          questionEn: 'What are `count` and `num` after `let count = 0; count ||= 10;` and `let num = 0; num ??= 10;`?',
          explanationBn: '`||=` সব falsy মান (`0` সহ) বদলে দেয় তাই `10`, আর `??=` শুধু `null`/`undefined` বদলায় তাই `0` থেকে যায়।',
          explanationEn: '`||=` treats `0` as falsy and sets `10`, whereas `??=` preserves `0`.',
          options: [
            { textBn: 'count = 10 এবং num = 0', textEn: '`count = 10` and `num = 0`', isCorrect: true },
            { textBn: 'দুটোই 10', textEn: 'Both `10`', isCorrect: false },
            { textBn: 'দুটোই 0', textEn: 'Both `0`', isCorrect: false },
            { textBn: 'count = 0 এবং num = 10', textEn: '`count = 0` and `num = 10`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সেভিংস জারে দুটি বাটন বানাও: **+১০০ টাকা** এবং **দ্বিগুণ করো (`*= 2`)**, আর শূন্য করার জন্য **রিসেট** বাটন যোগ করো।',
      briefEn:
        'Build a savings jar widget with **+$100** (`+=`), **Double** (`*= 2`), and **Reset** (`= 0`) buttons.',
      tasksBn: [
        '`let saved = 0;` রাখো।',
        'তিনটি বাটনে `+=`, `*=`, ও `=` অপারেটর ব্যবহার করো।',
        'প্রতিটি ক্লিকে `#bal` আপডেট করো।',
      ],
      tasksEn: [
        'Track balance with `let saved = 0;`.',
        'Wire `+= 100`, `*= 2`, and `= 0` across the three buttons.',
        'Keep `#bal` updated after every click.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #bal { font-size: 24px; font-weight: bold; color: #4ade80; margin-bottom: 10px; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="bal">0 টাকা</div>
    <button id="add" type="button" style="background:#22c55e;color:#052e16;">+100</button>
    <button id="dbl" type="button" style="background:#38bdf8;color:#082f49;">×2</button>
    <button id="rst" type="button" style="background:#475569;color:#f8fafc;">রিসেট</button>
    <script>
      let saved = 0;
      const bal = document.getElementById('bal');
      // তিনটি বাটনের লজিক লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #bal { font-size: 24px; font-weight: bold; color: #4ade80; margin-bottom: 10px; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="bal">0 টাকা</div>
    <button id="add" type="button" style="background:#22c55e;color:#052e16;">+100</button>
    <button id="dbl" type="button" style="background:#38bdf8;color:#082f49;">×2</button>
    <button id="rst" type="button" style="background:#475569;color:#f8fafc;">রিসেট</button>
    <script>
      let saved = 0;
      const bal = document.getElementById('bal');
      const show = () => { bal.textContent = saved + ' টাকা'; };

      document.getElementById('add').addEventListener('click', () => { saved += 100; show(); });
      document.getElementById('dbl').addEventListener('click', () => { saved *= 2; show(); });
      document.getElementById('rst').addEventListener('click', () => { saved = 0; show(); });
    </script>
  </body>
</html>`,
      hintBn: 'একটি ছোট্ট `show()` ফাংশন রাখলে তিনটি বাটনেই একই DOM আপডেট লাইন বারবার লিখতে হয় না!',
      hintEn: 'A tiny shared `show()` helper keeps all three handlers crisp and consistent.',
    },
  },

  'data-types': {
    shortTitleBn: 'ডেটা টাইপ (Data Types)',
    shortTitleEn: 'Data Types',
    exercise: {
      promptBn:
        'একটি `detectType(val)` ফাংশন লেখো যা `null`-এর জন্য `"null"`, অ্যারের জন্য `"array"`, এবং বাকি সবকিছুর জন্য `typeof val` রিটার্ন করবে!',
      promptEn:
        'Write `detectType(val)` so it accurately returns `"null"` for `null`, `"array"` for arrays, and `typeof val` for everything else.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      function detectType(val) {
        // null ও Array.isArray চেক করো
        return typeof val;
      }
      document.getElementById('out').innerHTML =
        'null → ' + detectType(null) + '<br>' +
        '[1,2] → ' + detectType([1, 2]) + '<br>' +
        '42 → ' + detectType(42);
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      function detectType(val) {
        if (val === null) return 'null';
        if (Array.isArray(val)) return 'array';
        return typeof val;
      }
      document.getElementById('out').innerHTML =
        'null → ' + detectType(null) + '<br>' +
        '[1,2] → ' + detectType([1, 2]) + '<br>' +
        '42 → ' + detectType(42);
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'JavaScript-এ `typeof 3.14` এবং `typeof 100` এর ফলাফল কী হবে?',
          questionEn: 'What do `typeof 3.14` and `typeof 100` evaluate to?',
          explanationBn: 'JavaScript-এ পূর্ণসংখ্যা ও দশমিক উভয়ই একই `number` ডেটা টাইপ।',
          explanationEn: 'JavaScript uses one unified `number` type for both integers and decimals.',
          options: [
            { textBn: 'দুটোই "number"', textEn: 'Both `"number"`', isCorrect: true },
            { textBn: '"float" এবং "int"', textEn: '`"float"` and `"int"`', isCorrect: false },
            { textBn: '"decimal" এবং "integer"', textEn: '`"decimal"` and `"integer"`', isCorrect: false },
            { textBn: '"object" এবং "number"', textEn: '`"object"` and `"number"`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট্ট **ইনপুট কনভার্টার** বানাও: টেক্সট ইনপুট থেকে মান নিলে সেটি সবসময় `"string"` হিসেবে আসে—সেটিকে `Number()` দিয়ে সংখ্যায় বদলে আগে ও পরের `typeof` পাশাপাশি দেখাও!',
      briefEn:
        'Show how `<input>` values always arrive as `"string"` and convert them with `Number()`, displaying `typeof` before and after.',
      tasksBn: [
        '`input.value` থেকে কাঁচা মান ও তার `typeof` দেখাও।',
        '`Number(raw)` করে রূপান্তরিত মান ও `typeof` দেখাও।',
        '`Number.isNaN(num)` হলে সতর্কবার্তা দেখাও।',
      ],
      tasksEn: [
        'Read `raw = input.value` and inspect `typeof raw`.',
        'Convert with `num = Number(raw)` and inspect `typeof num`.',
        'Check `Number.isNaN(num)` for invalid numeric text.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; width: 100px; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; }
    </style>
  </head>
  <body>
    <input id="inp" type="text" value="250">
    <button id="go" type="button">পরীক্ষা</button>
    <div id="out"></div>
    <script>
      document.getElementById('go').addEventListener('click', () => {
        // এখানে raw ও Number(raw)-এর typeof তুলনা করো
      });
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; width: 100px; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; }
    </style>
  </head>
  <body>
    <input id="inp" type="text" value="250">
    <button id="go" type="button">পরীক্ষা</button>
    <div id="out"></div>
    <script>
      document.getElementById('go').addEventListener('click', () => {
        const raw = document.getElementById('inp').value;
        const num = Number(raw);
        const note = Number.isNaN(num) ? ' (বৈধ সংখ্যা নয়!)' : '';
        document.getElementById('out').innerHTML =
          'আগে: ' + raw + ' (<strong>' + typeof raw + '</strong>)<br>' +
          'পরে: ' + num + ' (<strong>' + typeof num + '</strong>)' + note;
      });
    </script>
  </body>
</html>`,
      hintBn: 'ফর্মের `<input>` থেকে প্রাপ্ত মান সবসময় `"string"`—যোগ করার আগে `Number()` না করলে `"10" + "5"` হয়ে যায় `"105"`!',
      hintEn: 'DOM inputs always yield strings; wrapping with `Number()` prevents accidental concatenation.',
    },
  },

  functions: {
    shortTitleBn: 'ফাংশন (Functions)',
    shortTitleEn: 'Functions',
    exercise: {
      promptBn:
        'একটি `celsiusToFahrenheit(c)` ফাংশন লেখো (`(c * 9/5) + 32`), তারপর `0`, `25`, ও `100` ডিগ্রির ফলাফল `#out`-এ দেখাও।',
      promptEn:
        'Write `celsiusToFahrenheit(c)` using `(c * 9/5) + 32` and render the results for `0`, `25`, and `100` °C.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      function celsiusToFahrenheit(c) {
        // সূত্রটি লিখে return করো
      }
      document.getElementById('out').innerHTML =
        '0°C = ' + celsiusToFahrenheit(0) + '°F<br>' +
        '25°C = ' + celsiusToFahrenheit(25) + '°F<br>' +
        '100°C = ' + celsiusToFahrenheit(100) + '°F';
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      function celsiusToFahrenheit(c) {
        return (c * 9) / 5 + 32;
      }
      document.getElementById('out').innerHTML =
        '0°C = ' + celsiusToFahrenheit(0) + '°F<br>' +
        '25°C = ' + celsiusToFahrenheit(25) + '°F<br>' +
        '100°C = ' + celsiusToFahrenheit(100) + '°F';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`btn.addEventListener("click", handleClick)`-এ `handleClick`-এর পর `()` না দেওয়ার কারণ কী?',
          questionEn: 'Why do we pass `handleClick` instead of `handleClick()` to `addEventListener`?',
          explanationBn: 'বন্ধনী `()` দিলে ফাংশনটি ক্লিকের জন্য অপেক্ষা না করে সাথে সাথেই চলে যাবে। শুধু নাম দিলে ক্লিক ইভেন্টের সময় ব্রাউজার সেটি চালাবে।',
          explanationEn: 'Adding `()` executes the function immediately on load; passing the reference lets the browser invoke it on click.',
          options: [
            { textBn: 'যাতে পেজ লোডের সময় নয়, শুধু ক্লিক করলে রান হয়', textEn: 'So it executes on click instead of immediately on page load', isCorrect: true },
            { textBn: 'JavaScript-এ কখনোই () ব্যবহার হয় না', textEn: 'Parentheses are forbidden in JS events', isCorrect: false },
            { textBn: 'কোড দ্রুত ডাউনলোড হয়', textEn: 'It compresses the HTML file', isCorrect: false },
            { textBn: 'ব্রাউজার স্বয়ংক্রিয়ভাবে ফাংশন মুছে দেয়', textEn: 'It deletes the function after loading', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `formatBDT(amount, label = "টাকা")` ফাংশন লেখো যা যেকোনো সংখ্যাকে কমা-ফরম্যাট করে (যেমন `15000 → "15,000 টাকা"`) ফিরিয়ে দেয়।',
      briefEn:
        'Write a `formatCurrency(amount, symbol = "$")` helper that formats numbers cleanly with `toLocaleString()`.',
      tasksBn: [
        'ডিফল্ট প্যারামিটার `label = "টাকা"` রাখো।',
        '`amount.toLocaleString()` ব্যবহার করে কমা যুক্ত করো।',
        'তিনটি আলাদা দাম `#out`-এ রেন্ডার করো।',
      ],
      tasksEn: [
        'Provide a default second parameter (`label = "BDT"` or `"$"`).',
        'Format numbers using `amount.toLocaleString()`.',
        'Display three formatted prices inside `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      function formatBDT(amount, label = 'টাকা') {
        // এখানে ফরম্যাট করে return করো
      }
      document.getElementById('out').innerHTML =
        formatBDT(1500) + '<br>' + formatBDT(42500) + '<br>' + formatBDT(99, 'USD');
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      function formatBDT(amount, label = 'টাকা') {
        return amount.toLocaleString('en-US') + ' ' + label;
      }
      document.getElementById('out').innerHTML =
        formatBDT(1500) + '<br>' + formatBDT(42500) + '<br>' + formatBDT(99, 'USD');
    </script>
  </body>
</html>`,
      hintBn: 'দ্বিতীয় প্যারামিটার না পাঠালে ডিফল্ট `"টাকা"` বসবে, আর পাঠালে (`"USD"`) সেটিই দেখাবে!',
      hintEn: 'Default parameters gracefully fall back when callers omit the optional label.',
    },
  },

  objects: {
    shortTitleBn: 'অবজেক্ট (Objects)',
    shortTitleEn: 'Objects',
    exercise: {
      promptBn:
        'একটি `book` অবজেক্ট বানাও যাতে `title`, `author`, ও `pages` প্রোপার্টি থাকবে এবং একটি `info()` মেথড `this` ব্যবহার করে পুরো বিবরণ ফিরিয়ে দেবে।',
      promptEn:
        'Create a `book` object with `title`, `author`, `pages`, and an `info()` method using `this` to return a summary string.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const book = {
        title: 'JS হাতেখড়ি',
        author: 'সাব্বির',
        pages: 210,
        // এখানে info() মেথড লেখো (অ্যারো ফাংশন নয়!)
      };
      document.getElementById('out').textContent = book.info();
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const book = {
        title: 'JS হাতেখড়ি',
        author: 'সাব্বির',
        pages: 210,
        info() {
          return this.title + ' — লেখক: ' + this.author + ' (' + this.pages + ' পৃষ্ঠা)';
        },
      };
      document.getElementById('out').textContent = book.info();
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'যদি `user.address` না থাকে, তবে ক্র্যাশ না করে নিরাপদে `city` পড়ার উপায় কোনটি?',
          questionEn: 'How do you safely read `city` without crashing when `user.address` might be missing?',
          explanationBn: 'Optional chaining (`?.`) ব্যবহার করলে `address` যদি `null` বা `undefined` হয় তবে এরর না দিয়ে `undefined` ফেরত দেয়।',
          explanationEn: 'Optional chaining (`?.`) short-circuits cleanly and returns `undefined` instead of throwing a `TypeError`.',
          options: [
            { textBn: 'user.address?.city', textEn: 'user.address?.city', isCorrect: true },
            { textBn: 'user.address.city!', textEn: 'user.address.city!', isCorrect: false },
            { textBn: 'user.address->city', textEn: 'user.address->city', isCorrect: false },
            { textBn: 'user[address].city', textEn: 'user[address].city', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `wallet` অবজেক্ট বানাও (`owner`, `balance`, `deposit(amount)`, `withdraw(amount)`) এবং দুটি বাটনে ক্লিক করে ডিপোজিট ও উত্তোলন পরীক্ষা করো!',
      briefEn:
        'Build a `wallet` object with `balance`, `deposit(amount)`, and `withdraw(amount)` methods wired to two live buttons.',
      tasksBn: [
        '`wallet` অবজেক্টে `balance: 500` রাখো।',
        '`deposit(n)` মেথডে `this.balance += n;` করো।',
        '`withdraw(n)` মেথডে ব্যালেন্স যথেষ্ট হলে বিয়োগ করো।',
      ],
      tasksEn: [
        'Start `wallet.balance` at `500`.',
        'Add `deposit(amount)` using `this.balance += amount;`.',
        'Guard `withdraw(amount)` so balance never goes negative.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #bal { font-size: 22px; font-weight: bold; color: #4ade80; margin-bottom: 10px; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="bal"></div>
    <button id="dep" type="button" style="background:#22c55e;color:#052e16;">+200 জমা</button>
    <button id="wd" type="button" style="background:#ef4444;color:#fff;">-150 তুলুন</button>
    <script>
      const wallet = {
        balance: 500,
        // deposit ও withdraw মেথড লেখো
      };
      const bal = document.getElementById('bal');
      const render = () => { bal.textContent = 'ব্যালেন্স: ' + wallet.balance + ' টাকা'; };
      render();
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #bal { font-size: 22px; font-weight: bold; color: #4ade80; margin-bottom: 10px; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="bal"></div>
    <button id="dep" type="button" style="background:#22c55e;color:#052e16;">+200 জমা</button>
    <button id="wd" type="button" style="background:#ef4444;color:#fff;">-150 তুলুন</button>
    <script>
      const wallet = {
        balance: 500,
        deposit(amount) { this.balance += amount; },
        withdraw(amount) {
          if (this.balance >= amount) this.balance -= amount;
        },
      };
      const bal = document.getElementById('bal');
      const render = () => { bal.textContent = 'ব্যালেন্স: ' + wallet.balance + ' টাকা'; };
      render();
      document.getElementById('dep').addEventListener('click', () => { wallet.deposit(200); render(); });
      document.getElementById('wd').addEventListener('click', () => { wallet.withdraw(150); render(); });
    </script>
  </body>
</html>`,
      hintBn: 'মেথড শর্টহ্যান্ড `deposit(amount) { ... }` লিখলেই `this` সঠিকভাবে `wallet` অবজেক্টকে বোঝাবে।',
      hintEn: 'Method shorthand binds `this` to `wallet` whenever called as `wallet.deposit(...)`.',
    },
  },

  events: {
    shortTitleBn: 'ইভেন্ট (Events)',
    shortTitleEn: 'Events',
    exercise: {
      promptBn:
        'একটি `<select>` ড্রপডাউনে `change` ইভেন্ট লাগিয়ে নির্বাচিত রঙটি `#box`-এর ব্যাকগ্রাউন্ড হিসেবে সেট করো!',
      promptEn:
        'Attach a `change` listener to `#colorPick` so choosing a color updates `#box` background immediately.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #box { margin-top: 10px; width: 140px; height: 70px; border-radius: 10px; background: #1e293b; border: 1px solid #475569; }
    </style>
  </head>
  <body>
    <select id="colorPick">
      <option value="#1e293b">ডিফল্ট</option>
      <option value="#16a34a">সবুজ</option>
      <option value="#0284c7">নীল</option>
      <option value="#d97706">কমলা</option>
    </select>
    <div id="box"></div>
    <script>
      const pick = document.getElementById('colorPick');
      const box = document.getElementById('box');
      // change ইভেন্ট যুক্ত করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #box { margin-top: 10px; width: 140px; height: 70px; border-radius: 10px; background: #1e293b; border: 1px solid #475569; }
    </style>
  </head>
  <body>
    <select id="colorPick">
      <option value="#1e293b">ডিফল্ট</option>
      <option value="#16a34a">সবুজ</option>
      <option value="#0284c7">নীল</option>
      <option value="#d97706">কমলা</option>
    </select>
    <div id="box"></div>
    <script>
      const pick = document.getElementById('colorPick');
      const box = document.getElementById('box');
      pick.addEventListener('change', (e) => {
        box.style.background = e.target.value;
      });
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একই বাটনে দুটি আলাদা ক্লিক ফাংশন যুক্ত করতে নিচের কোনটি সঠিক?',
          questionEn: 'Which approach lets you attach TWO separate click handlers to the same button?',
          explanationBn: '`el.onclick = fn` লিখলে আগের ফাংশনটি মুছে যায়, কিন্তু `addEventListener("click", fn)` দিয়ে যত খুশি লিসেনার যুক্ত করা যায়।',
          explanationEn: '`addEventListener` stacks multiple handlers cleanly without overwriting previous ones.',
          options: [
            { textBn: 'দুইবার addEventListener("click", ...)', textEn: 'Calling `addEventListener("click", ...)` twice', isCorrect: true },
            { textBn: 'দুইবার btn.onclick = ...', textEn: 'Assigning `btn.onclick = ...` twice', isCorrect: false },
            { textBn: 'HTML-এ দুইটি onclick লেখা', textEn: 'Writing two `onclick` attributes on the HTML tag', isCorrect: false },
            { textBn: 'JavaScript-এ সম্ভব নয়', textEn: 'Impossible in JavaScript', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **ফর্ম সাবমিট হ্যান্ডলার** বানাও: ইউজার নাম লিখে সাবমিট করলে `event.preventDefault()` দিয়ে পেজ রিলোড আটকাও এবং `#out`-এ স্বাগত বার্তা দেখাও।',
      briefEn:
        'Handle a form `submit` event with `event.preventDefault()` and show a greeting without reloading the page.',
      tasksBn: [
        '`form.addEventListener("submit", (e) => ...)` যোগ করো।',
        'প্রথমেই `e.preventDefault();` কল করো।',
        '`#name.value` পড়ে `#out`-এ বার্তা দেখাও।',
      ],
      tasksEn: [
        'Listen to `"submit"` on `#joinForm`.',
        'Call `e.preventDefault();` immediately.',
        'Display a welcome message using the trimmed input value.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; color: #4ade80; font-weight: bold; }
    </style>
  </head>
  <body>
    <form id="joinForm">
      <input id="userName" type="text" placeholder="তোমার নাম" required>
      <button type="submit">জয়েন করো</button>
    </form>
    <div id="out"></div>
    <script>
      const form = document.getElementById('joinForm');
      // submit ইভেন্ট + preventDefault লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; color: #4ade80; font-weight: bold; }
    </style>
  </head>
  <body>
    <form id="joinForm">
      <input id="userName" type="text" placeholder="তোমার নাম" required>
      <button type="submit">জয়েন করো</button>
    </form>
    <div id="out"></div>
    <script>
      const form = document.getElementById('joinForm');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('userName').value.trim();
        document.getElementById('out').textContent = 'স্বাগতম, ' + name + '!';
      });
    </script>
  </body>
</html>`,
      hintBn: '`submit` ইভেন্ট বাটনে নয়, সবসময় **`<form>`** এলিমেন্টে যুক্ত করতে হয়—তাহলে Enter চাপলেও কাজ করবে!',
      hintEn: 'Attach `submit` to the `<form>` element (not the button) so pressing Enter works too.',
    },
  },

  strings: {
    shortTitleBn: 'স্ট্রিং (Strings)',
    shortTitleEn: 'Strings',
    exercise: {
      promptBn:
        'একটি শব্দ `const title = "DevSchool";` থেকে প্রথম অক্ষর (`[0]`), শেষ অক্ষর (`.at(-1)`), এবং মোট দৈর্ঘ্য (`.length`) `#out`-এ দেখাও।',
      promptEn:
        'From `const title = "DevSchool";`, render its first character, last character (`.at(-1)`), and `.length`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const title = 'DevSchool';
      // প্রথম অক্ষর, শেষ অক্ষর ও দৈর্ঘ্য দেখাও
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const title = 'DevSchool';
      document.getElementById('out').textContent =
        'প্রথম: ' + title[0] + ' | শেষ: ' + title.at(-1) + ' | দৈর্ঘ্য: ' + title.length;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনটি একটি স্ট্রিংয়ের শেষ অক্ষর পাওয়ার সবচেয়ে সংক্ষিপ্ত আধুনিক উপায়?',
          questionEn: 'What is the cleanest modern way to grab the final character of a string `s`?',
          explanationBn: '`s.at(-1)` নেগেটিভ ইনডেক্স সমর্থন করে, তাই সরাসরি শেষ অক্ষর ফিরিয়ে দেয়।',
          explanationEn: '`s.at(-1)` supports negative indexing and directly returns the last character.',
          options: [
            { textBn: 's.at(-1)', textEn: 's.at(-1)', isCorrect: true },
            { textBn: 's[-1]', textEn: 's[-1]', isCorrect: false },
            { textBn: 's.last()', textEn: 's.last()', isCorrect: false },
            { textBn: 's[s.length]', textEn: 's[s.length]', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **পাসওয়ার্ড দৈর্ঘ্য মিটার** বানাও: পাসওয়ার্ড `< 6` হলে লাল (`"খুব ছোট"`), `6–9` হলে হলুদ (`"মাঝারি"`), আর `10+` হলে সবুজ (`"শক্তিশালী"`) দেখাবে।',
      briefEn:
        'Build a live password length meter showing Weak (`< 6`), Medium (`6–9`), or Strong (`10+`).',
      tasksBn: [
        '`input` ইভেন্টে `value.length` মাপো।',
        'দৈর্ঘ্য অনুযায়ী স্ট্যাটাস লেখা ও রঙ বদলাও।',
        'সঠিক অক্ষর সংখ্যাও দেখাও।',
      ],
      tasksEn: [
        'Track `input.value.length` inside an `input` listener.',
        'Display Weak / Medium / Strong with matching color.',
        'Include the current character count.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #status { margin-top: 8px; font-weight: bold; }
    </style>
  </head>
  <body>
    <input id="pw" type="password" placeholder="পাসওয়ার্ড লেখো...">
    <div id="status">দৈর্ঘ্য: 0</div>
    <script>
      const pw = document.getElementById('pw');
      const status = document.getElementById('status');
      // input ইভেন্ট লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #status { margin-top: 8px; font-weight: bold; }
    </style>
  </head>
  <body>
    <input id="pw" type="password" placeholder="পাসওয়ার্ড লেখো...">
    <div id="status">দৈর্ঘ্য: 0</div>
    <script>
      const pw = document.getElementById('pw');
      const status = document.getElementById('status');
      pw.addEventListener('input', () => {
        const len = pw.value.length;
        if (len < 6) {
          status.textContent = 'খুব ছোট (' + len + ')';
          status.style.color = '#f87171';
        } else if (len < 10) {
          status.textContent = 'মাঝারি (' + len + ')';
          status.style.color = '#facc15';
        } else {
          status.textContent = 'শক্তিশালী (' + len + ')';
          status.style.color = '#4ade80';
        }
      });
    </script>
  </body>
</html>`,
      hintBn: '`.length` দিয়ে যেকোনো সময় স্ট্রিংয়ের অক্ষর সংখ্যা জানা যায়—খালি থাকলে মান হয় `0`।',
      hintEn: 'Empty strings return `.length === 0`, making threshold checks straightforward.',
    },
  },

  'string-methods': {
    shortTitleBn: 'স্ট্রিং মেথড',
    shortTitleEn: 'String Methods',
    exercise: {
      promptBn:
        '`const raw = "  Learn JavaScript Fast  ";` লেখাটি থেকে বাড়তি স্পেস ছেঁটে (`.trim()`), সব ছোট হাতের (`.toLowerCase()`) করে এবং স্পেসগুলোকে হাইফেন (`-`) দিয়ে বদলে একটি URL slug (`"learn-javascript-fast"`) বানাও!',
      promptEn:
        'Convert `"  Learn JavaScript Fast  "` into the clean URL slug `"learn-javascript-fast"` using `.trim()`, `.toLowerCase()`, and `.replaceAll()`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>Slug: <strong id="slug"></strong></p>
    <script>
      const raw = '  Learn JavaScript Fast  ';
      // এখানে চেইন করে slug তৈরি করো
      document.getElementById('slug').textContent = raw;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>Slug: <strong id="slug"></strong></p>
    <script>
      const raw = '  Learn JavaScript Fast  ';
      const slug = raw.trim().toLowerCase().replaceAll(' ', '-');
      document.getElementById('slug').textContent = slug;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`"HTML,CSS,JS".split(",")` কোন ধরনের ডেটা রিটার্ন করে?',
          questionEn: 'What does `"HTML,CSS,JS".split(",")` return?',
          explanationBn: '`.split(",")` কমা ধরে স্ট্রিংটি ভেঙে ৩টি উপাদানের একটি অ্যারে `["HTML", "CSS", "JS"]` রিটার্ন করে।',
          explanationEn: '`.split(",")` divides the string on commas and returns an Array of substrings.',
          options: [
            { textBn: '["HTML", "CSS", "JS"] (অ্যারে)', textEn: '`["HTML", "CSS", "JS"]` (Array)', isCorrect: true },
            { textBn: '"HTML CSS JS" (স্ট্রিং)', textEn: '`"HTML CSS JS"` (String)', isCorrect: false },
            { textBn: '3 (সংখ্যা)', textEn: '`3` (Number)', isCorrect: false },
            { textBn: '{ HTML, CSS, JS } (অবজেক্ট)', textEn: '`{ HTML, CSS, JS }` (Object)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **লাইভ ব্লগ টাইটেল → URL Slug জেনারেটর** বানাও: টাইটেল লিখতেই `/blog/my-first-post` আকারে নিচে প্রিভিউ দেখাবে!',
      briefEn:
        'Build a live URL slug generator that transforms typed article titles into `/blog/your-slug-here` on every keystroke.',
      tasksBn: [
        '`input` ইভেন্ট লাগাও।',
        '`.trim().toLowerCase().replaceAll(" ", "-")` চেইন করো।',
        '`#out`-এ `"/blog/" + slug` দেখাও।',
      ],
      tasksEn: [
        'Listen to `input` on `#titleBox`.',
        'Chain `.trim().toLowerCase().replaceAll(" ", "-")`.',
        'Render `"/blog/" + slug` inside `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; max-width: 300px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #out { margin-top: 10px; font-family: monospace; color: #4ade80; }
    </style>
  </head>
  <body>
    <input id="titleBox" type="text" placeholder="যেমন: Learn JS Basics">
    <div id="out">/blog/</div>
    <script>
      const box = document.getElementById('titleBox');
      const out = document.getElementById('out');
      // input ইভেন্ট লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; max-width: 300px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #out { margin-top: 10px; font-family: monospace; color: #4ade80; }
    </style>
  </head>
  <body>
    <input id="titleBox" type="text" placeholder="যেমন: Learn JS Basics">
    <div id="out">/blog/</div>
    <script>
      const box = document.getElementById('titleBox');
      const out = document.getElementById('out');
      box.addEventListener('input', () => {
        const slug = box.value.trim().toLowerCase().replaceAll(' ', '-');
        out.textContent = '/blog/' + slug;
      });
    </script>
  </body>
</html>`,
      hintBn: 'যদি পাশাপাশি একাধিক স্পেস কেউ দেয়, তখন `.replaceAll(" ", "-")`-এর বদলে `.replace(/\\s+/g, "-")` আরও নিখুঁত কাজ করে!',
      hintEn: 'As a bonus upgrade, `.replace(/\\s+/g, "-")` collapses multiple spaces into one single hyphen.',
    },
  },

  'template-literals': {
    shortTitleBn: 'টেমপ্লেট লিটারেল',
    shortTitleEn: 'Template Literals',
    exercise: {
      promptBn:
        'নিচের `+` দিয়ে জোড়া দেওয়া মেসেজটিকে ব্যাকটিক ও `${...}` ব্যবহার করে পরিচ্ছন্ন Template Literal-এ রূপান্তর করো!',
      promptEn:
        'Rewrite the `+` string concatenation below as a clean template literal using backticks and `${...}`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      const item = 'কফি';
      const price = 120;
      const qty = 2;
      // ব্যাকটিক ও \${...} দিয়ে নতুন করে লেখো
      const msg = 'তুমি ' + qty + 'টি ' + item + ' নিয়েছো। মোট: ' + (price * qty) + ' টাকা।';
      document.getElementById('out').textContent = msg;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p id="out"></p>
    <script>
      const item = 'কফি';
      const price = 120;
      const qty = 2;
      const msg = \`তুমি \${qty}টি \${item} নিয়েছো। মোট: \${price * qty} টাকা।\`;
      document.getElementById('out').textContent = msg;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Template Literal-এর ভেতর নিচের কোন এক্সপ্রেশনটি বৈধ?',
          questionEn: 'Which expression is valid inside a template literal `${...}` placeholder?',
          explanationBn: '`${...}`-এর ভেতর যেকোনো বৈধ JavaScript এক্সপ্রেশন লেখা যায়—যেমন গুণ, মেথড কল বা টার্নারি অপারেটর।',
          explanationEn: 'Any valid JS expression evaluates cleanly inside `${...}`.',
          options: [
            { textBn: '`${price * qty}`', textEn: '`${price * qty}`', isCorrect: true },
            { textBn: "'${price * qty}'", textEn: "'${price * qty}'", isCorrect: false },
            { textBn: '"${price * qty}"', textEn: '"${price * qty}"', isCorrect: false },
            { textBn: '`${if (x) 1}`', textEn: '`${if (x) 1}`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মাল্টি-লাইন Template Literal ব্যবহার করে একটি সম্পূর্ণ প্রোফাইল কার্ড (`<h3>`, `<p>`, এবং ব্যাজ) তৈরি করে `#mount`-এ রেন্ডার করো!',
      briefEn:
        'Build a multi-line HTML profile card with a template literal and inject it cleanly into `#mount`.',
      tasksBn: [
        '`profile` অবজেক্ট (`name`, `role`, `lessons`) বানাও।',
        'ব্যাকটিক দিয়ে মাল্টি-লাইন HTML কার্ড টেমপ্লেট লেখো।',
        '`#mount.innerHTML`-এ বসিয়ে দেখাও।',
      ],
      tasksEn: [
        'Define a `profile` object with `name`, `role`, and `lessons`.',
        'Author a multi-line template literal card using `${...}` placeholders.',
        'Render the markup inside `#mount`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { max-width: 280px; padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; }
      .card h3 { margin: 0 0 6px; color: #4ade80; }
      .badge { display: inline-block; margin-top: 8px; padding: 3px 9px; border-radius: 99px; background: #064e3b; color: #86efac; font-size: 12px; }
    </style>
  </head>
  <body>
    <div id="mount"></div>
    <script>
      const profile = { name: 'সাদিয়া', role: 'Frontend Learner', lessons: 20 };
      // মাল্টি-লাইন Template Literal দিয়ে কার্ড বানাও
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { max-width: 280px; padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; }
      .card h3 { margin: 0 0 6px; color: #4ade80; }
      .badge { display: inline-block; margin-top: 8px; padding: 3px 9px; border-radius: 99px; background: #064e3b; color: #86efac; font-size: 12px; }
    </style>
  </head>
  <body>
    <div id="mount"></div>
    <script>
      const profile = { name: 'সাদিয়া', role: 'Frontend Learner', lessons: 20 };
      document.getElementById('mount').innerHTML = \`
        <div class="card">
          <h3>\${profile.name}</h3>
          <p style="margin:0;color:#cbd5e1;">\${profile.role}</p>
          <span class="badge">সম্পন্ন লেসন: \${profile.lessons}</span>
        </div>
      \`;
    </script>
  </body>
</html>`,
      hintBn: 'খেয়াল রাখো: `innerHTML`-এ ব্যাকটিক দিয়ে লেখা মাল্টি-লাইন HTML দেখতে ও পড়তে React JSX-এর মতোই পরিচ্ছন্ন লাগে!',
      hintEn: 'Multi-line template literals make small dynamic card templates super readable.',
    },
  },

  numbers: {
    shortTitleBn: 'নম্বর (Numbers)',
    shortTitleEn: 'Numbers',
    exercise: {
      promptBn:
        'একটি দাম `"129.456 টাকা"` স্ট্রিং থেকে `parseFloat()` দিয়ে সংখ্যা বের করো এবং `.toFixed(2)` দিয়ে ঠিক করে `Number(...)` রূপান্তর করে `10` যোগ করে দেখাও!',
      promptEn:
        'Extract `129.456` from `"129.456 USD"` with `parseFloat()`, round with `.toFixed(2)`, convert back with `Number()`, and add `10`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const raw = '129.456 টাকা';
      // parseFloat + toFixed(2) + Number() ব্যবহার করো
      document.getElementById('out').textContent = raw;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const raw = '129.456 টাকা';
      const rounded = Number(parseFloat(raw).toFixed(2));
      const finalTotal = (rounded + 10).toFixed(2);
      document.getElementById('out').textContent = 'মোট: ' + finalTotal + ' টাকা';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনটি সঠিক ফলাফল দেয় যখন `x` এর মান সত্যিই `NaN` কি না চেক করতে চাও?',
          questionEn: 'Which check accurately tests whether `x` is strictly `NaN`?',
          explanationBn: 'JavaScript-এ `NaN === NaN` সবসময় `false`! তাই সঠিক উপায় হলো `Number.isNaN(x)`।',
          explanationEn: '`NaN === NaN` is always `false`; use `Number.isNaN(x)` for an accurate check.',
          options: [
            { textBn: 'Number.isNaN(x)', textEn: 'Number.isNaN(x)', isCorrect: true },
            { textBn: 'x === NaN', textEn: 'x === NaN', isCorrect: false },
            { textBn: 'typeof x === "NaN"', textEn: 'typeof x === "NaN"', isCorrect: false },
            { textBn: 'x == null', textEn: 'x == null', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **রেস্টুরেন্ট বিল স্প্লিটার** বানাও: মোট বিল ও বন্ধুর সংখ্যা নিয়ে প্রত্যেকের ভাগে কত পড়বে তা `.toFixed(2)` দিয়ে নির্ভুলভাবে দেখাও!',
      briefEn:
        'Build a bill splitter that divides a total by the party size and displays each person’s share rounded to 2 decimal places.',
      tasksBn: [
        'বিল ও মানুষ সংখ্যার ইনপুট `Number()` দিয়ে পড়ো।',
        'ভাগফল `total / people` হিসাব করো (`people > 0` যাচাই করে)।',
        '`.toFixed(2)` সহ `#out`-এ দেখাও।',
      ],
      tasksEn: [
        'Read `total` and `people` as numbers.',
        'Guard against division by `0`.',
        'Display each share using `.toFixed(2)`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 85px; padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; font-weight: bold; color: #4ade80; }
    </style>
  </head>
  <body>
    বিল: <input id="bill" type="number" value="1000">
    জন: <input id="people" type="number" value="3">
    <button id="calc" type="button">ভাগ করো</button>
    <div id="out"></div>
    <script>
      document.getElementById('calc').addEventListener('click', () => {
        // এখানে বিল ভাগ করো
      });
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 85px; padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; font-weight: bold; color: #4ade80; }
    </style>
  </head>
  <body>
    বিল: <input id="bill" type="number" value="1000">
    জন: <input id="people" type="number" value="3">
    <button id="calc" type="button">ভাগ করো</button>
    <div id="out"></div>
    <script>
      document.getElementById('calc').addEventListener('click', () => {
        const bill = Number(document.getElementById('bill').value);
        const people = Number(document.getElementById('people').value);
        const out = document.getElementById('out');
        if (people <= 0) {
          out.textContent = 'কমপক্ষে ১ জন দিন!';
          return;
        }
        out.textContent = 'জনপ্রতি: ' + (bill / people).toFixed(2) + ' টাকা';
      });
    </script>
  </body>
</html>`,
      hintBn: 'শূন্য দিয়ে ভাগ করলে `Infinity` আসে—তাই `if (people <= 0)` দিয়ে আগে আটকে রাখা দারুণ অভ্যাস!',
      hintEn: 'Guarding `people <= 0` prevents `Infinity` or `NaN` output.',
    },
  },

  arrays: {
    shortTitleBn: 'অ্যারে (Arrays)',
    shortTitleEn: 'Arrays',
    exercise: {
      promptBn:
        'একটি `cities` অ্যারে বানাও (`["ঢাকা", "চট্টগ্রাম", "সিলেট", "রাজশাহী"]`), দ্বিতীয় শহর (`[1]`) বদলে `"খুলনা"` করো এবং `.join(" • ")` দিয়ে `#out`-এ দেখাও।',
      promptEn:
        'Create a 4-city array, replace index `1` with `"Khulna"`, and display all entries joined by `" • "`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const cities = ['ঢাকা', 'চট্টগ্রাম', 'সিলেট', 'রাজশাহী'];
      // index 1 বদলে join করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const cities = ['ঢাকা', 'চট্টগ্রাম', 'সিলেট', 'রাজশাহী'];
      cities[1] = 'খুলনা';
      document.getElementById('out').textContent = cities.join(' • ');
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি অ্যারের শেষ উপাদানের ইনডেক্স সবসময় কোন সূত্রের সমান?',
          questionEn: 'What index always points to the last item of a non-empty array `arr`?',
          explanationBn: 'ইনডেক্স `0` থেকে শুরু হয় বলে শেষ উপাদানের ইনডেক্স সবসময় `arr.length - 1`।',
          explanationEn: 'Because array indexing is zero-based, the final index is `arr.length - 1`.',
          options: [
            { textBn: 'arr.length - 1', textEn: 'arr.length - 1', isCorrect: true },
            { textBn: 'arr.length', textEn: 'arr.length', isCorrect: false },
            { textBn: 'arr.length + 1', textEn: 'arr.length + 1', isCorrect: false },
            { textBn: '0', textEn: '0', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `quotes` অ্যারে থেকে বাটন ক্লিকে প্রতিবার একটি করে অনুপ্রেরণামূলক উক্তি এলোমেলোভাবে (`Math.floor(Math.random() * quotes.length)`) দেখাও!',
      briefEn:
        'Build a random quote button that picks an item from a `quotes` array using `Math.random()` and `.length`.',
      tasksBn: [
        'কমপক্ষে ৪টি উক্তি নিয়ে `quotes` অ্যারে বানাও।',
        'ক্লিক হলে র‍্যান্ডম ইনডেক্স বের করো।',
        '`#quote`-এ উক্তিটি দেখাও।',
      ],
      tasksEn: [
        'Store at least 4 strings inside `const quotes = [...]`.',
        'Compute `Math.floor(Math.random() * quotes.length)` on click.',
        'Render `quotes[idx]` inside `#quote`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #quote { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; margin-bottom: 10px; }
      button { padding: 7px 14px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="quote">বাটনে ক্লিক করে নতুন উক্তি দেখো!</div>
    <button id="nextBtn" type="button">নতুন উক্তি</button>
    <script>
      const quotes = [
        'প্রতিদিন ১০ লাইন কোড লিখলেও এক বছরে ৩৬৫০ লাইন!',
        'এরর দেখে ভয় পেও না—ওটা শেখার সবচেয়ে বড় বন্ধু।',
        'ছোট্ট প্রজেক্ট শেষ করা দশটি ভিডিও দেখার চেয়েও সেরা।',
        'ধারাবাহিকতা সবসময় প্রতিভাকে হারিয়ে দেয়।',
      ];
      // ক্লিক ইভেন্ট যুক্ত করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #quote { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; margin-bottom: 10px; }
      button { padding: 7px 14px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="quote">বাটনে ক্লিক করে নতুন উক্তি দেখো!</div>
    <button id="nextBtn" type="button">নতুন উক্তি</button>
    <script>
      const quotes = [
        'প্রতিদিন ১০ লাইন কোড লিখলেও এক বছরে ৩৬৫০ লাইন!',
        'এরর দেখে ভয় পেও না—ওটা শেখার সবচেয়ে বড় বন্ধু।',
        'ছোট্ট প্রজেক্ট শেষ করা দশটি ভিডিও দেখার চেয়েও সেরা।',
        'ধারাবাহিকতা সবসময় প্রতিভাকে হারিয়ে দেয়।',
      ];
      document.getElementById('nextBtn').addEventListener('click', () => {
        const idx = Math.floor(Math.random() * quotes.length);
        document.getElementById('quote').textContent = quotes[idx];
      });
    </script>
  </body>
</html>`,
      hintBn: '`Math.random()` দেয় `0` থেকে `0.999...`, তাই `quotes.length` দিয়ে গুণ করে `Math.floor()` নিলেই বৈধ ইনডেক্স পাওয়া যায়!',
      hintEn: 'Multiplying `Math.random()` by `quotes.length` and flooring always stays within `0 .. length - 1`.',
    },
  },

  'array-methods': {
    shortTitleBn: 'অ্যারে মেথড',
    shortTitleEn: 'Array Methods',
    exercise: {
      promptBn:
        'নিচের `scores = [45, 9, 100, 22, 5]` অ্যারেটি ভুল করে স্ট্রিং হিসেবে সর্ট হচ্ছে! সঠিক কম্পারেটর `(a, b) => a - b` দিয়ে ছোট থেকে বড় সাজিয়ে দেখাও।',
      promptEn:
        'Fix the numeric sort on `[45, 9, 100, 22, 5]` by passing `(a, b) => a - b` so it prints `5, 9, 22, 45, 100`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const scores = [45, 9, 100, 22, 5];
      scores.sort(); // এখানে কম্পারেটর ফাংশন দাও
      document.getElementById('out').textContent = scores.join(', ');
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const scores = [45, 9, 100, 22, 5];
      scores.sort((a, b) => a - b);
      document.getElementById('out').textContent = scores.join(', ');
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অ্যারের একদম শুরুতে একটি নতুন আইটেম যোগ করতে কোন মেথড ব্যবহার হয়?',
          questionEn: 'Which array method inserts a new element at the BEGINNING of an array?',
          explanationBn: '`.unshift()` শুরুতে যোগ করে, আর `.push()` শেষে যোগ করে।',
          explanationEn: '`.unshift()` prepends to index `0`, whereas `.push()` appends at the end.',
          options: [
            { textBn: '.unshift()', textEn: '.unshift()', isCorrect: true },
            { textBn: '.push()', textEn: '.push()', isCorrect: false },
            { textBn: '.shift()', textEn: '.shift()', isCorrect: false },
            { textBn: '.pop()', textEn: '.pop()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট্ট **ট্যাগ লিস্ট ম্যানেজার** বানাও: ইনপুটে ট্যাগ লিখে **Add** চাপলে `.push()` হবে (ডুপ্লিকেট `.includes()` দিয়ে আটকাও!), এবং **Remove Last** চাপলে `.pop()` হবে।',
      briefEn:
        'Build a tag manager using `.push()`, `.pop()`, and `.includes()` to block duplicate tags.',
      tasksBn: [
        'ইনপুট মান `.trim()` করে নাও।',
        '`!tags.includes(val)` হলেই `tags.push(val)` করো।',
        '**Remove Last** বাটনে `tags.pop()` করে তালিকা আপডেট করো।',
      ],
      tasksEn: [
        'Trim the input tag text.',
        'Ignore empty strings and duplicates using `.includes()`.',
        'Wire `Add` to `.push()` and `Undo` to `.pop()`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 6px 10px; margin-left: 4px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
      #tags { margin-top: 10px; color: #4ade80; }
    </style>
  </head>
  <body>
    <input id="inp" type="text" placeholder="যেমন: react">
    <button id="add" type="button" style="background:#22c55e;color:#052e16;">Add</button>
    <button id="pop" type="button" style="background:#ef4444;color:#fff;">Undo</button>
    <div id="tags"></div>
    <script>
      const tags = ['html', 'css'];
      const tagsEl = document.getElementById('tags');
      // render, add ও undo লজিক লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 6px 10px; margin-left: 4px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
      #tags { margin-top: 10px; color: #4ade80; }
    </style>
  </head>
  <body>
    <input id="inp" type="text" placeholder="যেমন: react">
    <button id="add" type="button" style="background:#22c55e;color:#052e16;">Add</button>
    <button id="pop" type="button" style="background:#ef4444;color:#fff;">Undo</button>
    <div id="tags"></div>
    <script>
      const tags = ['html', 'css'];
      const tagsEl = document.getElementById('tags');
      const inp = document.getElementById('inp');
      const render = () => { tagsEl.textContent = 'ট্যাগসমূহ: ' + tags.join(', '); };
      render();

      document.getElementById('add').addEventListener('click', () => {
        const val = inp.value.trim().toLowerCase();
        if (val && !tags.includes(val)) {
          tags.push(val);
          inp.value = '';
          render();
        }
      });
      document.getElementById('pop').addEventListener('click', () => {
        tags.pop();
        render();
      });
    </script>
  </body>
</html>`,
      hintBn: '`.toLowerCase()` করে রাখলে `"CSS"` আর `"css"` আলাদা ডুপ্লিকেট হিসেবে ঢুকতে পারবে না!',
      hintEn: 'Normalizing with `.toLowerCase()` prevents `"CSS"` and `"css"` from sneaking in twice.',
    },
  },

  'array-iteration': {
    shortTitleBn: 'অ্যারে ইটারেশন',
    shortTitleEn: 'Array Iteration',
    exercise: {
      promptBn:
        'একটি `prices = [120, 450, 80, 300, 50]` অ্যারে থেকে শুধু `100` বা তার বেশি দামগুলো `.filter()` করো এবং `.reduce()` দিয়ে তাদের যোগফল বের করো!',
      promptEn:
        'Filter `prices = [120, 450, 80, 300, 50]` to values `>= 100` and sum them with `.reduce(..., 0)` (`870`).',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const prices = [120, 450, 80, 300, 50];
      // filter ও reduce ব্যবহার করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const prices = [120, 450, 80, 300, 50];
      const big = prices.filter((p) => p >= 100);
      const sum = big.reduce((acc, p) => acc + p, 0);
      document.getElementById('out').textContent =
        '১০০+ আইটেম: [' + big.join(', ') + '] | মোট: ' + sum + ' টাকা';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'খালি অ্যারে `[].reduce((a, b) => a + b)` (প্রাথমিক মান ছাড়া) চালালে কী হয়?',
          questionEn: 'What happens if you call `[].reduce((a, b) => a + b)` with NO initial value?',
          explanationBn: 'প্রাথমিক মান না থাকায় এবং অ্যারেটি খালি হওয়ায় JavaScript সরাসরি `TypeError` ছুড়ে দেয়।',
          explanationEn: 'Reducing an empty array without an initial value throws a `TypeError`.',
          options: [
            { textBn: 'TypeError ছুড়ে দেয়', textEn: 'Throws a `TypeError`', isCorrect: true },
            { textBn: '0 রিটার্ন করে', textEn: 'Returns `0`', isCorrect: false },
            { textBn: 'null রিটার্ন করে', textEn: 'Returns `null`', isCorrect: false },
            { textBn: '[] রিটার্ন করে', textEn: 'Returns `[]`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **লাইভ স্টুডেন্ট সার্চ ও পাস ফিল্টার** বানাও: সার্চ বক্সে লিখতেই `.filter()` + `.map()` দিয়ে তালিকাটি সাথে সাথে আপডেট হবে!',
      briefEn:
        'Build a live search filter over a `students` array using `.filter()` and `.map()` rendered on every keystroke.',
      tasksBn: [
        'নামসহ `students` অবজেক্টের অ্যারে বানাও।',
        '`input` ইভেন্টে `.toLowerCase().includes(query)` দিয়ে ফিল্টার করো।',
        '`.map()` দিয়ে HTML লিস্ট বানিয়ে `#list`-এ দেখাও।',
      ],
      tasksEn: [
        'Store an array of `{ name, score }` students.',
        'Filter case-insensitively on each `input` event.',
        'Render matching rows via `.map().join("")`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; max-width: 260px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      ul { padding-left: 18px; line-height: 1.7; }
    </style>
  </head>
  <body>
    <input id="search" type="text" placeholder="নাম খুঁজুন...">
    <ul id="list"></ul>
    <script>
      const students = [
        { name: 'আরিফ', score: 88 },
        { name: 'সাদিয়া', score: 94 },
        { name: 'রাফি', score: 76 },
        { name: 'নাঈম', score: 91 },
      ];
      // filter ও map দিয়ে রেন্ডার ফাংশন লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; max-width: 260px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      ul { padding-left: 18px; line-height: 1.7; }
    </style>
  </head>
  <body>
    <input id="search" type="text" placeholder="নাম খুঁজুন...">
    <ul id="list"></ul>
    <script>
      const students = [
        { name: 'আরিফ', score: 88 },
        { name: 'সাদিয়া', score: 94 },
        { name: 'রাফি', score: 76 },
        { name: 'নাঈম', score: 91 },
      ];
      const listEl = document.getElementById('list');
      const searchEl = document.getElementById('search');

      function render(query = '') {
        const q = query.trim().toLowerCase();
        const matches = students.filter((s) => s.name.toLowerCase().includes(q));
        listEl.innerHTML = matches.length
          ? matches.map((s) => '<li>' + s.name + ' — স্কোর: ' + s.score + '</li>').join('')
          : '<li>কিছু পাওয়া যায়নি</li>';
      }
      render();
      searchEl.addEventListener('input', (e) => render(e.target.value));
    </script>
  </body>
</html>`,
      hintBn: '`.map()` শেষে **`.join("")`** দিতে ভুলো না—নইলে অ্যারের কমাগুলো HTML-এ ভেসে উঠবে!',
      hintEn: 'Always chain `.join("")` after `.map()` when assigning HTML strings, otherwise stray commas appear.',
    },
  },

  dates: {
    shortTitleBn: 'তারিখ ও সময় (Dates)',
    shortTitleEn: 'Dates',
    exercise: {
      promptBn:
        '`new Date()` থেকে দিন (`getDate()`), সঠিক মাস (`getMonth() + 1`), এবং বছর (`getFullYear()`) বের করে `DD/MM/YYYY` আকারে `#out`-এ দেখাও!',
      promptEn:
        'Format today’s date as `DD/MM/YYYY` using `getDate()`, `getMonth() + 1`, and `getFullYear()`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>আজকের তারিখ: <strong id="out"></strong></p>
    <script>
      const now = new Date();
      // দিন, মাস (+1!), ও বছর বের করে দেখাও
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
    </style>
  </head>
  <body>
    <p>আজকের তারিখ: <strong id="out"></strong></p>
    <script>
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, '0');
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const yyyy = now.getFullYear();
      document.getElementById('out').textContent = dd + '/' + mm + '/' + yyyy;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো `Date` অবজেক্টে `getDay()` যদি `0` রিটার্ন করে, তবে সেটি সপ্তাহের কোন দিন?',
          questionEn: 'Which day of the week corresponds to `getDay() === 0`?',
          explanationBn: 'JavaScript-এ `getDay()` শুরু হয় রবিবার (`0`) থেকে এবং শনিবারে (`6`) শেষ হয়।',
          explanationEn: '`getDay()` maps `0` to Sunday through `6` for Saturday.',
          options: [
            { textBn: 'রবিবার (Sunday)', textEn: 'Sunday', isCorrect: true },
            { textBn: 'সোমবার (Monday)', textEn: 'Monday', isCorrect: false },
            { textBn: 'শনিবার (Saturday)', textEn: 'Saturday', isCorrect: false },
            { textBn: 'শুক্রবার (Friday)', textEn: 'Friday', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **নতুন বছর কাউন্টডাউন** বানাও: বর্তমান তারিখ থেকে আগামী ১ জানুয়ারির মধ্যে আর কত দিন বাকি তা হিসাব করে `#out`-এ দেখাও!',
      briefEn:
        'Compute and display how many full days remain until January 1 of next year.',
      tasksBn: [
        '`const now = new Date();` ও `nextYear = new Date(now.getFullYear() + 1, 0, 1);` বানাও।',
        'পার্থক্যকে `1000 * 60 * 60 * 24` দিয়ে ভাগ করো।',
        '`Math.ceil(...)` দিয়ে পূর্ণ দিন `#out`-এ দেখাও।',
      ],
      tasksEn: [
        'Build `nextYear = new Date(now.getFullYear() + 1, 0, 1)`.',
        'Divide `(nextYear - now)` by milliseconds per day (`86400000`).',
        'Display `Math.ceil(daysLeft)` inside `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; font-size: 18px; font-weight: bold; color: #4ade80; }
    </style>
  </head>
  <body>
    <div id="out">হিসাব চলছে...</div>
    <script>
      const now = new Date();
      // আগামী ১ জানুয়ারির তারিখ ও দিনের পার্থক্য বের করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; font-size: 18px; font-weight: bold; color: #4ade80; }
    </style>
  </head>
  <body>
    <div id="out"></div>
    <script>
      const now = new Date();
      const targetYear = now.getFullYear() + 1;
      const nextYear = new Date(targetYear, 0, 1);
      const msPerDay = 1000 * 60 * 60 * 24;
      const daysLeft = Math.ceil((nextYear - now) / msPerDay);
      document.getElementById('out').textContent = targetYear + ' সাল আসতে বাকি: ' + daysLeft + ' দিন';
    </script>
  </body>
</html>`,
      hintBn: 'লক্ষ্য করো `new Date(year, 0, 1)`-এ `0` মানে জানুয়ারি মাস—কারণ মাস শূন্য-ভিত্তিক!',
      hintEn: 'Month `0` represents January inside `new Date(year, month, day)`.',
    },
  },
}




