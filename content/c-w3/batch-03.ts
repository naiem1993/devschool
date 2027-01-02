import type { CChapterDef } from './types'

export const C_BATCH_03: CChapterDef[] = [
  {
    slug: 'arrays-2d',
    groupKey: 'c-arrays-functions',
    sortOrder: 11,
    titleBn: '2D Arrays ও Matrices',
    titleEn: '2D Arrays & Matrices',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `টেবিল, গ্রিড বা ম্যাট্রিক্স (সারি ও কলাম) সংরক্ষণের জন্য C ভাষায় **2D Array** ব্যবহার করা হয়! আসলে মেমোরিতে একটি 2D অ্যারে **row-major order**-এ (একটির পর একটি সারি পাশাপাশি) সংরক্ষিত থাকে।

## 2D Array ডিক্লেয়ার ও Nested Loop দিয়ে পড়া

\`\`\`c
#include <stdio.h>

int main(void) {
    int matrix[2][3] = {
        {10, 20, 30},
        {40, 50, 60}
    };

    for (int r = 0; r < 2; r++) {
        int rowSum = 0;
        for (int c = 0; c < 3; c++) {
            printf("%3d ", matrix[r][c]);
            rowSum += matrix[r][c];
        }
        printf(" | Row %d sum = %d\\n", r, rowSum);
    }

    return 0;
}
\`\`\`

[[note]]
ডিক্লেয়ার করার সময় প্রথম মাত্রা (row সংখ্যা) বাদ দেওয়া যায় (\`int m[][3] = {{1,2,3},{4,5,6}};\`), কিন্তু **কলামের সংখ্যা অবশ্যই লিখতে হয়** যাতে কম্পাইলার পরের সারির ঠিকানা হিসাব করতে পারে!
[[/note]]

## Try It: 2D Matrix ও Row-Major মেমোরি এক্সপ্লোরার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div id="mGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;"></div>
  <pre id="mOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">Click any cell to inspect matrix[r][c]</pre>
</div>
<script>
  const mat = [[10, 20, 30], [40, 50, 60]];
  function renderMat(selR, selC) {
    const g = document.getElementById('mGrid');
    let html = '';
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const active = r === selR && c === selC;
        html += '<button type="button" onclick="pickCell(' + r + ',' + c + ')" style="padding:8px;background:' + (active ? '#1d4ed8' : '#ffffff') + ';color:' + (active ? '#ffffff' : '#0f172a') + ';border:1px solid #94a3b8;border-radius:6px;cursor:pointer;font-weight:700;">' +
          mat[r][c] + '<div style="font-size:10px;font-weight:400;">[' + r + '][' + c + ']</div></button>';
      }
    }
    g.innerHTML = html;
  }
  function pickCell(r, c) {
    renderMat(r, c);
    const offset = (r * 3 + c) * 4;
    const rowSum = mat[r][0] + mat[r][1] + mat[r][2];
    document.getElementById('mOut').textContent =
      'matrix[' + r + '][' + c + '] = ' + mat[r][c] +
      '\\nLinear offset: (' + r + '*3 + ' + c + ') * 4 = +' + offset + ' bytes' +
      '\\nRow ' + r + ' sum: ' + rowSum;
  }
  renderMat(0, 1);
  pickCell(0, 1);
</script>
\`\`\`

[[tip]]
বাইরের লুপে সারি (\`r\`) এবং ভেতরের লুপে কলাম (\`c\`) ঘোরালে CPU ক্যাশের সাথে মিলে গিয়ে 2D অ্যারে ট্র্যাভার্সাল অনেক দ্রুত হয়।
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Use **2D arrays** to represent tables, game boards, and matrices with rows and columns. In memory, C stores a 2D array contiguously in **row-major order** (row 0 followed immediately by row 1).

## Declaring & Traversing with Nested Loops

\`\`\`c
#include <stdio.h>

int main(void) {
    int matrix[2][3] = {
        {10, 20, 30},
        {40, 50, 60}
    };

    for (int r = 0; r < 2; r++) {
        int rowSum = 0;
        for (int c = 0; c < 3; c++) {
            printf("%3d ", matrix[r][c]);
            rowSum += matrix[r][c];
        }
        printf(" | Row %d sum = %d\\n", r, rowSum);
    }

    return 0;
}
\`\`\`

[[note]]
You may omit the row count when initializing (\`int m[][3] = {{1,2,3},{4,5,6}};\`), but the **column size is mandatory** so the compiler can calculate row strides.
[[/note]]

## Try It: 2D Matrix & Row-Major Offset Explorer

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div id="mGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;"></div>
  <pre id="mOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">Click any cell to inspect matrix[r][c]</pre>
</div>
<script>
  const mat = [[10, 20, 30], [40, 50, 60]];
  function renderMat(selR, selC) {
    const g = document.getElementById('mGrid');
    let html = '';
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const active = r === selR && c === selC;
        html += '<button type="button" onclick="pickCell(' + r + ',' + c + ')" style="padding:8px;background:' + (active ? '#1d4ed8' : '#ffffff') + ';color:' + (active ? '#ffffff' : '#0f172a') + ';border:1px solid #94a3b8;border-radius:6px;cursor:pointer;font-weight:700;">' +
          mat[r][c] + '<div style="font-size:10px;font-weight:400;">[' + r + '][' + c + ']</div></button>';
      }
    }
    g.innerHTML = html;
  }
  function pickCell(r, c) {
    renderMat(r, c);
    const offset = (r * 3 + c) * 4;
    const rowSum = mat[r][0] + mat[r][1] + mat[r][2];
    document.getElementById('mOut').textContent =
      'matrix[' + r + '][' + c + '] = ' + mat[r][c] +
      '\\nLinear offset: (' + r + '*3 + ' + c + ') * 4 = +' + offset + ' bytes' +
      '\\nRow ' + r + ' sum: ' + rowSum;
  }
  renderMat(0, 1);
  pickCell(0, 1);
</script>
\`\`\`

[[tip]]
Iterating rows in the outer loop and columns in the inner loop matches C's row-major memory layout and keeps CPU cache performance high.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C ভাষায় `int m[3][4];` অ্যারেতে মোট কয়টি `int` উপাদান থাকে?',
        questionEn: 'How many `int` elements are contained in `int m[3][4];`?',
        explanationBn: '৩টি সারি এবং প্রতিটি সারিতে ৪টি কলাম: `3 × 4 = 12`টি উপাদান।',
        explanationEn: '3 rows × 4 columns = `12` elements total.',
        options: [
          { textBn: '12', textEn: '12', isCorrect: true },
          { textBn: '7', textEn: '7', isCorrect: false },
          { textBn: '16', textEn: '16', isCorrect: false },
          { textBn: '9', textEn: '9', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ফাংশন বা ইনিশিয়ালাইজেশনে 2D অ্যারের কোন মাত্রাটি অবশ্যই উল্লেখ করতে হয়?',
        questionEn: 'Which dimension of a 2D array must always be specified when declaring `int m[][COLS]`?',
        explanationBn: 'পরের সারির মেমোরি ঠিকানা বের করতে কম্পাইলারকে কলামের সংখ্যা (`COLS`) জানতেই হয়।',
        explanationEn: 'The compiler needs the column count to calculate the byte stride between consecutive rows.',
        options: [
          { textBn: 'কলামের সংখ্যা (দ্বিতীয় মাত্রা)', textEn: 'Column count (second dimension)', isCorrect: true },
          { textBn: 'সারির সংখ্যা (প্রথম মাত্রা)', textEn: 'Row count (first dimension)', isCorrect: false },
          { textBn: 'কোনোটিই নয়', textEn: 'Neither dimension', isCorrect: false },
          { textBn: 'মোট বাইট সাইজ', textEn: 'Total byte size only', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'strings-basics',
    groupKey: 'c-arrays-functions',
    sortOrder: 12,
    titleBn: 'C Strings (char[] ও Null Terminator \\0)',
    titleEn: 'C Strings (char[] & Null Terminator \\0)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `C ভাষায় আলাদা কোনো বিল্ট-ইন \`string\` টাইপ নেই! একটি C স্ট্রিং আসলে **\`char\` অ্যারে**, যার একদম শেষে একটি বিশেষ **Null Terminator (\`'\\0'\`)** থাকে—এটিই কম্পাইলার ও \`printf("%s")\`-কে জানিয়ে দেয় স্ট্রিংটি কোথায় শেষ হয়েছে।

## স্ট্রিং ডিক্লেয়ার ও আপডেট

\`\`\`c
#include <stdio.h>

int main(void) {
    char city[] = "Dhaka"; // ভেতরে {'D','h','a','k','a','\\0'} -> 6 bytes!
    printf("City: %s\\n", city);
    printf("First char: %c\\n", city[0]);
    printf("sizeof(city) = %zu bytes\\n", sizeof(city)); // 6 (\\0 সহ!)

    city[0] = 'd'; // পরিবর্তনযোগ্য কারণ এটি char[] অ্যারে
    printf("Updated: %s\\n", city);

    const char *lang = "C17"; // Read-only string literal — সবসময় const ব্যবহার করো!
    printf("Language: %s\\n", lang);
    return 0;
}
\`\`\`

[[warn]]
\`char *s = "Hello";\` এভাবে ডিক্লেয়ার করে \`s[0] = 'h';\` লিখলে **Undefined Behavior (ক্র্যাশ)** হয় কারণ স্ট্রিং লিটারাল read-only মেমোরিতে থাকে! পরিবর্তন করতে চাইলে **\`char s[] = "Hello";\`** ব্যবহার করো, আর না বদলালে **\`const char *s\`**।
[[/warn]]

## Try It: C String ও Null Terminator ভিজ্যুয়ালাইজার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="strIn" maxlength="10" value="Dhaka" oninput="renderStr()" style="width:180px;padding:6px 8px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <div id="strBoxes" style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;"></div>
  <pre id="strOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function renderStr() {
    const s = document.getElementById('strIn').value;
    const boxes = document.getElementById('strBoxes');
    let html = '';
    for (let i = 0; i < s.length; i++) {
      html += '<div style="min-width:34px;padding:5px;background:#fff;border:1px solid #94a3b8;border-radius:5px;text-align:center;">' +
        '<div style="font-size:9px;color:#475569;">[' + i + ']</div>' +
        '<div style="font-size:13px;font-weight:700;">' + s[i].replace(/</g, '&lt;') + '</div></div>';
    }
    html += '<div style="min-width:38px;padding:5px;background:#fee2e2;border:1px solid #dc2626;border-radius:5px;text-align:center;color:#991b1b;">' +
      '<div style="font-size:9px;">[' + s.length + ']</div>' +
      '<div style="font-size:13px;font-weight:700;">\\\\0</div></div>';
    boxes.innerHTML = html;
    document.getElementById('strOut').textContent =
      'Visible length (strlen): ' + s.length + ' chars\\n' +
      'Memory size (sizeof):    ' + (s.length + 1) + ' bytes (includes \\\\0)';
  }
  renderStr();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `C has no native \`string\` type. Instead, a C string is a **\`char\` array** terminated by a special **null character (\`'\\0'\`)**, which tells functions like \`printf("%s")\` where the text ends.

## Declaring & Modifying Strings Safely

\`\`\`c
#include <stdio.h>

int main(void) {
    char city[] = "Dhaka"; // {'D','h','a','k','a','\\0'} -> 6 bytes!
    printf("City: %s\\n", city);
    printf("First char: %c\\n", city[0]);
    printf("sizeof(city) = %zu bytes\\n", sizeof(city)); // 6 (includes \\0)

    city[0] = 'd'; // safe: mutable array copy on the stack
    printf("Updated: %s\\n", city);

    const char *lang = "C17"; // read-only literal: always use const
    printf("Language: %s\\n", lang);
    return 0;
}
\`\`\`

[[warn]]
Never modify a string literal through a pointer (\`char *s = "Hi"; s[0] = 'h';\`) — literals live in read-only memory and modifying them causes **undefined behavior**! Use \`char s[] = "Hi";\` when mutating, or \`const char *s\` otherwise.
[[/warn]]

## Try It: C String & Null Terminator Visualizer

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="strIn" maxlength="10" value="Dhaka" oninput="renderStr()" style="width:180px;padding:6px 8px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <div id="strBoxes" style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;"></div>
  <pre id="strOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function renderStr() {
    const s = document.getElementById('strIn').value;
    const boxes = document.getElementById('strBoxes');
    let html = '';
    for (let i = 0; i < s.length; i++) {
      html += '<div style="min-width:34px;padding:5px;background:#fff;border:1px solid #94a3b8;border-radius:5px;text-align:center;">' +
        '<div style="font-size:9px;color:#475569;">[' + i + ']</div>' +
        '<div style="font-size:13px;font-weight:700;">' + s[i].replace(/</g, '&lt;') + '</div></div>';
    }
    html += '<div style="min-width:38px;padding:5px;background:#fee2e2;border:1px solid #dc2626;border-radius:5px;text-align:center;color:#991b1b;">' +
      '<div style="font-size:9px;">[' + s.length + ']</div>' +
      '<div style="font-size:13px;font-weight:700;">\\\\0</div></div>';
    boxes.innerHTML = html;
    document.getElementById('strOut').textContent =
      'Visible length (strlen): ' + s.length + ' chars\\n' +
      'Memory size (sizeof):    ' + (s.length + 1) + ' bytes (includes \\\\0)';
  }
  renderStr();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`char word[] = "Code";` ডিক্লেয়ার করলে `sizeof(word)` কত বাইট হবে?',
        questionEn: 'What is `sizeof(word)` for `char word[] = "Code";`?',
        explanationBn: '৪টি অক্ষর (`C`, `o`, `d`, `e`) + ১টি null terminator (`\\0`) = মোট ৫ বাইট।',
        explanationEn: 'Four characters plus the trailing `\\0` null terminator occupy 5 bytes total.',
        options: [
          { textBn: '5 বাইট', textEn: '5 bytes', isCorrect: true },
          { textBn: '4 বাইট', textEn: '4 bytes', isCorrect: false },
          { textBn: '8 বাইট', textEn: '8 bytes', isCorrect: false },
          { textBn: '6 বাইট', textEn: '6 bytes', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C স্ট্রিংয়ের শেষ চিহ্নিত করতে কোন বিশেষ ক্যারেক্টারটি ব্যবহৃত হয়?',
        questionEn: 'Which sentinel character marks the end of a C string?',
        explanationBn: 'null terminator `\'\\0\'` (ASCII মান `0`) দিয়ে স্ট্রিংয়ের শেষ বোঝানো হয়।',
        explanationEn: 'The null character `\'\\0\'` (numeric value `0`) marks the end of every C string.',
        options: [
          { textBn: '\\0 (null terminator)', textEn: '\\0 (null terminator)', isCorrect: true },
          { textBn: '\\n (newline)', textEn: '\\n (newline)', isCorrect: false },
          { textBn: '\\t (tab)', textEn: '\\t (tab)', isCorrect: false },
          { textBn: 'EOF', textEn: 'EOF', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'string-functions',
    groupKey: 'c-arrays-functions',
    sortOrder: 13,
    titleBn: 'String Functions (<string.h>)',
    titleEn: 'String Functions (<string.h>)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `C ভাষায় দুটি স্ট্রিং সরাসরি \`==\` দিয়ে তুলনা বা \`=\` দিয়ে কপি করা যায় না! এর জন্য স্ট্যান্ডার্ড হেডার **\`#include <string.h>\`**-এর নিরাপদ ফাংশনগুলো ব্যবহার করতে হয়।

## প্রধান \`<string.h>\` ফাংশনসমূহ

| ফাংশন | কাজ | সতর্কতা |
| --- | --- | --- |
| \`strlen(s)\` | \`\\0\` বাদ দিয়ে দৈর্ঘ্য রিটার্ন করে (\`size_t\`) | \`\\0\` না থাকলে মেমোরি ওভার-রিড করে |
| \`strcmp(a, b)\` | সমান হলে **\`0\`**, নচেৎ \`<0\` বা \`>0\` | \`== 0\` দিয়ে তুলনা করবে! |
| \`strncpy(dst, src, n)\` | সর্বোচ্চ \`n\` বাইট কপি করে | শেষে ম্যানুয়ালি \`dst[n-1] = '\\0'\` দাও |
| \`strncat(dst, src, avail)\` | নিরাপদে স্ট্রিং জোড়া লাগায় | খালি জায়গা (\`sizeof(dst) - strlen(dst) - 1\`) মেপে দাও |
| \`snprintf(dst, sz, fmt, ...)\` | সবচেয়ে নিরাপদ স্ট্রিং ফরম্যাট/কপি | সর্বদা \`\\0\` বসিয়ে দেয়! |

\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    char greeting[32];
    const char *name = "Rafi";

    // সবচেয়ে নিরাপদ কপি ও জোড়া লাগানো: snprintf
    snprintf(greeting, sizeof(greeting), "Hello, %s!", name);
    printf("%s (len=%zu)\\n", greeting, strlen(greeting));

    if (strcmp(name, "Rafi") == 0) {
        printf("Exact match!\\n");
    }
    return 0;
}
\`\`\`

[[tip]]
\`strcpy\` বা \`strcat\` এর বদলে আধুনিক C-তে **\`snprintf()\`** ব্যবহার করা সবচেয়ে নিরাপদ অভ্যাস—এটি কখনোই বাফার ওভারফ্লো হতে দেয় না এবং সবসময় শেষে \`'\\0'\` বসায়!
[[/tip]]

## Try It: \`<string.h>\` ফাংশন ল্যাব

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="sA" value="apple" oninput="runStrOps()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="sB" value="apricot" oninput="runStrOps()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="sOpsOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runStrOps() {
    const a = document.getElementById('sA').value;
    const b = document.getElementById('sB').value;
    let cmp = 0;
    const m = Math.min(a.length, b.length);
    for (let i = 0; i < m; i++) {
      if (a.charCodeAt(i) !== b.charCodeAt(i)) { cmp = a.charCodeAt(i) - b.charCodeAt(i); break; }
    }
    if (cmp === 0) cmp = a.length - b.length;
    const joined = (a + ' ' + b).slice(0, 15);
    document.getElementById('sOpsOut').textContent =
      'strlen(a) = ' + a.length + ', strlen(b) = ' + b.length +
      '\\nstrcmp(a, b) = ' + cmp + (cmp === 0 ? ' (equal!)' : cmp < 0 ? ' (a < b)' : ' (a > b)') +
      '\\nsnprintf(buf, 16, "%s %s", a, b) -> "' + joined + '"';
  }
  runStrOps();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `In C, you cannot compare two strings with \`==\` (that compares memory addresses!) or assign them with \`=\`. Include **\`<string.h>\`** for standard string utilities, and prefer bounded functions to prevent buffer overflows.

## Essential \`<string.h>\` Functions

| Function | Purpose | Safety Tip |
| --- | --- | --- |
| \`strlen(s)\` | Returns character count excluding \`\\0\` | Input must be null-terminated |
| \`strcmp(a, b)\` | Returns **\`0\`** if equal, \`<0\` or \`>0\` otherwise | Always test \`== 0\` |
| \`strncpy(dst, src, n)\` | Copies up to \`n\` chars | Manually set \`dst[n-1] = '\\0'\` |
| \`strncat(dst, src, avail)\` | Appends bounded chars | Pass remaining space minus 1 |
| \`snprintf(dst, sz, fmt, ...)\` | Safe format/copy | Always writes \`'\\0'\` |

\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    char greeting[32];
    const char *name = "Rafi";

    snprintf(greeting, sizeof(greeting), "Hello, %s!", name);
    printf("%s (len=%zu)\\n", greeting, strlen(greeting));

    if (strcmp(name, "Rafi") == 0) {
        printf("Exact match!\\n");
    }
    return 0;
}
\`\`\`

[[tip]]
Prefer **\`snprintf()\`** over raw \`strcpy()\` / \`strcat()\` — it bounds the output buffer automatically and guarantees null-termination.
[[/tip]]

## Try It: \`<string.h>\` Interactive Lab

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="sA" value="apple" oninput="runStrOps()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="sB" value="apricot" oninput="runStrOps()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="sOpsOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runStrOps() {
    const a = document.getElementById('sA').value;
    const b = document.getElementById('sB').value;
    let cmp = 0;
    const m = Math.min(a.length, b.length);
    for (let i = 0; i < m; i++) {
      if (a.charCodeAt(i) !== b.charCodeAt(i)) { cmp = a.charCodeAt(i) - b.charCodeAt(i); break; }
    }
    if (cmp === 0) cmp = a.length - b.length;
    const joined = (a + ' ' + b).slice(0, 15);
    document.getElementById('sOpsOut').textContent =
      'strlen(a) = ' + a.length + ', strlen(b) = ' + b.length +
      '\\nstrcmp(a, b) = ' + cmp + (cmp === 0 ? ' (equal!)' : cmp < 0 ? ' (a < b)' : ' (a > b)') +
      '\\nsnprintf(buf, 16, "%s %s", a, b) -> "' + joined + '"';
  }
  runStrOps();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'দুটি C স্ট্রিং `a` এবং `b` হুবহু সমান হলে `strcmp(a, b)` কোন মান রিটার্ন করে?',
        questionEn: 'What does `strcmp(a, b)` return when strings `a` and `b` are identical?',
        explanationBn: '`strcmp()` সমান স্ট্রিংয়ের জন্য `0` রিটার্ন করে (পার্থক্য শূন্য)!',
        explanationEn: '`strcmp()` returns `0` when both strings match character-for-character.',
        options: [
          { textBn: '0', textEn: '0', isCorrect: true },
          { textBn: '1', textEn: '1', isCorrect: false },
          { textBn: 'true', textEn: 'true', isCorrect: false },
          { textBn: '-1', textEn: '-1', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'বাফার ওভারফ্লো এড়িয়ে নিরাপদে স্ট্রিং ফরম্যাট ও কপি করতে কোন ফাংশনটি সবচেয়ে নির্ভরযোগ্য?',
        questionEn: 'Which function safely bounds the destination buffer and guarantees null-termination?',
        explanationBn: '`snprintf(buf, sizeof(buf), ...)` বাফারের সাইজ মেনে চলে এবং সবসময় `\\0` বসায়।',
        explanationEn: '`snprintf()` limits written bytes to the buffer size and always null-terminates the result.',
        options: [
          { textBn: 'snprintf()', textEn: 'snprintf()', isCorrect: true },
          { textBn: 'strcpy()', textEn: 'strcpy()', isCorrect: false },
          { textBn: 'strcat()', textEn: 'strcat()', isCorrect: false },
          { textBn: 'gets()', textEn: 'gets()', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'user-input-scanf',
    groupKey: 'c-arrays-functions',
    sortOrder: 14,
    titleBn: 'User Input (scanf, fgets ও Buffer Safety)',
    titleEn: 'User Input (scanf, fgets & Buffer Safety)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কিবোর্ড থেকে ইউজারের ইনপুট নেওয়া C শেখার অন্যতম গুরুত্বপূর্ণ (এবং বাগ-প্রবণ!) অংশ। সংখ্যা পড়তে **\`scanf()\`**-এর রিটার্ন ভ্যালু চেক করো, আর স্পেসসহ পুরো লাইন পড়তে সবসময় **\`fgets()\`** ব্যবহার করো!

## নিরাপদ ইনপুট প্যাটার্ন

\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    int age = 0;
    printf("Enter age: ");
    if (scanf("%d", &age) != 1) { // রিটার্ন ভ্যালু চেক!
        printf("Invalid number!\\n");
        return 1;
    }

    // ইনপুট বাফারে পড়ে থাকা '\\n' পরিষ্কার করো
    int ch;
    while ((ch = getchar()) != '\\n' && ch != EOF) {}

    char fullName[64];
    printf("Enter full name: ");
    if (fgets(fullName, sizeof(fullName), stdin) != NULL) {
        fullName[strcspn(fullName, "\\n")] = '\\0'; // শেষের '\\n' কেটে দাও
        printf("Welcome, %s (age %d)!\\n", fullName, age);
    }
    return 0;
}
\`\`\`

[[warn]]
কখনোই **\`gets()\`** ব্যবহার করবে না—C11 স্ট্যান্ডার্ড থেকে এটি পুরোপুরি নিষিদ্ধ (removed) কারণ এটি ভয়াবহ buffer overflow তৈরি করে! \`scanf("%s", buf)\` ব্যবহার করলেও অবশ্যই সীমা দেবে (যেমন \`"%63s"\`)।
[[/warn]]

## Try It: \`scanf\` vs \`fgets\` ইনপুট বাফার সিমুলেটর

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="inpLine" value="Nusrat Jahan" oninput="simInput()" style="width:100%;box-sizing:border-box;padding:6px 8px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <pre id="inpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function simInput() {
    const raw = document.getElementById('inpLine').value;
    const scanfTok = raw.trim().split(/\\s+/)[0] || '';
    const fgetsBuf = (raw + '\\n').slice(0, 15);
    const trimmed = raw.slice(0, 15);
    document.getElementById('inpOut').textContent =
      'scanf("%15s", buf) -> "' + scanfTok.slice(0, 15) + '" (stops at space!)\\n' +
      'fgets(buf, 16, stdin) -> ' + JSON.stringify(fgetsBuf) + '\\n' +
      'After strcspn strip   -> "' + trimmed + '"';
  }
  simInput();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Reading keyboard input safely is a classic C skill. Check the return value of **\`scanf()\`** when parsing numbers, and always use **\`fgets()\`** when reading lines with spaces.

## Safe Input Pattern

\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    int age = 0;
    printf("Enter age: ");
    if (scanf("%d", &age) != 1) { // always check scanf return value
        printf("Invalid number!\\n");
        return 1;
    }

    // Flush leftover '\\n' from stdin before calling fgets
    int ch;
    while ((ch = getchar()) != '\\n' && ch != EOF) {}

    char fullName[64];
    printf("Enter full name: ");
    if (fgets(fullName, sizeof(fullName), stdin) != NULL) {
        fullName[strcspn(fullName, "\\n")] = '\\0'; // strip trailing newline
        printf("Welcome, %s (age %d)!\\n", fullName, age);
    }
    return 0;
}
\`\`\`

[[warn]]
Never use **\`gets()\`** — it was completely removed in C11 because it cannot prevent buffer overflows. Always bound width specifiers in \`scanf\` (e.g., \`"%63s"\`) or use \`fgets()\`.
[[/warn]]

## Try It: \`scanf\` vs \`fgets\` Buffer Simulator

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="inpLine" value="Nusrat Jahan" oninput="simInput()" style="width:100%;box-sizing:border-box;padding:6px 8px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <pre id="inpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function simInput() {
    const raw = document.getElementById('inpLine').value;
    const scanfTok = raw.trim().split(/\\s+/)[0] || '';
    const fgetsBuf = (raw + '\\n').slice(0, 15);
    const trimmed = raw.slice(0, 15);
    document.getElementById('inpOut').textContent =
      'scanf("%15s", buf) -> "' + scanfTok.slice(0, 15) + '" (stops at space!)\\n' +
      'fgets(buf, 16, stdin) -> ' + JSON.stringify(fgetsBuf) + '\\n' +
      'After strcspn strip   -> "' + trimmed + '"';
  }
  simInput();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'স্পেসসহ একটি পূর্ণ নাম নিরাপদে পড়তে কোন ফাংশনটি ব্যবহার করা উচিত?',
        questionEn: 'Which function safely reads a full line containing spaces into a bounded buffer?',
        explanationBn: '`fgets(buf, sizeof(buf), stdin)` বাফারের সাইজ সীমাবদ্ধ রাখে এবং স্পেসসহ পুরো লাইন পড়ে।',
        explanationEn: '`fgets()` reads spaces safely while enforcing the destination buffer capacity.',
        options: [
          { textBn: 'fgets()', textEn: 'fgets()', isCorrect: true },
          { textBn: 'gets()', textEn: 'gets()', isCorrect: false },
          { textBn: 'scanf("%s", buf)', textEn: 'scanf("%s", buf)', isCorrect: false },
          { textBn: 'getchar()', textEn: 'getchar()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`fgets()` দিয়ে পড়া স্ট্রিংয়ের শেষের `\\n` সরানোর জনপ্রিয় ও নিরাপদ লাইন কোনটি?',
        questionEn: 'Which idiom cleanly strips a trailing `\\n` after `fgets()`?',
        explanationBn: '`strcspn(buf, "\\n")` প্রথম নিউলাইনের ইনডেক্স খুঁজে দেয়; সেখানে `\\0` বসালেই সেটি মুছে যায়।',
        explanationEn: '`strcspn()` returns the index of `\\n` (or the existing `\\0`), making replacement safe.',
        options: [
          { textBn: 'buf[strcspn(buf, "\\n")] = \'\\0\';', textEn: 'buf[strcspn(buf, "\\n")] = \'\\0\';', isCorrect: true },
          { textBn: 'buf.trim();', textEn: 'buf.trim();', isCorrect: false },
          { textBn: 'free(buf);', textEn: 'free(buf);', isCorrect: false },
          { textBn: 'strlen(buf) = 0;', textEn: 'strlen(buf) = 0;', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'functions-basics',
    groupKey: 'c-arrays-functions',
    sortOrder: 15,
    titleBn: 'Functions, Parameters ও Prototypes',
    titleEn: 'Functions, Parameters & Prototypes',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় প্রোগ্রামকে ছোট, পুনর্ব্যবহারযোগ্য ও পরিষ্কার ব্লকে ভাগ করতে **Functions** ব্যবহার করা হয়! C-তে কোনো ফাংশন \`main()\`-এর নিচে লিখলে তার **Prototype (ডিক্লেয়ারেশন)** উপরে দিতে হয়।

## Prototype, Definition ও Pass-by-Value

\`\`\`c
#include <stdio.h>

// Function prototypes (declarations)
int add(int a, int b);
double average(const int arr[], size_t len);

int main(void) {
    int sum = add(15, 25);
    int nums[] = {80, 90, 75, 95};
    double avg = average(nums, 4);

    printf("Sum: %d, Average: %.2f\\n", sum, avg);
    return 0;
}

// Function definitions
int add(int a, int b) {
    return a + b;
}

double average(const int arr[], size_t len) {
    if (len == 0) return 0.0;
    int total = 0;
    for (size_t i = 0; i < len; i++) {
        total += arr[i];
    }
    return (double)total / len;
}
\`\`\`

[[note]]
C ভাষায় সাধারণ আর্গুমেন্ট সবসময় **Pass-by-Value** (অর্থাৎ ভ্যালুর একটি কপি পাঠানো হয়)। তাই ফাংশনের ভেতরে \`a = 99;\` করলেও \`main()\`-এর আসল ভ্যারিয়েবলটি বদলায় না! আসল ভ্যারিয়েবল বদলাতে হলে **পয়েন্টার** পাঠাতে হয় (যা আমরা Group 3-এ শিখবো)।
[[/note]]

## Try It: Call Stack ও Pass-by-Value সিমুলেটর

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <input id="fnX" type="number" value="10" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="callSim()" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Call doubleIt(x)</button>
  </div>
  <pre id="fnOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function callSim() {
    const x = Math.trunc(Number(document.getElementById('fnX').value) || 0);
    const paramCopy = x * 2;
    document.getElementById('fnOut').textContent =
      '[main frame]     x = ' + x + '\\n' +
      '[doubleIt frame] param copy modified to ' + paramCopy + '\\n' +
      '[doubleIt returns] ' + paramCopy + '\\n' +
      '[back in main]   original x is STILL ' + x + ' (pass-by-value!)';
  }
  callSim();
</script>
\`\`\`

[[tip]]
অ্যারে প্যারামিটারটি ফাংশনে পরিবর্তন করার দরকার না হলে \`const int arr[]\` লেখো—এতে কোড নিরাপদ হয় এবং পাঠকের কাছে স্পষ্ট থাকে যে ফাংশনটি কেবল পড়বে।
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Functions break large programs into clean, reusable units. In C, if you define a function below \`main()\`, place its **prototype** above \`main()\` so the compiler can type-check every call.

## Prototypes, Definitions & Pass-by-Value

\`\`\`c
#include <stdio.h>

// Function prototypes
int add(int a, int b);
double average(const int arr[], size_t len);

int main(void) {
    int sum = add(15, 25);
    int nums[] = {80, 90, 75, 95};
    double avg = average(nums, 4);

    printf("Sum: %d, Average: %.2f\\n", sum, avg);
    return 0;
}

int add(int a, int b) {
    return a + b;
}

double average(const int arr[], size_t len) {
    if (len == 0) return 0.0;
    int total = 0;
    for (size_t i = 0; i < len; i++) {
        total += arr[i];
    }
    return (double)total / len;
}
\`\`\`

[[note]]
Scalar arguments in C are always **passed by value** — the callee receives a copy, so reassigning the parameter inside the function never mutates the caller's original variable. (We will cover pass-by-reference with pointers in Group 3!)
[[/note]]

## Try It: Call Stack & Pass-by-Value Tracer

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <input id="fnX" type="number" value="10" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="callSim()" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Call doubleIt(x)</button>
  </div>
  <pre id="fnOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function callSim() {
    const x = Math.trunc(Number(document.getElementById('fnX').value) || 0);
    const paramCopy = x * 2;
    document.getElementById('fnOut').textContent =
      '[main frame]     x = ' + x + '\\n' +
      '[doubleIt frame] param copy modified to ' + paramCopy + '\\n' +
      '[doubleIt returns] ' + paramCopy + '\\n' +
      '[back in main]   original x is STILL ' + x + ' (pass-by-value!)';
  }
  callSim();
</script>
\`\`\`

[[tip]]
Mark read-only array parameters as \`const\` (e.g., \`const int arr[]\`) to document intent and let the compiler catch accidental writes.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C-তে কোনো ফাংশন কোনো মান রিটার্ন না করলে তার রিটার্ন টাইপ কী লেখা হয়?',
        questionEn: 'Which return type declares a C function that returns no value?',
        explanationBn: '`void` লিখলে বোঝায় ফাংশনটি কোনো মান রিটার্ন করে না।',
        explanationEn: 'Use `void` when a function performs an action without returning a value.',
        options: [
          { textBn: 'void', textEn: 'void', isCorrect: true },
          { textBn: 'null', textEn: 'null', isCorrect: false },
          { textBn: 'none', textEn: 'none', isCorrect: false },
          { textBn: 'empty', textEn: 'empty', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`void reset(int n) { n = 0; }` ফাংশনটি `int x = 5; reset(x);` এভাবে কল করলে `x`-এর মান কত থাকবে?',
        questionEn: 'After `int x = 5; reset(x);` where `void reset(int n) { n = 0; }`, what is `x`?',
        explanationBn: 'C-তে সাধারণ প্যারামিটার pass-by-value হয়, তাই `n` হলো কপি—আসল `x` এখনো `5` থাকবে।',
        explanationEn: 'Because scalar arguments are passed by value, modifying `n` leaves `x` unchanged at `5`.',
        options: [
          { textBn: '5 (পরিবর্তন হবে না)', textEn: '5 (unchanged)', isCorrect: true },
          { textBn: '0', textEn: '0', isCorrect: false },
          { textBn: 'কম্পাইল এরর', textEn: 'Compile error', isCorrect: false },
          { textBn: 'গারবেজ মান', textEn: 'Garbage value', isCorrect: false },
        ],
      },
    ],
  },
]
