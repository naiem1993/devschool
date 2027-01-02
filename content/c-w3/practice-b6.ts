import type { CPracticeDef } from './types'

export const C_PRACTICE_B6: Record<string, CPracticeDef> = {
  'binary-files-seek': {
    shortTitleBn: 'Binary Files ও fseek',
    shortTitleEn: 'Binary Files & fseek',
    exercise: {
      promptBn: '`fseek(fp, 0, SEEK_END)` এবং `ftell(fp)` দিয়ে একটি বাইনারি ফাইলে মোট কয়টি ফিক্সড-সাইজ রেকর্ড আছে তা হিসাব করো।',
      promptEn: 'Compute the number of fixed-size records in a binary file using `SEEK_END` and `ftell`.',
      cExample: `fseek(fp, 0, SEEK_END);
long bytes = ftell(fp);
long count = bytes / (long)sizeof(Record);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="bfSz" type="number" value="160" oninput="calcRecs()" style="width:80px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="bfOut"></pre>
</div>
<script>function calcRecs() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="font-size:12px;">File bytes: <input id="bfSz" type="number" step="16" value="160" oninput="calcRecs()" style="width:80px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  <pre id="bfOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function calcRecs() {
    const bytes = Math.max(0, Math.trunc(Number(document.getElementById('bfSz').value) || 0));
    document.getElementById('bfOut').textContent = 'ftell(fp) = ' + bytes + ' bytes\\nRecords (16B each): ' + Math.trunc(bytes / 16);
  }
  calcRecs();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাইনারি ফাইলে একটি `struct` সরাসরি লিখতে কোন ফাংশনটি ব্যবহৃত হয়?',
          questionEn: 'Which function writes raw struct bytes directly to a binary file stream?',
          explanationBn: '`fwrite(&rec, sizeof(rec), 1, fp)` মেমোরির বাইটগুলো সরাসরি বাইনারি ফাইলে লেখে।',
          explanationEn: 'Use `fwrite()` to emit raw bytes directly to a binary stream.',
          options: [
            { textBn: 'fwrite()', textEn: 'fwrite()', isCorrect: true },
            { textBn: 'fprintf()', textEn: 'fprintf()', isCorrect: false },
            { textBn: 'puts()', textEn: 'puts()', isCorrect: false },
            { textBn: 'fgets()', textEn: 'fgets()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাইনারি হেক্স-ভিউয়ার সিমুলেটর বানাও যা একটি `int` সংখ্যা লিখে তার ৪টি raw বাইট (hex) দেখাবে।',
      briefEn: 'Build a mini little-endian hex viewer showing the 4 raw bytes of an `int`.',
      tasksBn: [
        'একটি পূর্ণসংখ্যার ইনপুট নাও।',
        'little-endian ক্রমে ৪টি হেক্স বাইট প্রদর্শন করো।',
      ],
      tasksEn: [
        'Accept an integer input.',
        'Display its 4 bytes formatted in hexadecimal little-endian order.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="hxIn" type="number" value="1025" oninput="showHex()" />
  <pre id="hxOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="hxIn" type="number" value="1025" oninput="showHex()" style="width:120px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="hxOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function showHex() {
    let v = (Math.trunc(Number(document.getElementById('hxIn').value) || 0)) >>> 0;
    const bytes = [];
    for (let i = 0; i < 4; i++) { bytes.push(((v >> (i * 8)) & 0xff).toString(16).padStart(2, '0').toUpperCase()); }
    document.getElementById('hxOut').textContent = 'Little-endian bytes: ' + bytes.join('  ');
  }
  showHex();
</script>`,
      hintBn: 'প্রতিটি বাইট বের করতে `(v >> (i * 8)) & 0xff` ব্যবহার করো।',
      hintEn: 'Shift right by `i * 8` and mask with `0xff` for each byte.',
    },
  },
  'preprocessor-macros': {
    shortTitleBn: 'Macros ও Guards',
    shortTitleEn: 'Macros & Guards',
    exercise: {
      promptBn: '`#ifdef DEBUG` টগল করে দেখো ডেভ ও প্রোডাকশন বিল্ডে কোন কোড কম্পাইল হবে।',
      promptEn: 'Simulate conditional compilation with `#ifdef DEBUG` toggling log output.',
      cExample: `#ifdef DEBUG
    printf("[DEBUG] x = %d\\n", x);
#endif`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <label><input id="dbgChk" type="checkbox" checked onchange="simIfdef()" /> -DDEBUG</label>
  <pre id="ifdOut"></pre>
</div>
<script>function simIfdef() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="font-size:13px;"><input id="dbgChk" type="checkbox" checked onchange="simIfdef()" /> Pass <code>-DDEBUG</code></label>
  <pre id="ifdOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function simIfdef() {
    const on = document.getElementById('dbgChk').checked;
    document.getElementById('ifdOut').textContent = on
      ? 'Compiled: [DEBUG] x = 42\\nCompiled: Program finished.'
      : 'Stripped by preprocessor!\\nCompiled: Program finished.';
  }
  simIfdef();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C কোডে `#include`, `#define`, `#ifdef` নির্দেশাবলি কোন ধাপে কাজ করে?',
          questionEn: 'Which build phase processes `#include`, `#define`, and `#ifdef`?',
          explanationBn: 'কম্পাইলেশনের ঠিক আগে **Preprocessor** ধাপে সব `#` নির্দেশাবলি প্রসেস হয়।',
          explanationEn: 'The preprocessor expands all `#` directives before the compiler parses C syntax.',
          options: [
            { textBn: 'Preprocessing ধাপে', textEn: 'Preprocessing stage', isCorrect: true },
            { textBn: 'Linking ধাপে', textEn: 'Linking stage', isCorrect: false },
            { textBn: 'রানটাইমে', textEn: 'At runtime', isCorrect: false },
            { textBn: 'অ্যাসেম্বলি ধাপে', textEn: 'Assembly stage', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Header Guard জেনারেটর বানাও যা ফাইলের নাম (যেমন `math_utils.h`) দিলে সম্পূর্ণ `#ifndef` টেমপ্লেট তৈরি করবে।',
      briefEn: 'Build a header guard generator turning any header filename into a safe `#ifndef` block.',
      tasksBn: [
        'হেডার ফাইলের নাম ইনপুট নাও।',
        'বড় হাতের আন্ডারস্কোর ম্যাক্রোসহ `#ifndef / #define / #endif` দেখাও।',
      ],
      tasksEn: [
        'Take a header filename input.',
        'Emit an uppercase `#ifndef <NAME>_H` guard snippet.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="hdNm" value="student.h" oninput="genGuard()" />
  <pre id="gdOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="hdNm" value="student.h" oninput="genGuard()" style="width:160px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="gdOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function genGuard() {
    const raw = (document.getElementById('hdNm').value.trim() || 'header.h').toUpperCase().replace(/[^A-Z0-9]+/g, '_');
    document.getElementById('gdOut').textContent =
      '#ifndef ' + raw + '\\n#define ' + raw + '\\n\\n// Declarations go here\\n\\n#endif // ' + raw;
  }
  genGuard();
</script>`,
      hintBn: 'নন-আলফানিউমেরিক অক্ষরকে `_` দিয়ে প্রতিস্থাপন করে বড় হাতের অক্ষরে রূপান্তর করো।',
      hintEn: 'Replace punctuation with underscores and uppercase the macro identifier.',
    },
  },
  'cli-args-errors': {
    shortTitleBn: 'CLI Args ও errno',
    shortTitleEn: 'CLI Args & errno',
    exercise: {
      promptBn: 'কমান্ড লাইনের সংখ্যাগুলো (`argv[1..]`) যোগ করার সিমুলেটর বানাও।',
      promptEn: 'Simulate summing numeric CLI arguments (`argv[1..]`) like a C utility.',
      cExample: `long sum = 0;
for (int i = 1; i < argc; i++) {
    sum += strtol(argv[i], NULL, 10);
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="sumCli" value="./sum 10 20 35" oninput="runSumCli()" />
  <pre id="scOut"></pre>
</div>
<script>function runSumCli() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="sumCli" value="./sum 10 20 35" oninput="runSumCli()" style="width:100%;box-sizing:border-box;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="scOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runSumCli() {
    const toks = document.getElementById('sumCli').value.trim().split(/\\s+/).filter(Boolean);
    const nums = toks.slice(1).map(Number).filter(n => !Number.isNaN(n));
    const total = nums.reduce((a, b) => a + b, 0);
    document.getElementById('scOut').textContent = 'argc=' + toks.length + ' | Sum(argv[1..]) = ' + total;
  }
  runSumCli();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'সিস্টেম কল ব্যর্থ হলে `errno`-এর অর্থবোধক টেক্সট মেসেজ পেতে কোন ফাংশনটি ব্যবহার করা হয়?',
          questionEn: 'Which function converts an `errno` error code into a human-readable message?',
          explanationBn: '`strerror(errno)` (বা সরাসরি প্রিন্ট করতে `perror()`) এরর কোডকে মানুষের বোধগম্য বার্তায় রূপান্তর করে।',
          explanationEn: 'Use `strerror(errno)` (or `perror()`) to print a readable diagnostic string.',
          options: [
            { textBn: 'strerror(errno)', textEn: 'strerror(errno)', isCorrect: true },
            { textBn: 'strlen(errno)', textEn: 'strlen(errno)', isCorrect: false },
            { textBn: 'atoi(errno)', textEn: 'atoi(errno)', isCorrect: false },
            { textBn: 'scanf(errno)', textEn: 'scanf(errno)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `errno` লুকআপ টুল বানাও যেখানে জনপ্রিয় এরর কোড (`ENOENT`, `EACCES`, `ENOMEM`, `EINVAL`) ক্লিক করলে কারণ ও সমাধান দেখাবে।',
      briefEn: 'Build an `errno` inspector detailing common C error codes and remedies.',
      tasksBn: [
        '৪টি `errno` বাটন রাখো।',
        'প্রতিটির ব্যাখ্যা ও সমাধান দেখাও।',
      ],
      tasksEn: [
        'Add buttons for `ENOENT`, `EACCES`, `ENOMEM`, and `EINVAL`.',
        'Display a concise description and recommended fix.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="er('ENOENT')">ENOENT</button>
  <pre id="erOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="er('ENOENT')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">ENOENT</button>
    <button type="button" onclick="er('EACCES')" style="padding:4px 8px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">EACCES</button>
    <button type="button" onclick="er('ENOMEM')" style="padding:4px 8px;background:#b91c1c;color:#fff;border:none;border-radius:4px;cursor:pointer;">ENOMEM</button>
    <button type="button" onclick="er('EINVAL')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">EINVAL</button>
  </div>
  <pre id="erOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const E = {
    ENOENT: 'No such file or directory. Verify the file path.',
    EACCES: 'Permission denied. Check file ownership and chmod.',
    ENOMEM: 'Out of memory. Check malloc/realloc return values.',
    EINVAL: 'Invalid argument passed to a system/library call.'
  };
  function er(k) { document.getElementById('erOut').textContent = k + ': ' + E[k]; }
  er('ENOENT');
</script>`,
      hintBn: 'কী-ভ্যালু ম্যাপ দিয়ে প্রতিটি এরর কোডের বার্তা দ্রুত দেখাও।',
      hintEn: 'Map each symbolic error constant to its explanation string.',
    },
  },
  'debugging-best-practices': {
    shortTitleBn: 'Debugging ও Safe C',
    shortTitleEn: 'Debugging & Safe C',
    exercise: {
      promptBn: 'একটি বাগি C স্নিপেট দেখে সেটি কীভাবে ঠিক করবে তা ইন্টার‍্যাক্টিভভাবে যাচাই করো।',
      promptEn: 'Review three common C bugs and reveal the safe fix for each.',
      cExample: `// Bug: if (x = 5) -> Fix: if (x == 5)
// Bug: gets(buf)  -> Fix: fgets(buf, sizeof(buf), stdin)
// Bug: free(p);   -> Fix: free(p); p = NULL;`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="showBug(0)">Bug #1</button>
  <pre id="bgOut"></pre>
</div>
<script>function showBug() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="showBug(0)" style="padding:4px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Assign in if</button>
    <button type="button" onclick="showBug(1)" style="padding:4px 9px;background:#b45309;color:#fff;border:none;border-radius:5px;cursor:pointer;">gets()</button>
    <button type="button" onclick="showBug(2)" style="padding:4px 9px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">Dangling ptr</button>
  </div>
  <pre id="bgOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const B = [
    'Bug: if (x = 5)\\nFix: if (x == 5)  [enable -Wall]',
    'Bug: gets(buf)\\nFix: fgets(buf, sizeof(buf), stdin)',
    'Bug: free(p); *p = 1;\\nFix: free(p); p = NULL;  [enable ASan]'
  ];
  function showBug(i) { document.getElementById('bgOut').textContent = B[i]; }
  showBug(0);
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন GCC ফ্ল্যাগটি সব কম্পাইলার ওয়ার্নিংকে এরর হিসেবে গণ্য করে শূন্য-ওয়ার্নিং কোড নিশ্চিত করে?',
          questionEn: 'Which GCC flag treats compiler warnings as build errors?',
          explanationBn: '`-Werror` চালু করলে যেকোনো ওয়ার্নিং থাকলেই বিল্ড থেমে যায়, ফলে পরিষ্কার কোড বজায় থাকে।',
          explanationEn: '`-Werror` upgrades warnings into compile-time errors to enforce clean code.',
          options: [
            { textBn: '-Werror', textEn: '-Werror', isCorrect: true },
            { textBn: '-O2', textEn: '-O2', isCorrect: false },
            { textBn: '-lm', textEn: '-lm', isCorrect: false },
            { textBn: '-g', textEn: '-g', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি প্রি-কম্পাইল Safe C চেকলিস্ট বানাও যেখানে প্রতিটি অভ্যাস টিক দিলে প্রস্তুত স্কোর (`%`) দেখাবে।',
      briefEn: 'Build a Safe-C readiness checklist computing your safety score as items are checked.',
      tasksBn: [
        '৪টি চেকবক্স রাখো (`-Wall -Wextra`, `NULL check`, `fgets/snprintf`, `ASan`).',
        'কত শতাংশ নিরাপদ তা লাইভ দেখাও।',
      ],
      tasksEn: [
        'Include 4 checkboxes for essential C safety practices.',
        'Display a live readiness percentage.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <label><input type="checkbox" class="ck" onchange="updCk()" /> -Wall -Wextra</label>
  <pre id="ckOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-size:13px;">
  <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:8px;">
    <label><input type="checkbox" class="ck" checked onchange="updCk()" /> Compiled with -Wall -Wextra</label>
    <label><input type="checkbox" class="ck" checked onchange="updCk()" /> Checked malloc/fopen for NULL</label>
    <label><input type="checkbox" class="ck" onchange="updCk()" /> Replaced gets/strcpy with fgets/snprintf</label>
    <label><input type="checkbox" class="ck" onchange="updCk()" /> Tested with -fsanitize=address,undefined</label>
  </div>
  <pre id="ckOut" style="margin:0;padding:8px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function updCk() {
    const all = Array.from(document.querySelectorAll('.ck'));
    const done = all.filter(x => x.checked).length;
    const pct = Math.round((done / all.length) * 100);
    document.getElementById('ckOut').textContent = 'Safety Readiness: ' + done + '/' + all.length + ' (' + pct + '%)';
  }
  updCk();
</script>`,
      hintBn: 'সব `.ck` চেকবক্স গুনে শতাংশ হিসাব করো।',
      hintEn: 'Compute `checkedCount / totalCount * 100` on every toggle.',
    },
  },
}
