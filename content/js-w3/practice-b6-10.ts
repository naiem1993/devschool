import type { JsPracticeDef } from './types'

/**
 * Tailored Exercises & Code Challenges for JavaScript Batches 6–10.
 * Each key matches a chapter slug in /content/js-w3/batch-*.ts.
 */
export const JS_PRACTICE_B6_10: Record<string, JsPracticeDef> = {
  // ────────────────────────────────────────────────────────────
  // 26. JS Math
  // ────────────────────────────────────────────────────────────
  math: {
    shortTitleBn: 'Math অবজেক্ট',
    shortTitleEn: 'JS Math',
    exercise: {
      promptBn:
        '`scores` অ্যারে থেকে সর্বোচ্চ মান (`Math.max`), সর্বনিম্ন মান (`Math.min`), এবং গড় মানের রাউন্ড করা পূর্ণসংখ্যা (`Math.round`) `#out` বক্সে দেখাও।',
      promptEn:
        'Display the highest score (`Math.max`), lowest score (`Math.min`), and rounded average (`Math.round`) from `scores` inside `#out`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const scores = [72, 91, 64, 88, 79];
      // এখানে max, min ও rounded avg বের করো
      document.getElementById('out').textContent = 'এখানে ফলাফল দেখাও';
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const scores = [72, 91, 64, 88, 79];
      const max = Math.max(...scores);
      const min = Math.min(...scores);
      const avg = Math.round(scores.reduce((s, n) => s + n, 0) / scores.length);

      document.getElementById('out').innerHTML =
        'সর্বোচ্চ: ' + max + '<br>' +
        'সর্বনিম্ন: ' + min + '<br>' +
        'গড় (রাউন্ড): ' + avg;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি অ্যারে `nums = [4, 9, 2]` থেকে সরাসরি `Math.max` দিয়ে বড় সংখ্যা পেতে কী লিখতে হয়?',
          questionEn: 'How do you pass an array `nums = [4, 9, 2]` into `Math.max()`?',
          explanationBn: '`Math.max()` সরাসরি অ্যারে গ্রহণ করে না, আলাদা আর্গুমেন্ট নেয়। তাই spread অপারেটর `...nums` ব্যবহার করতে হয়।',
          explanationEn: '`Math.max()` expects separate numeric arguments, so spread the array with `Math.max(...nums)`.',
          options: [
            { textBn: 'Math.max(...nums)', textEn: 'Math.max(...nums)', isCorrect: true },
            { textBn: 'Math.max(nums)', textEn: 'Math.max(nums)', isCorrect: false },
            { textBn: 'nums.max()', textEn: 'nums.max()', isCorrect: false },
            { textBn: 'Math.max.value(nums)', textEn: 'Math.max.value(nums)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **৪-ডিজিট প্র্যাকটিস কোড জেনারেটর** বানাও: বাটনে ক্লিক করলে `1000` থেকে `9999`-এর মধ্যে একটি র‍্যান্ডম কোড তৈরি হয়ে `#code` এলিমেন্টে বড় করে দেখাবে।',
      briefEn:
        'Build a **4-digit practice code generator**: clicking the button produces a random integer from `1000` to `9999` and shows it inside `#code`.',
      tasksBn: [
        '`randomInt(min, max)` হেল্পার ফাংশন লেখো।',
        'বাটনে ক্লিক ইভেন্ট যুক্ত করো।',
        '`randomInt(1000, 9999)` দিয়ে `#code.textContent` আপডেট করো।',
      ],
      tasksEn: [
        'Write a reusable `randomInt(min, max)` helper.',
        'Attach a click handler to `#genBtn`.',
        'Update `#code.textContent` with `randomInt(1000, 9999)`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; text-align: center; }
      #code { font-size: 32px; letter-spacing: 6px; margin: 14px 0; color: #38bdf8; font-weight: bold; }
      button { padding: 8px 16px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="code">----</div>
    <button id="genBtn" type="button">নতুন কোড বানাও</button>

    <script>
      // এখানে randomInt(1000, 9999) ও ক্লিক লিসেনার লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; text-align: center; }
      #code { font-size: 32px; letter-spacing: 6px; margin: 14px 0; color: #38bdf8; font-weight: bold; }
      button { padding: 8px 16px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <div id="code">----</div>
    <button id="genBtn" type="button">নতুন কোড বানাও</button>

    <script>
      function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      document.getElementById('genBtn').addEventListener('click', () => {
        document.getElementById('code').textContent = randomInt(1000, 9999);
      });
    </script>
  </body>
</html>`,
      hintBn: '`Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000` লিখলেই ঠিক ৪ ডিজিটের সংখ্যা পাবে।',
      hintEn: 'Use `Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000` for an exact 4-digit range.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 27. JS Booleans
  // ────────────────────────────────────────────────────────────
  booleans: {
    shortTitleBn: 'বুলিয়ান (Booleans)',
    shortTitleEn: 'Booleans',
    exercise: {
      promptBn:
        'একটি খালি অ্যারে `cart = []` চেক করার ভুল কোড ঠিক করো: `if (cart)` সবসময় সত্য দেখায়—এটি বদলে `cart.length > 0` ব্যবহার করো যাতে কার্ট খালি থাকলে সঠিক বার্তা দেখায়।',
      promptEn:
        'Fix the buggy empty-cart check: replace `if (cart)` (always truthy!) with `if (cart.length > 0)` so `#status` accurately reports an empty cart.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #status { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="status"></div>

    <script>
      const cart = [];
      const status = document.getElementById('status');

      if (cart) {
        status.textContent = 'কার্টে আইটেম আছে!';
      } else {
        status.textContent = 'তোমার কার্ট এখন খালি।';
      }
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #status { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="status"></div>

    <script>
      const cart = [];
      const status = document.getElementById('status');

      if (cart.length > 0) {
        status.textContent = 'কার্টে আইটেম আছে!';
      } else {
        status.textContent = 'তোমার কার্ট এখন খালি।';
      }
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`Boolean({})`-এর মান কত হবে?',
          questionEn: 'What does `Boolean({})` return?',
          explanationBn: 'খালি অবজেক্ট `{}` সহ যেকোনো অবজেক্ট JavaScript-এ সবসময় truthy, তাই উত্তর `true`।',
          explanationEn: 'Every object reference—even an empty `{}`—is truthy in JavaScript.',
          options: [
            { textBn: 'true', textEn: '`true`', isCorrect: true },
            { textBn: 'false', textEn: '`false`', isCorrect: false },
            { textBn: 'null', textEn: '`null`', isCorrect: false },
            { textBn: 'undefined', textEn: '`undefined`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **নাম ভ্যালিডেটর** বানাও: `#nameInput`-এ লেখা থাকলে (এবং শুধু স্পেস না হলে!) `#btn` চালু (`disabled = false`) হবে, নাহলে বন্ধ থাকবে।',
      briefEn:
        'Build a **form enable/disable validator**: enable `#btn` only when `#nameInput.value.trim()` is truthy (non-empty text).',
      tasksBn: [
        '`input` ইভেন্ট লিসেনার যুক্ত করো।',
        '`const hasName = Boolean(input.value.trim());` হিসাব করো।',
        '`btn.disabled = !hasName;` ও একটি ছোট স্ট্যাটাস বার্তা আপডেট করো।',
      ],
      tasksEn: [
        'Listen to the `input` event on `#nameInput`.',
        'Compute `const hasName = Boolean(input.value.trim());`.',
        'Set `btn.disabled = !hasName;` and update `#msg`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      button:disabled { background: #475569; color: #94a3b8; cursor: not-allowed; }
      #msg { margin-top: 10px; color: #cbd5e1; font-size: 14px; }
    </style>
  </head>
  <body>
    <input id="nameInput" placeholder="তোমার নাম লেখো" />
    <button id="btn" type="button" disabled>সাবমিট</button>
    <div id="msg">নাম লিখলে বাটন চালু হবে।</div>

    <script>
      const input = document.getElementById('nameInput');
      const btn = document.getElementById('btn');
      const msg = document.getElementById('msg');
      // input ইভেন্টে hasName চেক করে btn.disabled বদলাও
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      button:disabled { background: #475569; color: #94a3b8; cursor: not-allowed; }
      #msg { margin-top: 10px; color: #cbd5e1; font-size: 14px; }
    </style>
  </head>
  <body>
    <input id="nameInput" placeholder="তোমার নাম লেখো" />
    <button id="btn" type="button" disabled>সাবমিট</button>
    <div id="msg">নাম লিখলে বাটন চালু হবে।</div>

    <script>
      const input = document.getElementById('nameInput');
      const btn = document.getElementById('btn');
      const msg = document.getElementById('msg');

      input.addEventListener('input', () => {
        const hasName = Boolean(input.value.trim());
        btn.disabled = !hasName;
        msg.textContent = hasName ? 'দারুণ! এখন সাবমিট করতে পারো।' : 'নাম লিখলে বাটন চালু হবে।';
      });
    </script>
  </body>
</html>`,
      hintBn: '`.trim()` না করলে শুধু স্পেস দিলেও স্ট্রিং truthy হয়ে যাবে—তাই `Boolean(input.value.trim())` ব্যবহার করো।',
      hintEn: 'Call `.trim()` first so whitespace-only input stays falsy.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 28. JS Comparisons
  // ────────────────────────────────────────────────────────────
  comparisons: {
    shortTitleBn: 'তুলনা (Comparisons)',
    shortTitleEn: 'Comparisons',
    exercise: {
      promptBn:
        'একটি সেটিংস কার্ডে `unreadCount = 0` এবং `nickname = null` দেওয়া আছে। ভুল `||`-এর বদলে `??` ব্যবহার করে `unreadCount` কে `0` রাখো এবং `nickname`-এ fallback `"অতিথি"` দেখাও।',
      promptEn:
        'Replace `||` with `??` so `unreadCount` stays `0` instead of falling back to `5`, while `null` `nickname` safely falls back to `"Guest"`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const unreadCount = 0;
      const nickname = null;

      // এখানে || বদলে ?? ব্যবহার করো
      const displayUnread = unreadCount || 5;
      const displayName = nickname || 'অতিথি';

      document.getElementById('out').innerHTML =
        'নাম: ' + displayName + '<br>' +
        'অপঠিত মেসেজ: ' + displayUnread;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const unreadCount = 0;
      const nickname = null;

      const displayUnread = unreadCount ?? 5;
      const displayName = nickname ?? 'অতিথি';

      document.getElementById('out').innerHTML =
        'নাম: ' + displayName + '<br>' +
        'অপঠিত মেসেজ: ' + displayUnread;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`"5" !== 5`-এর ফলাফল কী হবে?',
          questionEn: 'What does `"5" !== 5` evaluate to?',
          explanationBn: 'একটি স্ট্রিং `"5"` ও অন্যটি সংখ্যা `5`—টাইপ আলাদা হওয়ায় strict inequality (`!==`) রিটার্ন করে `true`।',
          explanationEn: 'Because string `"5"` and number `5` have different types, strict inequality returns `true`.',
          options: [
            { textBn: 'true', textEn: '`true`', isCorrect: true },
            { textBn: 'false', textEn: '`false`', isCorrect: false },
            { textBn: 'null', textEn: '`null`', isCorrect: false },
            { textBn: 'NaN', textEn: '`NaN`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **অ্যাক্সেস চেকার** বানাও: বয়স কমপক্ষে ১৮ **এবং** ভেরিফায়েড চেকবক্স টিক দেওয়া থাকলে (`age >= 18 && verified`) সবুজ রঙে `"প্রবেশ অনুমোদিত"` দেখাবে, নাহলে লাল রঙে `"প্রবেশ নিষিদ্ধ"`।',
      briefEn:
        'Build an **access gate checker**: show green `"Access Granted"` only when `age >= 18 && verified`, otherwise red `"Access Denied"`.',
      tasksBn: [
        '`#age` ইনপুট ও `#verified` চেকবক্সের মান পড়ো।',
        '`age >= 18 && verified` শর্ত যাচাই করো।',
        'টার্নারি দিয়ে `#result` টেক্সট ও রঙ বদলাও।',
      ],
      tasksEn: [
        'Read `Number(ageInput.value)` and `verifiedBox.checked`.',
        'Evaluate `age >= 18 && verified`.',
        'Update `#result` text and color accordingly.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input[type="number"] { width: 80px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 14px; margin-left: 8px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #result { margin-top: 12px; font-weight: bold; }
    </style>
  </head>
  <body>
    <input id="age" type="number" value="20" />
    <label style="margin-left:8px;"><input id="verified" type="checkbox" checked /> ভেরিফায়েড</label>
    <button id="checkBtn" type="button">চেক করো</button>
    <div id="result"></div>

    <script>
      // ক্লিক করলে বয়স ও ভেরিফায়েড চেক করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input[type="number"] { width: 80px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 14px; margin-left: 8px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #result { margin-top: 12px; font-weight: bold; }
    </style>
  </head>
  <body>
    <input id="age" type="number" value="20" />
    <label style="margin-left:8px;"><input id="verified" type="checkbox" checked /> ভেরিফায়েড</label>
    <button id="checkBtn" type="button">চেক করো</button>
    <div id="result"></div>

    <script>
      document.getElementById('checkBtn').addEventListener('click', () => {
        const age = Number(document.getElementById('age').value);
        const verified = document.getElementById('verified').checked;
        const ok = age >= 18 && verified;
        const res = document.getElementById('result');
        res.textContent = ok ? 'প্রবেশ অনুমোদিত' : 'প্রবেশ নিষিদ্ধ';
        res.style.color = ok ? '#4ade80' : '#f87171';
      });
    </script>
  </body>
</html>`,
      hintBn: 'চেকবক্সের সত্য/মিথ্যা মান পাওয়া যায় `.checked` প্রোপার্টি থেকে (`.value` থেকে নয়)।',
      hintEn: 'Read a checkbox boolean from `.checked`, not `.value`.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 29. JS If Else
  // ────────────────────────────────────────────────────────────
  'if-else': {
    shortTitleBn: 'If / Else শর্ত',
    shortTitleEn: 'If / Else',
    exercise: {
      promptBn:
        'একটি তাপমাত্রা অ্যালার্টের ক্রম ঠিক করো: `temp = 38` হলে প্রথমে `>= 25` ম্যাচ করে ভুল বার্তা দিচ্ছে! সবচেয়ে বড় শর্ত (`>= 35`) সবার উপরে এনে ঠিক করো।',
      promptEn:
        'Fix the condition order so `temp = 38` reports extreme heat (`>= 35`) instead of matching the weaker `>= 25` branch first.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const temp = 38;
      const out = document.getElementById('out');

      if (temp >= 25) {
        out.textContent = 'হালকা গরম আবহাওয়া।';
      } else if (temp >= 35) {
        out.textContent = 'প্রচণ্ড তাপপ্রবাহ! প্রচুর পানি পান করো।';
      } else {
        out.textContent = 'আরামদায়ক ঠান্ডা আবহাওয়া।';
      }
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const temp = 38;
      const out = document.getElementById('out');

      if (temp >= 35) {
        out.textContent = 'প্রচণ্ড তাপপ্রবাহ! প্রচুর পানি পান করো।';
      } else if (temp >= 25) {
        out.textContent = 'হালকা গরম আবহাওয়া।';
      } else {
        out.textContent = 'আরামদায়ক ঠান্ডা আবহাওয়া।';
      }
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'গার্ড ক্লজ (guard clause) প্যাটার্ন ব্যবহার করার মূল সুবিধা কী?',
          questionEn: 'What is the main benefit of using guard clauses (early returns)?',
          explanationBn: 'অবৈধ অবস্থা শুরুতেই রিটার্ন করে দিলে গভীরভাবে নেস্টেড `if / else` কমে যায় এবং মূল লজিক পড়া সহজ হয়।',
          explanationEn: 'Handling invalid cases up front keeps the main logic flat and much easier to read.',
          options: [
            { textBn: 'কোডের গভীর নেস্টিং কমিয়ে পড়ার সুবিধা বাড়ায়', textEn: 'Reduces deep nesting and keeps logic readable', isCorrect: true },
            { textBn: 'সব লুপ দ্বিগুণ দ্রুত চালায়', textEn: 'Makes loops run twice as fast', isCorrect: false },
            { textBn: 'অবজেক্টগুলোকে JSON-এ বদলে দেয়', textEn: 'Converts objects into JSON automatically', isCorrect: false },
            { textBn: 'JavaScript-এ `else` নিষিদ্ধ করে', textEn: 'Disables the `else` keyword in JS', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **ডেলিভারি ফি ক্যালকুলেটর** বানাও: অর্ডার `1000` টাকা বা বেশি হলে ফ্রি (`০ টাকা`), `500`–`999` টাকা হলে `৫০ টাকা`, আর `500`-এর কম হলে `১০০ টাকা` ডেলিভারি চার্জ দেখাবে। ঋণাত্মক বা অবৈধ সংখ্যা হলে ওয়ার্নিং দাও।',
      briefEn:
        'Build a **shipping fee calculator**: orders `>= 1000` get free shipping (`0`), `500–999` cost `50`, and below `500` cost `100`. Show a warning for negative or invalid inputs.',
      tasksBn: [
        'গার্ড ক্লজ দিয়ে `NaN` বা ঋণাত্মক সংখ্যা চেক করো।',
        'বড় থেকে ছোট ক্রমে `if / else if / else` লেখো।',
        'মোট খরচসহ ফলাফল `#out` বক্সে দেখাও।',
      ],
      tasksEn: [
        'Guard against `Number.isNaN(amount) || amount < 0`.',
        'Branch from highest threshold down (`>= 1000`, `>= 500`, `else`).',
        'Render both the shipping fee and final total in `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 110px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="amount" type="number" value="750" />
    <button id="calcBtn" type="button">হিসাব করো</button>
    <div id="out">অর্ডারের পরিমাণ লিখে হিসাব করো।</div>

    <script>
      // এখানে ক্লিক লিসেনার ও if/else লজিক লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 110px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="amount" type="number" value="750" />
    <button id="calcBtn" type="button">হিসাব করো</button>
    <div id="out">অর্ডারের পরিমাণ লিখে হিসাব করো।</div>

    <script>
      document.getElementById('calcBtn').addEventListener('click', () => {
        const amount = Number(document.getElementById('amount').value);
        const out = document.getElementById('out');

        if (Number.isNaN(amount) || amount < 0) {
          out.textContent = 'সঠিক ধনাত্মক সংখ্যা দাও।';
          return;
        }

        let fee = 100;
        if (amount >= 1000) {
          fee = 0;
        } else if (amount >= 500) {
          fee = 50;
        }

        out.textContent = 'ডেলিভারি ফি: ' + fee + ' টাকা | মোট: ' + (amount + fee) + ' টাকা';
      });
    </script>
  </body>
</html>`,
      hintBn: 'শুরুতে `let fee = 100;` ধরে নিলে শুধু `>= 1000` এবং `>= 500` চেক করলেই কাজটি সহজ হয়ে যায়।',
      hintEn: 'Default `let fee = 100;` before checking `>= 1000` and `>= 500` to keep the branching compact.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 30. JS Switch
  // ────────────────────────────────────────────────────────────
  switch: {
    shortTitleBn: 'Switch স্টেটমেন্ট',
    shortTitleEn: 'Switch',
    exercise: {
      promptBn:
        'নিচের `switch` স্টেটমেন্টে `break;` না থাকায় `"admin"` দিলেও শেষের `"অতিথি"` বার্তা চলে আসছে! প্রতিটি `case`-এ `break;` যোগ করে বাগটি ঠিক করো।',
      promptEn:
        'Fix the fall-through bug by adding missing `break;` statements so `role = "admin"` shows admin permissions instead of falling into `default`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const role = 'admin';
      let access = '';

      switch (role) {
        case 'admin':
          access = 'সম্পূর্ণ অ্যাডমিন অ্যাক্সেস';
        case 'editor':
          access = 'শুধু কনটেন্ট এডিট অ্যাক্সেস';
        default:
          access = 'সাধারণ অতিথি অ্যাক্সেস';
      }

      document.getElementById('out').textContent = access;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const role = 'admin';
      let access = '';

      switch (role) {
        case 'admin':
          access = 'সম্পূর্ণ অ্যাডমিন অ্যাক্সেস';
          break;
        case 'editor':
          access = 'শুধু কনটেন্ট এডিট অ্যাক্সেস';
          break;
        default:
          access = 'সাধারণ অতিথি অ্যাক্সেস';
      }

      document.getElementById('out').textContent = access;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'দুটি ভিন্ন `case` মানের জন্য ঠিক একই কোড চালাতে চাইলে কীভাবে লিখবে?',
          questionEn: 'How do you intentionally run the same code block for two different `case` values?',
          explanationBn: 'প্রথম `case`-এর পরে কোনো `break;` না রেখে সরাসরি দ্বিতীয় `case` লিখে তার নিচে কোড ও `break;` বসালেই হয়।',
          explanationEn: 'Stack both `case` labels back-to-back with no `break;` between them.',
          options: [
            { textBn: 'case "a": case "b": ... break;', textEn: 'case "a": case "b": ... break;', isCorrect: true },
            { textBn: 'case "a" || "b": ... break;', textEn: 'case "a" || "b": ... break;', isCorrect: false },
            { textBn: 'case ("a", "b"): ... break;', textEn: 'case ("a", "b"): ... break;', isCorrect: false },
            { textBn: 'case "a" && "b": ... break;', textEn: 'case "a" && "b": ... break;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **ট্রাফিক সিগন্যাল সুইচার** বানাও: `#light` ড্রপডাউন থেকে `red`, `yellow`, বা `green` বেছে নিলে `switch` দিয়ে রঙের বৃত্ত ও নির্দেশনা (`"থামো"`, `"প্রস্তুত হও"`, `"চলো"`) সাথে সাথে বদলে যাবে।',
      briefEn:
        'Build a **traffic light controller**: changing `#light` (`red`, `yellow`, `green`) uses a `switch` statement to update both the lamp color and instruction text.',
      tasksBn: [
        '`change` ইভেন্ট লিসেনার যুক্ত করো।',
        '`switch (select.value)` দিয়ে `color` ও `text` ঠিক করো।',
        'ডিফল্ট কেসে নিরাপদ fallback বার্তা দাও।',
      ],
      tasksEn: [
        'Listen to the `change` event on `#light`.',
        'Use `switch (select.value)` to assign lamp color and message.',
        'Include a `default:` fallback branch.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; display: flex; align-items: center; gap: 14px; }
      #lamp { width: 42px; height: 42px; border-radius: 50%; background: #ef4444; border: 2px solid #f8fafc; }
      select { padding: 6px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #msg { font-weight: bold; }
    </style>
  </head>
  <body>
    <div id="lamp"></div>
    <div>
      <select id="light">
        <option value="red">লাল (Red)</option>
        <option value="yellow">হলুদ (Yellow)</option>
        <option value="green">সবুজ (Green)</option>
      </select>
      <div id="msg" style="margin-top:6px;">থামো!</div>
    </div>

    <script>
      const sel = document.getElementById('light');
      const lamp = document.getElementById('lamp');
      const msg = document.getElementById('msg');
      // switch দিয়ে updateSignal() ফাংশন লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; display: flex; align-items: center; gap: 14px; }
      #lamp { width: 42px; height: 42px; border-radius: 50%; background: #ef4444; border: 2px solid #f8fafc; }
      select { padding: 6px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #msg { font-weight: bold; }
    </style>
  </head>
  <body>
    <div id="lamp"></div>
    <div>
      <select id="light">
        <option value="red">লাল (Red)</option>
        <option value="yellow">হলুদ (Yellow)</option>
        <option value="green">সবুজ (Green)</option>
      </select>
      <div id="msg" style="margin-top:6px;">থামো!</div>
    </div>

    <script>
      const sel = document.getElementById('light');
      const lamp = document.getElementById('lamp');
      const msg = document.getElementById('msg');

      function updateSignal() {
        switch (sel.value) {
          case 'red':
            lamp.style.background = '#ef4444';
            msg.textContent = 'থামো!';
            break;
          case 'yellow':
            lamp.style.background = '#facc15';
            msg.textContent = 'প্রস্তুত হও!';
            break;
          case 'green':
            lamp.style.background = '#22c55e';
            msg.textContent = 'এগিয়ে চলো!';
            break;
          default:
            lamp.style.background = '#64748b';
            msg.textContent = 'অজানা সিগন্যাল';
        }
      }

      sel.addEventListener('change', updateSignal);
      updateSignal();
    </script>
  </body>
</html>`,
      hintBn: 'ফাংশনটি `change` ইভেন্টে যুক্ত করার পাশাপাশি শুরুতে একবার কল করে রাখো যাতে পেজ লোডের সাথেই সিঙ্ক থাকে।',
      hintEn: 'Call `updateSignal()` once on load as well as on the `change` event.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 31. JS For Loop
  // ────────────────────────────────────────────────────────────
  'loop-for': {
    shortTitleBn: 'For লুপ',
    shortTitleEn: 'For Loop',
    exercise: {
      promptBn:
        '`for (let i = 0; i <= items.length; i++)` এর off-by-one বাগটি ঠিক করো যাতে শেষ লাইনে `undefined` না আসে।',
      promptEn:
        'Fix the off-by-one bug in `for (let i = 0; i <= items.length; i++)` so the list stops cleanly without printing `undefined`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      ul { margin: 0; padding-left: 20px; line-height: 1.8; }
    </style>
  </head>
  <body>
    <ul id="list"></ul>

    <script>
      const items = ['HTML', 'CSS', 'JavaScript'];
      const ul = document.getElementById('list');

      // এখানে <= বদলে < করো
      for (let i = 0; i <= items.length; i++) {
        const li = document.createElement('li');
        li.textContent = items[i];
        ul.appendChild(li);
      }
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      ul { margin: 0; padding-left: 20px; line-height: 1.8; }
    </style>
  </head>
  <body>
    <ul id="list"></ul>

    <script>
      const items = ['HTML', 'CSS', 'JavaScript'];
      const ul = document.getElementById('list');

      for (let i = 0; i < items.length; i++) {
        const li = document.createElement('li');
        li.textContent = items[i];
        ul.appendChild(li);
      }
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অ্যারের সব উপাদান `for` লুপ দিয়ে উল্টো দিক থেকে (শেষ থেকে প্রথম) ঘোরার সঠিক শুরু কোনটি?',
          questionEn: 'How do you initialize a classic `for` loop to iterate an array `arr` in reverse order?',
          explanationBn: 'শেষ উপাদানের ইনডেক্স হলো `arr.length - 1`, তাই `let i = arr.length - 1; i >= 0; i--` লিখতে হয়।',
          explanationEn: 'Start at the last valid index `arr.length - 1` and decrement down to `0`.',
          options: [
            { textBn: 'for (let i = arr.length - 1; i >= 0; i--)', textEn: 'for (let i = arr.length - 1; i >= 0; i--)', isCorrect: true },
            { textBn: 'for (let i = arr.length; i >= 0; i--)', textEn: 'for (let i = arr.length; i >= 0; i--)', isCorrect: false },
            { textBn: 'for (let i = arr.length - 1; i > 0; i++)', textEn: 'for (let i = arr.length - 1; i > 0; i++)', isCorrect: false },
            { textBn: 'for (let i = 0; i < arr.length; i--)', textEn: 'for (let i = 0; i < arr.length; i--)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **জোড় সংখ্যার যোগফল বের করার টুল** বানাও: `for` লুপ চালিয়ে `1` থেকে `#max` পর্যন্ত শুধু **জোড় সংখ্যাগুলো** সংগ্রহ করে তাদের তালিকা ও মোট যোগফল দেখাও।',
      briefEn:
        'Build an **even-number summer**: use a `for` loop from `1` to `#max` to collect all even numbers and render both the list and their total sum.',
      tasksBn: [
        '`for (let i = 2; i <= max; i += 2)` চালাও।',
        'সংখ্যাগুলো একটি অ্যারেতে রাখো ও `sum` যোগ করো।',
        'তালিকা ও মোট যোগফল `#out` বক্সে দেখাও।',
      ],
      tasksEn: [
        'Loop `for (let i = 2; i <= max; i += 2)`.',
        'Push each even number into an array and accumulate `sum`.',
        'Display the numbers and total inside `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 80px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <input id="max" type="number" value="10" min="2" max="100" />
    <button id="calcBtn" type="button">যোগফল বের করো</button>
    <div id="out"></div>

    <script>
      // এখানে for লুপ চালিয়ে জোড় সংখ্যা ও যোগফল দেখাও
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 80px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <input id="max" type="number" value="10" min="2" max="100" />
    <button id="calcBtn" type="button">যোগফল বের করো</button>
    <div id="out"></div>

    <script>
      function run() {
        const max = Number(document.getElementById('max').value) || 0;
        const evens = [];
        let sum = 0;

        for (let i = 2; i <= max; i += 2) {
          evens.push(i);
          sum += i;
        }

        document.getElementById('out').innerHTML =
          'জোড় সংখ্যা: ' + evens.join(', ') + '<br>' +
          'মোট যোগফল: <strong>' + sum + '</strong>';
      }

      document.getElementById('calcBtn').addEventListener('click', run);
      run();
    </script>
  </body>
</html>`,
      hintBn: '`i = 2` থেকে শুরু করে `i += 2` দিলে আলাদাভাবে `i % 2 === 0` চেক করারও দরকার হয় না!',
      hintEn: 'Starting at `2` and stepping by `i += 2` guarantees every iteration is even.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 32. JS While Loop
  // ────────────────────────────────────────────────────────────
  'loop-while': {
    shortTitleBn: 'While লুপ',
    shortTitleEn: 'While Loop',
    exercise: {
      promptBn:
        'একটি `while` লুপ চালিয়ে `count` কে `5` থেকে `1` পর্যন্ত কমিয়ে কাউন্টডাউন তালিকাটি `#out` বক্সে দেখাও (শেষে `"শুরু!"` যোগ করো)।',
      promptEn:
        'Use a `while` loop to count down from `5` to `1` and render each step followed by `"Go!"` inside `#out`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      let count = 5;
      const steps = [];
      // while (count >= 1) লুপ চালিয়ে count-- করো

      document.getElementById('out').innerHTML = steps.join(' → ');
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      let count = 5;
      const steps = [];

      while (count >= 1) {
        steps.push(count);
        count--;
      }
      steps.push('শুরু!');

      document.getElementById('out').innerHTML = steps.join(' → ');
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`let x = 10; do { x++; } while (x < 5);` চলার পর `x`-এর মান কত হবে?',
          questionEn: 'What is the value of `x` after `let x = 10; do { x++; } while (x < 5);` runs?',
          explanationBn: 'শর্ত `10 < 5` মিথ্যা হলেও `do...while` ব্লকটি আগে একবার চলে, তাই `x` বেড়ে `11` হয়।',
          explanationEn: '`do...while` always executes the body once before testing the condition, so `x` becomes `11`.',
          options: [
            { textBn: '11', textEn: '`11`', isCorrect: true },
            { textBn: '10', textEn: '`10`', isCorrect: false },
            { textBn: '5', textEn: '`5`', isCorrect: false },
            { textBn: 'অসীম লুপ', textEn: 'Infinite loop', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **ডিজিট কাউন্টার** বানাও: ইউজার যেকোনো ধনাত্মক পূর্ণসংখ্যা দিলে `while` লুপ দিয়ে ১০ দিয়ে ভাগ করতে করতে (`Math.floor(n / 10)`) সংখ্যাটিতে মোট কয়টি অঙ্ক (digit) আছে তা বের করো।',
      briefEn:
        'Build a **digit counter** using a `while` loop: repeatedly divide a positive integer by `10` (`Math.floor(n / 10)`) until it reaches `0`, counting how many digits it has.',
      tasksBn: [
        'যদি সংখ্যা `0` হয়, তবে অঙ্ক সংখ্যা `1` দেখাও।',
        'নাহলে `while (n > 0)` চালিয়ে `n = Math.floor(n / 10)` ও `digits++` করো।',
        'ফলাফল `#out` বক্সে দেখাও।',
      ],
      tasksEn: [
        'Handle `0` cleanly as `1` digit (a `do...while` makes this automatic!).',
        'Repeatedly divide `n = Math.floor(n / 10)` and increment `digits`.',
        'Render the digit count inside `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 140px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="num" type="number" value="20265" min="0" />
    <button id="countBtn" type="button">অঙ্ক গোনো</button>
    <div id="out"></div>

    <script>
      // do...while বা while লুপ দিয়ে অঙ্ক সংখ্যা বের করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 140px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="num" type="number" value="20265" min="0" />
    <button id="countBtn" type="button">অঙ্ক গোনো</button>
    <div id="out"></div>

    <script>
      function countDigits() {
        let n = Math.abs(Math.floor(Number(document.getElementById('num').value) || 0));
        let digits = 0;

        do {
          digits++;
          n = Math.floor(n / 10);
        } while (n > 0);

        document.getElementById('out').textContent = 'মোট অঙ্ক সংখ্যা: ' + digits;
      }

      document.getElementById('countBtn').addEventListener('click', countDigits);
      countDigits();
    </script>
  </body>
</html>`,
      hintBn: '`do { digits++; n = Math.floor(n / 10); } while (n > 0);` ব্যবহার করলে `0` সংখ্যার জন্যও আলাদা `if` ছাড়াই `1` অঙ্ক পাওয়া যায়!',
      hintEn: '`do...while` handles input `0` cleanly in a single loop with zero extra branching.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 33. JS Break & Continue
  // ────────────────────────────────────────────────────────────
  break: {
    shortTitleBn: 'Break ও Continue',
    shortTitleEn: 'Break & Continue',
    exercise: {
      promptBn:
        '`scores` তালিকাটি ঘুরে দেখার সময় `continue` দিয়ে `0` মানগুলো স্কিপ করো, এবং `999` (স্টপ মার্কার) পেলে `break` দিয়ে লুপ থামিয়ে দাও।',
      promptEn:
        'Loop through `scores`, skipping `0` values with `continue` and stopping the loop immediately when encountering sentinel `999` using `break`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const scores = [12, 0, 18, 0, 25, 999, 40];
      const valid = [];

      for (const s of scores) {
        // এখানে continue ও break বসাও
        valid.push(s);
      }

      document.getElementById('out').textContent = 'ফলাফল: ' + valid.join(', ');
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const scores = [12, 0, 18, 0, 25, 999, 40];
      const valid = [];

      for (const s of scores) {
        if (s === 0) continue;
        if (s === 999) break;
        valid.push(s);
      }

      document.getElementById('out').textContent = 'ফলাফল: ' + valid.join(', ');
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'নেস্টেড লুপে ভেতরের লুপের ভেতরে `break;` চালালে কোন লুপটি থামে?',
          questionEn: 'In a nested loop, which loop stops when `break;` runs inside the inner loop?',
          explanationBn: 'সাধারণ `break;` কেবল সবচেয়ে কাছের (ভেতরের) লুপটিই থামায়; বাইরের লুপ আগের মতোই চলতে থাকে।',
          explanationEn: 'A plain `break;` exits only the innermost enclosing loop.',
          options: [
            { textBn: 'শুধু ভেতরের লুপটি', textEn: 'Only the inner loop', isCorrect: true },
            { textBn: 'শুধু বাইরের লুপটি', textEn: 'Only the outer loop', isCorrect: false },
            { textBn: 'দুটো লুপই একসাথে থামে', textEn: 'Both loops stop at once', isCorrect: false },
            { textBn: 'কোনোটাই থামে না', textEn: 'Neither loop stops', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **প্রথম ম্যাচ সার্চার** বানাও: `users` অ্যারেতে ইউজারের লেখা নাম খুঁজে পাওয়া মাত্রই `break` দিয়ে লুপ থামিয়ে দেখাও কতটি ধাপে (check) সেটি পাওয়া গেছে।',
      briefEn:
        'Build a **first-match finder**: search `users` with a `for` loop, stop early with `break` on the first match, and display how many checks it took.',
      tasksBn: [
        'কেস-ইনসেন্সিটিভ তুলনার জন্য `.toLowerCase()` ব্যবহার করো।',
        'প্রতিটি ধাপে `checks++` বাড়াও।',
        'মিল পাওয়া মাত্রই `foundIndex = i; break;` করো।',
      ],
      tasksEn: [
        'Compare names case-insensitively with `.trim().toLowerCase()`.',
        'Track iterations with `let checks = 0;`.',
        'Stop immediately on match using `break;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="query" value="Rafi" placeholder="নাম লেখো" />
    <button id="findBtn" type="button">খুঁজে বের করো</button>
    <div id="out"></div>

    <script>
      const users = ['Asha', 'Rafi', 'Tania', 'Nabil', 'Sadia', 'Imran'];
      // এখানে for লুপ + break দিয়ে সার্চ করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="query" value="Rafi" placeholder="নাম লেখো" />
    <button id="findBtn" type="button">খুঁজে বের করো</button>
    <div id="out"></div>

    <script>
      const users = ['Asha', 'Rafi', 'Tania', 'Nabil', 'Sadia', 'Imran'];

      function search() {
        const q = document.getElementById('query').value.trim().toLowerCase();
        let foundIndex = -1;
        let checks = 0;

        for (let i = 0; i < users.length; i++) {
          checks++;
          if (users[i].toLowerCase() === q) {
            foundIndex = i;
            break;
          }
        }

        const out = document.getElementById('out');
        if (foundIndex >= 0) {
          out.textContent = users[foundIndex] + ' পাওয়া গেছে ইনডেক্স ' + foundIndex + '-এ (মোট চেক: ' + checks + ' বার)।';
        } else {
          out.textContent = 'পাওয়া যায়নি (মোট চেক: ' + checks + ' বার)।';
        }
      }

      document.getElementById('findBtn').addEventListener('click', search);
      search();
    </script>
  </body>
</html>`,
      hintBn: '`foundIndex` শুরুতে `-1` রাখলে লুপ শেষে `foundIndex >= 0` দিয়েই খুব সহজে বোঝা যায় আইটেমটি পাওয়া গেছে কি না।',
      hintEn: 'Initialize `foundIndex = -1` so `foundIndex >= 0` cleanly distinguishes match vs miss.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 34. JS Scope
  // ────────────────────────────────────────────────────────────
  scope: {
    shortTitleBn: 'স্কোপ (Scope)',
    shortTitleEn: 'Scope',
    exercise: {
      promptBn:
        '`if` ব্লকের ভেতরে `var msg` লেখায় এটি বাইরের `msg` কে বদলে ফেলছে! শুধু `var` বদলে `let` করে দাও যাতে বাইরের ও ভেতরের `msg` আলাদা থাকে।',
      promptEn:
        'Fix the unintended overwrite caused by `var` leaking out of the `if` block—change `var msg` inside the block to `let msg` so the outer value stays intact.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      let msg = 'বাইরের মেসেজ (সুরক্ষিত থাকা উচিত)';
      let innerMsg = '';

      if (true) {
        var msg = 'ভেতরের সাময়িক মেসেজ';
        innerMsg = msg;
      }

      document.getElementById('out').innerHTML =
        'ভেতরে: ' + innerMsg + '<br>' +
        'বাইরে: <strong>' + msg + '</strong>';
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      let msg = 'বাইরের মেসেজ (সুরক্ষিত থাকা উচিত)';
      let innerMsg = '';

      if (true) {
        let msg = 'ভেতরের সাময়িক মেসেজ';
        innerMsg = msg;
      }

      document.getElementById('out').innerHTML =
        'ভেতরে: ' + innerMsg + '<br>' +
        'বাইরে: <strong>' + msg + '</strong>';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি ফাংশনের ভেতরে `const secret = 123;` ঘোষণা করলে বাইরে থেকে তা অ্যাক্সেস করার চেষ্টা করলে কী হবে?',
          questionEn: 'What happens if you read `const secret = 123` from outside the function where it was declared?',
          explanationBn: 'ফাংশনের ভেতরের ভ্যারিয়েবল শুধু সেই ফাংশন স্কোপেই বেঁচে থাকে; বাইরে থেকে পড়লে `ReferenceError` দেয়।',
          explanationEn: 'Variables declared inside a function are local to that function; reading them outside throws a `ReferenceError`.',
          options: [
            { textBn: 'ReferenceError দেখাবে', textEn: 'Throws a `ReferenceError`', isCorrect: true },
            { textBn: '`undefined` দেখাবে', textEn: 'Returns `undefined`', isCorrect: false },
            { textBn: '`123` দেখাবে', textEn: 'Returns `123`', isCorrect: false },
            { textBn: '`null` দেখাবে', textEn: 'Returns `null`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **নিরাপদ কাউন্টার ফ্যাক্টরি (closure + scope)** বানাও: `createCounter()` ফাংশনটি ভেতরে একটি প্রাইভেট `let count = 0;` রাখবে এবং `{ inc, reset }` মেথড রিটার্ন করবে—বাইরের কোড সরাসরি `count` বদলাতে পারবে না!',
      briefEn:
        'Build a **private counter using function scope**: `createCounter()` hides `let count = 0` inside its scope and returns `{ inc, reset }` so external code cannot mutate `count` directly.',
      tasksBn: [
        '`createCounter()` ফাংশনের ভেতরে `let count = 0;` লেখো।',
        '`inc()` ও `reset()` ফাংশন দুটি রিটার্ন করো।',
        'প্লাস ও রিসেট বাটনে মেথড দুটি যুক্ত করো।',
      ],
      tasksEn: [
        'Keep `let count = 0;` private inside `createCounter()`.',
        'Return `{ inc, reset }` methods that return the updated count.',
        'Wire both buttons to update `#val`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; margin-right: 6px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #resetBtn { background: #64748b; color: #f8fafc; }
      #val { display: inline-block; margin-left: 10px; font-size: 22px; font-weight: bold; color: #4ade80; }
    </style>
  </head>
  <body>
    <button id="incBtn" type="button">+১ বাড়াও</button>
    <button id="resetBtn" type="button">রিসেট</button>
    <span id="val">0</span>

    <script>
      function createCounter() {
        let count = 0;
        // এখানে inc ও reset মেথড রিটার্ন করো
      }

      const counter = createCounter();
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; margin-right: 6px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #resetBtn { background: #64748b; color: #f8fafc; }
      #val { display: inline-block; margin-left: 10px; font-size: 22px; font-weight: bold; color: #4ade80; }
    </style>
  </head>
  <body>
    <button id="incBtn" type="button">+১ বাড়াও</button>
    <button id="resetBtn" type="button">রিসেট</button>
    <span id="val">0</span>

    <script>
      function createCounter() {
        let count = 0;
        return {
          inc() {
            count++;
            return count;
          },
          reset() {
            count = 0;
            return count;
          },
        };
      }

      const counter = createCounter();
      const val = document.getElementById('val');

      document.getElementById('incBtn').addEventListener('click', () => {
        val.textContent = counter.inc();
      });

      document.getElementById('resetBtn').addEventListener('click', () => {
        val.textContent = counter.reset();
      });
    </script>
  </body>
</html>`,
      hintBn: 'ভেতরের ফাংশনগুলো বাইরের `count` ভ্যারিয়েবলকে মনে রাখতে পারে—একেই JavaScript-এর **closure** বলে!',
      hintEn: 'Returned methods keep access to `count` even after `createCounter()` finishes—that is a **closure**.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 35. JS Hoisting
  // ────────────────────────────────────────────────────────────
  hoisting: {
    shortTitleBn: 'Hoisting ও TDZ',
    shortTitleEn: 'Hoisting',
    exercise: {
      promptBn:
        'নিচের কোডে `price` ঘোষণার আগেই ব্যবহার করায় TDZ `ReferenceError` ঘটছে! `const price = 250;` এবং `const tax = 25;` লাইন দুটি উপরে নিয়ে বাগটি ঠিক করো।',
      promptEn:
        'Fix the Temporal Dead Zone (`ReferenceError`) by moving `const price = 250;` and `const tax = 25;` above the line that calculates `total`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out">এরর চেক করো...</div>

    <script>
      const out = document.getElementById('out');
      const total = price + tax;
      out.textContent = 'মোট মূল্য: ' + total + ' টাকা';

      const price = 250;
      const tax = 25;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out">এরর চেক করো...</div>

    <script>
      const out = document.getElementById('out');
      const price = 250;
      const tax = 25;
      const total = price + tax;
      out.textContent = 'মোট মূল্য: ' + total + ' টাকা';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`console.log(score); var score = 90;` চালালে আউটপুট কী হবে?',
          questionEn: 'What does `console.log(score); var score = 90;` output?',
          explanationBn: '`var`-এর ক্ষেত্রে শুধু ঘোষণাটি (`var score;`) উপরে ওঠে, মান (`90`) ওঠে না—তাই আউটপুট হয় `undefined`।',
          explanationEn: 'Only the declaration `var score` hoists, not the assignment `= 90`, so it logs `undefined`.',
          options: [
            { textBn: 'undefined', textEn: '`undefined`', isCorrect: true },
            { textBn: '90', textEn: '`90`', isCorrect: false },
            { textBn: 'ReferenceError', textEn: 'ReferenceError', isCorrect: false },
            { textBn: 'null', textEn: '`null`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **Hoisting কুইজ ড্যাশবোর্ড** বানাও: তিনটি বাটন রাখো (`fn()`, `var`, `let`)—প্রতিটি বাটনে ক্লিক করলে একটি ছোট `try/catch` স্যাম্পল চালিয়ে আসলে কী ফলাফল বা এরর হয় তা `#out` বক্সে দেখাবে।',
      briefEn:
        'Build an **interactive hoisting lab**: wire three buttons (`Function`, `var`, `let`) that safely execute each hoisting scenario inside `try/catch` and display the exact result or error name in `#out`.',
      tasksBn: [
        'তিনটি বাটনে ক্লিক লিসেনার যুক্ত করো।',
        'প্রতিটি টেস্টে বাস্তব ফাংশন কল / `var` রিড / `try { let } catch` চালাও।',
        'ফলাফল ও ছোট ব্যাখ্যা `#out` বক্সে দেখাও।',
      ],
      tasksEn: [
        'Attach click handlers to all three buttons.',
        'Run real function declaration, `var`, and TDZ `let` checks inside `try/catch`.',
        'Display the live outcome and short reason in `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.6; }
    </style>
  </head>
  <body>
    <button id="btnFn" type="button">Function টেস্ট</button>
    <button id="btnVar" type="button">var টেস্ট</button>
    <button id="btnLet" type="button">let (TDZ) টেস্ট</button>
    <div id="out">যেকোনো বাটনে ক্লিক করে hoisting আচরণ দেখো।</div>

    <script>
      const out = document.getElementById('out');
      // তিনটি বাটনের লিসেনার লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.6; }
    </style>
  </head>
  <body>
    <button id="btnFn" type="button">Function টেস্ট</button>
    <button id="btnVar" type="button">var টেস্ট</button>
    <button id="btnLet" type="button">let (TDZ) টেস্ট</button>
    <div id="out">যেকোনো বাটনে ক্লিক করে hoisting আচরণ দেখো।</div>

    <script>
      const out = document.getElementById('out');

      document.getElementById('btnFn').addEventListener('click', () => {
        out.textContent = 'ফলাফল: "' + demo() + '" — পুরো ফাংশনটি উপরে hoist হয়েছে!';
        function demo() {
          return 'কাজ করছে!';
        }
      });

      document.getElementById('btnVar').addEventListener('click', () => {
        out.textContent = 'ফলাফল: ' + String(oldVal) + ' — ঘোষণা hoist হলেও মান হয়নি।';
        var oldVal = 42;
      });

      document.getElementById('btnLet').addEventListener('click', () => {
        try {
          out.textContent = modernVal;
        } catch (err) {
          out.textContent = 'এরর: ' + err.name + ' — TDZ তোমাকে ভুল ব্যবহার থেকে বাঁচিয়েছে!';
        }
        let modernVal = 42;
      });
    </script>
  </body>
</html>`,
      hintBn: 'প্রতিটি বাটনের কলব্যাক ফাংশনের নিজস্ব স্কোপের ভেতরে `function demo()`, `var`, ও `let` লিখলে একে অপরের ওপর প্রভাব ফেলবে না।',
      hintEn: 'Declare each test variable inside its own click handler callback so each scenario stays isolated.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 36. JS Arrow Functions
  // ────────────────────────────────────────────────────────────
  'arrow-functions': {
    shortTitleBn: 'Arrow Functions',
    shortTitleEn: 'Arrow Functions',
    exercise: {
      promptBn:
        'নিচের arrow ফাংশনটি `{ label: "Pro" }` অবজেক্ট রিটার্ন করার বদলে `undefined` দিচ্ছে! কার্লি ব্রেসকে প্রথম বন্ধনীতে মুড়ে `=> ({ label: "Pro" })` ঠিক করো।',
      promptEn:
        'Fix the concise arrow function so it returns `{ label: "Pro" }` instead of `undefined` by wrapping the object literal in parentheses.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      // এখানে অবজেক্ট লিটারালকে ( ) দিয়ে ঘোরো
      const makeTag = (name) => { label: name };
      const tag = makeTag('Pro');
      document.getElementById('out').textContent = 'ফলাফল: ' + (tag ? tag.label : 'undefined (বাগ!)');
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const makeTag = (name) => ({ label: name });
      const tag = makeTag('Pro');
      document.getElementById('out').textContent = 'ফলাফল: ' + (tag ? tag.label : 'undefined (বাগ!)');
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনটি এক লাইনের সংক্ষিপ্ত `double` arrow function?',
          questionEn: 'Which is a valid implicit-return arrow function that doubles `n`?',
          explanationBn: 'কার্লি ব্রেস ছাড়া এক লাইনের expression লিখলে সেটি স্বয়ংক্রিয়ভাবে রিটার্ন হয় (`n => n * 2`)।',
          explanationEn: 'Without curly braces, an arrow function implicitly returns the expression result.',
          options: [
            { textBn: 'const double = n => n * 2;', textEn: '`const double = n => n * 2;`', isCorrect: true },
            { textBn: 'const double = n => { n * 2 };', textEn: '`const double = n => { n * 2 };`', isCorrect: false },
            { textBn: 'const double = (n) { return n * 2; };', textEn: '`const double = (n) { return n * 2; };`', isCorrect: false },
            { textBn: 'const double = n -> n * 2;', textEn: '`const double = n -> n * 2;`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **প্রাইস পাইপলাইন** বানাও: তিনটি ছোট arrow ফাংশন লেখো (`applyDiscount`, `isAffordable`, `formatTk`) এবং চেইনিং (`.map().filter().map()`) দিয়ে `#out` বক্সে সুন্দর তালিকা দেখাও।',
      briefEn:
        'Build a **price pipeline** using three arrow helpers (`applyDiscount`, `isAffordable`, `formatPrice`) chained via `.map().filter().map()` into `#out`.',
      tasksBn: [
        '`applyDiscount = (p) => Math.round(p * 0.8)` লেখো (২০% ছাড়)।',
        '`isAffordable = (p) => p <= 500` দিয়ে ফিল্টার করো।',
        '`formatTk = (p) => p + " টাকা"` দিয়ে স্ট্রিংয়ে বদলে দেখাও।',
      ],
      tasksEn: [
        'Write `applyDiscount = (p) => Math.round(p * 0.8)`.',
        'Filter with `isAffordable = (p) => p <= 500`.',
        'Format with `formatPrice = (p) => "$" + p` and render into `#out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const rawPrices = [250, 600, 450, 900, 1200, 300];
      // তিনটি arrow ফাংশন লিখে চেইনিং করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const rawPrices = [250, 600, 450, 900, 1200, 300];
      const applyDiscount = (p) => Math.round(p * 0.8);
      const isAffordable = (p) => p <= 500;
      const formatTk = (p) => p + ' টাকা';

      const result = rawPrices
        .map(applyDiscount)
        .filter(isAffordable)
        .map(formatTk);

      document.getElementById('out').innerHTML =
        'মূল দাম: ' + rawPrices.join(', ') + '<br>' +
        '২০% ছাড় ও ৫০০-এর নিচে: <strong>' + result.join(' | ') + '</strong>';
    </script>
  </body>
</html>`,
      hintBn: '`.map(applyDiscount)` লিখলে আলাদা `(p) => applyDiscount(p)` মোড়ানোরও দরকার হয় না!',
      hintEn: 'Pass the named arrow functions directly to `.map(applyDiscount).filter(isAffordable)`.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 37. JS Destructuring
  // ────────────────────────────────────────────────────────────
  destructuring: {
    shortTitleBn: 'Destructuring',
    shortTitleEn: 'Destructuring',
    exercise: {
      promptBn:
        'নিচের `course` অবজেক্ট থেকে এক লাইনে `title`, `lessons`, এবং ডিফল্ট মানসহ `level = "Beginner"` destructure করে `#out` বক্সে দেখাও।',
      promptEn:
        'Destructure `title`, `lessons`, and `level = "Beginner"` from `course` in a single line and display them inside `#out`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const course = { title: 'Modern JavaScript', lessons: 50 };
      // এখানে destructuring লেখো

      document.getElementById('out').textContent = 'এখানে কোর্সের তথ্য দেখাও';
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const course = { title: 'Modern JavaScript', lessons: 50 };
      const { title, lessons, level = 'Beginner' } = course;

      document.getElementById('out').textContent =
        title + ' — ' + lessons + 'টি লেসন (' + level + ')';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অ্যারে `const rgb = [255, 128, 0];` থেকে শুধু প্রথম ও তৃতীয় মান বের করতে কোনটি সঠিক?',
          questionEn: 'How do you destructure only the first and third items from `const rgb = [255, 128, 0]`?',
          explanationBn: 'দুটি কমার মাঝে জায়গা খালি রাখলে দ্বিতীয় ইনডেক্সটি স্কিপ হয়ে যায়।',
          explanationEn: 'An empty slot between commas skips the middle array element.',
          options: [
            { textBn: 'const [r, , b] = rgb;', textEn: '`const [r, , b] = rgb;`', isCorrect: true },
            { textBn: 'const [r, b] = rgb;', textEn: '`const [r, b] = rgb;`', isCorrect: false },
            { textBn: 'const { r, b } = rgb;', textEn: '`const { r, b } = rgb;`', isCorrect: false },
            { textBn: 'const [r, skip, b] = rgb.firstLast;', textEn: '`const [r, skip, b] = rgb.firstLast;`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **প্রোফাইল কার্ড রেন্ডারার** বানাও: `renderCard({ name, role = "Learner", stats: { done = 0 } })` ফাংশনে নেস্টেড destructuring ব্যবহার করে `profiles` অ্যারে থেকে কার্ড তৈরি করো।',
      briefEn:
        'Build a **profile card renderer** using parameter and nested destructuring: `renderCard({ name, role = "Learner", stats: { done = 0 } })` renders cards for each user in `profiles`.',
      tasksBn: [
        '`renderCard` প্যারামিটারেই nested destructuring ও default মান দাও।',
        '`.map(renderCard).join("")` দিয়ে `#grid` এলিমেন্টে বসাও।',
        'যার `role` নেই তার জন্য স্বয়ংক্রিয়ভাবে `"Learner"` দেখাবে।',
      ],
      tasksEn: [
        'Use nested destructuring with defaults in `renderCard` signature.',
        'Render all cards into `#grid` using `.map(renderCard).join("")`.',
        'Verify missing `role` automatically falls back to `"Learner"`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #grid { display: grid; gap: 10px; }
      .card { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="grid"></div>

    <script>
      const profiles = [
        { name: 'আশা', role: 'Mentor', stats: { done: 48 } },
        { name: 'রাফি', stats: { done: 19 } },
      ];

      // এখানে nested destructuring দিয়ে renderCard লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #grid { display: grid; gap: 10px; }
      .card { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="grid"></div>

    <script>
      const profiles = [
        { name: 'আশা', role: 'Mentor', stats: { done: 48 } },
        { name: 'রাফি', stats: { done: 19 } },
      ];

      const renderCard = ({ name, role = 'Learner', stats: { done = 0 } = {} }) =>
        '<div class="card"><strong>' + name + '</strong> · ' + role + '<br>সম্পন্ন লেসন: ' + done + '</div>';

      document.getElementById('grid').innerHTML = profiles.map(renderCard).join('');
    </script>
  </body>
</html>`,
      hintBn: '`stats: { done = 0 } = {}` লিখলে কোনো ইউজারের `stats` অবজেক্ট অনুপস্থিত থাকলেও এরর হবে না!',
      hintEn: 'Adding `= {}` after the nested `stats` pattern protects against missing `stats` objects.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 38. JS Spread & Rest
  // ────────────────────────────────────────────────────────────
  'spread-rest': {
    shortTitleBn: 'Spread ও Rest',
    shortTitleEn: 'Spread & Rest',
    exercise: {
      promptBn:
        'Spread (`...`) ব্যবহার করে `frontend` ও `backend` অ্যারে দুটি জুড়ে `fullStack` অ্যারে বানাও—খেয়াল রাখবে যেন মূল অ্যারে দুটি অপরিবর্তিত থাকে।',
      promptEn:
        'Use the spread operator (`...`) to combine `frontend` and `backend` into a new `fullStack` array without mutating either original array.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const frontend = ['HTML', 'CSS', 'JS'];
      const backend = ['Node', 'PostgreSQL'];
      // এখানে spread দিয়ে fullStack তৈরি করো
      const fullStack = [];

      document.getElementById('out').innerHTML =
        'Full Stack: ' + fullStack.join(', ') + '<br>' +
        'frontend দৈর্ঘ্য: ' + frontend.length;
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const frontend = ['HTML', 'CSS', 'JS'];
      const backend = ['Node', 'PostgreSQL'];
      const fullStack = [...frontend, ...backend];

      document.getElementById('out').innerHTML =
        'Full Stack: ' + fullStack.join(', ') + '<br>' +
        'frontend দৈর্ঘ্য: ' + frontend.length;
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ফাংশন সিগনেচারটি সঠিক **Rest** প্যারামিটার ব্যবহার করে?',
          questionEn: 'Which function signature places the **rest** parameter legally?',
          explanationBn: 'Rest প্যারামিটার (`...rest`) সবসময় প্যারামিটার তালিকার **সবার শেষে** থাকতে হয়।',
          explanationEn: 'A rest parameter must always be the final parameter in the function signature.',
          options: [
            { textBn: 'function log(title, ...tags) {}', textEn: '`function log(title, ...tags) {}`', isCorrect: true },
            { textBn: 'function log(...tags, title) {}', textEn: '`function log(...tags, title) {}`', isCorrect: false },
            { textBn: 'function log(...a, ...b) {}', textEn: '`function log(...a, ...b) {}`', isCorrect: false },
            { textBn: 'function log(tags...) {}', textEn: '`function log(tags...) {}`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **ইমিউটেবল কার্ট আপডেটার** বানাও: বাটনে ক্লিক করলে `addItem(cart, item)` ফাংশন `.push()` ছাড়া **spread (`[...cart, item]`)** দিয়ে নতুন কার্ট রিটার্ন করবে, এবং আগের ও বর্তমান আইটেম সংখ্যা আলাদা করে দেখাবে।',
      briefEn:
        'Build an **immutable cart updater**: clicking the button calls `addItem(cart, name)` returning `[...cart, name]` instead of mutating via `.push()`, showing both previous and next item lists.',
      tasksBn: [
        '`const addItem = (list, item) => [...list, item];` লেখো।',
        'প্রতিবার ক্লিকে `prev = cart`, `cart = addItem(cart, nextItem)` আপডেট করো।',
        '`prev` অপরিবর্তিত থাকে তা UI-তে দেখাও।',
      ],
      tasksEn: [
        'Write `const addItem = (list, item) => [...list, item];`.',
        'Save `prev = cart` before replacing `cart = addItem(cart, item)`.',
        'Display both `prev` and `cart` counts to confirm immutability.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="addBtn" type="button">+ আইটেম যোগ করো</button>
    <div id="out"></div>

    <script>
      let cart = ['নোটবুক'];
      let step = 1;
      // এখানে immutable addItem লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="addBtn" type="button">+ আইটেম যোগ করো</button>
    <div id="out"></div>

    <script>
      const addItem = (list, item) => [...list, item];
      let cart = ['নোটবুক'];
      let step = 1;
      const out = document.getElementById('out');

      document.getElementById('addBtn').addEventListener('click', () => {
        const prev = cart;
        cart = addItem(cart, 'পেন #' + step++);
        out.innerHTML =
          'আগের কার্ট (' + prev.length + '): ' + prev.join(', ') + '<br>' +
          'নতুন কার্ট (' + cart.length + '): <strong>' + cart.join(', ') + '</strong>';
      });
      out.textContent = 'শুরু: ' + cart.join(', ');
    </script>
  </body>
</html>`,
      hintBn: '`prev` ও `cart` দুটির দৈর্ঘ্য আলাদা থাকবে—এটিই প্রমাণ করে যে React/Redux স্টাইলে মূল অ্যারেটি বদলানো হয়নি!',
      hintEn: 'Seeing `prev.length` stay strictly smaller than `cart.length` confirms immutability.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 39. JS JSON
  // ────────────────────────────────────────────────────────────
  json: {
    shortTitleBn: 'JSON ফরম্যাট',
    shortTitleEn: 'JS JSON',
    exercise: {
      promptBn:
        'নিচের ভাঙা JSON স্ট্রিংটি (`single quotes` ও `trailing comma`) ঠিক করো যাতে `JSON.parse()` কোনো এরর ছাড়াই অবজেক্ট তৈরি করতে পারে।',
      promptEn:
        'Fix the broken JSON string (unquoted key, single quotes, and trailing comma) so `JSON.parse()` parses it cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      // এই JSON স্ট্রিংটি বৈধ JSON বানাও
      const raw = "{ name: 'Tania', score: 90, }";
      try {
        const data = JSON.parse(raw);
        document.getElementById('out').textContent = 'সফল: ' + data.name + ' (' + data.score + ')';
      } catch (err) {
        document.getElementById('out').textContent = 'এরর: ' + err.message;
      }
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const raw = '{"name": "Tania", "score": 90}';
      try {
        const data = JSON.parse(raw);
        document.getElementById('out').textContent = 'সফল: ' + data.name + ' (' + data.score + ')';
      } catch (err) {
        document.getElementById('out').textContent = 'এরর: ' + err.message;
      }
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি JavaScript অবজেক্টকে সুন্দর ২-স্পেস ইনডেন্টসহ JSON স্ট্রিংয়ে রূপান্তর করতে কী লিখবে?',
          questionEn: 'How do you pretty-print a JS object as JSON with 2-space indentation?',
          explanationBn: '`JSON.stringify(obj, null, 2)`-এর তৃতীয় প্যারামিটার `2` প্রতিটি লেভেলে ২ স্পেস ইনডেন্ট যোগ করে।',
          explanationEn: 'Passing `2` as the third argument (`space`) formats the JSON output cleanly.',
          options: [
            { textBn: 'JSON.stringify(obj, null, 2)', textEn: '`JSON.stringify(obj, null, 2)`', isCorrect: true },
            { textBn: 'JSON.parse(obj, 2)', textEn: '`JSON.parse(obj, 2)`', isCorrect: false },
            { textBn: 'JSON.format(obj, 2)', textEn: '`JSON.format(obj, 2)`', isCorrect: false },
            { textBn: 'obj.toJSON(2)', textEn: '`obj.toJSON(2)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **লাইভ JSON ফরম্যাটার** বানাও: টেক্সটএরিয়ায় যেকোনো JSON লিখে বাটনে ক্লিক করলে সেটি `JSON.parse()` ও `JSON.stringify(data, null, 2)` করে সুন্দরভাবে সাজিয়ে দেখাবে—ভুল হলে লাল রঙে এরর দেখাবে।',
      briefEn:
        'Build a **live JSON formatter**: parse user input from a textarea and pretty-print it with 2-space indentation, or display a red validation error if invalid.',
      tasksBn: [
        '`try / catch`-এর ভেতরে `JSON.parse()` চালাও।',
        'বৈধ হলে `JSON.stringify(obj, null, 2)` দিয়ে `<pre>` আপডেট করো।',
        'অবৈধ হলে এরর মেসেজ লাল রঙে দেখাও।',
      ],
      tasksEn: [
        'Parse inside `try / catch`.',
        'Format valid objects with `JSON.stringify(obj, null, 2)`.',
        'Show a clear red error message on invalid syntax.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      textarea { width: 100%; height: 64px; padding: 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; font-family: monospace; box-sizing: border-box; }
      button { margin-top: 8px; padding: 7px 14px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      pre { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; overflow-x: auto; }
    </style>
  </head>
  <body>
    <textarea id="input">{"app":"DevSchool","tracks":["HTML","CSS","JS"]}</textarea>
    <button id="fmtBtn" type="button">ফরম্যাট করো</button>
    <pre id="out"></pre>

    <script>
      // JSON.parse ও JSON.stringify(obj, null, 2) লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      textarea { width: 100%; height: 64px; padding: 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; font-family: monospace; box-sizing: border-box; }
      button { margin-top: 8px; padding: 7px 14px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      pre { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; overflow-x: auto; }
    </style>
  </head>
  <body>
    <textarea id="input">{"app":"DevSchool","tracks":["HTML","CSS","JS"]}</textarea>
    <button id="fmtBtn" type="button">ফরম্যাট করো</button>
    <pre id="out"></pre>

    <script>
      const out = document.getElementById('out');

      function formatJson() {
        const raw = document.getElementById('input').value;
        try {
          const parsed = JSON.parse(raw);
          out.style.color = '#4ade80';
          out.textContent = JSON.stringify(parsed, null, 2);
        } catch (err) {
          out.style.color = '#f87171';
          out.textContent = 'অবৈধ JSON: ' + err.message;
        }
      }

      document.getElementById('fmtBtn').addEventListener('click', formatJson);
      formatJson();
    </script>
  </body>
</html>`,
      hintBn: '`<pre>` ট্যাগে `textContent` দিলে লাইন ব্রেক ও ইনডেন্টেশন হুবহু ঠিক থাকে এবং XSS ঝুঁকিও থাকে না!',
      hintEn: 'Write formatted output into `<pre>` using `.textContent` to preserve indentation safely.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 40. JS Error Handling
  // ────────────────────────────────────────────────────────────
  'error-handling': {
    shortTitleBn: 'Error Handling',
    shortTitleEn: 'Error Handling',
    exercise: {
      promptBn:
        'একটি `safeDivide(a, b)` ফাংশনে `b === 0` হলে `throw new Error("শূন্য দিয়ে ভাগ করা যাবে না!")` ছুড়ো এবং `try / catch`-এর ভেতরে ধরে `#out` বক্সে সুন্দর বার্তা দেখাও।',
      promptEn:
        'Throw a custom `Error` inside `safeDivide(a, b)` when `b === 0`, catch it with `try / catch`, and display the message cleanly in `#out`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      function safeDivide(a, b) {
        // b === 0 হলে throw new Error(...) লেখো
        return a / b;
      }

      try {
        document.getElementById('out').textContent = 'ফলাফল: ' + safeDivide(10, 0);
      } catch (err) {
        document.getElementById('out').textContent = 'ধরা পড়া এরর: ' + err.message;
      }
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      function safeDivide(a, b) {
        if (b === 0) {
          throw new Error('শূন্য দিয়ে ভাগ করা যাবে না!');
        }
        return a / b;
      }

      try {
        document.getElementById('out').textContent = 'ফলাফল: ' + safeDivide(10, 0);
      } catch (err) {
        document.getElementById('out').textContent = 'ধরা পড়া এরর: ' + err.message;
      }
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'খালি `catch (err) {}` ব্লক লেখা কেন খারাপ অভ্যাস?',
          questionEn: 'Why is an empty `catch (err) {}` block considered a bad practice?',
          explanationBn: 'এটি এরর চুপচাপ গিলে ফেলে—ফলে বাগ লুকিয়ে থাকে এবং পরে সমস্যাটি খুঁজে বের করা অত্যন্ত কঠিন হয়ে যায়।',
          explanationEn: 'Empty catch blocks swallow failures silently, hiding bugs and making debugging much harder.',
          options: [
            { textBn: 'এরর লুকিয়ে রাখে, তাই ডিবাগ করা খুব কঠিন হয়', textEn: 'Silently swallows errors and hides real bugs', isCorrect: true },
            { textBn: 'JavaScript-এ খালি `catch` সিনট্যাক্স এরর দেয়', textEn: 'Throws a SyntaxError immediately', isCorrect: false },
            { textBn: 'ব্রাউজারকে স্বয়ংক্রিয়ভাবে রিস্টার্ট করে', textEn: 'Restarts the browser tab', isCorrect: false },
            { textBn: 'সব ভ্যারিয়েবলকে `null` করে দেয়', textEn: 'Resets all variables to `null`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **পাসওয়ার্ড ভ্যালিডেটর (`try / catch / finally`)** বানাও: পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের না হলে বা সংখ্যা না থাকলে `throw new Error(...)` ছুড়ো, `catch`-এ লাল বার্তা দেখাও, এবং `finally`-তে `"সর্বশেষ যাচাই সম্পন্ন"` স্ট্যাটাস আপডেট করো।',
      briefEn:
        'Build a **password validator using `try / catch / finally`**: throw descriptive errors if shorter than 8 characters or missing a digit, show errors in red inside `catch`, and update the last-checked timestamp inside `finally`.',
      tasksBn: [
        'দৈর্ঘ্য `< 8` ও সংখ্যা (`/[0-9]/`) না থাকলে `throw new Error(...)` করো।',
        '`catch (err)` ব্লকে `err.message` লাল রঙে দেখাও।',
        '`finally` ব্লকে `#meta` এলিমেন্টে `"শেষ যাচাই: HH:MM:SS"` দেখাও।',
      ],
      tasksEn: [
        'Throw errors if `pwd.length < 8` or `!/\\d/.test(pwd)`.',
        'Render `err.message` in red inside `catch`.',
        'Update `#meta` with the check timestamp inside `finally`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #msg { margin-top: 10px; font-weight: bold; }
      #meta { margin-top: 6px; font-size: 12px; color: #94a3b8; }
    </style>
  </head>
  <body>
    <input id="pwd" type="text" placeholder="পাসওয়ার্ড লেখো" value="abc123" />
    <button id="btn" type="button">যাচাই করো</button>
    <div id="msg"></div>
    <div id="meta"></div>

    <script>
      // try / catch / finally দিয়ে ভ্যালিডেটর লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #msg { margin-top: 10px; font-weight: bold; }
      #meta { margin-top: 6px; font-size: 12px; color: #94a3b8; }
    </style>
  </head>
  <body>
    <input id="pwd" type="text" placeholder="পাসওয়ার্ড লেখো" value="abc123" />
    <button id="btn" type="button">যাচাই করো</button>
    <div id="msg"></div>
    <div id="meta"></div>

    <script>
      const msg = document.getElementById('msg');
      const meta = document.getElementById('meta');

      function check() {
        const pwd = document.getElementById('pwd').value;
        try {
          if (pwd.length < 8) {
            throw new Error('পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।');
          }
          if (!/\\d/.test(pwd)) {
            throw new Error('অন্তত একটি সংখ্যা (0–9) থাকতে হবে।');
          }
          msg.style.color = '#4ade80';
          msg.textContent = 'শক্তিশালী পাসওয়ার্ড! গ্রহণযোগ্য।';
        } catch (err) {
          msg.style.color = '#f87171';
          msg.textContent = err.message;
        } finally {
          meta.textContent = 'শেষ যাচাই: ' + new Date().toLocaleTimeString();
        }
      }

      document.getElementById('btn').addEventListener('click', check);
      check();
    </script>
  </body>
</html>`,
      hintBn: '`finally` ব্লকে সময় আপডেট রাখলে পাসওয়ার্ড সঠিক হোক বা ভুল, প্রতিবার ক্লিকের পর সময়টা ঠিকই বদলে যাবে।',
      hintEn: 'Putting the timestamp update in `finally` guarantees it refreshes on both pass and fail.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 41. JS Callbacks
  // ────────────────────────────────────────────────────────────
  callbacks: {
    shortTitleBn: 'Callbacks',
    shortTitleEn: 'Callbacks',
    exercise: {
      promptBn:
        'নিচের `setTimeout(showReady(), 900)` লাইনটিতে কলব্যাকটি দেরি না করে **সাথে সাথেই** চলে যাচ্ছে! শুধু `()` সরিয়ে ফাংশন রেফারেন্স পাস করো যাতে ঠিক ০.৯ সেকেন্ড পর লেখাটি বদলায়।',
      promptEn:
        'Fix `setTimeout(showReady(), 900)` so `showReady` runs *after* 900 ms instead of executing immediately.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #status { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="status">প্রস্তুত হচ্ছে...</div>

    <script>
      const status = document.getElementById('status');
      function showReady() {
        status.textContent = 'কলব্যাক ঠিক সময়মতো চলেছে!';
        status.style.color = '#4ade80';
      }

      // এখানে showReady() থেকে () সরাও
      setTimeout(showReady(), 900);
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #status { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="status">প্রস্তুত হচ্ছে...</div>

    <script>
      const status = document.getElementById('status');
      function showReady() {
        status.textContent = 'কলব্যাক ঠিক সময়মতো চলেছে!';
        status.style.color = '#4ade80';
      }

      setTimeout(showReady, 900);
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফাংশন ঐচ্ছিক কলব্যাক `cb` নিলে সেটি কল করার আগে সবচেয়ে নিরাপদ চেক কোনটি?',
          questionEn: 'What is the safest way to invoke an optional callback parameter `cb`?',
          explanationBn: '`typeof cb === "function"` চেক করে নিলে কেউ কলব্যাক না পাঠালেও বা ভুল টাইপ পাঠালেও TypeError হয় না।',
          explanationEn: 'Checking `typeof cb === "function"` guarantees invoking `cb` will not throw a TypeError.',
          options: [
            { textBn: 'if (typeof cb === "function") cb(data);', textEn: '`if (typeof cb === "function") cb(data);`', isCorrect: true },
            { textBn: 'if (cb.length > 0) cb(data);', textEn: '`if (cb.length > 0) cb(data);`', isCorrect: false },
            { textBn: 'if (cb === true) cb(data);', textEn: '`if (cb === true) cb(data);`', isCorrect: false },
            { textBn: 'cb(data); // কোনো চেক ছাড়াই', textEn: '`cb(data);` (no check)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **কাস্টম ক্যালকুলেটর কলব্যাক** বানাও: `calculate(a, b, operation)` ফাংশন তৈরি করো যা যেকোনো অপারেশন কলব্যাক (`add`, `multiply`, `subtract`) নিয়ে `#out` বক্সে ফলাফল দেখাবে।',
      briefEn:
        'Build a **higher-order calculator**: write `calculate(a, b, operation)` that accepts any math callback (`add`, `subtract`, `multiply`) and displays the result in `#out`.',
      tasksBn: [
        '`calculate(a, b, op)` ফাংশনে `typeof op === "function"` চেক করো।',
        'তিনটি ছোট arrow কলব্যাক (`add`, `sub`, `mul`) লেখো।',
        'তিনটি বাটনে ক্লিক করে `#out` আপডেট করো।',
      ],
      tasksEn: [
        'Write `calculate(a, b, op)` with a `typeof op === "function"` guard.',
        'Create `add`, `sub`, and `mul` callback functions.',
        'Wire all three buttons to call `calculate` with the matching callback.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 70px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; margin-right: 6px; }
      button { padding: 7px 12px; margin: 8px 6px 0 0; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-weight: bold; }
    </style>
  </head>
  <body>
    <input id="a" type="number" value="12" />
    <input id="b" type="number" value="4" />
    <br />
    <button id="addBtn" type="button">যোগ (+)</button>
    <button id="subBtn" type="button">বিয়োগ (-)</button>
    <button id="mulBtn" type="button">গুণ (×)</button>
    <div id="out">একটি অপারেশন বাছাই করো।</div>

    <script>
      // calculate(a, b, op) ও তিনটি কলব্যাক লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 70px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; margin-right: 6px; }
      button { padding: 7px 12px; margin: 8px 6px 0 0; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-weight: bold; }
    </style>
  </head>
  <body>
    <input id="a" type="number" value="12" />
    <input id="b" type="number" value="4" />
    <br />
    <button id="addBtn" type="button">যোগ (+)</button>
    <button id="subBtn" type="button">বিয়োগ (-)</button>
    <button id="mulBtn" type="button">গুণ (×)</button>
    <div id="out">একটি অপারেশন বাছাই করো।</div>

    <script>
      const add = (x, y) => x + y;
      const sub = (x, y) => x - y;
      const mul = (x, y) => x * y;

      function calculate(op, label) {
        if (typeof op !== 'function') return;
        const a = Number(document.getElementById('a').value) || 0;
        const b = Number(document.getElementById('b').value) || 0;
        document.getElementById('out').textContent = label + ' = ' + op(a, b);
      }

      document.getElementById('addBtn').addEventListener('click', () => calculate(add, 'যোগফল'));
      document.getElementById('subBtn').addEventListener('click', () => calculate(sub, 'বিয়োগফল'));
      document.getElementById('mulBtn').addEventListener('click', () => calculate(mul, 'গুণফল'));
    </script>
  </body>
</html>`,
      hintBn: 'একই `calculate` ফাংশনকে আলাদা আলাদা কলব্যাক পাঠিয়ে পুনর্ব্যবহার করলে ডুপ্লিকেট কোড একদম কমে যায়!',
      hintEn: 'Passing different callback functions into one `calculate` helper avoids duplicating input parsing logic.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 42. JS Promises
  // ────────────────────────────────────────────────────────────
  promises: {
    shortTitleBn: 'Promises',
    shortTitleEn: 'Promises',
    exercise: {
      promptBn:
        'একটি `checkStock(qty)` Promise বানাও: `qty > 0` হলে `resolve("স্টকে আছে!")`, নাহলে `reject(new Error("স্টক শেষ!"))` করো এবং `.then()` / `.catch()` দিয়ে `#out` আপডেট করো।',
      promptEn:
        'Complete `checkStock(qty)` returning a Promise that resolves when `qty > 0` and rejects otherwise, then handle both states with `.then()` and `.catch()`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out">চেক হচ্ছে...</div>

    <script>
      const out = document.getElementById('out');

      function checkStock(qty) {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            // এখানে qty > 0 হলে resolve, নাহলে reject করো
          }, 500);
        });
      }

      checkStock(0)
        .then((msg) => {
          out.style.color = '#4ade80';
          out.textContent = msg;
        })
        .catch((err) => {
          out.style.color = '#f87171';
          out.textContent = err.message;
        });
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out">চেক হচ্ছে...</div>

    <script>
      const out = document.getElementById('out');

      function checkStock(qty) {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            if (qty > 0) {
              resolve('স্টকে আছে (' + qty + 'টি বাকি)!');
            } else {
              reject(new Error('দুঃখিত, স্টক শেষ!'));
            }
          }, 500);
        });
      }

      checkStock(0)
        .then((msg) => {
          out.style.color = '#4ade80';
          out.textContent = msg;
        })
        .catch((err) => {
          out.style.color = '#f87171';
          out.textContent = err.message;
        });
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.then()` চেইনের মাঝখানে একটি নতুন মান রিটার্ন না করলে পরের `.then(val => ...)` কী পাবে?',
          questionEn: 'What does the next `.then(val => ...)` receive if the previous `.then()` forgets to `return` a value?',
          explanationBn: 'কোনো ফাংশন কিছু রিটার্ন না করলে তা স্বয়ংক্রিয়ভাবে `undefined` রিটার্ন করে, তাই পরের `.then()` পাবে `undefined`।',
          explanationEn: 'Without an explicit `return`, the previous `.then()` resolves to `undefined`.',
          options: [
            { textBn: 'undefined', textEn: '`undefined`', isCorrect: true },
            { textBn: 'আগের মানটিই আবার পাবে', textEn: 'The previous value unchanged', isCorrect: false },
            { textBn: 'null', textEn: '`null`', isCorrect: false },
            { textBn: 'SyntaxError দেখাবে', textEn: 'Throws a SyntaxError', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **প্যারালাল স্ট্যাটাস চেকার (`Promise.allSettled`)** বানাও: তিনটি ভিন্ন সার্ভিস (`Auth`, `Database`, `Mail`) একসাথে চেক করো—যার মধ্যে `Mail` ব্যর্থ হলেও সবগুলোর ফলাফল রঙিন স্ট্যাটাসসহ `#list` বক্সে দেখাবে।',
      briefEn:
        'Build a **service health checker** with `Promise.allSettled()`: check `Auth` (ok), `Database` (ok), and `Mail` (fails) concurrently and render every result without crashing on the failure.',
      tasksBn: [
        'প্রতিটি সার্ভিসের জন্য আলাদা Promise তৈরি করো (`Mail` reject হবে)।',
        '`Promise.allSettled([...])` দিয়ে সবগুলো একসাথে চালাও।',
        '`status === "fulfilled"` হলে সবুজ ও `"rejected"` হলে লাল রঙে দেখাও।',
      ],
      tasksEn: [
        'Create three Promises where `Mail` rejects after a delay.',
        'Await/chain `Promise.allSettled([auth, db, mail])`.',
        'Render green for `fulfilled` and red for `rejected` in `#list`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #list { margin-top: 12px; display: grid; gap: 6px; font-family: monospace; }
      .row { padding: 8px 10px; border-radius: 6px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <button id="checkBtn" type="button">সব সার্ভিস চেক করো</button>
    <div id="list"></div>

    <script>
      const service = (name, ok, ms) =>
        new Promise((resolve, reject) =>
          setTimeout(() => (ok ? resolve(name + ': সচল') : reject(new Error(name + ': সংযোগ ব্যর্থ'))), ms)
        );
      // Promise.allSettled দিয়ে তিনটি সার্ভিস চেক করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 14px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #list { margin-top: 12px; display: grid; gap: 6px; font-family: monospace; }
      .row { padding: 8px 10px; border-radius: 6px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <button id="checkBtn" type="button">সব সার্ভিস চেক করো</button>
    <div id="list"></div>

    <script>
      const service = (name, ok, ms) =>
        new Promise((resolve, reject) =>
          setTimeout(() => (ok ? resolve(name + ': সচল') : reject(new Error(name + ': সংযোগ ব্যর্থ'))), ms)
        );

      const list = document.getElementById('list');

      document.getElementById('checkBtn').addEventListener('click', () => {
        list.innerHTML = '<div class="row">সব সার্ভিস যাচাই হচ্ছে...</div>';
        Promise.allSettled([
          service('Auth', true, 400),
          service('Database', true, 650),
          service('Mail', false, 500),
        ]).then((results) => {
          list.innerHTML = results
            .map((r) => {
              if (r.status === 'fulfilled') {
                return '<div class="row" style="color:#4ade80">✔ ' + r.value + '</div>';
              }
              return '<div class="row" style="color:#f87171">✖ ' + r.reason.message + '</div>';
            })
            .join('');
        });
      });
    </script>
  </body>
</html>`,
      hintBn: '`allSettled`-এর ফলাফলে সফল আইটেমে থাকে `r.value`, আর ব্যর্থ আইটেমে থাকে `r.reason`!',
      hintEn: 'In `allSettled()` entries, read `r.value` for `fulfilled` and `r.reason` for `rejected`.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 43. JS Async / Await
  // ────────────────────────────────────────────────────────────
  'async-await': {
    shortTitleBn: 'Async / Await',
    shortTitleEn: 'Async / Await',
    exercise: {
      promptBn:
        'নিচের `showUser()` ফাংশনে `await` না থাকায় UI-তে `[object Promise]` দেখাচ্ছে! `async` ও `await` ঠিকভাবে বসিয়ে প্রকৃত নাম দেখাও।',
      promptEn:
        'Fix `showUser()` so it awaits `getUser()` inside an `async` function instead of printing `[object Promise]`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out">লোড হচ্ছে...</div>

    <script>
      const getUser = () =>
        new Promise((res) => setTimeout(() => res('সাদিয়া'), 500));

      // এখানে async ও await ব্যবহার করো
      function showUser() {
        const name = getUser();
        document.getElementById('out').textContent = 'স্বাগতম, ' + name + '!';
      }

      showUser();
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out">লোড হচ্ছে...</div>

    <script>
      const getUser = () =>
        new Promise((res) => setTimeout(() => res('সাদিয়া'), 500));

      async function showUser() {
        const name = await getUser();
        document.getElementById('out').textContent = 'স্বাগতম, ' + name + '!';
      }

      showUser();
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো সাধারণ (non-async) ফাংশনের ভেতরে সরাসরি `await` লিখলে কী হয়?',
          questionEn: 'What happens if you use `await` directly inside a regular (non-`async`) function?',
          explanationBn: '`await` কেবল `async` ফাংশনের ভেতরেই (বা ES module টপ-লেভেলে) বৈধ—সাধারণ ফাংশনে দিলে SyntaxError দেয়।',
          explanationEn: 'JavaScript throws a `SyntaxError` because `await` is only allowed inside `async` functions or top-level ES modules.',
          options: [
            { textBn: 'SyntaxError দেখাবে', textEn: 'Throws a `SyntaxError`', isCorrect: true },
            { textBn: 'স্বয়ংক্রিয়ভাবে ফাংশনটি `async` হয়ে যাবে', textEn: 'Automatically turns the function `async`', isCorrect: false },
            { textBn: '`undefined` রিটার্ন করবে', textEn: 'Silently returns `undefined`', isCorrect: false },
            { textBn: 'কাজটি সিঙ্ক্রোনাসভাবে চলবে', textEn: 'Runs synchronously without error', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **টাইমারসহ প্যারালাল লোডার** বানাও: বাটনে ক্লিক করলে `loadUser()` (৬০০ms) এবং `loadStats()` (৬০০ms) `await Promise.all([...])` দিয়ে সমান্তরালে লোড করো, এবং `performance.now()` দিয়ে দেখিয়ে দাও পুরো কাজটি ~১.২ সেকেন্ডের বদলে ~০.৬ সেকেন্ডেই শেষ হয়েছে!',
      briefEn:
        'Build a **parallel loader with elapsed timer**: load two 600ms mock requests concurrently using `await Promise.all([...])` and show total elapsed milliseconds (~600ms instead of ~1200ms).',
      tasksBn: [
        '`const start = performance.now();` দিয়ে সময় মাপা শুরু করো।',
        '`await Promise.all([loadUser(), loadStats()])` চালাও।',
        '`try / catch / finally` দিয়ে বাটন disable/enable ও মোট সময় দেখাও।',
      ],
      tasksEn: [
        'Capture `const start = performance.now();` before awaiting.',
        'Run both requests together with `await Promise.all(...)`.',
        'Reset `btn.disabled` inside `finally` and print elapsed ms.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      button:disabled { opacity: 0.6; cursor: wait; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="goBtn" type="button">প্যারালাল লোড শুরু করো</button>
    <div id="out"></div>

    <script>
      const wait = (ms, val) => new Promise((res) => setTimeout(() => res(val), ms));
      const loadUser = () => wait(600, 'ইমরান');
      const loadStats = () => wait(600, '৪৫টি লেসন সম্পন্ন');

      // এখানে async function loadAll() লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      button:disabled { opacity: 0.6; cursor: wait; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="goBtn" type="button">প্যারালাল লোড শুরু করো</button>
    <div id="out"></div>

    <script>
      const wait = (ms, val) => new Promise((res) => setTimeout(() => res(val), ms));
      const loadUser = () => wait(600, 'ইমরান');
      const loadStats = () => wait(600, '৪৫টি লেসন সম্পন্ন');

      const btn = document.getElementById('goBtn');
      const out = document.getElementById('out');

      async function loadAll() {
        btn.disabled = true;
        out.textContent = 'দুটি রিকোয়েস্ট একসাথে চলছে...';
        const start = performance.now();

        try {
          const [user, stats] = await Promise.all([loadUser(), loadStats()]);
          const elapsed = Math.round(performance.now() - start);
          out.innerHTML =
            'ব্যবহারকারী: ' + user + '<br>' +
            'অগ্রগতি: ' + stats + '<br>' +
            '<strong>মোট সময়: ' + elapsed + ' ms</strong>';
        } catch (err) {
          out.textContent = 'এরর: ' + err.message;
        } finally {
          btn.disabled = false;
        }
      }

      btn.addEventListener('click', loadAll);
    </script>
  </body>
</html>`,
      hintBn: '`Promise.all` ব্যবহারের ফলে দুটি ৬০০ms কাজ একসাথেই চলে, তাই মোট সময় ~৬০০–৬৩০ms-এর আশেপাশে থাকবে।',
      hintEn: 'Because both timers start together, elapsed time stays around ~600ms rather than ~1200ms.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 44. JS DOM Intro
  // ────────────────────────────────────────────────────────────
  'dom-intro': {
    shortTitleBn: 'DOM পরিচিতি',
    shortTitleEn: 'DOM Intro',
    exercise: {
      promptBn:
        'একটি DOM বাগ ঠিক করো: `#missingBox` এলিমেন্টটি পেজে নেই, তাই সরাসরি `.textContent` বদলাতে গেলে ক্র্যাশ করছে! আগে `if (box)` চেক বসাও এবং আসল `#realBox` এলিমেন্টের লেখা বদলাও।',
      promptEn:
        'Guard against the `null` selector crash on `#missingBox` with `if (missingBox)`, then safely update `#realBox`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #realBox { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="realBox">আপডেটের অপেক্ষায়...</div>

    <script>
      const missingBox = document.getElementById('missingBox');
      // নিচের লাইনটি null এরর দেবে! if (missingBox) চেক যোগ করো
      missingBox.textContent = 'এটি নেই!';

      const realBox = document.getElementById('realBox');
      realBox.textContent = 'DOM নিরাপদে আপডেট হয়েছে!';
      realBox.style.color = '#4ade80';
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #realBox { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="realBox">আপডেটের অপেক্ষায়...</div>

    <script>
      const missingBox = document.getElementById('missingBox');
      if (missingBox) {
        missingBox.textContent = 'এটি নেই!';
      }

      const realBox = document.getElementById('realBox');
      realBox.textContent = 'DOM নিরাপদে আপডেট হয়েছে!';
      realBox.style.color = '#4ade80';
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML পেজে `<script>` ট্যাগ `<head>`-এর ভেতরে রেখে DOM এলিমেন্ট দ্রুত নিরাপদে ধরতে চাইলে কোন অ্যাট্রিবিউট যোগ করা উচিত?',
          questionEn: 'Which `<script>` attribute ensures an external script waits until the HTML document is parsed before running?',
          explanationBn: '`defer` অ্যাট্রিবিউট HTML পার্সিং চলাকালে ফাইল ডাউনলোড করে রাখে কিন্তু পুরো DOM তৈরি হওয়ার পরেই চালায়।',
          explanationEn: '`defer` downloads the script in parallel and executes it only after HTML parsing finishes.',
          options: [
            { textBn: 'defer', textEn: '`defer`', isCorrect: true },
            { textBn: 'loop', textEn: '`loop`', isCorrect: false },
            { textBn: 'readonly', textEn: '`readonly`', isCorrect: false },
            { textBn: 'hidden', textEn: '`hidden`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **মিনি DOM এক্সপ্লোরার** বানাও: একটি কার্ডের ভেতর থাকা `<h3>`, `<p>`, ও `<button>` এলিমেন্টগুলোকে `parentElement`, `children.length`, ও `nextElementSibling` দিয়ে পড়ে রিপোর্ট তৈরি করে `#report` বক্সে দেখাও।',
      briefEn:
        'Build a **mini DOM explorer**: read `#heroCard` using `children.length`, `parentElement.tagName`, and `nextElementSibling.tagName` and print the live structure inside `#report`.',
      tasksBn: [
        '`#heroCard` ও `#heroTitle` সিলেক্ট করো।',
        '`children.length`, `parentElement.id`, ও `nextElementSibling.textContent` পড়ো।',
        'তথ্যগুলো সুন্দরভাবে `#report` বক্সে দেখাও।',
      ],
      tasksEn: [
        'Select `#heroCard` and `#heroTitle`.',
        'Read `card.children.length`, `title.parentElement.id`, and `title.nextElementSibling.textContent`.',
        'Render the DOM tree summary inside `#report`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #heroCard { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #38bdf8; }
      #report { margin-top: 10px; padding: 10px; border-radius: 8px; background: #020617; font-family: monospace; line-height: 1.7; color: #38bdf8; }
    </style>
  </head>
  <body>
    <article id="heroCard">
      <h3 id="heroTitle">স্বাগতম!</h3>
      <p>DOM ট্রির প্রতিটি ট্যাগই একটি নোড।</p>
      <button type="button">অ্যাকশন</button>
    </article>
    <div id="report"></div>

    <script>
      // এখানে DOM প্রোপার্টি পড়ে #report পূরণ করো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #heroCard { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #38bdf8; }
      #report { margin-top: 10px; padding: 10px; border-radius: 8px; background: #020617; font-family: monospace; line-height: 1.7; color: #38bdf8; }
    </style>
  </head>
  <body>
    <article id="heroCard">
      <h3 id="heroTitle">স্বাগতম!</h3>
      <p>DOM ট্রির প্রতিটি ট্যাগই একটি নোড।</p>
      <button type="button">অ্যাকশন</button>
    </article>
    <div id="report"></div>

    <script>
      const card = document.getElementById('heroCard');
      const title = document.getElementById('heroTitle');
      const sibling = title.nextElementSibling;

      document.getElementById('report').innerHTML =
        'card.tagName: ' + card.tagName + '<br>' +
        'card.children.length: ' + card.children.length + '<br>' +
        'title.parentElement.id: #' + title.parentElement.id + '<br>' +
        'nextElementSibling: ' + sibling.tagName + ' → "' + sibling.textContent + '"';
    </script>
  </body>
</html>`,
      hintBn: '`tagName` সবসময় বড় হাতের অক্ষরে আসে (যেমন `ARTICLE`, `P`, `BUTTON`)।',
      hintEn: 'Note that `el.tagName` returns uppercase HTML names like `ARTICLE` and `P`.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 45. JS DOM Selectors
  // ────────────────────────────────────────────────────────────
  'dom-selectors': {
    shortTitleBn: 'DOM Selectors',
    shortTitleEn: 'DOM Selectors',
    exercise: {
      promptBn:
        '`querySelectorAll(".tag")` থেকে পাওয়া `NodeList`-এ সরাসরি `.map()` কল করায় এরর হচ্ছে! `[...document.querySelectorAll(".tag")]` করে আসল Array বানিয়ে সব ট্যাগের লেখা `#out` বক্সে দেখাও।',
      promptEn:
        'Convert the `NodeList` returned by `querySelectorAll(".tag")` into an Array with `[...]` so `.map()` works cleanly and prints every tag label.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tag { display: inline-block; margin: 0 6px 8px 0; padding: 4px 10px; border-radius: 999px; background: #1e293b; border: 1px solid #475569; }
      #out { margin-top: 8px; padding: 10px; border-radius: 8px; background: #020617; font-family: monospace; color: #4ade80; }
    </style>
  </head>
  <body>
    <span class="tag">HTML</span>
    <span class="tag">CSS</span>
    <span class="tag">JavaScript</span>
    <div id="out"></div>

    <script>
      // এখানে NodeList কে [... ] দিয়ে Array বানাও
      const tags = document.querySelectorAll('.tag');
      const labels = tags.map((el) => el.textContent);
      document.getElementById('out').textContent = 'ট্যাগসমূহ: ' + labels.join(' | ');
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tag { display: inline-block; margin: 0 6px 8px 0; padding: 4px 10px; border-radius: 999px; background: #1e293b; border: 1px solid #475569; }
      #out { margin-top: 8px; padding: 10px; border-radius: 8px; background: #020617; font-family: monospace; color: #4ade80; }
    </style>
  </head>
  <body>
    <span class="tag">HTML</span>
    <span class="tag">CSS</span>
    <span class="tag">JavaScript</span>
    <div id="out"></div>

    <script>
      const tags = [...document.querySelectorAll('.tag')];
      const labels = tags.map((el) => el.textContent);
      document.getElementById('out').textContent = 'ট্যাগসমূহ: ' + labels.join(' | ');
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'পেজে একাধিক `.btn` বাটন থাকলেও `document.querySelector(".btn")` কয়টি এলিমেন্ট রিটার্ন করে?',
          questionEn: 'If a page contains 5 elements with class `.btn`, how many does `document.querySelector(".btn")` return?',
          explanationBn: '`querySelector()` সবসময় শুধু **প্রথম** ম্যাচ করা এলিমেন্টটিই রিটার্ন করে; সবগুলো চাইলে `querySelectorAll()` লাগে।',
          explanationEn: '`querySelector()` always returns only the first matching element (or `null`); use `querySelectorAll()` for all matches.',
          options: [
            { textBn: 'শুধু প্রথম ম্যাচ করা ১টি এলিমেন্ট', textEn: 'Only the first matching element', isCorrect: true },
            { textBn: 'সব ৫টি এলিমেন্টের অ্যারে', textEn: 'An array of all 5 elements', isCorrect: false },
            { textBn: 'শেষের এলিমেন্টটি', textEn: 'Only the last matching element', isCorrect: false },
            { textBn: 'একটি `HTMLCollection`', textEn: 'A live `HTMLCollection`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **লাইভ তালিকা সার্চ ফিল্টার** বানাও: `#search` ইনপুটে কিছু লিখলেই `querySelectorAll("#topics li")` ঘুরে মিল থাকা আইটেমগুলো দেখাও এবং বাকিগুলো লুকিয়ে (`style.display = "none"`) দাও—সাথে মোট ম্যাচ সংখ্যা দেখাও!',
      briefEn:
        'Build a **live list search filter**: typing into `#search` scans `querySelectorAll("#topics li")`, hides non-matching rows, and displays the live matched count in `#count`.',
      tasksBn: [
        '`input` ইভেন্ট লিসেনারে সার্চ টেক্সটকে `.trim().toLowerCase()` করো।',
        'প্রতিটি `<li>`-এর লেখার সাথে `.includes(q)` চেক করে show/hide করো।',
        'মোট কয়টি আইটেম দেখা যাচ্ছে তা `#count` এলিমেন্টে আপডেট করো।',
      ],
      tasksEn: [
        'Normalize the search text with `.trim().toLowerCase()` on every `input` event.',
        'Toggle `li.style.display` based on `.includes(q)`.',
        'Update `#count` with the total visible items.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #count { margin: 8px 0; font-size: 13px; color: #94a3b8; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
      li { padding: 8px 10px; border-radius: 6px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="search" type="search" placeholder="টপিক সার্চ করো (যেমন: JS, DOM, Async)..." />
    <div id="count"></div>
    <ul id="topics">
      <li>JS Functions</li>
      <li>JS Arrays & Methods</li>
      <li>Async & Await</li>
      <li>Promises & Callbacks</li>
      <li>DOM Selectors</li>
      <li>DOM Events</li>
    </ul>

    <script>
      // querySelectorAll দিয়ে লাইভ ফিল্টার লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #count { margin: 8px 0; font-size: 13px; color: #94a3b8; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
      li { padding: 8px 10px; border-radius: 6px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="search" type="search" placeholder="টপিক সার্চ করো (যেমন: JS, DOM, Async)..." />
    <div id="count"></div>
    <ul id="topics">
      <li>JS Functions</li>
      <li>JS Arrays & Methods</li>
      <li>Async & Await</li>
      <li>Promises & Callbacks</li>
      <li>DOM Selectors</li>
      <li>DOM Events</li>
    </ul>

    <script>
      const input = document.getElementById('search');
      const countEl = document.getElementById('count');
      const items = document.querySelectorAll('#topics li');

      function applyFilter() {
        const q = input.value.trim().toLowerCase();
        let visible = 0;

        items.forEach((li) => {
          const match = li.textContent.toLowerCase().includes(q);
          li.style.display = match ? 'block' : 'none';
          if (match) visible++;
        });

        countEl.textContent = 'দেখানো হচ্ছে: ' + visible + ' / ' + items.length + 'টি টপিক';
      }

      input.addEventListener('input', applyFilter);
      applyFilter();
    </script>
  </body>
</html>`,
      hintBn: '`applyFilter()` শুরুতেও একবার কল করে রাখো যাতে সার্চ করার আগেই মোট টপিক সংখ্যা দেখা যায়।',
      hintEn: 'Call `applyFilter()` once on load so the initial count displays right away.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 46. JS DOM HTML & CSS
  // ────────────────────────────────────────────────────────────
  'dom-html-css': {
    shortTitleBn: 'DOM HTML ও CSS',
    shortTitleEn: 'DOM HTML & CSS',
    exercise: {
      promptBn:
        'একটি XSS নিরাপত্তা বাগ ঠিক করো: নিচে ইউজারের ইনপুট সরাসরি `innerHTML`-এ বসানো হয়েছে—ফলে `<b>` বা স্ক্রিপ্ট রান হয়ে যাচ্ছে! `innerHTML` বদলে নিরাপদ `textContent` ব্যবহার করো।',
      promptEn:
        'Fix the XSS bug by replacing `preview.innerHTML = input.value` with `preview.textContent = input.value` so submitted HTML renders safely as literal text.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; box-sizing: border-box; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #preview { margin-top: 10px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="bio" value="<b>হ্যালো</b> <em style='color:red'>XSS টেস্ট!</em>" />
    <div id="preview"></div>

    <script>
      const input = document.getElementById('bio');
      const preview = document.getElementById('preview');

      function update() {
        // এখানে innerHTML বদলে textContent করো
        preview.innerHTML = input.value;
      }

      input.addEventListener('input', update);
      update();
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; box-sizing: border-box; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #preview { margin-top: 10px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="bio" value="<b>হ্যালো</b> <em style='color:red'>XSS টেস্ট!</em>" />
    <div id="preview"></div>

    <script>
      const input = document.getElementById('bio');
      const preview = document.getElementById('preview');

      function update() {
        preview.textContent = input.value;
      }

      input.addEventListener('input', update);
      update();
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'নতুন একটি `<li>` ট্যাগ বানিয়ে `<ul>`-এর শেষে যোগ করার আধুনিক ও নিরাপদ উপায় কোনটি?',
          questionEn: 'Which sequence cleanly creates and appends a new `<li>` element without re-parsing existing list HTML?',
          explanationBn: '`document.createElement("li")` দিয়ে নোড বানিয়ে `textContent` বসিয়ে `ul.append(li)` করলে বিদ্যমান ইভেন্ট লিসেনার অক্ষুণ্ণ থাকে।',
          explanationEn: '`createElement` + `textContent` + `append` inserts the node directly without tearing down existing listeners.',
          options: [
            { textBn: 'const li = document.createElement("li"); li.textContent = txt; ul.append(li);', textEn: '`createElement("li")` + `textContent` + `ul.append(li)`', isCorrect: true },
            { textBn: 'ul.innerHTML += "<li>" + txt + "</li>";', textEn: '`ul.innerHTML += "<li>" + txt + "</li>"`', isCorrect: false },
            { textBn: 'document.write("<li>" + txt + "</li>");', textEn: '`document.write("<li>" + txt + "</li>")`', isCorrect: false },
            { textBn: 'ul.push("<li>" + txt + "</li>");', textEn: '`ul.push("<li>" + txt + "</li>")`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **থিম ও ফন্ট সাইজ সুইচার** বানাও: বাটনগুলোতে ক্লিক করে `#box`-এ `classList.toggle("light")` দিয়ে ডার্ক/লাইট থিম বদলাও এবং `A+` / `A-` বাটনে `style.fontSize` বাড়াও-কমাও (১৪px–২৪px সীমার মধ্যে)।',
      briefEn:
        'Build a **theme & font-size switcher**: toggle dark/light mode with `classList.toggle("light")` and clamp font size between `14px` and `24px` using `A+` / `A-` buttons.',
      tasksBn: [
        'থিম বাটনে `box.classList.toggle("light")` যুক্ত করো।',
        '`let size = 16;` রেখে `Math.min(24, size + 2)` ও `Math.max(14, size - 2)` ব্যবহার করো।',
        '`box.style.fontSize = size + "px"` আপডেট করো।',
      ],
      tasksEn: [
        'Toggle the `.light` class on `#box`.',
        'Clamp `size` between `14` and `24` with `Math.max`/`Math.min`.',
        'Apply `box.style.fontSize = size + "px"` and update `#sizeLabel`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bar { display: flex; gap: 6px; margin-bottom: 10px; align-items: center; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #box { padding: 14px; border-radius: 10px; background: #1e293b; color: #f8fafc; border: 1px solid #334155; font-size: 16px; transition: 0.2s; }
      #box.light { background: #f8fafc; color: #0f172a; border-color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div class="bar">
      <button id="themeBtn" type="button">থিম বদলাও</button>
      <button id="decBtn" type="button">A-</button>
      <button id="incBtn" type="button">A+</button>
      <span id="sizeLabel">16px</span>
    </div>
    <div id="box">JavaScript দিয়ে ক্লাস ও স্টাইল নিয়ন্ত্রণ করা খুব সহজ!</div>

    <script>
      let size = 16;
      const box = document.getElementById('box');
      const label = document.getElementById('sizeLabel');
      // তিনটি বাটনের লিসেনার লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bar { display: flex; gap: 6px; margin-bottom: 10px; align-items: center; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #box { padding: 14px; border-radius: 10px; background: #1e293b; color: #f8fafc; border: 1px solid #334155; font-size: 16px; transition: 0.2s; }
      #box.light { background: #f8fafc; color: #0f172a; border-color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div class="bar">
      <button id="themeBtn" type="button">থিম বদলাও</button>
      <button id="decBtn" type="button">A-</button>
      <button id="incBtn" type="button">A+</button>
      <span id="sizeLabel">16px</span>
    </div>
    <div id="box">JavaScript দিয়ে ক্লাস ও স্টাইল নিয়ন্ত্রণ করা খুব সহজ!</div>

    <script>
      let size = 16;
      const box = document.getElementById('box');
      const label = document.getElementById('sizeLabel');

      function applySize(next) {
        size = Math.min(24, Math.max(14, next));
        box.style.fontSize = size + 'px';
        label.textContent = size + 'px';
      }

      document.getElementById('themeBtn').addEventListener('click', () => {
        box.classList.toggle('light');
      });
      document.getElementById('incBtn').addEventListener('click', () => applySize(size + 2));
      document.getElementById('decBtn').addEventListener('click', () => applySize(size - 2));
    </script>
  </body>
</html>`,
      hintBn: '`applySize()` নামে একটি ছোট হেল্পার বানালে `A+` ও `A-` দুটি বাটনেই clamp লজিক পুনর্ব্যবহার করা যাবে।',
      hintEn: 'Centralize clamping inside `applySize(next)` so both buttons share the same bounds.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 47. JS DOM Event Listeners
  // ────────────────────────────────────────────────────────────
  'dom-events': {
    shortTitleBn: 'DOM Events',
    shortTitleEn: 'DOM Events',
    exercise: {
      promptBn:
        'একটি ডেলিগেটেড ক্লিক লিসেনার সম্পূর্ণ করো: `#tabs` কন্টেইনারে **একটি মাত্র লিসেনার** বসিয়ে `e.target.closest("button")` দিয়ে কোন ট্যাবে ক্লিক হয়েছে তা `#activeTab` বক্সে দেখাও এবং `.active` ক্লাস সরাও/যোগ করো।',
      promptEn:
        'Use a **single delegated click listener** on `#tabs` with `e.target.closest("button")` to move the `.active` class and show the selected tab name inside `#activeTab`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #tabs { display: flex; gap: 6px; margin-bottom: 10px; }
      button { padding: 7px 14px; border: none; border-radius: 6px; background: #334155; color: #f8fafc; font-weight: bold; cursor: pointer; }
      button.active { background: #f59e0b; color: #1c1917; }
      #activeTab { padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="tabs">
      <button class="active" data-tab="Overview" type="button">Overview</button>
      <button data-tab="Lessons" type="button">Lessons</button>
      <button data-tab="Quiz" type="button">Quiz</button>
    </div>
    <div id="activeTab">বর্তমান ট্যাব: Overview</div>

    <script>
      const tabs = document.getElementById('tabs');
      const output = document.getElementById('activeTab');

      tabs.addEventListener('click', (e) => {
        // এখানে closest('button') দিয়ে .active ক্লাস ও output আপডেট করো
      });
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #tabs { display: flex; gap: 6px; margin-bottom: 10px; }
      button { padding: 7px 14px; border: none; border-radius: 6px; background: #334155; color: #f8fafc; font-weight: bold; cursor: pointer; }
      button.active { background: #f59e0b; color: #1c1917; }
      #activeTab { padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="tabs">
      <button class="active" data-tab="Overview" type="button">Overview</button>
      <button data-tab="Lessons" type="button">Lessons</button>
      <button data-tab="Quiz" type="button">Quiz</button>
    </div>
    <div id="activeTab">বর্তমান ট্যাব: Overview</div>

    <script>
      const tabs = document.getElementById('tabs');
      const output = document.getElementById('activeTab');

      tabs.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
        output.textContent = 'বর্তমান ট্যাব: ' + btn.dataset.tab;
      });
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাটনের ভেতরে `<span>` আইকন থাকলে ডেলিগেশনে `e.target` এর বদলে `e.target.closest("button")` ব্যবহার করা ভালো কেন?',
          questionEn: 'Why is `e.target.closest("button")` safer than checking `e.target.tagName === "BUTTON"`?',
          explanationBn: 'ইউজার যদি বাটনের ভেতরের `<span>` বা আইকনে ক্লিক করে, `e.target` হয় ওই ভেতরের ট্যাগ; কিন্তু `closest("button")` নিরাপদে পুরো বাটনটি খুঁজে বের করে।',
          explanationEn: 'Clicking a nested icon or `<span>` makes `e.target` the child node; `.closest("button")` walks up to the button reliably.',
          options: [
            { textBn: 'ভেতরের আইকন বা `<span>`-এ ক্লিক করলেও আসল `<button>` খুঁজে পায়', textEn: 'Finds the `<button>` even when a child icon or `<span>` is clicked', isCorrect: true },
            { textBn: 'এটি CSS গ্রিড তৈরি করে', textEn: 'Creates a CSS grid layout', isCorrect: false },
            { textBn: 'পেজ রিলোড আটকে দেয়', textEn: 'Replaces `event.preventDefault()`', isCorrect: false },
            { textBn: 'শুধু ডাবল-ক্লিক ধরে', textEn: 'Only fires on double-clicks', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **ক্যারেক্টার কাউন্টার ও কীবোর্ড শর্টকাট ফর্ম** বানাও: টেক্সটএরিয়ায় সর্বোচ্চ ১০০ অক্ষরের কাউন্ট দেখাও (৮০+ হলে হলুদ/লাল), এবং `Ctrl+Enter` বা সাবমিট বাটনে মেসেজ পোস্ট করো (`e.preventDefault()`)।',
      briefEn:
        'Build a **composer with live character limit and `Ctrl+Enter` submit**: count up to 100 chars (turning amber/red near the limit) and append safe messages without reloading.',
      tasksBn: [
        '`input` ইভেন্টে বর্তমান দৈর্ঘ্য ও রঙ আপডেট করো।',
        '`keydown` ইভেন্টে `(e.ctrlKey || e.metaKey) && e.key === "Enter"` ধরে সাবমিট করো।',
        '`submit` ইভেন্টে `e.preventDefault()` দিয়ে নিরাপদে `#feed`-এ পোস্ট যোগ করো।',
      ],
      tasksEn: [
        'Track character length on `input` (warn at >= 80, cap at 100).',
        'Support `Ctrl+Enter` / `Cmd+Enter` submit via `keydown`.',
        'Append each message safely using `textContent` and reset the textarea.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      textarea { width: 100%; height: 64px; box-sizing: border-box; padding: 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      .bar { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #feed { margin-top: 10px; display: grid; gap: 6px; }
      .post { padding: 8px 10px; border-radius: 6px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <form id="postForm">
      <textarea id="msg" maxlength="100" placeholder="মন্তব্য লেখো (Ctrl+Enter দিয়েও পোস্ট হবে)..."></textarea>
      <div class="bar">
        <span id="counter">0 / 100</span>
        <button type="submit">পোস্ট করো</button>
      </div>
    </form>
    <div id="feed"></div>

    <script>
      // input, keydown, ও submit ইভেন্ট লিসেনার লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      textarea { width: 100%; height: 64px; box-sizing: border-box; padding: 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      .bar { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; }
      button { padding: 6px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #feed { margin-top: 10px; display: grid; gap: 6px; }
      .post { padding: 8px 10px; border-radius: 6px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <form id="postForm">
      <textarea id="msg" maxlength="100" placeholder="মন্তব্য লেখো (Ctrl+Enter দিয়েও পোস্ট হবে)..."></textarea>
      <div class="bar">
        <span id="counter">0 / 100</span>
        <button type="submit">পোস্ট করো</button>
      </div>
    </form>
    <div id="feed"></div>

    <script>
      const form = document.getElementById('postForm');
      const msg = document.getElementById('msg');
      const counter = document.getElementById('counter');
      const feed = document.getElementById('feed');

      function updateCounter() {
        const len = msg.value.length;
        counter.textContent = len + ' / 100';
        counter.style.color = len >= 95 ? '#f87171' : len >= 80 ? '#facc15' : '#94a3b8';
      }

      function addPost() {
        const text = msg.value.trim();
        if (!text) return;
        const div = document.createElement('div');
        div.className = 'post';
        div.textContent = text;
        feed.prepend(div);
        msg.value = '';
        updateCounter();
      }

      msg.addEventListener('input', updateCounter);
      msg.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          addPost();
        }
      });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        addPost();
      });
    </script>
  </body>
</html>`,
      hintBn: 'নতুন পোস্ট সবার উপরে দেখাতে `feed.append(div)`-এর বদলে `feed.prepend(div)` ব্যবহার করো।',
      hintEn: 'Use `feed.prepend(div)` so the newest message appears at the top.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 48. JS Fetch API
  // ────────────────────────────────────────────────────────────
  'fetch-api': {
    shortTitleBn: 'Fetch API',
    shortTitleEn: 'Fetch API',
    exercise: {
      promptBn:
        'নিচের `readApi(res)` ফাংশনে `res.ok` চেক করা হয়নি—ফলে 500 সার্ভার এররেও এটি ভুলভাবে JSON পড়ার চেষ্টা করছে! `if (!res.ok) throw new Error(...)` যোগ করে ঠিক করো।',
      promptEn:
        'Add the missing `if (!res.ok)` guard inside `readApi(res)` so HTTP 500 errors throw cleanly instead of parsing the error body as valid data.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      async function readApi(res) {
        // এখানে if (!res.ok) throw new Error(...) বসাও
        return await res.json();
      }

      const errorResponse = new Response(JSON.stringify({ msg: 'Internal Error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });

      const out = document.getElementById('out');
      readApi(errorResponse)
        .then((d) => {
          out.style.color = '#facc15';
          out.textContent = 'বাগ! এরর রেসপন্স সফল ধরা হয়েছে: ' + JSON.stringify(d);
        })
        .catch((err) => {
          out.style.color = '#4ade80';
          out.textContent = 'ঠিক আছে! ধরা পড়া এরর: ' + err.message;
        });
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      async function readApi(res) {
        if (!res.ok) {
          throw new Error('HTTP Error ' + res.status);
        }
        return await res.json();
      }

      const errorResponse = new Response(JSON.stringify({ msg: 'Internal Error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });

      const out = document.getElementById('out');
      readApi(errorResponse)
        .then((d) => {
          out.style.color = '#facc15';
          out.textContent = 'বাগ! এরর রেসপন্স সফল ধরা হয়েছে: ' + JSON.stringify(d);
        })
        .catch((err) => {
          out.style.color = '#4ade80';
          out.textContent = 'ঠিক আছে! ধরা পড়া এরর: ' + err.message;
        });
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`const res = await fetch(url);` থেকে JSON ডেটা অবজেক্টে রূপান্তর করতে কোন লাইনটি লিখতে হয়?',
          questionEn: 'How do you parse a JSON response body after `const res = await fetch(url)`?',
          explanationBn: '`res.json()` একটি Promise রিটার্ন করে, তাই এর আগেও অবশ্যই `await` দিতে হয়।',
          explanationEn: '`res.json()` is asynchronous and returns a Promise, so you must `await` it.',
          options: [
            { textBn: 'const data = await res.json();', textEn: '`const data = await res.json();`', isCorrect: true },
            { textBn: 'const data = JSON.parse(res);', textEn: '`const data = JSON.parse(res);`', isCorrect: false },
            { textBn: 'const data = res.body.json;', textEn: '`const data = res.body.json;`', isCorrect: false },
            { textBn: 'const data = res.toObject();', textEn: '`const data = res.toObject();`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **HTTP স্ট্যাটাস ড্যাশবোর্ড** বানাও: একটি `mockFetch(status)` হেল্পার লেখো যা বাস্তব `new Response()` রিটার্ন করে—বাটনগুলোতে ক্লিক করলে (`200`, `401`, `404`, `500`) সঠিক স্ট্যাটাস বার্তা ও রঙ `#out`-এ দেখাবে।',
      briefEn:
        'Build an **HTTP status handler lab**: wire buttons for `200`, `401`, `404`, and `500` through a `mockFetch(status)` returning real `Response` objects, mapping each status cleanly via `try / catch`.',
      tasksBn: [
        '`mockFetch(status)` ফাংশনে বাস্তব `new Response(...)` তৈরি করো।',
        '`if (!res.ok)` হলে স্ট্যাটাস কোড অনুযায়ী স্পষ্ট বাংলা/ইংরেজি এরর ছুড়ো।',
        '`catch (err)`-এ লাল রঙে এরর ও `200`-এ সবুজ রঙে JSON ডেটা দেখাও।',
      ],
      tasksEn: [
        'Return real `new Response(...)` objects from `mockFetch(status)`.',
        'Check `if (!res.ok)` and throw clear status-specific messages.',
        'Render green JSON summary on `200` and red error messages on failures.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; gap: 6px; flex-wrap: wrap; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #334155; color: #f8fafc; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div class="row" id="btns">
      <button data-code="200" type="button">200 OK</button>
      <button data-code="401" type="button">401 Unauthorized</button>
      <button data-code="404" type="button">404 Not Found</button>
      <button data-code="500" type="button">500 Server Error</button>
    </div>
    <div id="out">যেকোনো স্ট্যাটাস বাটনে ক্লিক করো।</div>

    <script>
      // Event delegation + async mockFetch(code) লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; gap: 6px; flex-wrap: wrap; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #334155; color: #f8fafc; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div class="row" id="btns">
      <button data-code="200" type="button">200 OK</button>
      <button data-code="401" type="button">401 Unauthorized</button>
      <button data-code="404" type="button">404 Not Found</button>
      <button data-code="500" type="button">500 Server Error</button>
    </div>
    <div id="out">যেকোনো স্ট্যাটাস বাটনে ক্লিক করো।</div>

    <script>
      const out = document.getElementById('out');

      async function mockFetch(status) {
        const payload = status === 200
          ? { ok: true, user: 'রাফি', role: 'Student' }
          : { ok: false };
        return new Response(JSON.stringify(payload), {
          status,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      document.getElementById('btns').addEventListener('click', async (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const code = Number(btn.dataset.code);
        try {
          const res = await mockFetch(code);
          if (res.status === 401) throw new Error('লগইন করা প্রয়োজন (401)');
          if (res.status === 404) throw new Error('তথ্য পাওয়া যায়নি (404)');
          if (!res.ok) throw new Error('সার্ভার সমস্যা (HTTP ' + res.status + ')');
          const data = await res.json();
          out.style.color = '#4ade80';
          out.textContent = '200 OK → ' + data.user + ' (' + data.role + ')';
        } catch (err) {
          out.style.color = '#f87171';
          out.textContent = err.message;
        }
      });
    </script>
  </body>
</html>`,
      hintBn: 'সবগুলো বাটনে আলাদা লিসেনার না দিয়ে আগের লেসনের **Event Delegation** ব্যবহার করলে কোড অনেক পরিষ্কার থাকে!',
      hintEn: 'Reuse event delegation on `#btns` to keep the status handler concise.',
    },
  },

  // ────────────────────────────────────────────────────────────
  // 49. JS Local Storage
  // ────────────────────────────────────────────────────────────
  'local-storage': {
    shortTitleBn: 'Local Storage',
    shortTitleEn: 'Local Storage',
    exercise: {
      promptBn:
        'নিচে `prefs` অবজেক্টটি `JSON.stringify()` ছাড়াই `localStorage`-এ সেভ করায় `"[object Object]"` হয়ে যাচ্ছে! সেভ ও রিড করার সময় যথাক্রমে `JSON.stringify` এবং `JSON.parse` ব্যবহার করো।',
      promptEn:
        'Fix the storage bug by serializing `prefs` with `JSON.stringify()` on save and parsing it back with `JSON.parse()` inside `try / catch`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const KEY = 'devschool_ex_prefs';
      const prefs = { theme: 'dark', fontSize: 16 };

      try {
        // এখানে JSON.stringify(prefs) ব্যবহার করো
        localStorage.setItem(KEY, prefs);
        // এখানে JSON.parse(...) ব্যবহার করো
        const loaded = localStorage.getItem(KEY);
        document.getElementById('out').textContent =
          'থিম: ' + loaded.theme + ' | ফন্ট: ' + loaded.fontSize + ' (raw: ' + loaded + ')';
      } catch (err) {
        document.getElementById('out').textContent = 'স্টোরেজ এরর: ' + err.message;
      }
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const KEY = 'devschool_ex_prefs';
      const prefs = { theme: 'dark', fontSize: 16 };

      try {
        localStorage.setItem(KEY, JSON.stringify(prefs));
        const loaded = JSON.parse(localStorage.getItem(KEY));
        document.getElementById('out').textContent =
          'থিম: ' + loaded.theme + ' | ফন্ট: ' + loaded.fontSize + 'px';
      } catch (err) {
        document.getElementById('out').textContent = 'স্টোরেজ এরর: ' + err.message;
      }
    </script>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ধরনের তথ্য **কখনো** `localStorage`-এ রাখা নিরাপদ নয়?',
          questionEn: 'Which type of data should **never** be stored in `localStorage`?',
          explanationBn: 'ব্রাউজারের যেকোনো JavaScript স্ক্রিপ্ট `localStorage` পড়তে পারে, তাই পাসওয়ার্ড, সিক্রেট কী বা সংবেদনশীল টোকেন সেখানে রাখা ঝুঁকিপূর্ণ।',
          explanationEn: 'Any script on the page can read `localStorage`, so secrets, passwords, and sensitive tokens must never live there.',
          options: [
            { textBn: 'পাসওয়ার্ড, API সিক্রেট ও সংবেদনশীল টোকেন', textEn: 'Passwords, API secrets, and sensitive tokens', isCorrect: true },
            { textBn: 'ডার্ক/লাইট থিম পছন্দ', textEn: 'Dark/light theme preference', isCorrect: false },
            { textBn: 'সর্বশেষ দেখা ট্যাবের নাম', textEn: 'Last selected UI tab', isCorrect: false },
            { textBn: 'ড্রাফট নোটের সাধারণ লেখা', textEn: 'Non-sensitive draft note text', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি **স্থায়ী ভিজিট কাউন্টার ও প্রোফাইল সেটিংস অ্যাপ** বানাও: পেজ কতবার খোলা হয়েছে তা `localStorage`-এ গুনে রাখো, এবং ইউজার তার নাম সেভ ও রিসেট করতে পারবে—সবকিছু `try / catch`-এ সুরক্ষিত থাকবে।',
      briefEn:
        'Build a **persistent visit counter & greeting card**: increment a visit counter in `localStorage` on every run, let the user save/clear their display name, and wrap all storage calls in `try / catch`.',
      tasksBn: [
        'পুরনো কাউন্ট পড়ে `+1` করে আবার `localStorage`-এ সেভ করো।',
        'নাম সেভ করার ফর্মে `e.preventDefault()` ও `textContent` ব্যবহার করো।',
        'রিসেট বাটনে `removeItem` দিয়ে সব পরিষ্কার করো।',
      ],
      tasksEn: [
        'Read, increment, and persist the visit counter safely.',
        'Save and render the user’s display name using `textContent`.',
        'Wire a Reset button calling `removeItem` to clear stored values.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      form { display: flex; gap: 6px; margin: 10px 0; }
      input { flex: 1; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #resetBtn { background: #ef4444; color: #fff; }
      #card { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="card">
      <h3 id="hello" style="margin:0 0 6px;">স্বাগতম!</h3>
      <div id="visits" style="color:#94a3b8;font-size:13px;"></div>
    </div>
    <form id="nameForm">
      <input id="nameInput" placeholder="তোমার নাম লেখো" />
      <button type="submit">সেভ</button>
      <button id="resetBtn" type="button">রিসেট</button>
    </form>

    <script>
      const NAME_KEY = 'devschool_profile_name';
      const COUNT_KEY = 'devschool_profile_visits';
      // try/catch-এর ভেতর ভিজিট কাউন্টার ও নাম সেভ/রিসেট লজিক লেখো
    </script>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      form { display: flex; gap: 6px; margin: 10px 0; }
      input { flex: 1; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #resetBtn { background: #ef4444; color: #fff; }
      #card { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="card">
      <h3 id="hello" style="margin:0 0 6px;">স্বাগতম!</h3>
      <div id="visits" style="color:#94a3b8;font-size:13px;"></div>
    </div>
    <form id="nameForm">
      <input id="nameInput" placeholder="তোমার নাম লেখো" />
      <button type="submit">সেভ</button>
      <button id="resetBtn" type="button">রিসেট</button>
    </form>

    <script>
      const NAME_KEY = 'devschool_profile_name';
      const COUNT_KEY = 'devschool_profile_visits';
      const hello = document.getElementById('hello');
      const visitsEl = document.getElementById('visits');
      const input = document.getElementById('nameInput');

      function safeGet(k) {
        try { return localStorage.getItem(k); } catch { return null; }
      }
      function safeSet(k, v) {
        try { localStorage.setItem(k, v); } catch {}
      }
      function safeRemove(k) {
        try { localStorage.removeItem(k); } catch {}
      }

      const nextCount = (Number(safeGet(COUNT_KEY)) || 0) + 1;
      safeSet(COUNT_KEY, String(nextCount));
      visitsEl.textContent = 'মোট ভিজিট সংখ্যা: ' + nextCount;

      const savedName = safeGet(NAME_KEY);
      if (savedName) {
        hello.textContent = 'স্বাগতম, ' + savedName + '!';
        input.value = savedName;
      }

      document.getElementById('nameForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = input.value.trim();
        if (!name) return;
        safeSet(NAME_KEY, name);
        hello.textContent = 'স্বাগতম, ' + name + '!';
      });

      document.getElementById('resetBtn').addEventListener('click', () => {
        safeRemove(NAME_KEY);
        safeRemove(COUNT_KEY);
        input.value = '';
        hello.textContent = 'স্বাগতম!';
        visitsEl.textContent = 'মোট ভিজিট সংখ্যা: 0 (রিসেট হয়েছে)';
      });
    </script>
  </body>
</html>`,
      hintBn: '`safeGet`, `safeSet`, `safeRemove` তিনটি ছোট হেল্পার রাখলে `try / catch` বারবার লিখতে হয় না!',
      hintEn: 'Wrapping `localStorage` inside tiny `safeGet`/`safeSet`/`safeRemove` helpers keeps error handling clean.',
    },
  },
}
