import type { CChapterDef } from './types'

export const C_BATCH_04: CChapterDef[] = [
  {
    slug: 'scope-recursion',
    groupKey: 'c-arrays-functions',
    sortOrder: 16,
    titleBn: 'Variable Scope, static ও Recursion',
    titleEn: 'Variable Scope, static & Recursion',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি ভ্যারিয়েবল প্রোগ্রামের কোথা থেকে অ্যাক্সেস করা যাবে এবং কতক্ষণ মেমোরিতে বেঁচে থাকবে—সেটিকে **Scope ও Lifetime** বলে। আর কোনো ফাংশন যখন নিজেকেই আবার কল করে ছোট সমস্যা সমাধান করে, তাকে **Recursion** বলে!

## Local, Global, \`static\` এবং Factorial Recursion

\`\`\`c
#include <stdio.h>

int globalCount = 0; // File/global scope — খুব প্রয়োজন ছাড়া এড়িয়ে চলো

int nextId(void) {
    static int id = 100; // ফাংশন কল শেষ হলেও মান মেমোরিতে টিকে থাকে!
    return ++id;
}

long factorial(int n) {
    if (n <= 1) return 1;            // Base case (অবশ্যই লাগবে!)
    return (long)n * factorial(n - 1); // Recursive step
}

int main(void) {
    printf("IDs: %d, %d, %d\\n", nextId(), nextId(), nextId()); // 101, 102, 103
    printf("5! = %ld\\n", factorial(5)); // 120
    return 0;
}
\`\`\`

[[warn]]
Recursion-এ **Base Case** দিতে ভুলে গেলে ফাংশনটি অসীম বার নিজেকে কল করবে এবং প্রোগ্রাম **Stack Overflow** করে ক্র্যাশ করবে!
[[/warn]]

## Try It: Recursion Call Stack ও \`static\` ট্রেসার

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <label style="font-size:12px;">n = <strong id="facLbl">5</strong></label>
    <input id="facRange" type="range" min="1" max="8" value="5" oninput="traceFac()" />
    <button type="button" onclick="bumpStatic()" style="padding:4px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">nextId()</button>
  </div>
  <pre id="facOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let staticId = 100;
  function traceFac() {
    const n = Number(document.getElementById('facRange').value);
    document.getElementById('facLbl').textContent = n;
    const lines = [];
    let val = 1;
    for (let i = n; i >= 1; i--) {
      lines.push(i <= 1 ? 'factorial(1) -> 1 (base case)' : 'factorial(' + i + ') -> ' + i + ' * factorial(' + (i - 1) + ')');
      val *= i;
    }
    lines.push('Result: ' + n + '! = ' + val + ' | static nextId = ' + staticId);
    document.getElementById('facOut').textContent = lines.join('\\n');
  }
  function bumpStatic() { staticId++; traceFac(); }
  traceFac();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `**Scope** defines where a variable is visible, while **lifetime** controls how long it stays in memory. **Recursion** lets a function solve a problem by calling itself with a smaller input until reaching a base case.

## Local, \`static\`, and Recursive Functions

\`\`\`c
#include <stdio.h>

int globalCount = 0; // Avoid mutable globals when possible

int nextId(void) {
    static int id = 100; // Retains its value across calls!
    return ++id;
}

long factorial(int n) {
    if (n <= 1) return 1;              // Base case (mandatory)
    return (long)n * factorial(n - 1); // Recursive step
}

int main(void) {
    printf("IDs: %d, %d, %d\\n", nextId(), nextId(), nextId()); // 101, 102, 103
    printf("5! = %ld\\n", factorial(5)); // 120
    return 0;
}
\`\`\`

[[warn]]
Missing or unreachable base cases cause infinite recursion and crash the program with a **stack overflow**.
[[/warn]]

## Try It: Recursion Call Stack & \`static\` Tracer

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <label style="font-size:12px;">n = <strong id="facLbl">5</strong></label>
    <input id="facRange" type="range" min="1" max="8" value="5" oninput="traceFac()" />
    <button type="button" onclick="bumpStatic()" style="padding:4px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">nextId()</button>
  </div>
  <pre id="facOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let staticId = 100;
  function traceFac() {
    const n = Number(document.getElementById('facRange').value);
    document.getElementById('facLbl').textContent = n;
    const lines = [];
    let val = 1;
    for (let i = n; i >= 1; i--) {
      lines.push(i <= 1 ? 'factorial(1) -> 1 (base case)' : 'factorial(' + i + ') -> ' + i + ' * factorial(' + (i - 1) + ')');
      val *= i;
    }
    lines.push('Result: ' + n + '! = ' + val + ' | static nextId = ' + staticId);
    document.getElementById('facOut').textContent = lines.join('\\n');
  }
  function bumpStatic() { staticId++; traceFac(); }
  traceFac();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ফাংশনের ভেতরে `static int count = 0;` লিখলে কী সুবিধা পাওয়া যায়?',
        questionEn: 'What does declaring `static int count = 0;` inside a function accomplish?',
        explanationBn: 'এটি কেবল ওই ফাংশনের ভেতরেই দেখা যায়, কিন্তু ফাংশন কল শেষ হলেও এর সর্বশেষ মান হারিয়ে যায় না।',
        explanationEn: 'A local `static` variable keeps function scope while preserving its value across calls.',
        options: [
          { textBn: 'একাধিক কলের মধ্যে মান সংরক্ষিত থাকে', textEn: 'Its value persists across function calls', isCorrect: true },
          { textBn: 'এটি গ্লোবাল হয়ে যায়', textEn: 'It becomes globally visible everywhere', isCorrect: false },
          { textBn: 'এটি ধ্রুবক (read-only) হয়ে যায়', textEn: 'It becomes read-only', isCorrect: false },
          { textBn: 'প্রতিটি কলে 0-তে রিসেট হয়', textEn: 'It resets to 0 on every call', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একটি Recursive ফাংশনে **Base Case** না থাকলে কী ঘটবে?',
        questionEn: 'What happens if a recursive function lacks a reachable base case?',
        explanationBn: 'অসীম সংখ্যক স্ট্যাক ফ্রেম জমতে জমতে প্রোগ্রাম **Stack Overflow** করে ক্র্যাশ করে।',
        explanationEn: 'Infinite recursive calls exhaust stack memory and trigger a stack overflow crash.',
        options: [
          { textBn: 'Stack Overflow ক্র্যাশ', textEn: 'Stack overflow crash', isCorrect: true },
          { textBn: 'স্বয়ংক্রিয়ভাবে 0 রিটার্ন করবে', textEn: 'Automatically returns 0', isCorrect: false },
          { textBn: 'স্বয়ংক্রিয়ভাবে for লুপে বদলে যাবে', textEn: 'Converts to a for loop automatically', isCorrect: false },
          { textBn: 'কোনো সমস্যা হবে না', textEn: 'Runs forever safely without memory use', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'math-stdlib',
    groupKey: 'c-arrays-functions',
    sortOrder: 17,
    titleBn: 'Standard Math ও Utility (<math.h>, <stdlib.h>)',
    titleEn: 'Standard Math & Utility (<math.h>, <stdlib.h>)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বর্গমূল, পাওয়ার, রাউন্ডিং, র‍্যান্ডম সংখ্যা কিংবা অ্যারে সর্ট করার মতো দৈনন্দিন কাজের জন্য C স্ট্যান্ডার্ড লাইব্রেরিতে **\`<math.h>\`** ও **\`<stdlib.h>\`** রয়েছে!

## জনপ্রিয় ফাংশন ও \`-lm\` লিংকিং

\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>

int cmpInt(const void *a, const void *b) {
    int ia = *(const int *)a;
    int ib = *(const int *)b;
    return (ia > ib) - (ia < ib); // overflow-safe comparison!
}

int main(void) {
    printf("sqrt(25)=%.1f, pow(2,5)=%.1f\\n", sqrt(25.0), pow(2.0, 5.0));
    printf("ceil(4.2)=%.1f, floor(4.8)=%.1f\\n", ceil(4.2), floor(4.8));

    srand((unsigned)time(NULL));
    int dice = (rand() % 6) + 1;
    printf("Dice roll: %d\\n", dice);

    int scores[] = {42, 12, 88, 31};
    qsort(scores, 4, sizeof(scores[0]), cmpInt);
    printf("Sorted: %d %d %d %d\\n", scores[0], scores[1], scores[2], scores[3]);
    return 0;
}
\`\`\`

[[note]]
Linux/GCC-তে \`<math.h>\` ব্যবহার করে কম্পাইল করার সময় কমান্ডের শেষে **\`-lm\`** ফ্ল্যাগ দিতে হয় (যেমন: \`gcc -std=c17 main.c -o main -lm\`) যাতে Math লাইব্রেরি লিংক হয়!
[[/note]]

## Try It: \`<math.h>\` ও \`qsort()\` ল্যাব

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <input id="mVal" type="number" step="0.1" value="18.7" oninput="runMathLab()" style="width:80px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="rollDice()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Roll Dice</button>
    <button type="button" onclick="doSort()" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Run qsort()</button>
  </div>
  <pre id="mLabOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let lastDice = 4;
  let arr = [42, 12, 88, 31, 7];
  function runMathLab() {
    const v = Number(document.getElementById('mVal').value) || 0;
    const sq = v >= 0 ? Math.sqrt(v).toFixed(2) : 'NaN';
    document.getElementById('mLabOut').textContent =
      'sqrt(' + v + ') = ' + sq + ' | ceil = ' + Math.ceil(v) + ' | floor = ' + Math.floor(v) +
      '\\nrand() % 6 + 1 = ' + lastDice +
      '\\nscores = [' + arr.join(', ') + ']';
  }
  function rollDice() { lastDice = Math.floor(Math.random() * 6) + 1; runMathLab(); }
  function doSort() { arr = arr.slice().sort((a, b) => a - b); runMathLab(); }
  runMathLab();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `C's standard library provides \`<math.h>\` for scientific math and \`<stdlib.h>\` for random numbers, conversions (\`strtol\`), memory allocation, and generic sorting (\`qsort\`).

## Essential Math, Random & \`qsort()\` Utilities

\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>

int cmpInt(const void *a, const void *b) {
    int ia = *(const int *)a;
    int ib = *(const int *)b;
    return (ia > ib) - (ia < ib); // overflow-safe comparator
}

int main(void) {
    printf("sqrt(25)=%.1f, pow(2,5)=%.1f\\n", sqrt(25.0), pow(2.0, 5.0));
    printf("ceil(4.2)=%.1f, floor(4.8)=%.1f\\n", ceil(4.2), floor(4.8));

    srand((unsigned)time(NULL));
    int dice = (rand() % 6) + 1;
    printf("Dice roll: %d\\n", dice);

    int scores[] = {42, 12, 88, 31};
    qsort(scores, 4, sizeof(scores[0]), cmpInt);
    printf("Sorted: %d %d %d %d\\n", scores[0], scores[1], scores[2], scores[3]);
    return 0;
}
\`\`\`

[[note]]
On Linux with GCC, link the math library explicitly by appending **\`-lm\`** at the end of your compile command: \`gcc -std=c17 main.c -o main -lm\`.
[[/note]]

## Try It: \`<math.h>\` & \`qsort()\` Lab

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <input id="mVal" type="number" step="0.1" value="18.7" oninput="runMathLab()" style="width:80px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="rollDice()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Roll Dice</button>
    <button type="button" onclick="doSort()" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Run qsort()</button>
  </div>
  <pre id="mLabOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let lastDice = 4;
  let arr = [42, 12, 88, 31, 7];
  function runMathLab() {
    const v = Number(document.getElementById('mVal').value) || 0;
    const sq = v >= 0 ? Math.sqrt(v).toFixed(2) : 'NaN';
    document.getElementById('mLabOut').textContent =
      'sqrt(' + v + ') = ' + sq + ' | ceil = ' + Math.ceil(v) + ' | floor = ' + Math.floor(v) +
      '\\nrand() % 6 + 1 = ' + lastDice +
      '\\nscores = [' + arr.join(', ') + ']';
  }
  function rollDice() { lastDice = Math.floor(Math.random() * 6) + 1; runMathLab(); }
  function doSort() { arr = arr.slice().sort((a, b) => a - b); runMathLab(); }
  runMathLab();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Linux-এ GCC দিয়ে `<math.h>` ফাংশন (যেমন `sqrt`) ব্যবহার করে কম্পাইল করতে কোন ফ্ল্যাগটি যোগ করতে হয়?',
        questionEn: 'Which GCC linker flag is typically needed on Linux when using `<math.h>` functions like `sqrt()`?',
        explanationBn: '`-lm` ফ্ল্যাগটি libm (math library) লিংক করে দেয়।',
        explanationEn: 'Append `-lm` to link against the standard math library (`libm`).',
        options: [
          { textBn: '-lm', textEn: '-lm', isCorrect: true },
          { textBn: '-math', textEn: '-math', isCorrect: false },
          { textBn: '-std=math', textEn: '-std=math', isCorrect: false },
          { textBn: '-s', textEn: '-s', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`1` থেকে `6`-এর মধ্যে র‍্যান্ডম ছক্কার মান পেতে সঠিক C এক্সপ্রেশন কোনটি?',
        questionEn: 'Which expression generates a pseudo-random integer in the range `1` to `6`?',
        explanationBn: '`rand() % 6` দেয় `0`–`5`, তাই `+ 1` যোগ করলে পাওয়া যায় `1`–`6`।',
        explanationEn: '`rand() % 6` yields `0..5`; adding `1` shifts it to `1..6`.',
        options: [
          { textBn: '(rand() % 6) + 1', textEn: '(rand() % 6) + 1', isCorrect: true },
          { textBn: 'rand() % 6', textEn: 'rand() % 6', isCorrect: false },
          { textBn: 'rand() / 6', textEn: 'rand() / 6', isCorrect: false },
          { textBn: 'sqrt(rand())', textEn: 'sqrt(rand())', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'memory-addresses',
    groupKey: 'c-pointers-memory',
    sortOrder: 18,
    titleBn: 'Memory Layout ও Address Operator (&)',
    titleEn: 'Memory Layout & Address Operator (&)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `C ভাষার আসল শক্তি লুকিয়ে আছে মেমোরির উপর সরাসরি নিয়ন্ত্রণে! প্রতিটি ভ্যারিয়েবল RAM-এর একটি নির্দিষ্ট ঠিকানায় (address) থাকে—যাকে **\`&\` (address-of operator)** ও \`%p\` ফরম্যাট স্পেসিফায়ার দিয়ে দেখা যায়।

## প্রোগ্রামের ৪টি প্রধান মেমোরি সেগমেন্ট

| সেগমেন্ট | কী থাকে | জীবনকাল |
| --- | --- | --- |
| **Text / Code** | কম্পাইল হওয়া মেশিন নির্দেশাবলি | পুরো প্রোগ্রাম চলাকালে |
| **Data / BSS** | Global ও \`static\` ভ্যারিয়েবল | পুরো প্রোগ্রাম চলাকালে |
| **Heap** | \`malloc/calloc\` দিয়ে তৈরি ডাইনামিক মেমোরি | \`free()\` না করা পর্যন্ত |
| **Stack** | Local ভ্যারিয়েবল ও ফাংশন কল ফ্রেম | ফাংশন রিটার্ন না করা পর্যন্ত |

\`\`\`c
#include <stdio.h>

int main(void) {
    int age = 25;
    double gpa = 3.9;

    printf("age value: %d, address: %p\\n", age, (void *)&age);
    printf("gpa value: %.1f, address: %p\\n", gpa, (void *)&gpa);
    printf("sizeof(age) = %zu bytes\\n", sizeof(age));
    return 0;
}
\`\`\`

[[tip]]
\`%p\` দিয়ে ঠিকানা প্রিন্ট করার সময় স্ট্যান্ডার্ড C-তে অ্যাড্রেসটিকে \`(void *)&age\` হিসেবে কাস্ট করা উত্তম অভ্যাস—এতে \`-Wall\` কোনো ওয়ার্নিং দেয় না!
[[/tip]]

## Try It: Stack মেমোরি অ্যাড্রেস ম্যাপ

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="inspectVar('age')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">&amp;age (int)</button>
    <button type="button" onclick="inspectVar('grade')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">&amp;grade (char)</button>
    <button type="button" onclick="inspectVar('gpa')" style="padding:5px 10px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">&amp;gpa (double)</button>
  </div>
  <pre id="addrOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const VARS = {
    age:   { type: 'int',    size: 4, addr: '0x7ffde410', val: '25', seg: 'Stack' },
    grade: { type: 'char',   size: 1, addr: '0x7ffde40f', val: "'A'", seg: 'Stack' },
    gpa:   { type: 'double', size: 8, addr: '0x7ffde400', val: '3.90', seg: 'Stack' }
  };
  function inspectVar(k) {
    const v = VARS[k];
    document.getElementById('addrOut').textContent =
      'Variable: ' + k + ' (' + v.type + ', ' + v.size + ' bytes)\\n' +
      'Segment:  ' + v.seg + '\\n' +
      'Address:  &' + k + ' = ' + v.addr + '\\n' +
      'Value:    ' + v.val;
  }
  inspectVar('age');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Every variable in C occupies bytes at a specific RAM address. You can inspect that address using the **address-of operator (\`&\`)** and print it with \`%p\`.

## The 4 Primary Memory Segments

| Segment | Contents | Lifetime |
| --- | --- | --- |
| **Text / Code** | Compiled CPU instructions | Entire program |
| **Data / BSS** | Global and \`static\` variables | Entire program |
| **Heap** | Dynamic allocations (\`malloc/calloc\`) | Until \`free()\` |
| **Stack** | Local variables and call frames | Until function returns |

\`\`\`c
#include <stdio.h>

int main(void) {
    int age = 25;
    double gpa = 3.9;

    printf("age value: %d, address: %p\\n", age, (void *)&age);
    printf("gpa value: %.1f, address: %p\\n", gpa, (void *)&gpa);
    printf("sizeof(age) = %zu bytes\\n", sizeof(age));
    return 0;
}
\`\`\`

[[tip]]
Cast addresses to \`(void *)\` when printing with \`%p\` to stay strictly compliant with standard C and avoid compiler warnings.
[[/tip]]

## Try It: Stack Memory Address Map

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="inspectVar('age')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">&amp;age (int)</button>
    <button type="button" onclick="inspectVar('grade')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">&amp;grade (char)</button>
    <button type="button" onclick="inspectVar('gpa')" style="padding:5px 10px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">&amp;gpa (double)</button>
  </div>
  <pre id="addrOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const VARS = {
    age:   { type: 'int',    size: 4, addr: '0x7ffde410', val: '25', seg: 'Stack' },
    grade: { type: 'char',   size: 1, addr: '0x7ffde40f', val: "'A'", seg: 'Stack' },
    gpa:   { type: 'double', size: 8, addr: '0x7ffde400', val: '3.90', seg: 'Stack' }
  };
  function inspectVar(k) {
    const v = VARS[k];
    document.getElementById('addrOut').textContent =
      'Variable: ' + k + ' (' + v.type + ', ' + v.size + ' bytes)\\n' +
      'Segment:  ' + v.seg + '\\n' +
      'Address:  &' + k + ' = ' + v.addr + '\\n' +
      'Value:    ' + v.val;
  }
  inspectVar('age');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ভ্যারিয়েবলের মেমোরি ঠিকানা (address) পেতে কোন অপারেটর ও `printf` স্পেসিফায়ার ব্যবহৃত হয়?',
        questionEn: 'Which operator and `printf` specifier inspect a variable\'s memory address?',
        explanationBn: '`&` অপারেটর ঠিকানা দেয় এবং `%p` সেটিকে হেক্সাডেসিমালে প্রিন্ট করে।',
        explanationEn: 'Use `&` to obtain the address and `%p` (with a `(void *)` cast) to print it.',
        options: [
          { textBn: '& এবং %p', textEn: '& and %p', isCorrect: true },
          { textBn: '* এবং %d', textEn: '* and %d', isCorrect: false },
          { textBn: '% এবং %s', textEn: '% and %s', isCorrect: false },
          { textBn: '# এবং %x', textEn: '# and %x', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`malloc()` দিয়ে তৈরি ডাইনামিক মেমোরি কোন সেগমেন্টে বরাদ্দ হয়?',
        questionEn: 'In which memory segment does `malloc()` allocate memory?',
        explanationBn: 'ডাইনামিক মেমোরি সবসময় **Heap** সেগমেন্টে বরাদ্দ হয় এবং `free()` দিয়ে মুক্ত করতে হয়।',
        explanationEn: 'Dynamic allocations live on the **heap** until explicitly released with `free()`.',
        options: [
          { textBn: 'Heap', textEn: 'Heap', isCorrect: true },
          { textBn: 'Stack', textEn: 'Stack', isCorrect: false },
          { textBn: 'Text / Code', textEn: 'Text / Code', isCorrect: false },
          { textBn: 'CPU Register', textEn: 'CPU Register', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'pointers-basics',
    groupKey: 'c-pointers-memory',
    sortOrder: 19,
    titleBn: 'Pointers Basics (*, Dereferencing, NULL)',
    titleEn: 'Pointers Basics (*, Dereferencing, NULL)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `**Pointer** হলো এমন একটি বিশেষ ভ্যারিয়েবল যা সরাসরি কোনো সাধারণ মান না রেখে **আরেকটি ভ্যারিয়েবলের মেমোরি ঠিকানা (address)** ধারণ করে! এটি C-এর সবচেয়ে বিখ্যাত ও গুরুত্বপূর্ণ ধারণা।

## Pointer ডিক্লেয়ার ও Dereferencing

\`\`\`c
#include <stdio.h>

int main(void) {
    int score = 40;
    int *ptr = &score; // ptr-এ score-এর ঠিকানা রাখা হলো

    printf("score = %d\\n", score);
    printf("&score = %p, ptr = %p\\n", (void *)&score, (void *)ptr);
    printf("*ptr (dereferenced) = %d\\n", *ptr); // 40

    *ptr = 95; // ঠিকানায় গিয়ে সরাসরি score-এর মান বদলে দেওয়া হলো!
    printf("Updated score = %d\\n", score); // 95

    int *safe = NULL; // ব্যবহার না করলে সবসময় NULL সেট করো
    if (safe != NULL) {
        printf("%d\\n", *safe);
    }
    return 0;
}
\`\`\`

[[warn]]
কখনোই **uninitialized** বা **\`NULL\`** পয়েন্টারকে dereference (\`*p\`) করবে না! এতে তৎক্ষণাৎ **Segmentation Fault (SIGSEGV)** হয়ে প্রোগ্রাম ক্র্যাশ করবে।
[[/warn]]

## Try It: Live Pointer Dereference ভিজ্যুয়ালাইজার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;margin-bottom:8px;">
    <div style="flex:1;padding:8px;background:#fff;border:2px solid #1d4ed8;border-radius:8px;text-align:center;">
      <div style="font-size:10px;color:#475569;">int score @ 0x1040</div>
      <div id="scBox" style="font-size:20px;font-weight:700;color:#1d4ed8;">40</div>
    </div>
    <div style="display:flex;align-items:center;font-weight:700;color:#475569;">&lt;--</div>
    <div style="flex:1;padding:8px;background:#fff;border:2px solid #0f766e;border-radius:8px;text-align:center;">
      <div style="font-size:10px;color:#475569;">int *ptr @ 0x1048</div>
      <div style="font-size:14px;font-weight:700;color:#0f766e;">0x1040</div>
    </div>
  </div>
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="ptrVal" type="number" value="95" style="width:80px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="writePtr()" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">*ptr = val</button>
    <button type="button" onclick="incPtr()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">(*ptr)++</button>
  </div>
  <pre id="ptrOut" style="margin:0;padding:8px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">*ptr reads 40 directly from 0x1040</pre>
</div>
<script>
  let score = 40;
  function syncPtr(msg) {
    document.getElementById('scBox').textContent = score;
    document.getElementById('ptrOut').textContent = msg + '\\nscore = ' + score + ' | *ptr = ' + score;
  }
  function writePtr() {
    score = Math.trunc(Number(document.getElementById('ptrVal').value) || 0);
    syncPtr('Executed *ptr = ' + score + ';');
  }
  function incPtr() { score++; syncPtr('Executed (*ptr)++;'); }
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `A **pointer** is a variable that stores the **memory address** of another variable. Mastering pointers unlocks dynamic memory, fast data structures, and pass-by-reference in C.

## Declaring & Dereferencing Pointers

\`\`\`c
#include <stdio.h>

int main(void) {
    int score = 40;
    int *ptr = &score; // ptr stores the address of score

    printf("score = %d\\n", score);
    printf("&score = %p, ptr = %p\\n", (void *)&score, (void *)ptr);
    printf("*ptr (dereferenced) = %d\\n", *ptr); // 40

    *ptr = 95; // modify score indirectly through ptr
    printf("Updated score = %d\\n", score); // 95

    int *safe = NULL; // initialize unused pointers to NULL
    if (safe != NULL) {
        printf("%d\\n", *safe);
    }
    return 0;
}
\`\`\`

[[warn]]
Never dereference an **uninitialized** or **\`NULL\`** pointer (\`*safe\`) — doing so triggers undefined behavior, usually an immediate **Segmentation Fault**.
[[/warn]]

## Try It: Live Pointer Dereference Visualizer

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;margin-bottom:8px;">
    <div style="flex:1;padding:8px;background:#fff;border:2px solid #1d4ed8;border-radius:8px;text-align:center;">
      <div style="font-size:10px;color:#475569;">int score @ 0x1040</div>
      <div id="scBox" style="font-size:20px;font-weight:700;color:#1d4ed8;">40</div>
    </div>
    <div style="display:flex;align-items:center;font-weight:700;color:#475569;">&lt;--</div>
    <div style="flex:1;padding:8px;background:#fff;border:2px solid #0f766e;border-radius:8px;text-align:center;">
      <div style="font-size:10px;color:#475569;">int *ptr @ 0x1048</div>
      <div style="font-size:14px;font-weight:700;color:#0f766e;">0x1040</div>
    </div>
  </div>
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="ptrVal" type="number" value="95" style="width:80px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="writePtr()" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">*ptr = val</button>
    <button type="button" onclick="incPtr()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">(*ptr)++</button>
  </div>
  <pre id="ptrOut" style="margin:0;padding:8px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">*ptr reads 40 directly from 0x1040</pre>
</div>
<script>
  let score = 40;
  function syncPtr(msg) {
    document.getElementById('scBox').textContent = score;
    document.getElementById('ptrOut').textContent = msg + '\\nscore = ' + score + ' | *ptr = ' + score;
  }
  function writePtr() {
    score = Math.trunc(Number(document.getElementById('ptrVal').value) || 0);
    syncPtr('Executed *ptr = ' + score + ';');
  }
  function incPtr() { score++; syncPtr('Executed (*ptr)++;'); }
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো পয়েন্টার `p` যদি `x`-এর ঠিকানা রাখে, তাহলে `x`-এর মান পড়তে বা বদলাতে কী লেখা হয়?',
        questionEn: 'If pointer `p` holds `&x`, how do you read or update `x` through `p`?',
        explanationBn: '`*p` (dereference operator) সরাসরি `p`-তে থাকা ঠিকানার মান অ্যাক্সেস করে।',
        explanationEn: 'Use `*p` (the dereference operator) to access the value stored at address `p`.',
        options: [
          { textBn: '*p', textEn: '*p', isCorrect: true },
          { textBn: '&p', textEn: '&p', isCorrect: false },
          { textBn: 'p.value', textEn: 'p.value', isCorrect: false },
          { textBn: '->p', textEn: '->p', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোনো পয়েন্টার এখনো বৈধ কোনো ঠিকানা না পেলে সেটিকে কী হিসেবে ইনিশিয়ালাইজ করা নিরাপদ?',
        questionEn: 'What should you initialize an unassigned pointer to for safety?',
        explanationBn: '`NULL` সেট করলে পরে `if (p != NULL)` দিয়ে নিরাপদে পরীক্ষা করা যায়।',
        explanationEn: 'Initialize unused pointers to `NULL` so you can check before dereferencing.',
        options: [
          { textBn: 'NULL', textEn: 'NULL', isCorrect: true },
          { textBn: '1', textEn: '1', isCorrect: false },
          { textBn: '-1', textEn: '-1', isCorrect: false },
          { textBn: 'কিছু না (uninitialized)', textEn: 'Leave it uninitialized', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'pointers-arrays',
    groupKey: 'c-pointers-memory',
    sortOrder: 20,
    titleBn: 'Pointers ও Array Arithmetic',
    titleEn: 'Pointers & Array Arithmetic',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `C ভাষায় অ্যারে ও পয়েন্টার একে অপরের অত্যন্ত কাছাকাছি! বেশিরভাগ এক্সপ্রেশনে অ্যারের নাম (\`nums\`) নিজেই তার প্রথম উপাদানের ঠিকানায় (\`&nums[0]\`) রূপান্তরিত (decay) হয়। আর **\`p + 1\`** মানে ১ বাইট নয়—**\`1 * sizeof(*p)\` বাইট** সামনে যাওয়া!

## Pointer Arithmetic ও \`*(p + i)\`

\`\`\`c
#include <stdio.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    int *p = nums; // &nums[0]-এর সমতুল্য

    for (int i = 0; i < 4; i++) {
        printf("i=%d | addr=%p | *(p+%d)=%d | nums[%d]=%d\\n",
               i, (void *)(p + i), i, *(p + i), i, nums[i]);
    }
    // পয়েন্টার দিয়ে শেষ পর্যন্ত ট্র্যাভার্সাল
    int sum = 0;
    for (int *cur = nums; cur < nums + 4; cur++) {
        sum += *cur;
    }
    printf("Sum = %d\\n", sum);
    return 0;
}
\`\`\`

[[note]]
একটি 4-বাইট \`int *p\` পয়েন্টারে \`p + 1\` করলে ঠিকানা **+4 বাইট** এগোয়, কিন্তু 1-বাইট \`char *c\` পয়েন্টারে \`c + 1\` করলে এগোয় **+1 বাইট**!
[[/note]]

## Try It: Pointer Arithmetic স্টেপার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div id="paStrip" style="display:flex;gap:6px;margin-bottom:8px;"></div>
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="stepPa(-1)" style="padding:5px 12px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">p--</button>
    <button type="button" onclick="stepPa(1)" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">p++</button>
  </div>
  <pre id="paOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const vals = [10, 20, 30, 40];
  let idx = 0;
  function renderPa() {
    const base = 0x2000;
    document.getElementById('paStrip').innerHTML = vals.map((v, i) =>
      '<div style="flex:1;padding:6px;background:' + (i === idx ? '#1d4ed8' : '#fff') + ';color:' + (i === idx ? '#fff' : '#0f172a') + ';border:1px solid #94a3b8;border-radius:6px;text-align:center;">' +
      '<div style="font-size:10px;">0x' + (base + i * 4).toString(16) + '</div>' +
      '<div style="font-size:16px;font-weight:700;">' + v + '</div>' +
      '<div style="font-size:10px;">' + (i === idx ? '^ p' : '[' + i + ']') + '</div></div>'
    ).join('');
    document.getElementById('paOut').textContent =
      'p = 0x' + (base + idx * 4).toString(16) + ' (nums + ' + idx + ', +' + (idx * 4) + ' bytes)\\n*p = ' + vals[idx];
  }
  function stepPa(d) {
    idx = Math.max(0, Math.min(vals.length - 1, idx + d));
    renderPa();
  }
  renderPa();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `In C, arrays and pointers work hand in hand. In most expressions, an array name decays to a pointer to its first element (\`&nums[0]\`), and **pointer arithmetic scales automatically** by \`sizeof(*p)\`.

## Pointer Arithmetic & \`*(p + i)\`

\`\`\`c
#include <stdio.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    int *p = nums; // same as &nums[0]

    for (int i = 0; i < 4; i++) {
        printf("i=%d | addr=%p | *(p+%d)=%d | nums[%d]=%d\\n",
               i, (void *)(p + i), i, *(p + i), i, nums[i]);
    }
    // Walk the array using a moving pointer
    int sum = 0;
    for (int *cur = nums; cur < nums + 4; cur++) {
        sum += *cur;
    }
    printf("Sum = %d\\n", sum);
    return 0;
}
\`\`\`

[[note]]
Incrementing an \`int *p\` (4-byte int) advances the address by **4 bytes**, whereas incrementing a \`char *c\` advances by **1 byte**.
[[/note]]

## Try It: Pointer Arithmetic Stepper

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div id="paStrip" style="display:flex;gap:6px;margin-bottom:8px;"></div>
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="stepPa(-1)" style="padding:5px 12px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">p--</button>
    <button type="button" onclick="stepPa(1)" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">p++</button>
  </div>
  <pre id="paOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const vals = [10, 20, 30, 40];
  let idx = 0;
  function renderPa() {
    const base = 0x2000;
    document.getElementById('paStrip').innerHTML = vals.map((v, i) =>
      '<div style="flex:1;padding:6px;background:' + (i === idx ? '#1d4ed8' : '#fff') + ';color:' + (i === idx ? '#fff' : '#0f172a') + ';border:1px solid #94a3b8;border-radius:6px;text-align:center;">' +
      '<div style="font-size:10px;">0x' + (base + i * 4).toString(16) + '</div>' +
      '<div style="font-size:16px;font-weight:700;">' + v + '</div>' +
      '<div style="font-size:10px;">' + (i === idx ? '^ p' : '[' + i + ']') + '</div></div>'
    ).join('');
    document.getElementById('paOut').textContent =
      'p = 0x' + (base + idx * 4).toString(16) + ' (nums + ' + idx + ', +' + (idx * 4) + ' bytes)\\n*p = ' + vals[idx];
  }
  function stepPa(d) {
    idx = Math.max(0, Math.min(vals.length - 1, idx + d));
    renderPa();
  }
  renderPa();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'যদি `int` হয় ৪ বাইট এবং `int *p` এর মান হয় `0x2000`, তাহলে `p + 2`-এর ঠিকানা কত হবে?',
        questionEn: 'If `sizeof(int) == 4` and `int *p = 0x2000`, what address is `p + 2`?',
        explanationBn: 'Pointer arithmetic টাইপের সাইজ দিয়ে গুণ হয়: `0x2000 + 2 * 4 = 0x2008`।',
        explanationEn: 'Pointer arithmetic scales by `sizeof(int)`: `0x2000 + 2 * 4 = 0x2008`.',
        options: [
          { textBn: '0x2008', textEn: '0x2008', isCorrect: true },
          { textBn: '0x2002', textEn: '0x2002', isCorrect: false },
          { textBn: '0x2004', textEn: '0x2004', isCorrect: false },
          { textBn: '0x2016', textEn: '0x2016', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C-তে অ্যারে অ্যাক্সেস `arr[i]` নিচের কোন পয়েন্টার এক্সপ্রেশনের সমতুল্য?',
        questionEn: 'Which pointer expression is equivalent to `arr[i]` in C?',
        explanationBn: 'C স্ট্যান্ডার্ড অনুযায়ী `arr[i]` হুবহু `*(arr + i)`-এর সমতুল্য।',
        explanationEn: 'By definition in C, `arr[i]` is identical to `*(arr + i)`.',
        options: [
          { textBn: '*(arr + i)', textEn: '*(arr + i)', isCorrect: true },
          { textBn: '&arr + i', textEn: '&arr + i', isCorrect: false },
          { textBn: '*arr + i', textEn: '*arr + i', isCorrect: false },
          { textBn: 'arr + *i', textEn: 'arr + *i', isCorrect: false },
        ],
      },
    ],
  },
]
