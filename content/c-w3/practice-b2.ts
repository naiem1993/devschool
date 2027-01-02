import type { CPracticeDef } from './types'

export const C_PRACTICE_B2: Record<string, CPracticeDef> = {
  operators: {
    shortTitleBn: 'Operators ও Precedence',
    shortTitleEn: 'Operators & Precedence',
    exercise: {
      promptBn: 'মোট সেকেন্ডকে `minutes` এবং অবশিষ্ট `seconds`-এ ভাগ করো (`/` এবং `%` ব্যবহার করে)।',
      promptEn: 'Split total seconds into minutes and remaining seconds using integer division `/` and modulo `%`.',
      cExample: `int total = 185;
int mins = total / 60;
int secs = total % 60;
printf("%d min %d sec\\n", mins, secs);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="secIn" type="number" value="185" oninput="splitTime()" style="width:90px;padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="tmOut"></pre>
</div>
<script>
  function splitTime() {
    const s = Number(document.getElementById('secIn').value) || 0;
    document.getElementById('tmOut').textContent = s + ' seconds';
  }
  splitTime();
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="secIn" type="number" value="185" oninput="splitTime()" style="width:90px;padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="tmOut" style="margin:8px 0 0;padding:8px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function splitTime() {
    const total = Math.max(0, Math.trunc(Number(document.getElementById('secIn').value) || 0));
    const mins = Math.trunc(total / 60);
    const secs = total % 60;
    document.getElementById('tmOut').textContent = mins + ' min ' + secs + ' sec';
  }
  splitTime();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`int result = 2 + 3 * 4;` হলে `result`-এর মান কত হবে?',
          questionEn: 'What is the value of `int result = 2 + 3 * 4;`?',
          explanationBn: 'গুণের precedence যোগের চেয়ে বেশি, তাই `3 * 4 = 12` আগে হয়ে তারপর `2 + 12 = 14` হয়।',
          explanationEn: 'Multiplication has higher precedence than addition: `2 + (3 * 4) = 14`.',
          options: [
            { textBn: '14', textEn: '14', isCorrect: true },
            { textBn: '20', textEn: '20', isCorrect: false },
            { textBn: '24', textEn: '24', isCorrect: false },
            { textBn: '9', textEn: '9', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি জোড়/বিজোড় ও বিভাজ্যতা পরীক্ষক (Even/Odd & Divisibility Checker) বানাও যা `%` ও `&&` অপারেটরের ফলাফল দেখাবে।',
      briefEn: 'Build an interactive Even/Odd & Divisibility checker demonstrating `%` and `&&`.',
      tasksBn: [
        'একটি সংখ্যার ইনপুট নাও।',
        'সংখ্যাটি জোড় না বিজোড় এবং ৩ ও ৫ উভয় দিয়েই বিভাজ্য কিনা দেখাও।',
      ],
      tasksEn: [
        'Read an integer input.',
        'Display whether it is even/odd and divisible by both 3 and 5.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="nIn" type="number" value="30" oninput="chkNum()" style="width:90px;padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="nOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="nIn" type="number" value="30" oninput="chkNum()" style="width:100px;padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="nOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function chkNum() {
    const n = Math.trunc(Number(document.getElementById('nIn').value) || 0);
    const parity = (n % 2 === 0) ? 'Even' : 'Odd';
    const fizzBuzz = (n % 3 === 0 && n % 5 === 0) ? 'YES (n % 3 == 0 && n % 5 == 0)' : 'NO';
    document.getElementById('nOut').textContent = n + ' -> ' + parity + '\\nDivisible by 3 & 5: ' + fizzBuzz;
  }
  chkNum();
</script>`,
      hintBn: '`n % 3 === 0 && n % 5 === 0` শর্তটি দিয়ে উভয় বিভাজ্যতা যাচাই করো।',
      hintEn: 'Combine both modulo checks using `&&` for joint divisibility.',
    },
  },
  'booleans-ifelse': {
    shortTitleBn: 'Booleans ও if/else',
    shortTitleEn: 'Booleans & if/else',
    exercise: {
      promptBn: 'একটি বছর **Leap Year** কিনা তা `if / else` এবং লজিক্যাল অপারেটর দিয়ে নির্ণয় করো।',
      promptEn: 'Check whether a given year is a leap year using C-style `if / else` boolean logic.',
      cExample: `if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
    printf("%d is a Leap Year\\n", year);
} else {
    printf("%d is NOT a Leap Year\\n", year);
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="yrIn" type="number" value="2024" oninput="chkLeap()" style="width:90px;padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="yrOut"></pre>
</div>
<script>
  function chkLeap() {
    document.getElementById('yrOut').textContent = 'Implement leap year rule';
  }
  chkLeap();
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="yrIn" type="number" value="2024" oninput="chkLeap()" style="width:90px;padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="yrOut" style="margin:8px 0 0;padding:8px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function chkLeap() {
    const y = Math.trunc(Number(document.getElementById('yrIn').value) || 0);
    const isLeap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
    document.getElementById('yrOut').textContent = y + ' -> ' + (isLeap ? 'Leap Year (true)' : 'Common Year (false)');
  }
  chkLeap();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন বছরটি `((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)` শর্তে **false** হবে?',
          questionEn: 'Which year evaluates to `false` under `((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)`?',
          explanationBn: '1900 সাল 100 দিয়ে বিভাজ্য কিন্তু 400 দিয়ে বিভাজ্য নয়, তাই এটি leap year নয়।',
          explanationEn: '1900 is divisible by 100 but not by 400, so it is not a leap year.',
          options: [
            { textBn: '1900', textEn: '1900', isCorrect: true },
            { textBn: '2000', textEn: '2000', isCorrect: false },
            { textBn: '2024', textEn: '2024', isCorrect: false },
            { textBn: '2400', textEn: '2400', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি স্কলারশিপ যোগ্যতা পরীক্ষক বানাও যেখানে GPA এবং উপস্থিতি (%) যাচাই করে ৩টি শাখায় ফলাফল দেখাবে।',
      briefEn: 'Build a scholarship eligibility checker evaluating GPA and attendance percentage.',
      tasksBn: [
        'GPA >= 3.8 ও attendance >= 85 হলে Full Scholarship দেখাও।',
        'নচেৎ GPA >= 3.5 হলে Partial Scholarship দেখাও, অন্যথায় Not Eligible।',
      ],
      tasksEn: [
        'Show Full Scholarship when GPA >= 3.8 and attendance >= 85%.',
        'Show Partial Scholarship for GPA >= 3.5, otherwise Not Eligible.',
      ],
      starterHtml: `<div style="max-width:350px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="gpa" type="number" step="0.1" value="3.8" />
  <input id="att" type="number" value="90" />
  <button type="button" onclick="evalSch()">Check</button>
  <pre id="schOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;font-size:12px;">
    <label>GPA <input id="gpa" type="number" step="0.1" min="0" max="4" value="3.8" style="width:60px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <label>Att% <input id="att" type="number" min="0" max="100" value="90" style="width:60px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <button type="button" onclick="evalSch()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Check</button>
  </div>
  <pre id="schOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function evalSch() {
    const gpa = Number(document.getElementById('gpa').value) || 0;
    const att = Number(document.getElementById('att').value) || 0;
    let res = 'Not Eligible';
    if (gpa >= 3.8 && att >= 85) res = 'Full Scholarship!';
    else if (gpa >= 3.5) res = 'Partial Scholarship';
    document.getElementById('schOut').textContent = 'GPA ' + gpa.toFixed(1) + ' | Att ' + att + '% -> ' + res;
  }
  evalSch();
</script>`,
      hintBn: 'সবচেয়ে কঠোর শর্ত (`>= 3.8 && >= 85`) আগে `if`-এ রাখো।',
      hintEn: 'Place the strictest condition first so it is not shadowed by `gpa >= 3.5`.',
    },
  },
  'switch-ternary': {
    shortTitleBn: 'switch ও Ternary',
    shortTitleEn: 'switch & Ternary',
    exercise: {
      promptBn: '`switch (op)` দিয়ে `+`, `-`, `*`, `/` সমর্থনকারী একটি মিনি ক্যালকুলেটর তৈরি করো (০ দিয়ে ভাগ আটকাবে)।',
      promptEn: 'Build a character-operator mini calculator using `switch` with a zero-division guard.',
      cExample: `switch (op) {
    case '+': printf("%.2f\\n", a + b); break;
    case '-': printf("%.2f\\n", a - b); break;
    case '*': printf("%.2f\\n", a * b); break;
    case '/':
        printf(b != 0 ? "%.2f\\n" : "Err\\n", b != 0 ? a / b : 0);
        break;
    default: printf("Unknown op\\n");
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="calcSw()">Evaluate</button>
  <pre id="cSwOut"></pre>
</div>
<script>function calcSw() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="ca" type="number" value="12" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <select id="cop" style="padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;">
      <option>+</option><option>-</option><option>*</option><option>/</option>
    </select>
    <input id="cb" type="number" value="4" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="calcSw()" style="padding:4px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">=</button>
  </div>
  <pre id="cSwOut" style="margin:0;padding:8px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function calcSw() {
    const a = Number(document.getElementById('ca').value) || 0;
    const b = Number(document.getElementById('cb').value) || 0;
    const op = document.getElementById('cop').value;
    let out = '';
    switch (op) {
      case '+': out = a + b; break;
      case '-': out = a - b; break;
      case '*': out = a * b; break;
      case '/': out = b !== 0 ? (a / b).toFixed(2) : 'Error: divide by 0'; break;
      default: out = 'Invalid op';
    }
    document.getElementById('cSwOut').textContent = 'Result: ' + out;
  }
  calcSw();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`switch` ব্লকে কোনো `case` না মিললে কোন অংশটি চলে?',
          questionEn: 'Which clause runs inside a `switch` when no `case` matches?',
          explanationBn: 'কোনো `case` ম্যাচ না করলে `default:` ব্লকটি চলে।',
          explanationEn: 'The `default:` label handles any unmatched selector value.',
          options: [
            { textBn: 'default:', textEn: 'default:', isCorrect: true },
            { textBn: 'else:', textEn: 'else:', isCorrect: false },
            { textBn: 'fallback:', textEn: 'fallback:', isCorrect: false },
            { textBn: 'catch:', textEn: 'catch:', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি CLI মেনু সিমুলেটর বানাও যেখানে `1`–`4` চাপলে `switch` দিয়ে ভিন্ন অ্যাকশন চলবে এবং `0` চাপলে Exit হবে।',
      briefEn: 'Create a numbered CLI menu simulator dispatching actions `0`–`4` via `switch`.',
      tasksBn: [
        'বাটন `1`, `2`, `3`, `4`, `0` এবং একটি invalid (`9`) বাটন রাখো।',
        'প্রতিটি ক্লিকে ম্যাচ করা `case` ও আউটপুট লগ দেখাও।',
      ],
      tasksEn: [
        'Add buttons for options `1`, `2`, `3`, `4`, `0`, and invalid `9`.',
        'Show which `case` or `default` branch handled the selection.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="pick(1)">1. Add</button>
  <pre id="menuOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="pick(1)" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">1 Add</button>
    <button type="button" onclick="pick(2)" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">2 List</button>
    <button type="button" onclick="pick(3)" style="padding:4px 8px;background:#0284c7;color:#fff;border:none;border-radius:4px;cursor:pointer;">3 Search</button>
    <button type="button" onclick="pick(0)" style="padding:4px 8px;background:#b91c1c;color:#fff;border:none;border-radius:4px;cursor:pointer;">0 Exit</button>
    <button type="button" onclick="pick(9)" style="padding:4px 8px;background:#475569;color:#fff;border:none;border-radius:4px;cursor:pointer;">9 Invalid</button>
  </div>
  <pre id="menuOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">Choose a menu option...</pre>
</div>
<script>
  function pick(choice) {
    let msg = '';
    switch (choice) {
      case 1: msg = 'case 1: Adding a new student record...'; break;
      case 2: msg = 'case 2: Listing all records...'; break;
      case 3: msg = 'case 3: Searching by ID...'; break;
      case 0: msg = 'case 0: Goodbye! return 0;'; break;
      default: msg = 'default: Invalid choice (' + choice + ')'; break;
    }
    document.getElementById('menuOut').textContent = msg;
  }
</script>`,
      hintBn: 'প্রতিটি `case`-এর শেষে `break;` দিতে ভুলো না।',
      hintEn: 'Include `break;` after each `case` so invalid messages do not print accidentally.',
    },
  },
  'loops-break-continue': {
    shortTitleBn: 'Loops ও Control',
    shortTitleEn: 'Loops & Control',
    exercise: {
      promptBn: 'একটি `for` লুপ দিয়ে যেকোনো সংখ্যার ১ থেকে ১০ পর্যন্ত নামতা (multiplication table) প্রিন্ট করো।',
      promptEn: 'Generate a multiplication table from `1` to `10` using a `for` loop.',
      cExample: `int n = 7;
for (int i = 1; i <= 10; i++) {
    printf("%d x %d = %d\\n", n, i, n * i);
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="tbN" type="number" value="7" oninput="mkTable()" style="width:70px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="tbOut"></pre>
</div>
<script>function mkTable() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="tbN" type="number" value="7" oninput="mkTable()" style="width:70px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="tbOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function mkTable() {
    const n = Math.trunc(Number(document.getElementById('tbN').value) || 0);
    const lines = [];
    for (let i = 1; i <= 10; i++) {
      lines.push(n + ' x ' + i + ' = ' + (n * i));
    }
    document.getElementById('tbOut').textContent = lines.join('\\n');
  }
  mkTable();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`for (int i = 0; i < 5; i++)` লুপটি মোট কতবার চলবে?',
          questionEn: 'How many iterations does `for (int i = 0; i < 5; i++)` execute?',
          explanationBn: '`i` মানগুলো হবে `0, 1, 2, 3, 4` — মোট ৫ বার।',
          explanationEn: '`i` takes the values `0, 1, 2, 3, 4`, totaling 5 iterations.',
          options: [
            { textBn: '5 বার', textEn: '5 times', isCorrect: true },
            { textBn: '4 বার', textEn: '4 times', isCorrect: false },
            { textBn: '6 বার', textEn: '6 times', isCorrect: false },
            { textBn: '0 বার', textEn: '0 times', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Nested Loop স্টার পিরামিড/ত্রিভুজ জেনারেটর বানাও যেখানে উচ্চতা (`1`–`8`) বদলালেই `*` প্যাটার্ন আপডেট হবে।',
      briefEn: 'Build a nested-loop star triangle generator where height adjusts the printed rows.',
      tasksBn: [
        'রেঞ্জ স্লাইডার দিয়ে উচ্চতা (1–8) নির্বাচন করো।',
        'বাইরের লুপে সারি এবং ভেতরের লুপে `*` প্রিন্ট করো।',
      ],
      tasksEn: [
        'Add a slider for rows (`1`–`8`).',
        'Use nested loops to render the right-triangle `*` pattern.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="rows" type="range" min="1" max="8" value="5" oninput="drawPat()" />
  <pre id="patOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="font-size:12px;">Rows: <strong id="rLbl">5</strong></label>
  <input id="rows" type="range" min="1" max="8" value="5" oninput="drawPat()" style="vertical-align:middle;margin-left:6px;" />
  <pre id="patOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#fde047;border-radius:6px;font-size:14px;line-height:1.3;"></pre>
</div>
<script>
  function drawPat() {
    const h = Number(document.getElementById('rows').value);
    document.getElementById('rLbl').textContent = h;
    const lines = [];
    for (let r = 1; r <= h; r++) {
      let row = '';
      for (let c = 1; c <= r; c++) row += '* ';
      lines.push(row.trimEnd());
    }
    document.getElementById('patOut').textContent = lines.join('\\n');
  }
  drawPat();
</script>`,
      hintBn: 'ভেতরের লুপের শর্ত হবে `c <= r`।',
      hintEn: 'Loop the inner column counter `c` from `1` up to `r`.',
    },
  },
  'arrays-1d': {
    shortTitleBn: '1D Arrays',
    shortTitleEn: '1D Arrays',
    exercise: {
      promptBn: 'একটি অ্যারের উপাদানগুলোকে উল্টে (reverse) প্রিন্ট করো `length - 1` থেকে `0` পর্যন্ত লুপ চালিয়ে।',
      promptEn: 'Traverse and display an array in reverse order starting from `len - 1` down to `0`.',
      cExample: `int a[] = {10, 20, 30, 40, 50};
int len = (int)(sizeof(a) / sizeof(a[0]));
for (int i = len - 1; i >= 0; i--) {
    printf("%d ", a[i]);
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="revArr()">Reverse</button>
  <pre id="revOut"></pre>
</div>
<script>function revArr() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="revArr()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Reverse Array</button>
  <pre id="revOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">Original: [10, 20, 30, 40, 50]</pre>
</div>
<script>
  function revArr() {
    const a = [10, 20, 30, 40, 50];
    const rev = [];
    for (let i = a.length - 1; i >= 0; i--) rev.push(a[i]);
    document.getElementById('revOut').textContent =
      'Original: [' + a.join(', ') + ']\\nReversed: [' + rev.join(', ') + ']';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C-তে অ্যারের সীমার বাইরে (যেমন `a[5]` যখন দৈর্ঘ্য ৫) অ্যাক্সেস করলে কী হয়?',
          questionEn: 'What happens in C if you read or write outside an array bounds (e.g., `a[5]` on length 5)?',
          explanationBn: 'C কোনো bounds check করে না; তাই Undefined Behavior (গারবেজ মান বা ক্র্যাশ) ঘটে।',
          explanationEn: 'C performs no automatic bounds checking, so out-of-bounds access causes undefined behavior.',
          options: [
            { textBn: 'Undefined Behavior (গারবেজ বা ক্র্যাশ)', textEn: 'Undefined behavior (garbage or crash)', isCorrect: true },
            { textBn: 'স্বয়ংক্রিয়ভাবে অ্যারে বড় হয়ে যায়', textEn: 'The array auto-resizes', isCorrect: false },
            { textBn: 'সবসময় 0 রিটার্ন করে', textEn: 'Always returns 0 safely', isCorrect: false },
            { textBn: 'সবসময় exception ছুড়ে দেয়', textEn: 'Throws a built-in exception', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Linear Search সিমুলেটর বানাও যেখানে সংখ্যা লিখে খুঁজলে অ্যারের প্রতিটি ইনডেক্স পরীক্ষা করে ম্যাচ পাওয়া ইনডেক্সটি দেখাবে।',
      briefEn: 'Build a linear search simulator scanning an array index by index for a target value.',
      tasksBn: [
        'লক্ষ্য সংখ্যা (target) লেখার জন্য ইনপুট ও Search বাটন রাখো।',
        'পাওয়া গেলে ইনডেক্স দেখাও এবং না পাওয়া গেলে Not Found দেখাও।',
      ],
      tasksEn: [
        'Add a target input box and Search button.',
        'Report the matching index or Not Found after tracing each step.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="tgt" type="number" value="42" />
  <button type="button" onclick="linSearch()">Search</button>
  <pre id="lsOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="font-size:12px;margin-bottom:6px;color:#334155;">data = [14, 27, 42, 55, 68, 91]</div>
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="tgt" type="number" value="42" style="width:90px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="linSearch()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Search</button>
  </div>
  <pre id="lsOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const data = [14, 27, 42, 55, 68, 91];
  function linSearch() {
    const t = Math.trunc(Number(document.getElementById('tgt').value) || 0);
    const steps = [];
    let found = -1;
    for (let i = 0; i < data.length; i++) {
      steps.push('Check i=' + i + ': ' + data[i] + (data[i] === t ? ' == ' + t + ' MATCH!' : ' != ' + t));
      if (data[i] === t) { found = i; break; }
    }
    const summary = found !== -1 ? 'Found at index ' + found : 'Not Found (-1)';
    document.getElementById('lsOut').textContent = summary + '\\n\\n' + steps.join('\\n');
  }
  linSearch();
</script>`,
      hintBn: 'লুপের মধ্যে ম্যাচ পেলে `found = i; break;` দিয়ে থামো।',
      hintEn: 'Store the matching index and `break` immediately once found.',
    },
  },
}
