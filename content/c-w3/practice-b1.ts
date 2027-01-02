import type { CPracticeDef } from './types'

export const C_PRACTICE_B1: Record<string, CPracticeDef> = {
  'intro-setup': {
    shortTitleBn: 'Intro ও GCC Setup',
    shortTitleEn: 'Intro & GCC Setup',
    exercise: {
      promptBn: '`gcc` কমান্ড জেনারেটরটি ঠিক করো যাতে আউটপুট ফাইলের নাম (`-o`) সহ সম্পূর্ণ C17 কমান্ড দেখায়।',
      promptEn: 'Update the command builder so it outputs a complete C17 GCC compile command with `-Wall -Wextra`.',
      cExample: `gcc -std=c17 -Wall -Wextra main.c -o main && ./main`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="fnIn" value="hello" oninput="genCmd()" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="cmdOut"></pre>
</div>
<script>
  function genCmd() {
    document.getElementById('cmdOut').textContent = 'gcc ' + document.getElementById('fnIn').value + '.c';
  }
  genCmd();
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="fnIn" value="hello" oninput="genCmd()" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="cmdOut" style="margin:8px 0 0;padding:8px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function genCmd() {
    const f = document.getElementById('fnIn').value.trim() || 'main';
    document.getElementById('cmdOut').textContent = 'gcc -std=c17 -Wall -Wextra ' + f + '.c -o ' + f + ' && ./' + f;
  }
  genCmd();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'GCC কমান্ডে আউটপুট executable ফাইলের নাম নির্ধারণ করতে কোন ফ্ল্যাগটি ব্যবহার করা হয়?',
          questionEn: 'Which GCC flag specifies the name of the output executable file?',
          explanationBn: '`-o app` দিলে `a.out`-এর বদলে `app` নামে executable তৈরি হয়।',
          explanationEn: 'Use `-o <filename>` to name the compiled binary instead of defaulting to `a.out`.',
          options: [
            { textBn: '-o', textEn: '-o', isCorrect: true },
            { textBn: '-E', textEn: '-E', isCorrect: false },
            { textBn: '-S', textEn: '-S', isCorrect: false },
            { textBn: '-r', textEn: '-r', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি কম্পাইলার ধাপ কুইজ এক্সপ্লোরার বানাও যেখানে `.c`, `.i`, `.s`, `.o` ফাইল এক্সটেনশনে ক্লিক করলে প্রতিটির অর্থ দেখাবে।',
      briefEn: 'Build an interactive extension explorer explaining `.c`, `.i`, `.s`, and `.o` files.',
      tasksBn: [
        '৪টি এক্সটেনশনের জন্য আলাদা বাটন রাখো।',
        'প্রতিটিতে ক্লিক করলে তার ধাপ ও ব্যাখ্যা দেখাও।',
      ],
      tasksEn: [
        'Add buttons for `.c`, `.i`, `.s`, and `.o`.',
        'Display the matching compilation stage description on click.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="ext('.c')">.c</button>
  <p id="exInfo">Pick an extension...</p>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;margin-bottom:8px;">
    <button type="button" onclick="ext('c')" style="padding:4px 9px;background:#1d4ed8;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">.c</button>
    <button type="button" onclick="ext('i')" style="padding:4px 9px;background:#0284c7;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">.i</button>
    <button type="button" onclick="ext('s')" style="padding:4px 9px;background:#0f766e;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">.s</button>
    <button type="button" onclick="ext('o')" style="padding:4px 9px;background:#15803d;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">.o</button>
  </div>
  <p id="exInfo" style="margin:0;font-size:13px;">Select an extension above.</p>
</div>
<script>
  const MAP = {
    c: 'Source code written by the programmer.',
    i: 'Preprocessed C code after expanding #include and #define.',
    s: 'Human-readable CPU Assembly instructions.',
    o: 'Binary Object file awaiting the Linker.'
  };
  function ext(k) { document.getElementById('exInfo').textContent = MAP[k]; }
</script>`,
      hintBn: 'অবজেক্ট লুকআপ ম্যাপ দিয়ে এক্সটেনশনের ব্যাখ্যা দেখাও।',
      hintEn: 'Use a keyed lookup object to display descriptions cleanly.',
    },
  },
  'syntax-output': {
    shortTitleBn: 'Syntax ও printf()',
    shortTitleEn: 'Syntax & printf()',
    exercise: {
      promptBn: '`printf()` দিয়ে ৩ লাইনের একটি সুন্দর রসিদ (receipt) আউটপুট তৈরি করো যেখানে `\\n` ও `\\t` থাকবে।',
      promptEn: 'Format a 3-line receipt output simulating `\\t` tabs and `\\n` newlines inside `printf()`.',
      cExample: `printf("Item\\tPrice\\nBook\\t250\\nPen\\t30\\n");`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="showRec()">Print Receipt</button>
  <pre id="recOut"></pre>
</div>
<script>
  function showRec() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="showRec()" style="padding:5px 10px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Print Receipt</button>
  <pre id="recOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function showRec() {
    document.getElementById('recOut').textContent = 'Item\\tPrice\\n----\\t-----\\nBook\\t250\\nPen\\t30';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C ভাষায় মাল্টি-লাইন কমেন্ট লেখার সঠিক সিনট্যাক্স কোনটি?',
          questionEn: 'Which syntax creates a multi-line comment in C?',
          explanationBn: '`/* ... */` দিয়ে একাধিক লাইনের কমেন্ট লেখা যায়।',
          explanationEn: 'Wrap multi-line comments between `/*` and `*/`.',
          options: [
            { textBn: '/* comment */', textEn: '/* comment */', isCorrect: true },
            { textBn: '<!-- comment -->', textEn: '<!-- comment -->', isCorrect: false },
            { textBn: '""" comment """', textEn: '""" comment """', isCorrect: false },
            { textBn: '# comment #', textEn: '# comment #', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ASCII বিজনেস কার্ড প্রিন্টার বানাও যাতে নাম ও পদবি ইনপুট দিলে বক্স আকারে `printf()` আউটপুট দেখায়।',
      briefEn: 'Build an ASCII badge generator simulating framed `printf()` terminal output.',
      tasksBn: [
        'নাম ও পদবির জন্য ২টি ইনপুট রাখো।',
        'বর্ডারসহ পরিষ্কার বক্সে `<pre>` ট্যাগে আউটপুট দেখাও।',
      ],
      tasksEn: [
        'Provide inputs for name and role.',
        'Render a neat ASCII border inside a monospace `<pre>` block.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="bn" value="Naiem" oninput="card()" />
  <pre id="bc"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="bn" value="Naiem" oninput="card()" style="flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="br" value="C Learner" oninput="card()" style="flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="bc" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function card() {
    const n = (document.getElementById('bn').value || 'Dev').slice(0, 18).padEnd(18, ' ');
    const r = (document.getElementById('br').value || 'C17').slice(0, 18).padEnd(18, ' ');
    document.getElementById('bc').textContent =
      '+----------------------+\n| ' + n + ' |\n| ' + r + ' |\n+----------------------+';
  }
  card();
</script>`,
      hintBn: '`.padEnd(18, " ")` ব্যবহার করলে বর্ডারের ডান দিকের লাইন একদম সোজা থাকে।',
      hintEn: 'Use `.padEnd(18, " ")` so the right border aligns cleanly.',
    },
  },
  'variables-datatypes': {
    shortTitleBn: 'Variables ও Types',
    shortTitleEn: 'Variables & Types',
    exercise: {
      promptBn: '`sizeof` ক্যালকুলেটর সিমুলেট করো যাতে নির্বাচিত ডেটা টাইপের সাধারণ বাইট সাইজ ও Format Specifier দেখায়।',
      promptEn: 'Build a `sizeof` lookup showing typical byte size and format specifier for each core C type.',
      cExample: `printf("int size: %zu bytes\\n", sizeof(int));`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <select id="tyS" onchange="showSz()">
    <option value="int">int</option>
    <option value="double">double</option>
    <option value="char">char</option>
  </select>
  <p id="szOut"></p>
</div>
<script>
  function showSz() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <select id="tyS" onchange="showSz()" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">
    <option value="int">int</option>
    <option value="float">float</option>
    <option value="double">double</option>
    <option value="char">char</option>
  </select>
  <p id="szOut" style="margin:8px 0 0;font-weight:700;color:#1d4ed8;"></p>
</div>
<script>
  const INFO = {
    int: 'sizeof(int) = 4 bytes | Specifier: %d',
    float: 'sizeof(float) = 4 bytes | Specifier: %f',
    double: 'sizeof(double) = 8 bytes | Specifier: %lf / %f',
    char: 'sizeof(char) = 1 byte | Specifier: %c'
  };
  function showSz() { document.getElementById('szOut').textContent = INFO[document.getElementById('tyS').value]; }
  showSz();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C-তে একটি মাত্র `char` ভেরিয়েবল প্রিন্ট করতে কোন Format Specifier ব্যবহৃত হয়?',
          questionEn: 'Which format specifier prints a single `char` variable in C?',
          explanationBn: '`%c` একটি মাত্র অক্ষর প্রিন্ট করে; স্ট্রিংয়ের জন্য `%s` ব্যবহৃত হয়।',
          explanationEn: 'Use `%c` for single characters and `%s` for null-terminated strings.',
          options: [
            { textBn: '%c', textEn: '%c', isCorrect: true },
            { textBn: '%s', textEn: '%s', isCorrect: false },
            { textBn: '%d', textEn: '%d', isCorrect: false },
            { textBn: '%f', textEn: '%f', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি স্টুডেন্ট প্রোফাইল ফরম্যাটার বানাও যা `char[]`, `int`, `double`, ও `char` ইনপুট নিয়ে C কোড ও আউটপুট উভয়ই দেখাবে।',
      briefEn: 'Build a student profile generator emitting matching C variable declarations and formatted output.',
      tasksBn: [
        'নাম, বয়স, GPA ও গ্রেড নেওয়ার ইনপুট রাখো।',
        'সঠিক C ডিক্লেয়ারেশন কোড এবং `printf()` ফলাফল পাশাপাশি দেখাও।',
      ],
      tasksEn: [
        'Add inputs for name, age, GPA, and grade.',
        'Generate valid C declarations alongside the formatted `stdout`.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="sn" value="Rafi" oninput="genS()" />
  <pre id="so"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="sn" value="Rafi" oninput="genS()" style="width:100px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="sa" type="number" value="21" oninput="genS()" style="width:55px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="sg" type="number" step="0.01" value="3.90" oninput="genS()" style="width:65px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  </div>
  <pre id="so" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:6px;font-size:11px;line-height:1.5;"></pre>
</div>
<script>
  function genS() {
    const n = document.getElementById('sn').value || 'Student';
    const a = parseInt(document.getElementById('sa').value, 10) || 0;
    const g = (Number(document.getElementById('sg').value) || 0).toFixed(2);
    document.getElementById('so').textContent =
      'char name[] = "' + n + '";\\nint age = ' + a + ';\\ndouble gpa = ' + g + ';\\n// stdout: ' + n + ' (' + a + ') - GPA ' + g;
  }
  genS();
</script>`,
      hintBn: '`.toFixed(2)` দিয়ে GPA ঠিক ২ দশমিক ঘরে ফরম্যাট করো।',
      hintEn: 'Format the GPA with `.toFixed(2)` to match `%.2f`.',
    },
  },
  'constants-typecasting': {
    shortTitleBn: 'const ও Casting',
    shortTitleEn: 'const & Casting',
    exercise: {
      promptBn: 'শতকরা হিসাব (`score / maxScore * 100`) ঠিক করো যাতে `(double)` কাস্ট করার ফলে সঠিক দশমিক শতাংশ আসে।',
      promptEn: 'Fix the percentage calculator using explicit float casting so `45 / 50` prints `90.00%` instead of `0%`.',
      cExample: `double pct = (double)score / maxScore * 100.0;`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="sc" type="number" value="45" oninput="calcPct()" style="width:60px;" /> /
  <input id="mx" type="number" value="50" oninput="calcPct()" style="width:60px;" />
  <p>Percent: <strong id="pcOut">0%</strong></p>
</div>
<script>
  function calcPct() {
    const s = parseInt(document.getElementById('sc').value, 10) || 0;
    const m = parseInt(document.getElementById('mx').value, 10) || 1;
    document.getElementById('pcOut').textContent = Math.trunc(s / m) * 100 + '%';
  }
  calcPct();
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="sc" type="number" value="45" oninput="calcPct()" style="width:65px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /> /
  <input id="mx" type="number" value="50" oninput="calcPct()" style="width:65px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <p style="margin:8px 0 0;">Percent: <strong id="pcOut" style="color:#15803d;">90.00%</strong></p>
</div>
<script>
  function calcPct() {
    const s = parseInt(document.getElementById('sc').value, 10) || 0;
    const m = parseInt(document.getElementById('mx').value, 10) || 1;
    document.getElementById('pcOut').textContent = ((s / m) * 100).toFixed(2) + '%';
  }
  calcPct();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C-তে `const double PI = 3.14;` লেখার পর `PI = 3.15;` লিখলে কী ঘটবে?',
          questionEn: 'What happens when a program tries to assign `PI = 3.15;` after `const double PI = 3.14;`?',
          explanationBn: 'কম্পাইলার একটি এরর দেবে কারণ `const` ভেরিয়েবল পরিবর্তন করা যায় না।',
          explanationEn: 'Compilation fails with an error because `const` variables are read-only.',
          options: [
            { textBn: 'কম্পাইল এরর দেবে', textEn: 'Compilation error', isCorrect: true },
            { textBn: 'মান নীরবে 3.15 হয়ে যাবে', textEn: 'Silently updates to 3.15', isCorrect: false },
            { textBn: 'মান 0 হয়ে যাবে', textEn: 'Resets to 0', isCorrect: false },
            { textBn: 'মান 3 হয়ে যাবে', textEn: 'Truncates to 3', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `const TAX_RATE = 0.05` ইনভয়েস ক্যালকুলেটর বানাও যা সাবটোটাল, ভ্যাট ও মোট টাকা `(double)` প্রিসিশনে দেখাবে।',
      briefEn: 'Build an invoice calculator using `const TAX_RATE = 0.05` showing subtotal, tax, and grand total.',
      tasksBn: [
        'দাম ও পরিমাণ ইনপুট নাও।',
        'সাবটোটাল, ৫% ট্যাক্স এবং মোট টাকা ২ দশমিক ঘর পর্যন্ত দেখাও।',
      ],
      tasksEn: [
        'Accept unit price and quantity inputs.',
        'Compute subtotal, 5% tax, and grand total to 2 decimals.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="ip" type="number" value="120" oninput="inv()" />
  <div id="io"></div>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:8px;margin-bottom:8px;font-size:12px;">
    <label>Price: <input id="ip" type="number" value="120" oninput="inv()" style="width:70px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <label>Qty: <input id="iq" type="number" value="3" oninput="inv()" style="width:55px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  </div>
  <pre id="io" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const TAX_RATE = 0.05;
  function inv() {
    const p = Number(document.getElementById('ip').value) || 0;
    const q = parseInt(document.getElementById('iq').value, 10) || 0;
    const sub = p * q;
    const tax = sub * TAX_RATE;
    document.getElementById('io').textContent =
      'Subtotal: ৳' + sub.toFixed(2) + '\\nTax (5%): ৳' + tax.toFixed(2) + '\\nTotal:    ৳' + (sub + tax).toFixed(2);
  }
  inv();
</script>`,
      hintBn: '`const TAX_RATE = 0.05;` রেখে `sub * TAX_RATE` দিয়ে ট্যাক্স হিসাব করো।',
      hintEn: 'Declare `const TAX_RATE = 0.05;` and format all amounts with `.toFixed(2)`.',
    },
  },
}
