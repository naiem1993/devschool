import type { CChapterDef } from './types'

export const C_BATCH_02: CChapterDef[] = [
  {
    slug: 'operators',
    groupKey: 'c-basics',
    sortOrder: 6,
    titleBn: 'C Operators ও Precedence',
    titleEn: 'C Operators & Precedence',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ভ্যারিয়েবল দিয়ে হিসাব, তুলনা বা সিদ্ধান্ত নেওয়ার জন্য C ভাষায় **Operators** ব্যবহার করা হয়। গণিতের মতোই এখানেও **Precedence (কোন অপারেটর আগে কাজ করবে)** খুব গুরুত্বপূর্ণ!

## প্রধান অপারেটর গ্রুপসমূহ

| গ্রুপ | অপারেটরসমূহ | কাজ |
| --- | --- | --- |
| Arithmetic | \`+\`, \`-\`, \`*\`, \`/\`, \`%\` | যোগ, বিয়োগ, গুণ, ভাগ, ভাগশেষ (modulo) |
| Assignment | \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\` | মান বসানো ও আপডেট করা |
| Relational | \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\` | তুলনা করে \`1\` (true) বা \`0\` (false) দেয় |
| Logical | \`&&\`, \`||\`, \`!\` | শর্ত জোড়া লাগানো বা উল্টে দেওয়া |
| Inc / Dec | \`++\`, \`--\` | মান ১ বাড়ানো বা ১ কমানো |
| Bitwise | \`&\`, \`|\`, \`^\`, \`~\`, \`<<\`, \`>>\` | বিট লেভেলে দ্রুত অপারেশন |

## Integer Division, Modulo ও Pre/Post Increment

\`\`\`c
#include <stdio.h>

int main(void) {
    int a = 17, b = 5;
    printf("a / b = %d\\n", a / b);         // 3 (পূর্ণসংখ্যার ভাগ)
    printf("a %% b = %d\\n", a % b);        // 2 (ভাগশেষ)
    printf("(double)a / b = %.2f\\n", (double)a / b); // 3.40

    int x = 10;
    printf("x++ returns %d, now x=%d\\n", x++, x); // 10, তারপর 11
    printf("++x returns %d, now x=%d\\n", ++x, x); // 12, সাথে সাথে 12

    int result = 2 + 3 * 4;     // 14 (গুণ আগে)
    int grouped = (2 + 3) * 4;  // 20 (ব্র্যাকেট আগে)
    printf("result=%d, grouped=%d\\n", result, grouped);
    return 0;
}
\`\`\`

[[warn]]
তুলনা করার সময় \`=\` নয়, **\`==\`** ব্যবহার করবে! \`if (x = 5)\` লিখলে সেটি ভুলবশত \`x\`-এ \`5\` বসিয়ে দিয়ে সবসময় **true** হয়ে যাবে।
[[/warn]]

## Try It: Operator ও Precedence ক্যালকুলেটর

\`\`\`html
<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <input id="opA" type="number" value="17" style="width:72px;padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <select id="opSel" style="padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;">
      <option value="+">+</option>
      <option value="-">-</option>
      <option value="*">*</option>
      <option value="/" selected>/ (int)</option>
      <option value="%">% (mod)</option>
      <option value="==">==</option>
      <option value="&&">&amp;&amp; (both != 0)</option>
    </select>
    <input id="opB" type="number" value="5" style="width:72px;padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <button type="button" onclick="calcOp()" style="padding:6px 12px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Run</button>
  </div>
  <pre id="opOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function calcOp() {
    const a = Math.trunc(Number(document.getElementById('opA').value) || 0);
    const b = Math.trunc(Number(document.getElementById('opB').value) || 0);
    const op = document.getElementById('opSel').value;
    let res = '';
    if ((op === '/' || op === '%') && b === 0) {
      res = 'Error: Division by zero is undefined behavior in C!';
    } else if (op === '+') res = a + ' + ' + b + ' = ' + (a + b);
    else if (op === '-') res = a + ' - ' + b + ' = ' + (a - b);
    else if (op === '*') res = a + ' * ' + b + ' = ' + (a * b);
    else if (op === '/') res = a + ' / ' + b + ' = ' + Math.trunc(a / b) + '  (exact: ' + (a / b).toFixed(2) + ')';
    else if (op === '%') res = a + ' % ' + b + ' = ' + (a % b);
    else if (op === '==') res = a + ' == ' + b + ' -> ' + (a === b ? '1 (true)' : '0 (false)');
    else if (op === '&&') res = a + ' && ' + b + ' -> ' + (a !== 0 && b !== 0 ? '1 (true)' : '0 (false)');
    document.getElementById('opOut').textContent = res;
  }
  calcOp();
</script>
\`\`\`

[[tip]]
লজিক্যাল \`&&\` ও \`||\` অপারেটরে **short-circuit evaluation** হয়: \`b != 0 && a / b > 2\` লিখলে \`b\` শূন্য হলে ডানপাশের ভাগটা আর চলেই না—ফলে ক্র্যাশ এড়ানো যায়!
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Operators let you compute values, compare data, and combine conditions in C. Understanding **operator precedence** and **integer division** prevents subtle bugs right from the start.

## Core Operator Groups

| Group | Operators | Purpose |
| --- | --- | --- |
| Arithmetic | \`+\`, \`-\`, \`*\`, \`/\`, \`%\` | Math and remainder (modulo) |
| Assignment | \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\` | Assign or update variables |
| Relational | \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\` | Compare values (\`1\` true, \`0\` false) |
| Logical | \`&&\`, \`||\`, \`!\` | Combine or negate conditions |
| Inc / Dec | \`++\`, \`--\` | Step a counter by 1 |
| Bitwise | \`&\`, \`|\`, \`^\`, \`~\`, \`<<\`, \`>>\` | Low-level bit manipulation |

## Integer Division, Modulo & Pre/Post Increment

\`\`\`c
#include <stdio.h>

int main(void) {
    int a = 17, b = 5;
    printf("a / b = %d\\n", a / b);         // 3 (truncates toward zero)
    printf("a %% b = %d\\n", a % b);        // 2 (remainder)
    printf("(double)a / b = %.2f\\n", (double)a / b); // 3.40

    int x = 10;
    printf("x++ returns %d, now x=%d\\n", x++, x); // 10, then 11
    printf("++x returns %d, now x=%d\\n", ++x, x); // 12 immediately

    int result = 2 + 3 * 4;     // 14 (* before +)
    int grouped = (2 + 3) * 4;  // 20 (parentheses first)
    printf("result=%d, grouped=%d\\n", result, grouped);
    return 0;
}
\`\`\`

[[warn]]
Never confuse assignment (\`=\`) with equality comparison (\`==\`). Writing \`if (x = 5)\` assigns \`5\` to \`x\` and evaluates as true! Compile with \`-Wall\` so GCC catches it.
[[/warn]]

## Try It: Operator & Precedence Simulator

\`\`\`html
<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <input id="opA" type="number" value="17" style="width:72px;padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <select id="opSel" style="padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;">
      <option value="+">+</option>
      <option value="-">-</option>
      <option value="*">*</option>
      <option value="/" selected>/ (int)</option>
      <option value="%">% (mod)</option>
      <option value="==">==</option>
      <option value="&&">&amp;&amp; (both != 0)</option>
    </select>
    <input id="opB" type="number" value="5" style="width:72px;padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <button type="button" onclick="calcOp()" style="padding:6px 12px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Run</button>
  </div>
  <pre id="opOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function calcOp() {
    const a = Math.trunc(Number(document.getElementById('opA').value) || 0);
    const b = Math.trunc(Number(document.getElementById('opB').value) || 0);
    const op = document.getElementById('opSel').value;
    let res = '';
    if ((op === '/' || op === '%') && b === 0) {
      res = 'Error: Division by zero is undefined behavior in C!';
    } else if (op === '+') res = a + ' + ' + b + ' = ' + (a + b);
    else if (op === '-') res = a + ' - ' + b + ' = ' + (a - b);
    else if (op === '*') res = a + ' * ' + b + ' = ' + (a * b);
    else if (op === '/') res = a + ' / ' + b + ' = ' + Math.trunc(a / b) + '  (exact: ' + (a / b).toFixed(2) + ')';
    else if (op === '%') res = a + ' % ' + b + ' = ' + (a % b);
    else if (op === '==') res = a + ' == ' + b + ' -> ' + (a === b ? '1 (true)' : '0 (false)');
    else if (op === '&&') res = a + ' && ' + b + ' -> ' + (a !== 0 && b !== 0 ? '1 (true)' : '0 (false)');
    document.getElementById('opOut').textContent = res;
  }
  calcOp();
</script>
\`\`\`

[[tip]]
Logical \`&&\` and \`||\` use **short-circuit evaluation**: in \`b != 0 && a / b > 2\`, the division is skipped whenever \`b\` is \`0\`, preventing crashes.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C ভাষায় `17 / 5` (দুটি `int`) এবং `17 % 5`-এর ফলাফল যথাক্রমে কত?',
        questionEn: 'In C, what do `17 / 5` (both `int`) and `17 % 5` evaluate to?',
        explanationBn: 'পূর্ণসংখ্যার ভাগে ভগ্নাংশ বাদ পড়ে তাই `17 / 5 = 3`, আর ভাগশেষ `17 % 5 = 2`।',
        explanationEn: 'Integer division truncates the fractional part to `3`, and modulo yields the remainder `2`.',
        options: [
          { textBn: '3 এবং 2', textEn: '3 and 2', isCorrect: true },
          { textBn: '3.4 এবং 2', textEn: '3.4 and 2', isCorrect: false },
          { textBn: '3 এবং 4', textEn: '3 and 4', isCorrect: false },
          { textBn: '4 এবং 3', textEn: '4 and 3', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোন অপারেটরটি **Short-Circuit AND** বোঝায় এবং বামপাশ মিথ্যা হলে ডানপাশ চালায় না?',
        questionEn: 'Which operator is logical AND with short-circuit evaluation?',
        explanationBn: '`&&` হলো লজিক্যাল AND; বামপাশের শর্ত মিথ্যা হলে ডানপাশ মূল্যায়ন করা হয় না।',
        explanationEn: '`&&` skips evaluating its right-hand side whenever the left-hand side is false.',
        options: [
          { textBn: '&&', textEn: '&&', isCorrect: true },
          { textBn: '&', textEn: '&', isCorrect: false },
          { textBn: '||', textEn: '||', isCorrect: false },
          { textBn: '==', textEn: '==', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'booleans-ifelse',
    groupKey: 'c-basics',
    sortOrder: 7,
    titleBn: 'Booleans (<stdbool.h>) ও if / else if / else',
    titleEn: 'Booleans (<stdbool.h>) & if / else if / else',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রাচীন C-তে আলাদা \`bool\` টাইপ ছিল না—\`0\` মানে **false** আর \`0\` ছাড়া যেকোনো সংখ্যা মানে **true**! তবে আধুনিক C99/C11/C17-এ \`<stdbool.h>\` হেডার যুক্ত করলে পরিষ্কারভাবে \`bool\`, \`true\` এবং \`false\` লেখা যায়।

## \`<stdbool.h>\` ও \`if / else if / else\`

\`\`\`c
#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int score = 84;
    bool hasSubmitted = true;

    if (!hasSubmitted) {
        printf("Result: Incomplete\\n");
    } else if (score >= 80) {
        printf("Grade: A+\\n");
    } else if (score >= 70) {
        printf("Grade: A\\n");
    } else if (score >= 40) {
        printf("Grade: Pass\\n");
    } else {
        printf("Grade: Fail\\n");
    }

    return 0;
}
\`\`\`

[[note]]
**C23 Update:** আধুনিক C23 স্ট্যান্ডার্ডে \`bool\`, \`true\`, \`false\` বিল্ট-ইন কীওয়ার্ড; তবে সর্বাধিক কম্প্যাটিবিলিটির জন্য C11/C17 প্রোজেক্টে \`#include <stdbool.h>\` ব্যবহার করা সবচেয়ে ভালো অভ্যাস।
[[/note]]

## Try It: গ্রেড ইভ্যালুয়েটর (\`if / else if\`)

\`\`\`html
<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <label style="font-size:13px;">Score: <strong id="scVal">84</strong></label>
    <input id="scRange" type="range" min="0" max="100" value="84" oninput="evalGrade()" />
    <label style="font-size:13px;"><input id="subChk" type="checkbox" checked onchange="evalGrade()" /> Submitted</label>
  </div>
  <pre id="grOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function evalGrade() {
    const score = Number(document.getElementById('scRange').value);
    const hasSub = document.getElementById('subChk').checked;
    document.getElementById('scVal').textContent = score;
    let out = '';
    if (!hasSub) out = 'Branch: if (!hasSubmitted)\\nResult: Incomplete';
    else if (score >= 80) out = 'Branch: else if (score >= 80)\\nGrade: A+';
    else if (score >= 70) out = 'Branch: else if (score >= 70)\\nGrade: A';
    else if (score >= 40) out = 'Branch: else if (score >= 40)\\nGrade: Pass';
    else out = 'Branch: else\\nGrade: Fail';
    document.getElementById('grOut').textContent = out;
  }
  evalGrade();
</script>
\`\`\`

[[tip]]
সবসময় \`if\`, \`else if\` এবং \`else\`-এ **\`{ }\` (curly braces)** ব্যবহার করো—এমনকি ভেতরে এক লাইন থাকলেও! এতে ভবিষ্যতে লাইন যোগ করতে গিয়ে **"dangling else"** বা লজিক্যাল বাগ হবে না।
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Historically C treated \`0\` as **false** and any non-zero value as **true**. Since C99/C11/C17, including \`<stdbool.h>\` gives you readable \`bool\`, \`true\`, and \`false\` identifiers.

## Using \`<stdbool.h>\` with \`if / else if / else\`

\`\`\`c
#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int score = 84;
    bool hasSubmitted = true;

    if (!hasSubmitted) {
        printf("Result: Incomplete\\n");
    } else if (score >= 80) {
        printf("Grade: A+\\n");
    } else if (score >= 70) {
        printf("Grade: A\\n");
    } else if (score >= 40) {
        printf("Grade: Pass\\n");
    } else {
        printf("Grade: Fail\\n");
    }

    return 0;
}
\`\`\`

[[note]]
**C23 Note:** \`bool\`, \`true\`, and \`false\` became keywords in C23, though including \`<stdbool.h>\` remains best practice for portable C11/C17 codebases.
[[/note]]

## Try It: Grade Evaluator (\`if / else if\`)

\`\`\`html
<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <label style="font-size:13px;">Score: <strong id="scVal">84</strong></label>
    <input id="scRange" type="range" min="0" max="100" value="84" oninput="evalGrade()" />
    <label style="font-size:13px;"><input id="subChk" type="checkbox" checked onchange="evalGrade()" /> Submitted</label>
  </div>
  <pre id="grOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function evalGrade() {
    const score = Number(document.getElementById('scRange').value);
    const hasSub = document.getElementById('subChk').checked;
    document.getElementById('scVal').textContent = score;
    let out = '';
    if (!hasSub) out = 'Branch: if (!hasSubmitted)\\nResult: Incomplete';
    else if (score >= 80) out = 'Branch: else if (score >= 80)\\nGrade: A+';
    else if (score >= 70) out = 'Branch: else if (score >= 70)\\nGrade: A';
    else if (score >= 40) out = 'Branch: else if (score >= 40)\\nGrade: Pass';
    else out = 'Branch: else\\nGrade: Fail';
    document.getElementById('grOut').textContent = out;
  }
  evalGrade();
</script>
\`\`\`

[[tip]]
Always wrap \`if\`/\`else\` bodies in **curly braces \`{ }\`**, even for single statements, to prevent accidental bugs when adding lines later.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C11/C17-এ `bool`, `true`, এবং `false` ব্যবহার করতে কোন হেডার ফাইলটি যুক্ত করতে হয়?',
        questionEn: 'Which header enables `bool`, `true`, and `false` in C11/C17?',
        explanationBn: '`#include <stdbool.h>` যুক্ত করলে `bool` টাইপ এবং `true`/`false` ম্যাক্রো পাওয়া যায়।',
        explanationEn: 'Include `<stdbool.h>` to use `bool`, `true`, and `false` cleanly in C11/C17.',
        options: [
          { textBn: '<stdbool.h>', textEn: '<stdbool.h>', isCorrect: true },
          { textBn: '<boolean.h>', textEn: '<boolean.h>', isCorrect: false },
          { textBn: '<stdio.h>', textEn: '<stdio.h>', isCorrect: false },
          { textBn: '<ctype.h>', textEn: '<ctype.h>', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C ভাষায় `if (-5)` শর্তটি কীভাবে মূল্যায়ন হয়?',
        questionEn: 'How does C evaluate the condition `if (-5)`?',
        explanationBn: 'C-তে শূন্য ছাড়া যেকোনো সংখ্যা (ধনাত্মক বা ঋণাত্মক) সত্য (true) হিসেবে গণ্য হয়।',
        explanationEn: 'In C, every non-zero integer value (positive or negative) evaluates to true.',
        options: [
          { textBn: 'True (কারণ মান শূন্য নয়)', textEn: 'True (non-zero value)', isCorrect: true },
          { textBn: 'False (কারণ ঋণাত্মক)', textEn: 'False (negative number)', isCorrect: false },
          { textBn: 'কম্পাইল এরর হয়', textEn: 'Compile error', isCorrect: false },
          { textBn: 'রানটাইম ক্র্যাশ করে', textEn: 'Runtime crash', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'switch-ternary',
    groupKey: 'c-basics',
    sortOrder: 8,
    titleBn: 'switch, case ও Ternary Operator (?:)',
    titleEn: 'switch, case & Ternary Operator (?:)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একই ভ্যারিয়েবলের (যেমন \`int\` বা \`char\`) অনেকগুলো নির্দিষ্ট মান পরীক্ষা করতে লম্বা \`if / else if\` চেইনের চেয়ে **\`switch\`** অনেক পরিষ্কার ও দ্রুত! আর এক লাইনের সহজ সিদ্ধান্তের জন্য রয়েছে **Ternary Operator (\`condition ? a : b\`)**।

## \`switch\` স্টেটমেন্ট ও \`break\`

\`\`\`c
#include <stdio.h>

int main(void) {
    int day = 5;

    switch (day) {
        case 1: printf("Monday\\n"); break;
        case 2: printf("Tuesday\\n"); break;
        case 3: printf("Wednesday\\n"); break;
        case 4: printf("Thursday\\n"); break;
        case 5:
        case 6: // ইচ্ছাকৃত fall-through (শুক্র/শনি)
            printf("Weekend!\\n");
            break;
        default:
            printf("Sunday or invalid day\\n");
            break;
    }

    int age = 20;
    const char *status = (age >= 18) ? "Adult" : "Minor";
    printf("Status: %s\\n", status);
    return 0;
}
\`\`\`

[[warn]]
\`case\`-এর শেষে **\`break;\`** দিতে ভুলে গেলে কোড পরের \`case\`-এ ঢুকে পড়ে—একে **fall-through bug** বলে! কেবল ইচ্ছাকৃতভাবে দুটি \`case\` একসাথে চালাতে চাইলে \`break\` বাদ দেবে (এবং কমেন্ট লিখে রাখবে)।
[[/warn]]

[[note]]
C-তে \`switch\` কেবল **পূর্ণসংখ্যা বা ক্যারেক্টার (\`int\`, \`char\`, \`enum\`)** নিয়ে কাজ করে—স্ট্রিং বা \`float\`/\`double\` দিয়ে \`switch\` করা যায় না।
[[/note]]

## Try It: Day Switch ও Fall-Through টেস্টার

\`\`\`html
<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <select id="daySel" onchange="runSwitch()" style="padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;">
      <option value="1">day = 1</option>
      <option value="2">day = 2</option>
      <option value="3">day = 3</option>
      <option value="4">day = 4</option>
      <option value="5" selected>day = 5</option>
      <option value="6">day = 6</option>
      <option value="9">day = 9 (default)</option>
    </select>
    <label style="font-size:13px;"><input id="useBreak" type="checkbox" checked onchange="runSwitch()" /> Include <code>break;</code></label>
  </div>
  <pre id="swOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runSwitch() {
    const d = Number(document.getElementById('daySel').value);
    const hasBreak = document.getElementById('useBreak').checked;
    const lines = [];
    switch (d) {
      case 1: lines.push('Monday'); if (hasBreak) break;
      case 2: lines.push('Tuesday'); if (hasBreak) break;
      case 3: lines.push('Wednesday'); if (hasBreak) break;
      case 4: lines.push('Thursday'); if (hasBreak) break;
      case 5:
      case 6: lines.push('Weekend! (Friday/Saturday)'); if (hasBreak) break;
      default: lines.push('Sunday or invalid day');
    }
    const label = d === 5 || d === 6 ? 'Holiday' : (d >= 1 && d <= 4 ? 'Workday' : 'Check input');
    document.getElementById('swOut').textContent = lines.join('\\n') + '\\n\\nTernary: ' + label;
  }
  runSwitch();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `When testing a single integer, \`char\`, or \`enum\` against many exact values, a **\`switch\`** statement is cleaner than a long \`if / else if\` chain. For compact one-line choices, use the **ternary operator (\`condition ? a : b\`)**.

## \`switch\` Statement & Intentional Fall-Through

\`\`\`c
#include <stdio.h>

int main(void) {
    int day = 5;

    switch (day) {
        case 1: printf("Monday\\n"); break;
        case 2: printf("Tuesday\\n"); break;
        case 3: printf("Wednesday\\n"); break;
        case 4: printf("Thursday\\n"); break;
        case 5:
        case 6: // intentional fall-through
            printf("Weekend!\\n");
            break;
        default:
            printf("Sunday or invalid day\\n");
            break;
    }

    int age = 20;
    const char *status = (age >= 18) ? "Adult" : "Minor";
    printf("Status: %s\\n", status);
    return 0;
}
\`\`\`

[[warn]]
Forgetting **\`break;\`** causes execution to fall through into the next \`case\`. Comment intentional fall-through cases clearly.
[[/warn]]

[[note]]
In C, \`switch\` only accepts integral types (\`int\`, \`char\`, \`enum\`)—never strings or floating-point values.
[[/note]]

## Try It: \`switch\` & Fall-Through Explorer

\`\`\`html
<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <select id="daySel" onchange="runSwitch()" style="padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;">
      <option value="1">day = 1</option>
      <option value="2">day = 2</option>
      <option value="3">day = 3</option>
      <option value="4">day = 4</option>
      <option value="5" selected>day = 5</option>
      <option value="6">day = 6</option>
      <option value="9">day = 9 (default)</option>
    </select>
    <label style="font-size:13px;"><input id="useBreak" type="checkbox" checked onchange="runSwitch()" /> Include <code>break;</code></label>
  </div>
  <pre id="swOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runSwitch() {
    const d = Number(document.getElementById('daySel').value);
    const hasBreak = document.getElementById('useBreak').checked;
    const lines = [];
    switch (d) {
      case 1: lines.push('Monday'); if (hasBreak) break;
      case 2: lines.push('Tuesday'); if (hasBreak) break;
      case 3: lines.push('Wednesday'); if (hasBreak) break;
      case 4: lines.push('Thursday'); if (hasBreak) break;
      case 5:
      case 6: lines.push('Weekend! (Friday/Saturday)'); if (hasBreak) break;
      default: lines.push('Sunday or invalid day');
    }
    const label = d === 5 || d === 6 ? 'Holiday' : (d >= 1 && d <= 4 ? 'Workday' : 'Check input');
    document.getElementById('swOut').textContent = lines.join('\\n') + '\\n\\nTernary: ' + label;
  }
  runSwitch();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C ভাষায় `switch` এক্সপ্রেশনে কোন ধরনের ডেটা টাইপ ব্যবহার করা যায় না?',
        questionEn: 'Which data type CANNOT be used directly in a C `switch` expression?',
        explanationBn: 'C-এর `switch` কেবল `int`, `char`, `enum` ইত্যাদি integral টাইপ সমর্থন করে—`double`/`float` বা স্ট্রিং নয়।',
        explanationEn: 'C `switch` statements only accept integral types (`int`, `char`, `enum`), not floating-point numbers or strings.',
        options: [
          { textBn: 'double (বা স্ট্রিং)', textEn: 'double (or strings)', isCorrect: true },
          { textBn: 'int', textEn: 'int', isCorrect: false },
          { textBn: 'char', textEn: 'char', isCorrect: false },
          { textBn: 'enum', textEn: 'enum', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`int max = (a > b) ? a : b;` এক্সপ্রেশনে `a = 12, b = 20` হলে `max` কত হবে?',
        questionEn: 'Given `int max = (a > b) ? a : b;` with `a = 12` and `b = 20`, what is `max`?',
        explanationBn: '`12 > 20` মিথ্যা, তাই কোলনের (`:`) পরের মান `b` (20) রিটার্ন হবে।',
        explanationEn: 'Since `12 > 20` is false, the ternary operator evaluates to the branch after `:`, which is `20`.',
        options: [
          { textBn: '20', textEn: '20', isCorrect: true },
          { textBn: '12', textEn: '12', isCorrect: false },
          { textBn: '0', textEn: '0', isCorrect: false },
          { textBn: '1', textEn: '1', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'loops-break-continue',
    groupKey: 'c-basics',
    sortOrder: 9,
    titleBn: 'Loops (for, while, do-while), break ও continue',
    titleEn: 'Loops (for, while, do-while), break & continue',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একই কাজ বারবার করার জন্য C ভাষায় ৩ ধরনের লুপ রয়েছে: **\`for\`** (নির্দিষ্ট সংখ্যক বার), **\`while\`** (শর্ত সত্য থাকা পর্যন্ত), এবং **\`do-while\`** (কমপক্ষে একবার অবশ্যই চলবে!)।

## ৩টি লুপ ও \`break\` / \`continue\`

\`\`\`c
#include <stdio.h>

int main(void) {
    // 1. for loop (skip even numbers, stop at 9)
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) {
            continue; // বর্তমান ধাপ বাদ দাও
        }
        if (i == 9) {
            break;    // পুরো লুপ থামাও
        }
        printf("%d ", i); // Output: 1 3 5 7
    }
    printf("\\n");

    // 2. while loop
    int n = 3;
    while (n > 0) {
        printf("Countdown: %d\\n", n);
        n--;
    }

    // 3. do-while (শর্ত মিথ্যা হলেও অন্তত ১ বার চলে)
    int runs = 0;
    do {
        printf("Runs once even though condition is false!\\n");
        runs++;
    } while (runs < 0);

    return 0;
}
\`\`\`

[[tip]]
- **\`break\`:** সবচেয়ে ভেতরের লুপ (বা \`switch\`) তৎক্ষণাৎ বন্ধ করে দেয়।
- **\`continue\`:** বাকি কোড বাদ দিয়ে লুপের পরের ইটারেশনে চলে যায়।
[[/tip]]

[[warn]]
\`while (n < 5)\` লুপের ভেতরে \`n++\` আপডেট করতে ভুলে গেলে সেটি **infinite loop** হয়ে প্রোগ্রাম হ্যাং করে দেবে!
[[/warn]]

## Try It: লুপ ও \`break / continue\` ভিজ্যুয়ালাইজার

\`\`\`html
<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;font-size:12px;">
    <label>Limit: <input id="lpMax" type="number" min="3" max="15" value="10" style="width:52px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" /></label>
    <label>Skip mult of: <input id="lpSkip" type="number" min="2" max="10" value="2" style="width:52px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" /></label>
    <label>Break at: <input id="lpBrk" type="number" min="2" max="15" value="9" style="width:52px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" /></label>
    <button type="button" onclick="runLoop()" style="padding:5px 10px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Run</button>
  </div>
  <pre id="lpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runLoop() {
    const max = Number(document.getElementById('lpMax').value) || 10;
    const skip = Number(document.getElementById('lpSkip').value) || 2;
    const brk = Number(document.getElementById('lpBrk').value) || 9;
    const printed = [];
    const trace = [];
    for (let i = 1; i <= max; i++) {
      if (i % skip === 0) { trace.push('i=' + i + ' -> continue'); continue; }
      if (i === brk) { trace.push('i=' + i + ' -> break!'); break; }
      printed.push(i);
      trace.push('i=' + i + ' -> printf(' + i + ')');
    }
    document.getElementById('lpOut').textContent = 'Output: ' + printed.join(' ') + '\\n\\n' + trace.join('\\n');
  }
  runLoop();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `C provides three loop constructs: **\`for\`** (counted loops), **\`while\`** (condition-checked first), and **\`do-while\`** (guaranteed to execute at least once).

## Loops, \`break\`, and \`continue\`

\`\`\`c
#include <stdio.h>

int main(void) {
    // 1. for loop (skip even numbers, stop at 9)
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) {
            continue; // skip current iteration
        }
        if (i == 9) {
            break;    // exit loop immediately
        }
        printf("%d ", i); // Output: 1 3 5 7
    }
    printf("\\n");

    // 2. while loop
    int n = 3;
    while (n > 0) {
        printf("Countdown: %d\\n", n);
        n--;
    }

    // 3. do-while executes once before checking
    int runs = 0;
    do {
        printf("Runs once even though condition is false!\\n");
        runs++;
    } while (runs < 0);

    return 0;
}
\`\`\`

[[tip]]
- **\`break\`** exits the innermost loop (or \`switch\`) immediately.
- **\`continue\`** skips the remainder of the current iteration and jumps to the next check.
[[/tip]]

[[warn]]
Forgetting to update your loop counter inside a \`while\` loop creates an **infinite loop**.
[[/warn]]

## Try It: Loop & \`break / continue\` Visualizer

\`\`\`html
<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;font-size:12px;">
    <label>Limit: <input id="lpMax" type="number" min="3" max="15" value="10" style="width:52px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" /></label>
    <label>Skip mult of: <input id="lpSkip" type="number" min="2" max="10" value="2" style="width:52px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" /></label>
    <label>Break at: <input id="lpBrk" type="number" min="2" max="15" value="9" style="width:52px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" /></label>
    <button type="button" onclick="runLoop()" style="padding:5px 10px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Run</button>
  </div>
  <pre id="lpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runLoop() {
    const max = Number(document.getElementById('lpMax').value) || 10;
    const skip = Number(document.getElementById('lpSkip').value) || 2;
    const brk = Number(document.getElementById('lpBrk').value) || 9;
    const printed = [];
    const trace = [];
    for (let i = 1; i <= max; i++) {
      if (i % skip === 0) { trace.push('i=' + i + ' -> continue'); continue; }
      if (i === brk) { trace.push('i=' + i + ' -> break!'); break; }
      printed.push(i);
      trace.push('i=' + i + ' -> printf(' + i + ')');
    }
    document.getElementById('lpOut').textContent = 'Output: ' + printed.join(' ') + '\\n\\n' + trace.join('\\n');
  }
  runLoop();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন লুপটির শর্ত শুরুতেই মিথ্যা হলেও কোড ব্লক কমপক্ষে **একবার** অবশ্যই চলে?',
        questionEn: 'Which loop always executes its body at least once, even if the condition starts false?',
        explanationBn: '`do-while` লুপে শর্তটি ব্লকের শেষে পরীক্ষা করা হয়, তাই ব্লকটি অন্তত একবার চলে।',
        explanationEn: '`do-while` evaluates its condition at the end of the block, guaranteeing at least one execution.',
        options: [
          { textBn: 'do-while', textEn: 'do-while', isCorrect: true },
          { textBn: 'for', textEn: 'for', isCorrect: false },
          { textBn: 'while', textEn: 'while', isCorrect: false },
          { textBn: 'কোনোটিই নয়', textEn: 'None of them', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একটি লুপের ভেতরে `continue;` চালালে কী ঘটে?',
        questionEn: 'What happens when `continue;` executes inside a loop?',
        explanationBn: '`continue;` বর্তমান ইটারেশনের বাকি অংশ বাদ দিয়ে পরের ধাপে চলে যায়।',
        explanationEn: '`continue;` skips the rest of the current iteration and proceeds to the next loop cycle.',
        options: [
          { textBn: 'বর্তমান ধাপ বাদ দিয়ে পরের ধাপে যায়', textEn: 'Skips to the next iteration', isCorrect: true },
          { textBn: 'পুরো লুপ বন্ধ করে দেয়', textEn: 'Terminates the whole loop', isCorrect: false },
          { textBn: 'প্রোগ্রাম রিটার্ন করে', textEn: 'Exits the entire program', isCorrect: false },
          { textBn: 'লুপ কাউন্টার রিসেট করে', textEn: 'Resets the loop counter to 0', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'arrays-1d',
    groupKey: 'c-arrays-functions',
    sortOrder: 10,
    titleBn: '1D Arrays ও Traversal',
    titleEn: '1D Arrays & Traversal',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একই ডেটা টাইপের অনেকগুলো মান পাশাপাশি (contiguous) মেমোরিতে রাখার জন্য **Array** ব্যবহার করা হয়! মনে রাখবে, C-তে অ্যারের ইনডেক্স সবসময় **\`0\`** থেকে শুরু হয় এবং শেষ হয় **\`length - 1\`**-এ।

## Array ডিক্লেয়ার, \`sizeof\` দৈর্ঘ্য ও Traversal

\`\`\`c
#include <stdio.h>

int main(void) {
    int marks[] = {78, 92, 65, 88, 74};
    size_t len = sizeof(marks) / sizeof(marks[0]); // 5

    int sum = 0;
    int max = marks[0];

    for (size_t i = 0; i < len; i++) {
        printf("marks[%zu] = %d\\n", i, marks[i]);
        sum += marks[i];
        if (marks[i] > max) {
            max = marks[i];
        }
    }

    printf("Average: %.2f, Highest: %d\\n", (double)sum / len, max);
    return 0;
}
\`\`\`

[[warn]]
**Out-of-Bounds Danger:** C কখনোই অ্যারের সীমা (bounds) নিজে চেক করে না! \`marks[5]\` বা \`marks[-1]\` পড়লে/লিখলে **Undefined Behavior** (গারবেজ মান বা মেমোরি ক্র্যাশ) ঘটে!
[[/warn]]

[[note]]
\`sizeof(marks) / sizeof(marks[0])\` কেবল **একই স্কোপে** থাকা আসল অ্যারের জন্য কাজ করে। ফাংশনে অ্যারে পাঠালে সেটি পয়েন্টারে রূপান্তরিত (decay) হয়—তাই আলাদাভাবে \`len\` প্যারামিটার পাঠাতে হয়।
[[/note]]

## Try It: 1D Array মেমোরি ও Traversal এক্সপ্লোরার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div id="arrCells" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;"></div>
  <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;">
    <input id="arrVal" type="number" value="95" style="width:70px;padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <select id="arrIdx" style="padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">
      <option value="0">[0]</option>
      <option value="1">[1]</option>
      <option value="2" selected>[2]</option>
      <option value="3">[3]</option>
      <option value="4">[4]</option>
    </select>
    <button type="button" onclick="updArr()" style="padding:5px 10px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Update</button>
  </div>
  <pre id="arrOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const marks = [78, 92, 65, 88, 74];
  function renderArr() {
    const base = 1000;
    const cells = document.getElementById('arrCells');
    cells.innerHTML = marks.map((v, i) =>
      '<div style="min-width:60px;padding:6px;background:#ffffff;border:1px solid #94a3b8;border-radius:6px;text-align:center;">' +
      '<div style="font-size:10px;color:#475569;">[' + i + '] @' + (base + i * 4) + '</div>' +
      '<div style="font-size:15px;font-weight:700;color:#0f172a;">' + v + '</div></div>'
    ).join('');
    const sum = marks.reduce((a, b) => a + b, 0);
    const max = Math.max.apply(null, marks);
    document.getElementById('arrOut').textContent =
      'sizeof(marks) = ' + (marks.length * 4) + ' bytes (5 x 4-byte int)\\n' +
      'Sum: ' + sum + ' | Avg: ' + (sum / marks.length).toFixed(2) + ' | Max: ' + max;
  }
  function updArr() {
    const idx = Number(document.getElementById('arrIdx').value);
    const val = Math.trunc(Number(document.getElementById('arrVal').value) || 0);
    marks[idx] = val;
    renderArr();
  }
  renderArr();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `An **array** stores multiple elements of the same data type in **contiguous memory**. C arrays are **zero-indexed**, meaning the first element is at \`[0]\` and the last is at \`[length - 1]\`.

## Declaring, Measuring (\`sizeof\`), and Traversing

\`\`\`c
#include <stdio.h>

int main(void) {
    int marks[] = {78, 92, 65, 88, 74};
    size_t len = sizeof(marks) / sizeof(marks[0]); // 5

    int sum = 0;
    int max = marks[0];

    for (size_t i = 0; i < len; i++) {
        printf("marks[%zu] = %d\\n", i, marks[i]);
        sum += marks[i];
        if (marks[i] > max) {
            max = marks[i];
        }
    }

    printf("Average: %.2f, Highest: %d\\n", (double)sum / len, max);
    return 0;
}
\`\`\`

[[warn]]
**No Automatic Bounds Checking:** Accessing \`marks[5]\` or \`marks[-1]\` triggers **Undefined Behavior**—corrupting memory or crashing your program!
[[/warn]]

[[note]]
\`sizeof(marks) / sizeof(marks[0])\` only works in the same scope where the array is declared. When passed to a function, an array decays to a pointer, so always pass its length explicitly.
[[/note]]

## Try It: 1D Array Memory & Traversal Explorer

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div id="arrCells" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;"></div>
  <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;">
    <input id="arrVal" type="number" value="95" style="width:70px;padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <select id="arrIdx" style="padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">
      <option value="0">[0]</option>
      <option value="1">[1]</option>
      <option value="2" selected>[2]</option>
      <option value="3">[3]</option>
      <option value="4">[4]</option>
    </select>
    <button type="button" onclick="updArr()" style="padding:5px 10px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Update</button>
  </div>
  <pre id="arrOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const marks = [78, 92, 65, 88, 74];
  function renderArr() {
    const base = 1000;
    const cells = document.getElementById('arrCells');
    cells.innerHTML = marks.map((v, i) =>
      '<div style="min-width:60px;padding:6px;background:#ffffff;border:1px solid #94a3b8;border-radius:6px;text-align:center;">' +
      '<div style="font-size:10px;color:#475569;">[' + i + '] @' + (base + i * 4) + '</div>' +
      '<div style="font-size:15px;font-weight:700;color:#0f172a;">' + v + '</div></div>'
    ).join('');
    const sum = marks.reduce((a, b) => a + b, 0);
    const max = Math.max.apply(null, marks);
    document.getElementById('arrOut').textContent =
      'sizeof(marks) = ' + (marks.length * 4) + ' bytes (5 x 4-byte int)\\n' +
      'Sum: ' + sum + ' | Avg: ' + (sum / marks.length).toFixed(2) + ' | Max: ' + max;
  }
  function updArr() {
    const idx = Number(document.getElementById('arrIdx').value);
    const val = Math.trunc(Number(document.getElementById('arrVal').value) || 0);
    marks[idx] = val;
    renderArr();
  }
  renderArr();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`int a[5];` অ্যারের বৈধ (valid) প্রথম এবং শেষ ইনডেক্স কত?',
        questionEn: 'What are the valid first and last indices for `int a[5];` in C?',
        explanationBn: 'C অ্যারে `0`-ভিত্তিক, তাই ৫টি উপাদানের ইনডেক্স হবে `0, 1, 2, 3, 4`।',
        explanationEn: 'C arrays are zero-indexed, so a 5-element array spans indices `0` through `4`.',
        options: [
          { textBn: '0 এবং 4', textEn: '0 and 4', isCorrect: true },
          { textBn: '1 এবং 5', textEn: '1 and 5', isCorrect: false },
          { textBn: '0 এবং 5', textEn: '0 and 5', isCorrect: false },
          { textBn: '1 এবং 4', textEn: '1 and 4', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একই স্কোপে `int arr[6];` অ্যারের উপাদানের সংখ্যা বের করার আদর্শ উপায় কোনটি?',
        questionEn: 'Which expression computes the element count of `int arr[6];` in its declaring scope?',
        explanationBn: 'মোট বাইট সাইজকে একটি উপাদানের বাইট সাইজ দিয়ে ভাগ করলে দৈর্ঘ্য পাওয়া যায়: `sizeof(arr) / sizeof(arr[0])`।',
        explanationEn: 'Divide the total byte size of the array by the byte size of one element.',
        options: [
          { textBn: 'sizeof(arr) / sizeof(arr[0])', textEn: 'sizeof(arr) / sizeof(arr[0])', isCorrect: true },
          { textBn: 'arr.length', textEn: 'arr.length', isCorrect: false },
          { textBn: 'len(arr)', textEn: 'len(arr)', isCorrect: false },
          { textBn: 'sizeof(arr)', textEn: 'sizeof(arr)', isCorrect: false },
        ],
      },
    ],
  },
]
