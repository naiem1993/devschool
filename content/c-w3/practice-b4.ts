import type { CPracticeDef } from './types'

export const C_PRACTICE_B4: Record<string, CPracticeDef> = {
  'scope-recursion': {
    shortTitleBn: 'Scope ও Recursion',
    shortTitleEn: 'Scope & Recursion',
    exercise: {
      promptBn: 'Recursion দিয়ে `n`-তম **Fibonacci** সংখ্যা বের করার ফাংশনটি লেখো ও যাচাই করো।',
      promptEn: 'Trace a recursive `fib(n)` function returning the `n`-th Fibonacci number.',
      cExample: `int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="fbN" type="number" min="0" max="12" value="7" oninput="runFib()" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="fbOut"></pre>
</div>
<script>function runFib() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="fbN" type="number" min="0" max="12" value="7" oninput="runFib()" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="fbOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function fib(n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); }
  function runFib() {
    const n = Math.max(0, Math.min(12, Math.trunc(Number(document.getElementById('fbN').value) || 0)));
    const seq = [];
    for (let i = 0; i <= n; i++) seq.push(fib(i));
    document.getElementById('fbOut').textContent = 'fib(' + n + ') = ' + fib(n) + '\\nSeries: ' + seq.join(', ');
  }
  runFib();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফাংশনের ভেতরে সাধারণ (non-static) লোকাল ভ্যারিয়েবল কখন মুছে যায়?',
          questionEn: 'When does a normal local (non-static) variable disappear from memory?',
          explanationBn: 'ফাংশন কলটি শেষ হয়ে স্ট্যাক ফ্রেম পপ হলেই সাধারণ লোকাল ভ্যারিয়েবল নষ্ট হয়ে যায়।',
          explanationEn: 'Automatic local variables are destroyed as soon as their enclosing block/function returns.',
          options: [
            { textBn: 'ফাংশন/ব্লক শেষ হলেই', textEn: 'When its function/block returns', isCorrect: true },
            { textBn: 'কম্পিউটার রিস্টার্ট না করা পর্যন্ত', textEn: 'Until the OS reboots', isCorrect: false },
            { textBn: 'free() কল না করা পর্যন্ত', textEn: 'Until free() is called', isCorrect: false },
            { textBn: 'কখনোই না', textEn: 'Never', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Recursive Sum (`1 + 2 + ... + n`) স্টেপ-বাই-স্টেপ কল ট্রেসার বানাও।',
      briefEn: 'Build a step-by-step call tracer for recursive `sumTo(n)`.',
      tasksBn: [
        'স্লাইডার দিয়ে `n` (1–10) নির্বাচন করো।',
        'প্রতিটি recursive ধাপ ও ফিরে আসার মান দেখাও।',
      ],
      tasksEn: [
        'Select `n` (`1`–`10`) using a range control.',
        'Display every call descending to the base case and the final sum.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="smN" type="range" min="1" max="10" value="5" oninput="trSum()" />
  <pre id="smOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="font-size:12px;">n = <strong id="smLbl">5</strong></label>
  <input id="smN" type="range" min="1" max="10" value="5" oninput="trSum()" style="vertical-align:middle;margin-left:6px;" />
  <pre id="smOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function trSum() {
    const n = Number(document.getElementById('smN').value);
    document.getElementById('smLbl').textContent = n;
    const lines = [];
    for (let i = n; i >= 1; i--) {
      lines.push(i === 1 ? 'sumTo(1) -> 1 [base]' : 'sumTo(' + i + ') -> ' + i + ' + sumTo(' + (i - 1) + ')');
    }
    lines.push('Final Sum = ' + (n * (n + 1) / 2));
    document.getElementById('smOut').textContent = lines.join('\\n');
  }
  trSum();
</script>`,
      hintBn: 'Base case হলো `n == 1` যেখানে মান `1` রিটার্ন হয়।',
      hintEn: 'Stop recursion when `n <= 1` and unwind the accumulated total.',
    },
  },
  'math-stdlib': {
    shortTitleBn: '<math.h> ও <stdlib.h>',
    shortTitleEn: '<math.h> & <stdlib.h>',
    exercise: {
      promptBn: 'পিথাগোরাসের সূত্র `sqrt(a*a + b*b)` ব্যবহার করে সমকোণী ত্রিভুজের অতিভুজ (hypotenuse) বের করো।',
      promptEn: 'Calculate the hypotenuse of a right triangle using `sqrt(a*a + b*b)`.',
      cExample: `double hyp = sqrt(a * a + b * b);
printf("Hypotenuse = %.2f\\n", hyp);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="ha" type="number" value="3" oninput="calcHyp()" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <input id="hb" type="number" value="4" oninput="calcHyp()" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="hypOut"></pre>
</div>
<script>function calcHyp() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="ha" type="number" value="3" oninput="calcHyp()" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <input id="hb" type="number" value="4" oninput="calcHyp()" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="hypOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function calcHyp() {
    const a = Number(document.getElementById('ha').value) || 0;
    const b = Number(document.getElementById('hb').value) || 0;
    document.getElementById('hypOut').textContent = 'sqrt(' + (a*a) + ' + ' + (b*b) + ') = ' + Math.sqrt(a*a + b*b).toFixed(3);
  }
  calcHyp();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`qsort()` comparator-এ `return *(int*)a - *(int*)b;` লেখার বদলে `(ia > ib) - (ia < ib)` লেখা নিরাপদ কেন?',
          questionEn: 'Why is `(ia > ib) - (ia < ib)` safer than `ia - ib` in a `qsort` comparator?',
          explanationBn: 'বড় ধনাত্মক ও ঋণাত্মক সংখ্যার বিয়োগে signed integer overflow হতে পারে—তুলনা ভিত্তিক এক্সপ্রেশনটি সম্পূর্ণ নিরাপদ।',
          explanationEn: 'Subtracting extreme `int` values can overflow; comparison arithmetic always returns `-1`, `0`, or `1`.',
          options: [
            { textBn: 'Integer overflow এড়ায়', textEn: 'Prevents signed integer overflow', isCorrect: true },
            { textBn: 'ডিস্ক স্পেস বাঁচায়', textEn: 'Saves disk space', isCorrect: false },
            { textBn: 'স্ট্রিংয়ের জন্য বাধ্যতামূলক', textEn: 'Required for strings only', isCorrect: false },
            { textBn: 'সবসময় 0 দেয়', textEn: 'Always returns 0', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ৬-সংখ্যার লটারি/সিমুলেটর বানাও যা `rand()` দিয়ে সংখ্যা তুলে `qsort()` দিয়ে ছোট থেকে বড় সাজাবে।',
      briefEn: 'Build a random number draw that generates 6 values and sorts them with `qsort` order.',
      tasksBn: [
        'Generate বাটনে ক্লিক করলে ৬টি র‍্যান্ডম সংখ্যা (1–49) বানাও।',
        'Sort বাটনে ছোট থেকে বড় সাজিয়ে দেখাও।',
      ],
      tasksEn: [
        'Generate 6 random integers between `1` and `49`.',
        'Display them both raw and sorted ascending.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="drawLot()">Generate</button>
  <pre id="lotOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="drawLot()" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Generate &amp; Sort</button>
  <pre id="lotOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function drawLot() {
    const raw = [];
    for (let i = 0; i < 6; i++) raw.push(Math.floor(Math.random() * 49) + 1);
    const sorted = raw.slice().sort((a, b) => a - b);
    document.getElementById('lotOut').textContent = 'Raw:    [' + raw.join(', ') + ']\\nSorted: [' + sorted.join(', ') + ']';
  }
  drawLot();
</script>`,
      hintBn: 'আসল অ্যারেটি কপি করে `.sort((a, b) => a - b)` দিয়ে দেখাও।',
      hintEn: 'Keep a copy of the unsorted draw so learners can compare before and after sorting.',
    },
  },
  'memory-addresses': {
    shortTitleBn: 'Memory Addresses',
    shortTitleEn: 'Memory Addresses',
    exercise: {
      promptBn: 'একটি ভ্যারিয়েবল গ্রুপের `sizeof` ও মেমোরি সেগমেন্ট (Code, Data, Heap, Stack) চিহ্নিত করো।',
      promptEn: 'Inspect which memory segment stores global, local, and dynamically allocated variables.',
      cExample: `int g = 1;            // Data segment
int main(void) {
    int local = 2;    // Stack segment
    int *h = malloc(sizeof(int)); // Heap segment
    free(h);
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="showSeg('local')">local</button>
  <pre id="segOut"></pre>
</div>
<script>function showSeg() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="showSeg('global')" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">global</button>
    <button type="button" onclick="showSeg('local')" style="padding:4px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">local</button>
    <button type="button" onclick="showSeg('heap')" style="padding:4px 9px;background:#b45309;color:#fff;border:none;border-radius:5px;cursor:pointer;">malloc()</button>
  </div>
  <pre id="segOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const S = {
    global: 'Data/BSS segment -> lives for the entire program.',
    local:  'Stack segment -> automatically freed when function returns.',
    heap:   'Heap segment -> stays allocated until you call free().'
  };
  function showSeg(k) { document.getElementById('segOut').textContent = S[k]; }
  showSeg('local');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফাংশনের লোকাল ভ্যারিয়েবল সাধারণত মেমোরির কোথায় তৈরি হয়?',
          questionEn: 'Where are normal local variables stored during a function call?',
          explanationBn: 'লোকাল ভ্যারিয়েবল ও প্যারামিটার **Stack** ফ্রেমে থাকে এবং ফাংশন শেষ হলেই মুক্ত হয়ে যায়।',
          explanationEn: 'Automatic local variables live inside the function\'s **stack** frame.',
          options: [
            { textBn: 'Stack', textEn: 'Stack', isCorrect: true },
            { textBn: 'Heap', textEn: 'Heap', isCorrect: false },
            { textBn: 'Text Segment', textEn: 'Text Segment', isCorrect: false },
            { textBn: 'ROM', textEn: 'ROM', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাইট সাইজ ও অ্যাড্রেস অ্যালাইনমেন্ট ক্যালকুলেটর বানাও যা `char`, `short`, `int`, `double` অ্যারের মোট সাইজ হিসাব করবে।',
      briefEn: 'Build an array byte-footprint calculator comparing `char`, `short`, `int`, and `double`.',
      tasksBn: [
        'টাইপ ও উপাদান সংখ্যা বেছে নেওয়ার ইনপুট রাখো।',
        'প্রতিটি উপাদানের সাইজ ও মোট বাইট সাইজ দেখাও।',
      ],
      tasksEn: [
        'Let users choose a C primitive type and element count.',
        'Output total bytes and the ending offset address.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <select id="tSel" onchange="calcMem()"><option value="4">int</option></select>
  <pre id="memOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <select id="tSel" onchange="calcMem()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">
      <option value="1">char (1B)</option>
      <option value="2">short (2B)</option>
      <option value="4" selected>int (4B)</option>
      <option value="8">double (8B)</option>
    </select>
    <input id="tCnt" type="number" min="1" max="100" value="8" oninput="calcMem()" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="memOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function calcMem() {
    const sz = Number(document.getElementById('tSel').value);
    const cnt = Math.max(1, Math.trunc(Number(document.getElementById('tCnt').value) || 1));
    const total = sz * cnt;
    const endAddr = (0x1000 + total).toString(16);
    document.getElementById('memOut').textContent =
      'Total: ' + cnt + ' x ' + sz + ' = ' + total + ' bytes\\nRange: 0x1000 .. 0x' + endAddr;
  }
  calcMem();
</script>`,
      hintBn: 'শুরুর ঠিকানা `0x1000` ধরে তার সাথে মোট বাইট যোগ করো।',
      hintEn: 'Compute `total = sizeof(type) * count` and add it to the base address.',
    },
  },
  'pointers-basics': {
    shortTitleBn: 'Pointers Basics',
    shortTitleEn: 'Pointers Basics',
    exercise: {
      promptBn: 'দুটি ভ্যারিয়েবল `a` ও `b`-কে পয়েন্টার ব্যবহার করে swap (অদলবদল) করার সিমুলেশন তৈরি করো।',
      promptEn: 'Simulate swapping two integers via pointers (`swap(&a, &b)`).',
      cExample: `void swap(int *x, int *y) {
    int tmp = *x;
    *x = *y;
    *y = tmp;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="doSwap()">swap(&amp;a, &amp;b)</button>
  <pre id="swpOut"></pre>
</div>
<script>function doSwap() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="doSwap()" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">swap(&amp;a, &amp;b)</button>
  <pre id="swpOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">a = 15, b = 99</pre>
</div>
<script>
  let a = 15, b = 99;
  function doSwap() {
    const tmp = a; a = b; b = tmp;
    document.getElementById('swpOut').textContent = 'After swap(&a, &b): a = ' + a + ', b = ' + b;
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '৬৪-বিট কম্পিউটারে `char *` এবং `double *` পয়েন্টারের নিজেদের `sizeof` সাধারণত কত?',
          questionEn: 'On a 64-bit machine, what is `sizeof(char *)` compared to `sizeof(double *)`?',
          explanationBn: 'টাইপ যা-ই হোক না কেন, পয়েন্টার কেবল একটি মেমোরি ঠিকানা রাখে—তাই ৬৪-বিট সিস্টেমে দুটিই সাধারণত ৮ বাইট!',
          explanationEn: 'All data pointers store a memory address, so both are typically 8 bytes on 64-bit systems.',
          options: [
            { textBn: 'উভয়ই সমান (সাধারণত 8 বাইট)', textEn: 'Equal (typically 8 bytes each)', isCorrect: true },
            { textBn: '1 বাইট বনাম 8 বাইট', textEn: '1 byte vs 8 bytes', isCorrect: false },
            { textBn: '4 বাইট বনাম 16 বাইট', textEn: '4 bytes vs 16 bytes', isCorrect: false },
            { textBn: 'সবসময় 1 বাইট', textEn: 'Always 1 byte', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `NULL` সেফটি গার্ড সিমুলেটর বানাও যা পয়েন্টার `NULL` থাকলে dereference আটকাবে ও বৈধ ঠিকানা থাকলে মান দেখাবে।',
      briefEn: 'Build a null-guard simulator preventing crashes when a pointer is `NULL`.',
      tasksBn: [
        'পয়েন্টারটি `NULL` অথবা `&x` তে টগল করার বাটন রাখো।',
        '`*p` পড়ার চেষ্টা করলে `if (p != NULL)` গার্ড অনুযায়ী নিরাপদ আউটপুট দেখাও।',
      ],
      tasksEn: [
        'Toggle the pointer between `NULL` and `&value` (`0x1040`).',
        'Guard dereferencing so `NULL` produces a safe error message instead of crashing.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="readSafe()">Read *p</button>
  <pre id="sgOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="setP(null)" style="padding:5px 10px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">p = NULL</button>
    <button type="button" onclick="setP(42)" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">p = &amp;x (42)</button>
    <button type="button" onclick="readSafe()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Read *p</button>
  </div>
  <pre id="sgOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">p is currently NULL</pre>
</div>
<script>
  let ptrTarget = null;
  function setP(v) { ptrTarget = v; document.getElementById('sgOut').textContent = v === null ? 'p = NULL' : 'p = 0x1040 -> ' + v; }
  function readSafe() {
    document.getElementById('sgOut').textContent = ptrTarget === null
      ? 'Guard triggered: p == NULL! Prevented SIGSEGV crash.'
      : 'Safe dereference: *p == ' + ptrTarget;
  }
</script>`,
      hintBn: 'সবসময় dereference করার আগে `ptr !== null` পরীক্ষা করো।',
      hintEn: 'Check `ptr !== null` before reading its target value.',
    },
  },
  'pointers-arrays': {
    shortTitleBn: 'Pointers ও Arrays',
    shortTitleEn: 'Pointers & Arrays',
    exercise: {
      promptBn: 'কোনো `[]` ইনডেক্স ছাড়া কেবল পয়েন্টার ও `*cur` দিয়ে অ্যারের সব সংখ্যার যোগফল বের করো।',
      promptEn: 'Sum an array strictly via pointer traversal (`for (int *cur = a; cur < a + len; cur++)`).',
      cExample: `int sum = 0;
for (int *cur = a; cur < a + 5; cur++) {
    sum += *cur;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="ptrSum()">Sum via Pointer</button>
  <pre id="psOut"></pre>
</div>
<script>function ptrSum() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="ptrSum()" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Sum via Pointer</button>
  <pre id="psOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">a = [5, 10, 15, 20, 25]</pre>
</div>
<script>
  function ptrSum() {
    const a = [5, 10, 15, 20, 25];
    let sum = 0;
    const log = [];
    for (let i = 0; i < a.length; i++) {
      sum += a[i];
      log.push('*(a + ' + i + ') = ' + a[i] + ' -> sum=' + sum);
    }
    document.getElementById('psOut').textContent = log.join('\\n');
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফাংশনে অ্যারে পাঠালে `sizeof(arr)` মূল অ্যারের মোট বাইট সাইজ দেয় না কেন?',
          questionEn: 'Why does `sizeof(arr)` inside a function NOT return the original array byte size?',
          explanationBn: 'ফাংশনে পাঠালে অ্যারে প্রথম উপাদানের **পয়েন্টারে decay** হয়ে যায়—তাই `sizeof` কেবল পয়েন্টারের সাইজ দেয়।',
          explanationEn: 'Arrays decay to pointers when passed to functions, so `sizeof` yields the pointer size.',
          options: [
            { textBn: 'অ্যারে পয়েন্টারে decay হয়ে যায়', textEn: 'The array decays to a pointer', isCorrect: true },
            { textBn: 'sizeof ফাংশনে কাজ করে না', textEn: 'sizeof is forbidden in functions', isCorrect: false },
            { textBn: 'অ্যারের শেষ অর্ধেক বাদ পড়ে', textEn: 'Half the array is truncated', isCorrect: false },
            { textBn: 'সবসময় 0 রিটার্ন করে', textEn: 'It always returns 0', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি টু-পয়েন্টার (`left` ও `right`) রিভার্স সিমুলেটর বানাও যা ধাপে ধাপে অ্যারে উল্টে দেবে।',
      briefEn: 'Build a two-pointer in-place array reversal visualizer stepping `left++` and `right--`.',
      tasksBn: [
        'Next Swap বাটনে ক্লিক করলে `*left` ও `*right` অদলবদল করো।',
        'Reset বাটনে প্রাথমিক অ্যারেতে ফিরে যাও।',
      ],
      tasksEn: [
        'Swap elements at `left` and `right` pointers on each click.',
        'Allow resetting back to the original array.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="stepRev()">Next Swap</button>
  <pre id="rv2Out"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="stepRev()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Next Swap</button>
    <button type="button" onclick="resetRev()" style="padding:5px 10px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">Reset</button>
  </div>
  <pre id="rv2Out" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let rArr = [1, 2, 3, 4, 5, 6], L = 0, R = 5;
  function showRev(note) {
    document.getElementById('rv2Out').textContent = '[' + rArr.join(', ') + ']  (L=' + L + ', R=' + R + ')\\n' + note;
  }
  function stepRev() {
    if (L >= R) { showRev('Done! Array fully reversed.'); return; }
    const t = rArr[L]; rArr[L] = rArr[R]; rArr[R] = t;
    showRev('Swapped *L and *R');
    L++; R--;
  }
  function resetRev() { rArr = [1, 2, 3, 4, 5, 6]; L = 0; R = 5; showRev('Ready to reverse in-place.'); }
  resetRev();
</script>`,
      hintBn: '`L < R` থাকা পর্যন্ত দুটি উপাদান অদলবদল করে `L++` এবং `R--` করো।',
      hintEn: 'Continue swapping while `L < R`, advancing both pointers inward.',
    },
  },
}
