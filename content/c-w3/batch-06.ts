import type { CChapterDef } from './types'

export const C_BATCH_06: CChapterDef[] = [
  {
    slug: 'binary-files-seek',
    groupKey: 'c-files-project',
    sortOrder: 26,
    titleBn: 'Binary Files (fread, fwrite, fseek)',
    titleEn: 'Binary Files (fread, fwrite, fseek)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `টেক্সট ফাইলে সংখ্যাকে অক্ষর হিসেবে সেভ করতে হয়, কিন্তু **Binary File** (\`"wb"\`, \`"rb"\`) সরাসরি মেমোরির raw বাইট ডিস্কে লেখে ও পড়ে! ফলে এটি দ্রুত, জায়গা কম নেয় এবং **\`fseek()\`** দিয়ে যেকোনো রেকর্ডে সরাসরি লাফ দেওয়া যায়।

## \`fwrite\`, \`fread\` ও Random Access (\`fseek\`)

\`\`\`c
#include <stdio.h>

typedef struct {
    int id;
    double score;
} Record;

int main(void) {
    Record list[2] = { {101, 88.5}, {102, 94.0} };

    FILE *fp = fopen("scores.bin", "wb");
    if (fp == NULL) return 1;
    fwrite(list, sizeof(Record), 2, fp);
    fclose(fp);

    fp = fopen("scores.bin", "rb");
    if (fp == NULL) return 1;

    // সরাসরি ২য় রেকর্ডে (index 1) লাফ দাও!
    fseek(fp, (long)(1 * sizeof(Record)), SEEK_SET);
    Record second = {0};
    if (fread(&second, sizeof(Record), 1, fp) == 1) {
        printf("Record #2: id=%d, score=%.1f\\n", second.id, second.score);
    }
    fclose(fp);
    return 0;
}
\`\`\`

[[note]]
\`fseek()\`-এর ৩টি origin ধ্রুবক: \`SEEK_SET\` (শুরু থেকে), \`SEEK_CUR\` (বর্তমান অবস্থান থেকে), এবং \`SEEK_END\` (শেষ থেকে)। \`ftell(fp)\` দিয়ে বর্তমান বাইট পজিশন জানা যায়।
[[/note]]

## Try It: \`fseek()\` রেকর্ড পয়েন্টার জাম্পার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
    <button type="button" onclick="seekRec(0)" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Index 0</button>
    <button type="button" onclick="seekRec(1)" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Index 1</button>
    <button type="button" onclick="seekRec(2)" style="padding:5px 9px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">Index 2</button>
  </div>
  <pre id="skOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const recs = [
    { id: 101, score: 88.5 },
    { id: 102, score: 94.0 },
    { id: 103, score: 79.5 }
  ];
  function seekRec(i) {
    const sz = 16;
    const offset = i * sz;
    document.getElementById('skOut').textContent =
      'fseek(fp, ' + offset + ', SEEK_SET);  // ' + i + ' * sizeof(Record)=' + sz + 'B\\n' +
      'ftell(fp) -> ' + offset + '\\n' +
      'fread()   -> { id: ' + recs[i].id + ', score: ' + recs[i].score.toFixed(1) + ' }';
  }
  seekRec(1);
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Binary files (\`"wb"\`, \`"rb"\`) read and write raw struct bytes directly to disk using \`fwrite()\` and \`fread()\`. Unlike text lines, fixed-size binary records support instant random access via \`fseek()\`.

## \`fwrite\`, \`fread\`, and Random Access (\`fseek\`)

\`\`\`c
#include <stdio.h>

typedef struct {
    int id;
    double score;
} Record;

int main(void) {
    Record list[2] = { {101, 88.5}, {102, 94.0} };

    FILE *fp = fopen("scores.bin", "wb");
    if (fp == NULL) return 1;
    fwrite(list, sizeof(Record), 2, fp);
    fclose(fp);

    fp = fopen("scores.bin", "rb");
    if (fp == NULL) return 1;

    // Jump straight to record index 1
    fseek(fp, (long)(1 * sizeof(Record)), SEEK_SET);
    Record second = {0};
    if (fread(&second, sizeof(Record), 1, fp) == 1) {
        printf("Record #2: id=%d, score=%.1f\\n", second.id, second.score);
    }
    fclose(fp);
    return 0;
}
\`\`\`

[[note]]
Use \`SEEK_SET\` (start), \`SEEK_CUR\` (current position), or \`SEEK_END\` (end) with \`fseek()\`, and inspect your byte offset with \`ftell(fp)\`.
[[/note]]

## Try It: \`fseek()\` Record Offset Jumper

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
    <button type="button" onclick="seekRec(0)" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Index 0</button>
    <button type="button" onclick="seekRec(1)" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Index 1</button>
    <button type="button" onclick="seekRec(2)" style="padding:5px 9px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">Index 2</button>
  </div>
  <pre id="skOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const recs = [
    { id: 101, score: 88.5 },
    { id: 102, score: 94.0 },
    { id: 103, score: 79.5 }
  ];
  function seekRec(i) {
    const sz = 16;
    const offset = i * sz;
    document.getElementById('skOut').textContent =
      'fseek(fp, ' + offset + ', SEEK_SET);  // ' + i + ' * sizeof(Record)=' + sz + 'B\\n' +
      'ftell(fp) -> ' + offset + '\\n' +
      'fread()   -> { id: ' + recs[i].id + ', score: ' + recs[i].score.toFixed(1) + ' }';
  }
  seekRec(1);
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাইনারি ফাইল পড়ার জন্য `fopen()`-এ কোন মোডটি ব্যবহার করতে হয়?',
        questionEn: 'Which `fopen()` mode opens an existing file for binary reading?',
        explanationBn: '`"rb"` (read binary) মোডটি Windows ও Unix উভয় প্লাটফর্মে raw বাইট নিরাপদে পড়ে।',
        explanationEn: 'Use `"rb"` to disable newline translation and read raw binary bytes safely.',
        options: [
          { textBn: '"rb"', textEn: '"rb"', isCorrect: true },
          { textBn: '"wb"', textEn: '"wb"', isCorrect: false },
          { textBn: '"r"', textEn: '"r"', isCorrect: false },
          { textBn: '"bin"', textEn: '"bin"', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ফাইলের শুরু থেকে নির্দিষ্ট বাইট অফসেটে যেতে `fseek()`-এর ৩য় আর্গুমেন্ট কী হবে?',
        questionEn: 'Which origin constant seeks relative to the beginning of the file in `fseek()`?',
        explanationBn: '`SEEK_SET` মানে ফাইলের শুরু (byte offset 0) থেকে হিসাব করা।',
        explanationEn: '`SEEK_SET` anchors the seek offset to the very beginning of the file.',
        options: [
          { textBn: 'SEEK_SET', textEn: 'SEEK_SET', isCorrect: true },
          { textBn: 'SEEK_CUR', textEn: 'SEEK_CUR', isCorrect: false },
          { textBn: 'SEEK_END', textEn: 'SEEK_END', isCorrect: false },
          { textBn: 'EOF', textEn: 'EOF', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'preprocessor-macros',
    groupKey: 'c-files-project',
    sortOrder: 27,
    titleBn: 'Preprocessor, Macros ও Header Guards',
    titleEn: 'Preprocessor, Macros & Header Guards',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কম্পাইলার C কোড অনুবাদ করার আগেই **Preprocessor** (\`#\` দিয়ে শুরু হওয়া নির্দেশাবলি) কাজ করে! হেডার ফাইল যুক্ত করা (\`#include\`), শর্তসাপেক্ষ কম্পাইলেশন (\`#ifdef\`), এবং **Header Guards** বড় মাল্টি-ফাইল C প্রোজেক্টে অপরিহার্য।

## Header Guards ও নিরাপদ Macros

\`\`\`c
// student.h — Header Guard ছাড়া দুবার #include হলে এরর হবে!
#ifndef STUDENT_H
#define STUDENT_H

#define MAX_NAME 64
// প্যারামিটার ও পুরো এক্সপ্রেশন ব্র্যাকেটে ঘিরে রাখো!
#define SQUARE(x) ((x) * (x))

typedef struct {
    int id;
    char name[MAX_NAME];
} Student;

#endif // STUDENT_H
\`\`\`

[[warn]]
**Macro Trap:** \`#define SQ(x) x * x\` লিখলে \`SQ(2 + 3)\` হয়ে যাবে \`2 + 3 * 2 + 3 = 11\` (25 নয়)! তাই ম্যাক্রোর ভেতর সবসময় \`((x) * (x))\` ব্র্যাকেট দেবে—আর আধুনিক C-তে সাধারণ লজিকের জন্য \`static inline\` ফাংশন ব্যবহার করা আরও নিরাপদ।
[[/warn]]

## Try It: Macro Expansion এক্সপ্লোরার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="macExpr" value="2 + 3" oninput="expMac()" style="width:140px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;margin-bottom:8px;" />
  <pre id="macOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function expMac() {
    const raw = document.getElementById('macExpr').value.trim() || '2 + 3';
    let bad = '?', good = '?';
    if (/^[0-9+\\-*/\\s()]+$/.test(raw)) {
      try {
        bad = Function('return (' + raw + ' * ' + raw + ')')();
        good = Function('return ((' + raw + ') * (' + raw + '))')();
      } catch (e) {}
    }
    document.getElementById('macOut').textContent =
      'Unsafe #define SQ(x) x * x     -> ' + raw + ' * ' + raw + ' = ' + bad + '\\n' +
      'Safe   #define SQ(x) ((x)*(x)) -> ((' + raw + ')*(' + raw + ')) = ' + good;
  }
  expMac();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Before actual compilation starts, the **C preprocessor** executes directives beginning with \`#\`. Use **header guards** to prevent duplicate inclusions across multi-file projects, and parenthesize macros defensively.

## Header Guards & Safe Function-Like Macros

\`\`\`c
// student.h
#ifndef STUDENT_H
#define STUDENT_H

#define MAX_NAME 64
// Wrap every parameter and the full expansion in parentheses
#define SQUARE(x) ((x) * (x))

typedef struct {
    int id;
    char name[MAX_NAME];
} Student;

#endif // STUDENT_H
\`\`\`

[[warn]]
Without parentheses, \`#define SQ(x) x * x\` expands \`SQ(2 + 3)\` into \`2 + 3 * 2 + 3 = 11\`! Prefer \`static inline\` functions whenever type safety matters.
[[/warn]]

## Try It: Macro Expansion Inspector

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="macExpr" value="2 + 3" oninput="expMac()" style="width:140px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;margin-bottom:8px;" />
  <pre id="macOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function expMac() {
    const raw = document.getElementById('macExpr').value.trim() || '2 + 3';
    let bad = '?', good = '?';
    if (/^[0-9+\\-*/\\s()]+$/.test(raw)) {
      try {
        bad = Function('return (' + raw + ' * ' + raw + ')')();
        good = Function('return ((' + raw + ') * (' + raw + '))')();
      } catch (e) {}
    }
    document.getElementById('macOut').textContent =
      'Unsafe #define SQ(x) x * x     -> ' + raw + ' * ' + raw + ' = ' + bad + '\\n' +
      'Safe   #define SQ(x) ((x)*(x)) -> ((' + raw + ')*(' + raw + ')) = ' + good;
  }
  expMac();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'হেডার ফাইলে `#ifndef / #define / #endif` (Header Guard) ব্যবহার করার মূল উদ্দেশ্য কী?',
        questionEn: 'What is the purpose of `#ifndef / #define / #endif` header guards?',
        explanationBn: 'একই হেডার ফাইল একাধিকবার `#include` হলে duplicate declaration এরর প্রতিরোধ করে।',
        explanationEn: 'Header guards ensure a header file\'s declarations are processed only once per translation unit.',
        options: [
          { textBn: 'একই হেডার একাধিকবার যুক্ত হওয়া আটকায়', textEn: 'Prevents multiple inclusion errors', isCorrect: true },
          { textBn: 'মেমোরি অ্যালোকেশন দ্রুত করে', textEn: 'Speeds up heap allocation', isCorrect: false },
          { textBn: 'কোড এনক্রিপ্ট করে', textEn: 'Encrypts header source code', isCorrect: false },
          { textBn: 'লুপের গতি বাড়ায়', textEn: 'Optimizes loop runtime', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'যদি `#define DOUBLE(x) x + x` লেখা হয়, তবে `3 * DOUBLE(4)`-এর মান কত হবে?',
        questionEn: 'Given `#define DOUBLE(x) x + x`, what does `3 * DOUBLE(4)` evaluate to?',
        explanationBn: 'ব্র্যাকেট না থাকায় টেক্সট প্রতিস্থাপন হয় `3 * 4 + 4 = 12 + 4 = 16` (24 নয়)!',
        explanationEn: 'Without parentheses, it expands verbatim to `3 * 4 + 4 = 16`.',
        options: [
          { textBn: '16', textEn: '16', isCorrect: true },
          { textBn: '24', textEn: '24', isCorrect: false },
          { textBn: '12', textEn: '12', isCorrect: false },
          { textBn: '14', textEn: '14', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'cli-args-errors',
    groupKey: 'c-files-project',
    sortOrder: 28,
    titleBn: 'CLI Arguments (argc/argv) ও errno',
    titleEn: 'CLI Arguments (argc/argv) & errno',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `টার্মিনালে প্রোগ্রাম চালানোর সময় সরাসরি ইনপুট পাঠাতে \`int main(int argc, char *argv[])\` ব্যবহার করা হয়! আর সিস্টেম কল বা ফাইল অপারেশন ব্যর্থ হলে **\`errno\`**, **\`perror()\`**, এবং **\`stderr\`** দিয়ে পরিষ্কার এরর মেসেজ দেখানো হয়।

## \`argc\`, \`argv\` ও \`stderr\` Error Handling

\`\`\`c
#include <stdio.h>
#include <errno.h>
#include <string.h>

int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "Usage: %s <filename>\\n", argv[0]);
        return 1; // Non-zero exit code মানে ত্রুটি
    }

    FILE *fp = fopen(argv[1], "r");
    if (fp == NULL) {
        fprintf(stderr, "Cannot open '%s': %s (errno=%d)\\n",
                argv[1], strerror(errno), errno);
        return 1;
    }

    printf("Opened '%s' successfully!\\n", argv[1]);
    fclose(fp);
    return 0;
}
\`\`\`

[[note]]
মনে রাখবে: \`argv[0]\` সবসময় প্রোগ্রামের নিজের নাম হয়! ইউজারের দেওয়া প্রথম আর্গুমেন্ট থাকে **\`argv[1]\`**-এ, তাই আর্গুমেন্ট সংখ্যা যাচাই করতে \`if (argc < 2)\` লিখতে হয়।
[[/note]]

## Try It: \`argc / argv\` কমান্ড-লাইন পার্সার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="cliIn" value="./app --verbose report.csv" oninput="parseCli()" style="width:100%;box-sizing:border-box;padding:6px 8px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <pre id="cliOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function parseCli() {
    const parts = document.getElementById('cliIn').value.trim().split(/\\s+/).filter(Boolean);
    const lines = ['argc = ' + parts.length];
    parts.forEach((p, i) => lines.push('argv[' + i + '] = "' + p + '"' + (i === 0 ? ' (program name)' : '')));
    document.getElementById('cliOut').textContent = lines.join('\\n');
  }
  parseCli();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Accept command-line arguments using \`int main(int argc, char *argv[])\`, and report runtime failures cleanly to **\`stderr\`** with \`errno\` and \`strerror()\` / \`perror()\`.

## \`argc\`, \`argv\`, and \`errno\` Pattern

\`\`\`c
#include <stdio.h>
#include <errno.h>
#include <string.h>

int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "Usage: %s <filename>\\n", argv[0]);
        return 1; // Non-zero exit signals failure
    }

    FILE *fp = fopen(argv[1], "r");
    if (fp == NULL) {
        fprintf(stderr, "Cannot open '%s': %s (errno=%d)\\n",
                argv[1], strerror(errno), errno);
        return 1;
    }

    printf("Opened '%s' successfully!\\n", argv[1]);
    fclose(fp);
    return 0;
}
\`\`\`

[[note]]
\`argv[0]\` holds the invoked program name, so user-supplied arguments start at **\`argv[1]\`**.
[[/note]]

## Try It: \`argc / argv\` Command Parser

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="cliIn" value="./app --verbose report.csv" oninput="parseCli()" style="width:100%;box-sizing:border-box;padding:6px 8px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <pre id="cliOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function parseCli() {
    const parts = document.getElementById('cliIn').value.trim().split(/\\s+/).filter(Boolean);
    const lines = ['argc = ' + parts.length];
    parts.forEach((p, i) => lines.push('argv[' + i + '] = "' + p + '"' + (i === 0 ? ' (program name)' : '')));
    document.getElementById('cliOut').textContent = lines.join('\\n');
  }
  parseCli();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`./calc 10 20` কমান্ডটি চালালে `argc`-এর মান এবং `argv[1]` কী হবে?',
        questionEn: 'When running `./calc 10 20`, what are `argc` and `argv[1]`?',
        explanationBn: 'মোট ৩টি টোকেন (`./calc`, `10`, `20`), তাই `argc = 3` এবং `argv[1] = "10"`।',
        explanationEn: 'There are 3 tokens total (`./calc`, `10`, `20`), so `argc` is `3` and `argv[1]` is `"10"`.',
        options: [
          { textBn: 'argc = 3, argv[1] = "10"', textEn: 'argc = 3, argv[1] = "10"', isCorrect: true },
          { textBn: 'argc = 2, argv[1] = "20"', textEn: 'argc = 2, argv[1] = "20"', isCorrect: false },
          { textBn: 'argc = 3, argv[1] = "./calc"', textEn: 'argc = 3, argv[1] = "./calc"', isCorrect: false },
          { textBn: 'argc = 2, argv[1] = "10"', textEn: 'argc = 2, argv[1] = "10"', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'CLI প্রোগ্রামে ত্রুটি বার্তা (error message) সাধারণত কোন স্ট্রিমে প্রিন্ট করা উচিত?',
        questionEn: 'Which output stream should receive error messages in well-behaved CLI tools?',
        explanationBn: 'এরর মেসেজ সবসময় `stderr`-এ পাঠাতে হয় যাতে তা `stdout`-এর মূল ডেটার সাথে মিশে না যায়।',
        explanationEn: 'Write errors to `stderr` so they stay separated from normal `stdout` output.',
        options: [
          { textBn: 'stderr', textEn: 'stderr', isCorrect: true },
          { textBn: 'stdin', textEn: 'stdin', isCorrect: false },
          { textBn: 'stdout', textEn: 'stdout', isCorrect: false },
          { textBn: 'errno', textEn: 'errno', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'debugging-best-practices',
    groupKey: 'c-files-project',
    sortOrder: 29,
    titleBn: 'Debugging, Sanitizers ও Safe C Habits',
    titleEn: 'Debugging, Sanitizers & Safe C Habits',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পেশাদার C ডেভেলপাররা কেবল কোড লিখেই থেমে থাকেন না—তাঁরা কম্পাইলার ওয়ার্নিং, **AddressSanitizer (ASan)**, এবং **UndefinedBehaviorSanitizer (UBSan)** চালু করে রানটাইমেই মেমোরি বাগ ধরে ফেলেন!

## গোল্ডেন কম্পাইল কমান্ড (Dev Build)

\`\`\`c
// টার্মিনালে ডেভেলপমেন্ট বিল্ড:
// gcc -std=c17 -g -O1 -Wall -Wextra -Werror -fsanitize=address,undefined app.c -o app

#include <stdio.h>
#include <assert.h>

int safeDivide(int a, int b) {
    assert(b != 0 && "Divider must not be zero");
    return a / b;
}

int main(void) {
    printf("20 / 4 = %d\\n", safeDivide(20, 4));
    return 0;
}
\`\`\`

## নিরাপদ C লেখার ৫টি সুবর্ণ নিয়ম

1. প্রতিটি ভ্যারিয়েবল ডিক্লেয়ার করার সময় **ইনিশিয়ালাইজ** করো (\`int count = 0;\`, \`char *p = NULL;\`)।
2. \`scanf\`, \`fopen\`, \`malloc\`—প্রতিটি সিস্টেম কলের **রিটার্ন ভ্যালু চেক** করো।
3. আনবাউন্ডেড ফাংশন (\`gets\`, \`strcpy\`, \`strcat\`) বাদ দিয়ে **\`fgets\`, \`snprintf\`** ব্যবহার করো।
4. \`free(p); p = NULL;\` অভ্যাস গড়ে তোলো।
5. প্রতিটি ফাংশন ছোট রাখো এবং \`const\` ব্যবহার করে উদ্দেশ্য স্পষ্ট করো।

## Try It: GCC Safety Flag কমান্ড বিল্ডার

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;font-size:12px;">
    <label><input id="flWarn" type="checkbox" checked onchange="mkGcc()" /> -Wall -Wextra</label>
    <label><input id="flDbg" type="checkbox" checked onchange="mkGcc()" /> -g</label>
    <label><input id="flAsan" type="checkbox" checked onchange="mkGcc()" /> -fsanitize=address,undefined</label>
  </div>
  <pre id="gccOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;white-space:pre-wrap;"></pre>
</div>
<script>
  function mkGcc() {
    const flags = ['-std=c17'];
    if (document.getElementById('flDbg').checked) flags.push('-g');
    if (document.getElementById('flWarn').checked) flags.push('-Wall -Wextra');
    if (document.getElementById('flAsan').checked) flags.push('-fsanitize=address,undefined');
    document.getElementById('gccOut').textContent = 'gcc ' + flags.join(' ') + ' app.c -o app';
  }
  mkGcc();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Experienced C engineers let the toolchain catch bugs automatically using strict warnings (\`-Wall -Wextra\`), debug symbols (\`-g\`), and **AddressSanitizer / UndefinedBehaviorSanitizer**.

## Recommended Development Build Command

\`\`\`c
// Compile with warnings and sanitizers during development:
// gcc -std=c17 -g -O1 -Wall -Wextra -Werror -fsanitize=address,undefined app.c -o app

#include <stdio.h>
#include <assert.h>

int safeDivide(int a, int b) {
    assert(b != 0 && "Divider must not be zero");
    return a / b;
}

int main(void) {
    printf("20 / 4 = %d\\n", safeDivide(20, 4));
    return 0;
}
\`\`\`

## Five Golden Safe-C Habits

1. **Initialize** every variable and pointer (\`int count = 0;\`, \`char *p = NULL;\`).
2. **Check return values** from \`scanf\`, \`fopen\`, and \`malloc\`.
3. **Prefer bounded APIs** (\`fgets\`, \`snprintf\`) over \`gets\`, \`strcpy\`, \`strcat\`.
4. **Null after free** (\`free(p); p = NULL;\`).
5. **Mark read-only data \`const\`** and test regularly with sanitizers.

## Try It: GCC Safety Flag Builder

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;font-size:12px;">
    <label><input id="flWarn" type="checkbox" checked onchange="mkGcc()" /> -Wall -Wextra</label>
    <label><input id="flDbg" type="checkbox" checked onchange="mkGcc()" /> -g</label>
    <label><input id="flAsan" type="checkbox" checked onchange="mkGcc()" /> -fsanitize=address,undefined</label>
  </div>
  <pre id="gccOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;white-space:pre-wrap;"></pre>
</div>
<script>
  function mkGcc() {
    const flags = ['-std=c17'];
    if (document.getElementById('flDbg').checked) flags.push('-g');
    if (document.getElementById('flWarn').checked) flags.push('-Wall -Wextra');
    if (document.getElementById('flAsan').checked) flags.push('-fsanitize=address,undefined');
    document.getElementById('gccOut').textContent = 'gcc ' + flags.join(' ') + ' app.c -o app';
  }
  mkGcc();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'রানটাইমে buffer overflow, use-after-free এবং memory leak ধরতে GCC-এর কোন ফ্ল্যাগটি সবচেয়ে কার্যকর?',
        questionEn: 'Which GCC flag enables AddressSanitizer to detect overflows, use-after-free, and leaks at runtime?',
        explanationBn: '`-fsanitize=address` (ASan) রানটাইমে মেমোরি বাগের সুনির্দিষ্ট লাইন ও স্ট্যাক ট্রেস দেখিয়ে দেয়।',
        explanationEn: '`-fsanitize=address` instruments memory accesses to catch overflows, use-after-free, and leaks.',
        options: [
          { textBn: '-fsanitize=address', textEn: '-fsanitize=address', isCorrect: true },
          { textBn: '-O3', textEn: '-O3', isCorrect: false },
          { textBn: '-s', textEn: '-s', isCorrect: false },
          { textBn: '-c', textEn: '-c', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোন GCC ফ্ল্যাগটি GDB ডিবাগারের জন্য সোর্স লাইনের তথ্য (debug symbols) যোগ করে?',
        questionEn: 'Which GCC flag embeds debug symbols for GDB or LLDB?',
        explanationBn: '`-g` ফ্ল্যাগটি এক্সিকিউটেবল ফাইলে ডিবাগ সিম্বল যুক্ত করে।',
        explanationEn: 'Compile with `-g` so debuggers can map machine instructions back to source lines.',
        options: [
          { textBn: '-g', textEn: '-g', isCorrect: true },
          { textBn: '-E', textEn: '-E', isCorrect: false },
          { textBn: '-lm', textEn: '-lm', isCorrect: false },
          { textBn: '-o', textEn: '-o', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'student-records-project',
    groupKey: 'c-files-project',
    sortOrder: 30,
    isSinglePage: true,
    titleBn: 'Capstone: CLI Student Records Manager',
    titleEn: 'Capstone: CLI Student Records Manager',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অভিনন্দন! তুমি সম্পূর্ণ **C Programming (C11/C17)** কোর্সের ৩০তম ও শেষ অধ্যায়ে পৌঁছে গেছো! এই ক্যাপস্টোন প্রজেক্টে আমরা **\`struct\` + Dynamic Array (\`realloc\`) + Function Pointers + Safe \`fgets\`/\`snprintf\` + File I/O** একসাথে জুড়ে একটি পূর্ণাঙ্গ **Student Records Manager** তৈরি করবো।

## সম্পূর্ণ C17 আর্কিটেকচার (মূল অংশ)

\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int id;
    char name[48];
    double gpa;
} Student;

typedef struct {
    Student *data;
    size_t len;
    size_t cap;
} Roster;

int roster_add(Roster *r, int id, const char *name, double gpa) {
    if (r->len == r->cap) {
        size_t nextCap = r->cap == 0 ? 4 : r->cap * 2;
        Student *tmp = realloc(r->data, nextCap * sizeof(*r->data));
        if (tmp == NULL) return -1;
        r->data = tmp;
        r->cap = nextCap;
    }
    Student *s = &r->data[r->len++];
    s->id = id;
    snprintf(s->name, sizeof(s->name), "%s", name);
    s->gpa = gpa;
    return 0;
}

void roster_free(Roster *r) {
    free(r->data);
    r->data = NULL;
    r->len = r->cap = 0;
}
\`\`\`

[[tip]]
কম্পাইল করে চালাতে: \`gcc -std=c17 -g -Wall -Wextra -fsanitize=address,undefined records.c -o records && ./records\`
[[/tip]]

## Try It: ইন্টারেক্টিভ Student Records Manager (Live Capstone)

\`\`\`html
<div style="max-width:440px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="cName" placeholder="Student name" value="Sadia Islam" style="flex:1;min-width:120px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="cGpa" type="number" step="0.01" min="0" max="4" value="3.85" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="addRec()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Add</button>
    <button type="button" onclick="sortRec()" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Sort GPA</button>
    <button type="button" onclick="clearRec()" style="padding:5px 10px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">free()</button>
  </div>
  <pre id="capOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;white-space:pre-wrap;"></pre>
</div>
<script>
  let roster = [
    { id: 101, name: 'Rafi Hasan', gpa: 3.72 },
    { id: 102, name: 'Mina Rahman', gpa: 3.94 }
  ];
  let nextId = 103, cap = 4;
  function drawRoster(msg) {
    const avg = roster.length ? (roster.reduce((s, r) => s + r.gpa, 0) / roster.length).toFixed(2) : '0.00';
    const lines = roster.map(r => '#' + r.id + '  ' + r.name.padEnd(16, ' ') + ' GPA ' + r.gpa.toFixed(2));
    document.getElementById('capOut').textContent =
      (msg ? msg + '\\n' : '') +
      'len=' + roster.length + ' | cap=' + cap + ' | avg=' + avg + '\\n' +
      '----------------------------------\\n' +
      (lines.length ? lines.join('\\n') : '(Roster empty — memory freed!)');
  }
  function addRec() {
    const nm = document.getElementById('cName').value.trim();
    const gpa = Math.max(0, Math.min(4, Number(document.getElementById('cGpa').value) || 0));
    if (!nm) return;
    if (roster.length >= cap) cap = cap === 0 ? 4 : cap * 2;
    roster.push({ id: nextId++, name: nm.slice(0, 15), gpa });
    drawRoster('Added #' + (nextId - 1) + ' (snprintf + realloc safe)');
  }
  function sortRec() {
    roster.sort((a, b) => b.gpa - a.gpa);
    drawRoster('Sorted descending via qsort() comparator.');
  }
  function clearRec() {
    roster = []; cap = 0;
    drawRoster('roster_free(): heap released & ptr = NULL.');
  }
  drawRoster('Loaded 2 sample records.');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Congratulations on reaching the final chapter of the **C Programming (C11/C17)** track! This capstone ties together **\`struct\` + dynamic arrays (\`realloc\`) + function pointers (\`qsort\`) + bounded strings (\`snprintf\`) + clean resource teardown**.

## Core C17 Roster Architecture

\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int id;
    char name[48];
    double gpa;
} Student;

typedef struct {
    Student *data;
    size_t len;
    size_t cap;
} Roster;

int roster_add(Roster *r, int id, const char *name, double gpa) {
    if (r->len == r->cap) {
        size_t nextCap = r->cap == 0 ? 4 : r->cap * 2;
        Student *tmp = realloc(r->data, nextCap * sizeof(*r->data));
        if (tmp == NULL) return -1;
        r->data = tmp;
        r->cap = nextCap;
    }
    Student *s = &r->data[r->len++];
    s->id = id;
    snprintf(s->name, sizeof(s->name), "%s", name);
    s->gpa = gpa;
    return 0;
}

void roster_free(Roster *r) {
    free(r->data);
    r->data = NULL;
    r->len = r->cap = 0;
}
\`\`\`

[[tip]]
Compile locally with: \`gcc -std=c17 -g -Wall -Wextra -fsanitize=address,undefined records.c -o records && ./records\`
[[/tip]]

## Try It: Interactive Student Records Manager

\`\`\`html
<div style="max-width:440px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="cName" placeholder="Student name" value="Sadia Islam" style="flex:1;min-width:120px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="cGpa" type="number" step="0.01" min="0" max="4" value="3.85" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="addRec()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Add</button>
    <button type="button" onclick="sortRec()" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Sort GPA</button>
    <button type="button" onclick="clearRec()" style="padding:5px 10px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">free()</button>
  </div>
  <pre id="capOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;white-space:pre-wrap;"></pre>
</div>
<script>
  let roster = [
    { id: 101, name: 'Rafi Hasan', gpa: 3.72 },
    { id: 102, name: 'Mina Rahman', gpa: 3.94 }
  ];
  let nextId = 103, cap = 4;
  function drawRoster(msg) {
    const avg = roster.length ? (roster.reduce((s, r) => s + r.gpa, 0) / roster.length).toFixed(2) : '0.00';
    const lines = roster.map(r => '#' + r.id + '  ' + r.name.padEnd(16, ' ') + ' GPA ' + r.gpa.toFixed(2));
    document.getElementById('capOut').textContent =
      (msg ? msg + '\\n' : '') +
      'len=' + roster.length + ' | cap=' + cap + ' | avg=' + avg + '\\n' +
      '----------------------------------\\n' +
      (lines.length ? lines.join('\\n') : '(Roster empty — memory freed!)');
  }
  function addRec() {
    const nm = document.getElementById('cName').value.trim();
    const gpa = Math.max(0, Math.min(4, Number(document.getElementById('cGpa').value) || 0));
    if (!nm) return;
    if (roster.length >= cap) cap = cap === 0 ? 4 : cap * 2;
    roster.push({ id: nextId++, name: nm.slice(0, 15), gpa });
    drawRoster('Added #' + (nextId - 1) + ' (snprintf + realloc safe)');
  }
  function sortRec() {
    roster.sort((a, b) => b.gpa - a.gpa);
    drawRoster('Sorted descending via qsort() comparator.');
  }
  function clearRec() {
    roster = []; cap = 0;
    drawRoster('roster_free(): heap released & ptr = NULL.');
  }
  drawRoster('Loaded 2 sample records.');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`Roster` স্ট্রাক্টে `realloc()` ব্যর্থ হলে কোন কাজটি না করলে মেমোরি লিক হয়?',
        questionEn: 'When `realloc()` fails inside `roster_add()`, what prevents leaking the existing `r->data` array?',
        explanationBn: '`tmp` ব্যবহার করে `NULL` চেক করলে পুরোনো `r->data` পয়েন্টারটি অক্ষত থাকে ও পরে নিরাপদে `free()` করা যায়।',
        explanationEn: 'Assigning `realloc()` to a temporary pointer preserves `r->data` so existing records remain valid and freeable.',
        options: [
          { textBn: 'আগে tmp-তে রেখে NULL চেক করা', textEn: 'Store result in tmp and check for NULL', isCorrect: true },
          { textBn: 'সরাসরি r->data = realloc(...) লেখা', textEn: 'Overwrite r->data directly', isCorrect: false },
          { textBn: 'size_t-এর বদলে char ব্যবহার', textEn: 'Use char instead of size_t', isCorrect: false },
          { textBn: 'free() কখনো কল না করা', textEn: 'Never call free()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ক্যাপস্টোন প্রজেক্টে শিক্ষার্থীর নাম কপি করতে `strcpy()`-এর বদলে `snprintf()` ব্যবহার করা ভালো কেন?',
        questionEn: 'Why does the capstone use `snprintf()` instead of `strcpy()` to copy student names?',
        explanationBn: '`snprintf()` গন্তব্য বাফারের সাইজ সীমাবদ্ধ রাখে এবং সর্বদা শেষে `\\0` বসায়—ফলে বাফার ওভারফ্লো হয় না।',
        explanationEn: '`snprintf()` enforces `sizeof(s->name)` bounds and guarantees null-termination.',
        options: [
          { textBn: 'বাফার ওভারফ্লো আটকায় ও \\0 নিশ্চিত করে', textEn: 'Prevents buffer overflow and guarantees \\0', isCorrect: true },
          { textBn: 'নাম স্বয়ংক্রিয়ভাবে বড় হাতের করে', textEn: 'Auto-uppercases names', isCorrect: false },
          { textBn: 'নাম ডিস্কে সেভ করে দেয়', textEn: 'Saves names directly to disk', isCorrect: false },
          { textBn: 'মেমোরি সাইজ শূন্য করে দেয়', textEn: 'Reduces struct size to zero', isCorrect: false },
        ],
      },
    ],
  },
]
