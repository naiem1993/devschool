import type { CppPracticeDef } from './types'

export const CPP_PRACTICE_B2: Record<string, CppPracticeDef> = {
  'booleans-conditions': {
    shortTitleBn: 'Booleans ও Conditions',
    shortTitleEn: 'Booleans & Conditions',
    exercise: {
      promptBn: 'একটি সংখ্যা ধনাত্মক, ঋণাত্মক নাকি শূন্য তা `if / else if / else` ও ternary ব্যবহার করে যাচাই করো।',
      promptEn: 'Classify a number as positive, negative, or zero using `if / else if / else` and a ternary summary.',
      cppExample: `int n{-7};
if (n > 0) std::cout << "Positive\\n";
else if (n < 0) std::cout << "Negative\\n";
else std::cout << "Zero\\n";
const char* parity = (n % 2 == 0) ? "Even" : "Odd";`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="clsIn" type="number" value="-7" oninput="runCls()" style="width:80px;padding:4px;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="clsOut"></pre>
</div>
<script>function runCls() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="clsIn" type="number" value="-7" oninput="runCls()" style="width:80px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="clsOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runCls() {
    const n = Number(document.getElementById('clsIn').value) || 0;
    const sign = n > 0 ? 'Positive' : n < 0 ? 'Negative' : 'Zero';
    const parity = n % 2 === 0 ? 'Even' : 'Odd';
    document.getElementById('clsOut').textContent = 'Sign  : ' + sign + '\\nParity: ' + parity;
  }
  runCls();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++17-এ ইচ্ছাকৃত `switch` fallthrough বোঝাতে কোন অ্যাট্রিবিউট ব্যবহার করা হয়?',
          questionEn: 'Which C++17 attribute marks an intentional `switch` fallthrough?',
          explanationBn: '`[[fallthrough]];` কম্পাইলারকে জানায় যে পরবর্তী `case`-এ যাওয়া ইচ্ছাকৃত।',
          explanationEn: '`[[fallthrough]];` documents intentional fallthrough and silences compiler warnings.',
          options: [
            { textBn: '[[fallthrough]];', textEn: '[[fallthrough]];', isCorrect: true },
            { textBn: '[[continue]];', textEn: '[[continue]];', isCorrect: false },
            { textBn: '[[nobreak]];', textEn: '[[nobreak]];', isCorrect: false },
            { textBn: '[[nextcase]];', textEn: '[[nextcase]];', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি HTTP স্ট্যাটাস কোড `switch` এক্সপ্লোরার বানাও যা 200, 301, 404 ও 500 কোডের অর্থ দেখাবে।',
      briefEn: 'Build an HTTP status code `switch` inspector showing labels for 200, 301, 404, and 500.',
      tasksBn: [
        'চারটি স্ট্যাটাস কোডের বাটন তৈরি করো।',
        'প্রতিটির জন্য `switch` লজিকে বাংলা/ইংরেজি ব্যাখ্যা দেখাও।',
      ],
      tasksEn: [
        'Add buttons for status codes 200, 301, 404, and 500.',
        'Display the matching category and description using a `switch` statement.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="chkHttp(200)">200</button>
  <pre id="httpOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="chkHttp(200)" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">200</button>
    <button type="button" onclick="chkHttp(301)" style="padding:4px 9px;background:#0284c7;color:#fff;border:none;border-radius:4px;cursor:pointer;">301</button>
    <button type="button" onclick="chkHttp(404)" style="padding:4px 9px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">404</button>
    <button type="button" onclick="chkHttp(500)" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">500</button>
  </div>
  <pre id="httpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function chkHttp(c) {
    let msg = 'Unknown status';
    switch (c) {
      case 200: msg = 'OK — Request succeeded'; break;
      case 301: msg = 'Moved Permanently — Redirect'; break;
      case 404: msg = 'Not Found — Resource missing'; break;
      case 500: msg = 'Server Error — Try again later'; break;
    }
    document.getElementById('httpOut').textContent = 'HTTP ' + c + ': ' + msg;
  }
  chkHttp(200);
</script>`,
      hintBn: '`switch (code)` দিয়ে প্রতিটি কেসে `break;` ব্যবহার করো।',
      hintEn: 'Use a `switch (code)` block with explicit `break;` statements.',
    },
  },

  'loops-range-for': {
    shortTitleBn: 'Loops ও Range-for',
    shortTitleEn: 'Loops & Range-for',
    exercise: {
      promptBn: 'একটি ভেক্টরের প্রতিটি উপাদান range-based `for` দিয়ে দ্বিগুণ করে যোগফল বের করো।',
      promptEn: 'Double every element of a sequence using range-based `for` semantics and print the total sum.',
      cppExample: `std::vector<int> nums{2, 4, 6, 8};
int sum{0};
for (int& x : nums) { x *= 2; sum += x; }`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="dblArr()">Double & Sum</button>
  <pre id="daOut"></pre>
</div>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="dblArr()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Double & Sum</button>
  <pre id="daOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let vals = [2, 4, 6, 8];
  function dblArr() {
    vals = vals.map(x => x * 2);
    const sum = vals.reduce((a, b) => a + b, 0);
    document.getElementById('daOut').textContent = 'nums = {' + vals.join(', ') + '}\\nsum  = ' + sum;
  }
  dblArr();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'লুপের মধ্যে বর্তমান ইটারেশন বাদ দিয়ে পরের ইটারেশনে যেতে কোন কিওয়ার্ড ব্যবহার হয়?',
          questionEn: 'Which keyword skips the rest of the current loop iteration and jumps to the next?',
          explanationBn: '`continue` বর্তমান ধাপ বাদ দিয়ে পরের ইটারেশনে চলে যায়।',
          explanationEn: '`continue` skips the remainder of the current iteration without exiting the loop.',
          options: [
            { textBn: 'continue', textEn: 'continue', isCorrect: true },
            { textBn: 'break', textEn: 'break', isCorrect: false },
            { textBn: 'return', textEn: 'return', isCorrect: false },
            { textBn: 'skip', textEn: 'skip', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি FizzBuzz জেনারেটর বানাও যা `1` থেকে `N` পর্যন্ত লুপ চালিয়ে Fizz, Buzz ও FizzBuzz দেখাবে।',
      briefEn: 'Build an interactive FizzBuzz generator looping from `1` to `N`.',
      tasksBn: [
        'ব্যবহারকারীকে `N` (৫–৩০) নির্বাচন করতে দাও।',
        '৩ দিয়ে বিভাজ্য হলে Fizz, ৫ দিয়ে Buzz এবং উভয়টি হলে FizzBuzz দেখাও।',
      ],
      tasksEn: [
        'Let the user pick `N` (5 to 30).',
        'Output Fizz for multiples of 3, Buzz for multiples of 5, and FizzBuzz for both.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="fbN" type="number" value="15" min="5" max="30" oninput="runFb()" />
  <pre id="fbOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="font-size:13px;font-weight:600;">N: <input id="fbN" type="number" value="15" min="5" max="30" oninput="runFb()" style="width:60px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  <pre id="fbOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;white-space:pre-wrap;"></pre>
</div>
<script>
  function runFb() {
    const n = Math.max(5, Math.min(30, Number(document.getElementById('fbN').value) || 15));
    const arr = [];
    for (let i = 1; i <= n; ++i) {
      if (i % 15 === 0) arr.push('FizzBuzz');
      else if (i % 3 === 0) arr.push('Fizz');
      else if (i % 5 === 0) arr.push('Buzz');
      else arr.push(String(i));
    }
    document.getElementById('fbOut').textContent = arr.join(', ');
  }
  runFb();
</script>`,
      hintBn: 'প্রথমে `i % 15 === 0` যাচাই করো, তারপর ৩ ও ৫ আলাদাভাবে।',
      hintEn: 'Check divisibility by 15 before checking 3 and 5 individually.',
    },
  },

  'functions-overloading': {
    shortTitleBn: 'Functions ও Overloading',
    shortTitleEn: 'Functions & Overloading',
    exercise: {
      promptBn: 'একটি `calculateArea` ওভারলোড সিমুলেটর বানাও — বর্গ, আয়তক্ষেত্র ও বৃত্তের ক্ষেত্রফল হিসাব করো।',
      promptEn: 'Simulate overloaded `area()` functions for square, rectangle, and circle.',
      cppExample: `double area(double side) { return side * side; }
double area(double w, double h) { return w * h; }
constexpr double pi{3.14159};`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="calcAr('sq')">Square(5)</button>
  <pre id="arOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="calcAr('sq')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">area(5)</button>
    <button type="button" onclick="calcAr('rect')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">area(4, 7)</button>
    <button type="button" onclick="calcAr('circ')" style="padding:4px 8px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">circle(3)</button>
  </div>
  <pre id="arOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function calcAr(kind) {
    const out = document.getElementById('arOut');
    if (kind === 'sq') out.textContent = 'double area(double side) -> 25';
    else if (kind === 'rect') out.textContent = 'double area(double w, double h) -> 28';
    else out.textContent = 'double area(double r, bool circle) -> ' + (Math.PI * 9).toFixed(2);
  }
  calcAr('sq');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++ ফাংশনে ডিফল্ট আর্গুমেন্টগুলো কোন দিক থেকে লিখতে হয়?',
          questionEn: 'In what order must default arguments be placed in a C++ function signature?',
          explanationBn: 'ডিফল্ট আর্গুমেন্ট সবসময় ডানদিক থেকে ক্রমান্বয়ে দিতে হয়।',
          explanationEn: 'Default arguments must always be trailing (from right to left).',
          options: [
            { textBn: 'ডানদিক থেকে ক্রমান্বয়ে', textEn: 'Trailing, from right to left', isCorrect: true },
            { textBn: 'বামদিক থেকে ক্রমান্বয়ে', textEn: 'Leading, from left to right', isCorrect: false },
            { textBn: 'যেকোনো অবস্থানে', textEn: 'In any position', isCorrect: false },
            { textBn: 'শুধু প্রথম প্যারামিটারে', textEn: 'Only on the first parameter', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ট্যাক্স ও ডিসকাউন্ট ক্যালকুলেটর বানাও যেখানে ডিফল্ট ভ্যাট `15%` এবং ডিসকাউন্ট `0%` থাকে।',
      briefEn: 'Create a price calculator demonstrating default parameters (`tax = 15%`, `discount = 0%`).',
      tasksBn: [
        'মূল দাম ইনপুট দাও।',
        'ট্যাক্স ও ডিসকাউন্ট না দিলে ডিফল্ট মান প্রয়োগ করো।',
      ],
      tasksEn: [
        'Accept a base price input.',
        'Apply default values when tax or discount inputs are left blank.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="txAmt" type="number" value="1000" oninput="runTx()" />
  <pre id="txOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="txAmt" type="number" value="1000" placeholder="Amount" oninput="runTx()" style="width:90px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="txRate" type="number" placeholder="Tax % (15)" oninput="runTx()" style="width:95px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="txDisc" type="number" placeholder="Disc % (0)" oninput="runTx()" style="width:95px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  </div>
  <pre id="txOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runTx() {
    const amt = Number(document.getElementById('txAmt').value) || 0;
    const rRaw = document.getElementById('txRate').value;
    const dRaw = document.getElementById('txDisc').value;
    const rate = rRaw === '' ? 15 : Number(rRaw);
    const disc = dRaw === '' ? 0 : Number(dRaw);
    const finalAmt = amt * (1 - disc / 100) * (1 + rate / 100);
    document.getElementById('txOut').textContent =
      'price(' + amt + ', ' + rate + ', ' + disc + ')\\nFinal Total = ' + finalAmt.toFixed(2);
  }
  runTx();
</script>`,
      hintBn: 'খালি স্ট্রিং থাকলে `15` এবং `0` ডিফল্ট মান হিসেবে সেট করো।',
      hintEn: 'Fall back to `15` and `0` when the optional input fields are empty.',
    },
  },

  'references-pointers': {
    shortTitleBn: 'References ও Pointers',
    shortTitleEn: 'References & Pointers',
    exercise: {
      promptBn: '`swapInts(int& a, int& b)` কীভাবে কপি ছাড়াই সরাসরি মূল ভ্যারিয়েবল অদলবদল করে তা ডেমো করো।',
      promptEn: 'Demonstrate `swapInts(int& a, int& b)` mutating caller variables directly without copying.',
      cppExample: `void swapInts(int& a, int& b) {
    int tmp{a}; a = b; b = tmp;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="doSwap()">swapInts(x, y)</button>
  <pre id="swOut"></pre>
</div>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="doSwap()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">swapInts(x, y)</button>
  <pre id="swOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let sx = 10, sy = 25;
  function showSw() { document.getElementById('swOut').textContent = 'x = ' + sx + ' (@0x100)\\ny = ' + sy + ' (@0x104)'; }
  function doSwap() { const t = sx; sx = sy; sy = t; showSw(); }
  showSw();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো বড় অবজেক্ট ফাংশনে পাঠাতে হলে কিন্তু পরিবর্তন করতে না চাইলে কোন প্যারামিটার টাইপটি সেরা?',
          questionEn: 'What parameter passing style avoids copies while preventing modification of a large object?',
          explanationBn: 'Pass by `const` reference (`const T&`) শূন্য কপিতে নিরাপত্তা নিশ্চিত করে।',
          explanationEn: 'Passing by `const T&` avoids copying and guarantees read-only access.',
          options: [
            { textBn: 'const T&', textEn: 'const T&', isCorrect: true },
            { textBn: 'T (by value)', textEn: 'T (by value)', isCorrect: false },
            { textBn: 'T&', textEn: 'T&', isCorrect: false },
            { textBn: 'void*', textEn: 'void*', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি সেফ পয়েন্টার গার্ড বানাও যা `nullptr` হলে ডিরিফারেন্স ব্লক করে এবং বৈধ অ্যাড্রেসে মান আপডেট করে।',
      briefEn: 'Build a safe pointer guard simulator that blocks dereferencing `nullptr` and updates valid targets.',
      tasksBn: [
        'পয়েন্টার অ্যাটাচ বা `nullptr` করার বাটন দাও।',
        'ডিরিফারেন্স করে মান বাড়ানোর আগে null চেক দেখাও।',
      ],
      tasksEn: [
        'Add buttons to attach the pointer or reset it to `nullptr`.',
        'Guard dereference writes with an explicit `if (ptr != nullptr)` check.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="pgToggle()">Toggle ptr</button>
  <button type="button" onclick="pgInc()">++(*ptr)</button>
  <pre id="pgOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="pgToggle()" style="padding:4px 9px;background:#475569;color:#fff;border:none;border-radius:4px;cursor:pointer;">Toggle ptr</button>
    <button type="button" onclick="pgInc()" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Safe ++(*ptr)</button>
  </div>
  <pre id="pgOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let pgVal = 10, pgOn = true;
  function pgDraw(note) {
    document.getElementById('pgOut').textContent =
      'target = ' + pgVal + '\\nptr    = ' + (pgOn ? '&target' : 'nullptr') + '\\nstatus = ' + note;
  }
  function pgToggle() { pgOn = !pgOn; pgDraw(pgOn ? 'Attached' : 'Detached (nullptr)'); }
  function pgInc() {
    if (!pgOn) return pgDraw('BLOCKED: cannot dereference nullptr!');
    pgVal += 1;
    pgDraw('Updated *ptr safely!');
  }
  pgDraw('Ready');
</script>`,
      hintBn: 'যেকোনো ডিরিফারেন্সের আগে `if (!ptr)` চেক রিটার্ন করো।',
      hintEn: 'Always guard dereference operations with `if (!ptr)` first.',
    },
  },

  'classes-objects': {
    shortTitleBn: 'Classes ও Objects',
    shortTitleEn: 'Classes & Objects',
    exercise: {
      promptBn: 'একটি `Counter` ক্লাসের `increment()`, `reset()` ও `value() const` মেথডগুলোর আচরণ সিমুলেট করো।',
      promptEn: 'Simulate a `Counter` class with `increment()`, `reset()`, and `value() const`.',
      cppExample: `class Counter {
    int count{0};
public:
    void increment() { ++count; }
    void reset() { count = 0; }
    int value() const { return count; }
};`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="cInc()">increment()</button>
  <pre id="cOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:340px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="cInc()" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">increment()</button>
    <button type="button" onclick="cRst()" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">reset()</button>
  </div>
  <pre id="cOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let cnt = 0;
  function cShow() { document.getElementById('cOut').textContent = 'Counter::value() const -> ' + cnt; }
  function cInc() { ++cnt; cShow(); }
  function cRst() { cnt = 0; cShow(); }
  cShow();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ক্লাসের বাইরে `.cpp` ফাইলে মেম্বার ফাংশন ডিফাইন করতে কোন অপারেটরটি ব্যবহার হয়?',
          questionEn: 'Which operator defines a class member function outside the class body?',
          explanationBn: 'স্কোপ রেজোলিউশন অপারেটর `::` (যেমন `void Counter::increment()`).',
          explanationEn: 'The scope resolution operator `::` binds the definition to the class.',
          options: [
            { textBn: '::', textEn: '::', isCorrect: true },
            { textBn: '->', textEn: '->', isCorrect: false },
            { textBn: '.', textEn: '.', isCorrect: false },
            { textBn: '=>', textEn: '=>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `BankAccount` ক্লাস কার্ড বানাও যেখানে deposit, withdraw (ব্যালেন্সের বেশি নয়) ও summary দেখাবে।',
      briefEn: 'Create a `BankAccount` object demo supporting deposit, guarded withdraw, and summary output.',
      tasksBn: [
        'প্রাথমিক ব্যালেন্স ৫০০ রাখো।',
        'ডিপোজিট এবং ওভারড্রাফট-সুরক্ষিত উইথড্র বাটন দাও।',
      ],
      tasksEn: [
        'Initialize the account balance to 500.',
        'Provide deposit and overdraft-protected withdraw actions.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="bkDep(100)">+$100</button>
  <pre id="bkOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="bkDep(200)" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">deposit(200)</button>
    <button type="button" onclick="bkWdr(300)" style="padding:4px 9px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">withdraw(300)</button>
  </div>
  <pre id="bkOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let bal = 500;
  function bkDraw(msg) {
    document.getElementById('bkOut').textContent = 'BankAccount::balance() = ' + bal + '\\nlog: ' + msg;
  }
  function bkDep(a) { bal += a; bkDraw('Deposited ' + a); }
  function bkWdr(a) {
    if (a > bal) return bkDraw('Rejected: insufficient funds');
    bal -= a;
    bkDraw('Withdrew ' + a);
  }
  bkDraw('Account ready');
</script>`,
      hintBn: 'উইথড্র করার আগে `if (amount > balance)` চেক করো।',
      hintEn: 'Guard withdrawals with `if (amount > balance)` before mutating balance.',
    },
  },
}
