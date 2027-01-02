import type { CChapterDef } from './types'

export const C_BATCH_01: CChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'c-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'C প্রোগ্রামিং টিউটোরিয়াল',
    titleEn: 'C Programming Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আজকের প্রায় সব আধুনিক অপারেটিং সিস্টেম (Linux, Windows, macOS), ডেটাবেস (PostgreSQL, SQLite), ব্রাউজার ইঞ্জিন ও মাইক্রোকন্ট্রোলারের প্রাণকেন্দ্রে কোন ভাষাটি চলছে জানো? **C প্রোগ্রামিং**! ১৯৭২ সালে Dennis Ritchie-র তৈরি এই ভাষাটি তোমাকে কম্পিউটারের **মেমোরি, CPU, পয়েন্টার ও হার্ডওয়্যার** কীভাবে সত্যিই কাজ করে—তা একদম গোড়া থেকে শিখিয়ে দেবে।

একবার C ভালোভাবে বুঝে ফেললে C++, Java, Go, Rust বা Python—যেকোনো ভাষা শেখাই পানির মতো সহজ হয়ে যায়!

## প্রথম C প্রোগ্রাম: Hello World

\`\`\`c
#include <stdio.h>

int main(void) {
    printf("Hello, DevSchool! Welcome to C.\\n");
    return 0;
}
\`\`\`

## TryIt: লাইভ C \`gcc\` কম্পাইলার ও আউটপুট সিমুলেটর

C একটি **compiled** ভাষা—তাই প্রতিটি **TryIt** স্যান্ডবক্সে আমরা দিচ্ছি জিরো-সেটআপ ইন্টারঅ্যাক্টিভ C টার্মিনাল সিমুলেশন! নিচের বাটনে চাপ দিয়ে দেখো সোর্স কোড কীভাবে \`gcc\` দিয়ে কম্পাইল হয়ে রান করে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#1d4ed8;">C Program Runner Simulator</h3>
  <input id="cMsg" type="text" value="Hello, DevSchool! Welcome to C." style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <button type="button" onclick="runCHome()" style="padding:6px 14px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;margin-bottom:8px;">gcc main.c -o app && ./app</button>
  <pre id="cOut" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;">Click Compile & Run to see stdout...</pre>
</div>
<script>
  function runCHome() {
    const msg = document.getElementById('cMsg').value;
    document.getElementById('cOut').textContent =
      '$ gcc -std=c17 -Wall main.c -o app\\n$ ./app\\n' + msg + '\\n[exit code: 0]';
  }
</script>
\`\`\`

## ৩০ অধ্যায়ের সম্পূর্ণ C রোডম্যাপ

| গ্রুপ | কী কী শিখবে |
|---|---|
| ১. Basics & Control Flow | GCC সেটআপ, \`printf()\`, ভেরিয়েবল, টাইপ কাস্টিং, অপারেটর, \`if/else\`, \`switch\`, লুপ ও 1D অ্যারে |
| ২. Arrays, Strings & Functions | 2D অ্যারে, C স্ট্রিং, \`string.h\`, নিরাপদ \`fgets\`, ফাংশন, স্কোপ ও রিকার্শন |
| ৩. Pointers, Memory & Structs | মেমোরি অ্যাড্রেস, পয়েন্টার, \`malloc/free\`, \`struct\`, \`typedef\`, \`union\` ও \`enum\` |
| ৪. Files, Preprocessor & Project | File I/O, বাইনারি ফাইল, ম্যাক্রো, CLI \`argc/argv\`, ডিবাগিং ও Student Grade Manager প্রজেক্ট |

[[note]]
এই পুরো কোর্সে আধুনিক **C11/C17** মান ও নিরাপদ কোডিং অভ্যাস (যেমন \`-Wall -Wextra\`, \`int main(void)\`, \`fgets()\`) অনুসরণ করা হয়েছে।
[[/note]]

[[important]]
**কেন C শেখা ক্যারিয়ারের সেরা বিনিয়োগ?** কারণ C শেখা মানেই কেবল সিনট্যাক্স নয়—কম্পিউটার মেমোরি, স্ট্যাক/হিপ, পারফরম্যান্স ও ডিবাগিং সম্পর্কে গভীর প্রকৌশলী দৃষ্টিভঙ্গি তৈরি হওয়া।
[[/important]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Almost every modern operating system (Linux, Windows, macOS), database engine (PostgreSQL, SQLite), browser runtime, and embedded microcontroller runs on **C**. Created by Dennis Ritchie in 1972, C gives you direct clarity into how **memory, CPUs, pointers, and hardware** actually work.

Mastering C makes learning C++, Java, Go, Rust, or Python dramatically easier because you understand what happens beneath the surface.

## Your First C Program: Hello World

\`\`\`c
#include <stdio.h>

int main(void) {
    printf("Hello, DevSchool! Welcome to C.\\n");
    return 0;
}
\`\`\`

## TryIt: Live C \`gcc\` Compiler & Output Simulator

Because C compiles ahead of time to native machine code, every **TryIt** sandbox provides a zero-setup interactive simulator mirroring \`gcc\` compilation and \`stdout\`:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#1d4ed8;">C Program Runner Simulator</h3>
  <input id="cMsg" type="text" value="Hello, DevSchool! Welcome to C." style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <button type="button" onclick="runCHome()" style="padding:6px 14px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;margin-bottom:8px;">gcc main.c -o app && ./app</button>
  <pre id="cOut" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;">Click Compile & Run to see stdout...</pre>
</div>
<script>
  function runCHome() {
    const msg = document.getElementById('cMsg').value;
    document.getElementById('cOut').textContent =
      '$ gcc -std=c17 -Wall main.c -o app\\n$ ./app\\n' + msg + '\\n[exit code: 0]';
  }
</script>
\`\`\`

## 30-Chapter C Programming Roadmap

| Group | Topics Covered |
|---|---|
| 1. Basics & Control Flow | GCC setup, \`printf()\`, variables, casting, operators, conditionals, loops & 1D arrays |
| 2. Arrays, Strings & Functions | 2D arrays, C strings, \`string.h\`, safe \`fgets()\`, functions, scope & recursion |
| 3. Pointers, Memory & Structs | Addresses, pointers, \`malloc/free\`, \`struct\`, \`typedef\`, \`union\` & \`enum\` |
| 4. Files, Preprocessor & Project | File I/O, binary files, macros, \`argc/argv\`, debugging & Student Records capstone |

[[note]]
This track uses modern **C11/C17** standards and safe defaults (\`-Wall -Wextra\`, \`int main(void)\`, and bounded input helpers).
[[/note]]

[[important]]
Learning C builds lasting systems intuition: stack vs heap memory, compilation stages, and how high-level languages manage data underneath.
[[/important]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C প্রোগ্রামের `main()` ফাংশন সফলভাবে শেষ হলে সাধারণত কোন মানটি রিটার্ন করে?',
        questionEn: 'Which exit value does `main()` conventionally return to indicate a C program succeeded?',
        explanationBn: '`return 0;` অপারেটিং সিস্টেমকে জানায় প্রোগ্রামটি কোনো ত্রুটি ছাড়াই সম্পন্ন হয়েছে।',
        explanationEn: 'Returning `0` tells the operating system the process exited cleanly without errors.',
        options: [
          { textBn: '0', textEn: '0', isCorrect: true },
          { textBn: '1', textEn: '1', isCorrect: false },
          { textBn: '-1', textEn: '-1', isCorrect: false },
          { textBn: '200', textEn: '200', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`printf()` ফাংশন ব্যবহার করতে কোন স্ট্যান্ডার্ড হেডার ফাইলটি `#include` করতে হয়?',
        questionEn: 'Which standard header file must be included to call `printf()`?',
        explanationBn: '`#include <stdio.h>` (Standard Input/Output) হেডার ফাইলে `printf()` ও `scanf()` ডিক্লেয়ার করা থাকে।',
        explanationEn: 'Include `<stdio.h>` (Standard Input/Output) to access `printf()` and related I/O routines.',
        options: [
          { textBn: '<stdio.h>', textEn: '<stdio.h>', isCorrect: true },
          { textBn: '<math.h>', textEn: '<math.h>', isCorrect: false },
          { textBn: '<string.h>', textEn: '<string.h>', isCorrect: false },
          { textBn: '<time.h>', textEn: '<time.h>', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'intro-setup',
    groupKey: 'c-basics',
    sortOrder: 2,
    titleBn: 'C Introduction ও GCC Compiler Setup',
    titleEn: 'C Introduction & GCC Compiler Setup',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `তুমি যখন একটি \`main.c\` ফাইল লেখো, কম্পিউটারের CPU কিন্তু সরাসরি ইংরেজির মতো লেখা সেই কোড বুঝতে পারে না! CPU কেবল **0 ও 1 (মেশিন কোড)** বোঝে। তাই C কোড চালানোর আগে একটি **কম্পাইলার (\`gcc\` বা \`clang\`)** সেটিকে ৪টি ধাপে মেশিন কোডে অনুবাদ করে!

## C কম্পাইলেশনের ৪টি ধাপ

1. **Preprocessing (\`cpp\`):** \`#include\` হেডার বসায় ও \`#define\` ম্যাক্রো প্রতিস্থাপন করে।
2. **Compilation:** C কোডকে Assembly কোডে অনুবাদ করে।
3. **Assembly:** Assembly কোডকে Object ফাইলে (\`.o\`) রূপান্তর করে।
4. **Linking:** স্ট্যান্ডার্ড লাইব্রেরি (\`printf\`) জুড়ে চূড়ান্ত Executable (\`./app\`) তৈরি করে!

## টার্মিনালে সেটআপ ও চেক করা

\`\`\`bash
# GCC ইনস্টল আছে কি না যাচাই করো
gcc --version

# সতর্কতাসহ আধুনিক C17 স্ট্যান্ডার্ডে কম্পাইল ও রান
gcc -std=c17 -Wall -Wextra hello.c -o hello
./hello
\`\`\`

## TryIt: ৪-ধাপের GCC কম্পাইলেশন পাইপলাইন এক্সপ্লোরার

নিচের প্রতিটি ধাপে ক্লিক করে দেখো তোমার \`main.c\` ফাইলটি কীভাবে ধাপে ধাপে রানযোগ্য প্রোগ্রামে পরিণত হয়:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#1d4ed8;">GCC Compilation Pipeline</h3>
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="showStage(0)" style="padding:5px 9px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">1. Preprocess</button>
    <button type="button" onclick="showStage(1)" style="padding:5px 9px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">2. Compile</button>
    <button type="button" onclick="showStage(2)" style="padding:5px 9px;background:#0f766e;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">3. Assemble</button>
    <button type="button" onclick="showStage(3)" style="padding:5px 9px;background:#15803d;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">4. Link</button>
  </div>
  <pre id="gccInfo" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;line-height:1.5;">Select a compilation stage above.</pre>
</div>
<script>
  const STAGES = [
    'Command: gcc -E main.c -o main.i\\nResult: Expands #include <stdio.h> and #define macros into pure C source.',
    'Command: gcc -S main.i -o main.s\\nResult: Translates C statements into CPU-specific Assembly instructions.',
    'Command: gcc -c main.s -o main.o\\nResult: Converts Assembly into binary machine code (Object file).',
    'Command: gcc main.o -o app\\nResult: Links libc (printf, scanf) to produce runnable executable ./app!'
  ];
  function showStage(i) { document.getElementById('gccInfo').textContent = STAGES[i]; }
  showStage(0);
</script>
\`\`\`

[[tip]]
সবসময় **\`-Wall -Wextra\`** ফ্ল্যাগ দিয়ে কম্পাইল করার অভ্যাস গড়ে তোলো—এতে সূক্ষ্ম বাগগুলো প্রোগ্রাম রান করার আগেই কম্পাইলার ধরিয়ে দেবে!
[[/tip]]

[[note]]
Windows-এ **MinGW-w64 / MSYS2**, Linux-এ **\`sudo apt install gcc\`**, আর macOS-এ **\`xcode-select --install\`** চালালেই কম্পাইলার প্রস্তুত হয়ে যায়।
[[/note]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `CPUs cannot execute human-readable C files directly—they run binary machine instructions. A compiler such as **GCC** or **Clang** translates your \`main.c\` file into a native executable through four clear stages.

## The 4 Stages of C Compilation

1. **Preprocessing:** Resolves \`#include\` headers and expands \`#define\` macros.
2. **Compilation:** Translates preprocessed C into Assembly instructions.
3. **Assembly:** Converts Assembly into binary object code (\`.o\`).
4. **Linking:** Combines object files with standard libraries (like \`libc\`) to produce \`./app\`.

## Compiling with Safe Flags

\`\`\`bash
# Verify GCC is installed
gcc --version

# Compile using C17 with helpful warnings enabled
gcc -std=c17 -Wall -Wextra hello.c -o hello
./hello
\`\`\`

## TryIt: Interactive GCC Compilation Pipeline

Click each stage to see the exact GCC flag and output file produced:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#1d4ed8;">GCC Compilation Pipeline</h3>
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="showStage(0)" style="padding:5px 9px;background:#1d4ed8;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">1. Preprocess</button>
    <button type="button" onclick="showStage(1)" style="padding:5px 9px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">2. Compile</button>
    <button type="button" onclick="showStage(2)" style="padding:5px 9px;background:#0f766e;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">3. Assemble</button>
    <button type="button" onclick="showStage(3)" style="padding:5px 9px;background:#15803d;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">4. Link</button>
  </div>
  <pre id="gccInfo" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;line-height:1.5;">Select a compilation stage above.</pre>
</div>
<script>
  const STAGES = [
    'Command: gcc -E main.c -o main.i\\nResult: Expands #include <stdio.h> and #define macros into pure C source.',
    'Command: gcc -S main.i -o main.s\\nResult: Translates C statements into CPU-specific Assembly instructions.',
    'Command: gcc -c main.s -o main.o\\nResult: Converts Assembly into binary machine code (Object file).',
    'Command: gcc main.o -o app\\nResult: Links libc (printf, scanf) to produce runnable executable ./app!'
  ];
  function showStage(i) { document.getElementById('gccInfo').textContent = STAGES[i]; }
  showStage(0);
</script>
\`\`\`

[[tip]]
Always compile with **\`-Wall -Wextra\`** so the compiler catches uninitialized variables, mismatched format specifiers, and subtle bugs before runtime.
[[/tip]]

[[note]]
Install via **\`sudo apt install gcc\`** on Ubuntu/Debian, **\`xcode-select --install\`** on macOS, or **MSYS2 / MinGW-w64** on Windows.
[[/note]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'GCC কম্পাইলেশনের কোন ধাপে `#include <stdio.h>` ও `#define` ম্যাক্রোগুলো প্রসারিত (expand) হয়?',
        questionEn: 'During which compilation stage are `#include` directives and `#define` macros expanded?',
        explanationBn: 'একদম প্রথম ধাপ **Preprocessing** (`gcc -E`) হেডার ও ম্যাক্রো প্রসেস করে।',
        explanationEn: 'The preprocessing stage (`gcc -E`) expands headers and macros prior to compilation.',
        options: [
          { textBn: 'Preprocessing', textEn: 'Preprocessing', isCorrect: true },
          { textBn: 'Linking', textEn: 'Linking', isCorrect: false },
          { textBn: 'Assembly', textEn: 'Assembly', isCorrect: false },
          { textBn: 'Runtime Execution', textEn: 'Runtime Execution', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ক্লিন ও বাগ-মুক্ত কোড লেখার জন্য `gcc` কমান্ডে কোন দুটি ওয়ার্নিং ফ্ল্যাগ সবসময় চালু রাখা উচিত?',
        questionEn: 'Which pair of GCC flags enables broad helpful warnings during compilation?',
        explanationBn: '`-Wall -Wextra` দিলে টাইপ মিসম্যাচ, অব্যবহৃত ভেরিয়েবল ও সন্দেহজনক এক্সপ্রেশন সাথে সাথে ধরা পড়ে।',
        explanationEn: 'Passing `-Wall -Wextra` catches common logic and type issues at compile time.',
        options: [
          { textBn: '-Wall -Wextra', textEn: '-Wall -Wextra', isCorrect: true },
          { textBn: '-no-warn -quiet', textEn: '-no-warn -quiet', isCorrect: false },
          { textBn: '-fast -ignore', textEn: '-fast -ignore', isCorrect: false },
          { textBn: '-run-only', textEn: '-run-only', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'syntax-output',
    groupKey: 'c-basics',
    sortOrder: 3,
    titleBn: 'Syntax, main(), printf() ও Comments',
    titleEn: 'Syntax, main(), printf() & Comments',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রতিটি C প্রোগ্রামেরই একটি নির্দিষ্ট শুরুর বিন্দু (entry point) থাকে—সেটি হলো **\`main()\`** ফাংশন! প্রোগ্রাম ঠিক \`main()\`-এর প্রথম লাইন থেকে শুরু হয় এবং প্রতিটি স্টেটমেন্ট অবশ্যই **সেমিকোলন (\`;\`)** দিয়ে শেষ করতে হয়।

## \`printf()\` ও জনপ্রিয় Escape Sequences

\`printf()\` নিজে থেকে নতুন লাইন (newline) যোগ করে না! নতুন লাইন বা ট্যাব বসাতে **Escape Sequence** ব্যবহার করো:

| Sequence | কাজ |
|---|---|
| \`\\n\` | নতুন লাইনে চলে যায় (newline) |
| \`\\t\` | একটি অনুভূমিক ট্যাব (tab space) দেয় |
| \`\\\\\` | একটি \`\\\` প্রিন্ট করে |
| \`\\"\` | স্ট্রিংয়ের ভেতরে ডাবল কোট \`"\` প্রিন্ট করে |

\`\`\`c
#include <stdio.h>

int main(void) {
    // সিঙ্গেল-লাইন কমেন্ট
    /* মাল্টি-লাইন
       কমেন্ট */
    printf("Name:\\tNaiem\\n");
    printf("Role:\\t\\"Systems Dev\\"\\n");
    return 0;
}
\`\`\`

## TryIt: লাইভ \`printf()\` ও Escape Sequence প্রিভিউ

নিচের টেক্সটে \`\\n\`, \`\\t\`, \`\\"\` লিখে দেখো টার্মিনালে আউটপুট ঠিক কেমন দেখাবে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#1d4ed8;">printf() Escape Sequence Tester</h3>
  <input id="pfIn" type="text" value="Name:\\tNaiem\\nCourse:\\t&quot;C17&quot;" oninput="renderPf()" style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;font-family:monospace;" />
  <pre id="pfOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:8px;font-size:13px;min-height:52px;"></pre>
</div>
<script>
  function renderPf() {
    const raw = document.getElementById('pfIn').value;
    const formatted = raw
      .replace(/\\\\n/g, '\\n')
      .replace(/\\\\t/g, '\\t')
      .replace(/\\\\"/g, '"')
      .replace(/\\\\\\\\/g, '\\\\');
    document.getElementById('pfOut').textContent = formatted;
  }
  renderPf();
</script>
\`\`\`

[[warn]]
C হলো **case-sensitive** ভাষা! তাই \`printf\` আর \`Printf\` সম্পূর্ণ ভিন্ন—এবং প্রতিটি স্টেটমেন্ট শেষে **\`;\`** দিতে ভুলে গেলে কম্পাইল এরর আসবে।
[[/warn]]

[[tip]]
কমেন্টে “কোডটি *কী* করছে” তা না লিখে “**কেন** এভাবে লেখা হয়েছে” তা সংক্ষেপে লেখো—এতে কোড পরিষ্কার ও পাঠযোগ্য থাকে।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Every executable C program starts at one entry point: **\`main()\`**. Inside curly braces \`{ ... }\`, every statement executes top-to-bottom and **must end with a semicolon (\`;\`)**.

## \`printf()\` & Common Escape Sequences

Unlike Python’s \`print()\`, C’s \`printf()\` does **not** append a newline automatically. Use escape sequences to control whitespace and quotes:

| Sequence | Effect |
|---|---|
| \`\\n\` | Moves cursor to a new line |
| \`\\t\` | Inserts a horizontal tab |
| \`\\\\\` | Prints a literal backslash |
| \`\\"\` | Prints a literal double quote |

\`\`\`c
#include <stdio.h>

int main(void) {
    // Single-line comment
    /* Multi-line
       comment */
    printf("Name:\\tNaiem\\n");
    printf("Role:\\t\\"Systems Dev\\"\\n");
    return 0;
}
\`\`\`

## TryIt: Live \`printf()\` Escape Sequence Tester

Edit the format string with \`\\n\`, \`\\t\`, and \`\\"\` to inspect the exact terminal output:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#1d4ed8;">printf() Escape Sequence Tester</h3>
  <input id="pfIn" type="text" value="Name:\\tNaiem\\nCourse:\\t&quot;C17&quot;" oninput="renderPf()" style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;font-family:monospace;" />
  <pre id="pfOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:8px;font-size:13px;min-height:52px;"></pre>
</div>
<script>
  function renderPf() {
    const raw = document.getElementById('pfIn').value;
    const formatted = raw
      .replace(/\\\\n/g, '\\n')
      .replace(/\\\\t/g, '\\t')
      .replace(/\\\\"/g, '"')
      .replace(/\\\\\\\\/g, '\\\\');
    document.getElementById('pfOut').textContent = formatted;
  }
  renderPf();
</script>
\`\`\`

[[warn]]
C is **case-sensitive** (\`main\` ≠ \`Main\`, \`printf\` ≠ \`Printf\`), and forgetting a trailing semicolon \`;\` halts compilation.
[[/warn]]

[[tip]]
Use comments to explain *why* a non-obvious decision exists rather than restating *what* a simple line already shows.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`printf()` আউটপুটে নতুন লাইনে যাওয়ার জন্য কোন Escape Sequence লিখতে হয়?',
        questionEn: 'Which escape sequence prints a newline inside `printf()`?',
        explanationBn: '`\\n` আউটপুটে কার্সরকে পরের লাইনে নামিয়ে দেয়।',
        explanationEn: '`\\n` outputs a newline character so subsequent text starts on the next line.',
        options: [
          { textBn: '\\n', textEn: '\\n', isCorrect: true },
          { textBn: '\\t', textEn: '\\t', isCorrect: false },
          { textBn: '/n', textEn: '/n', isCorrect: false },
          { textBn: '<br>', textEn: '<br>', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C ভাষায় প্রতিটি সাধারণ স্টেটমেন্ট কোন চিহ্ন দিয়ে শেষ করতে হয়?',
        questionEn: 'Which punctuation mark terminates statements in C?',
        explanationBn: 'প্রতিটি এক্সপ্রেশন বা ডিক্লেয়ারেশন স্টেটমেন্ট সেমিকোলন (`;`) দিয়ে শেষ হয়।',
        explanationEn: 'Every C statement must end with a semicolon (`;`).',
        options: [
          { textBn: 'সেমিকোলন (;)', textEn: 'Semicolon (;)', isCorrect: true },
          { textBn: 'কোলন (:)', textEn: 'Colon (:)', isCorrect: false },
          { textBn: 'ডট (.)', textEn: 'Period (.)', isCorrect: false },
          { textBn: 'হ্যাশ (#)', textEn: 'Hash (#)', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'variables-datatypes',
    groupKey: 'c-basics',
    sortOrder: 4,
    titleBn: 'Variables, Format Specifiers ও Data Types',
    titleEn: 'Variables, Format Specifiers & Data Types',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `C একটি **statically typed** ভাষা—অর্থাৎ কোনো ভেরিয়েবল ব্যবহার করার আগেই বলে দিতে হয় সেটি পূর্ণসংখ্যা (\`int\`), দশমিক (\`float\` / \`double\`), নাকি একটি অক্ষর (\`char\`) রাখবে! আর \`printf()\` দিয়ে প্রিন্ট করার সময় সঠিক **Format Specifier** বসাতে হয়।

## মূল ডেটা টাইপ ও Format Specifiers

| ডেটা টাইপ | সাধারণ সাইজ | উদাহরণ | Format Specifier |
|---|---|---|---|
| \`int\` | 4 bytes | \`42\` | \`%d\` বা \`%i\` |
| \`float\` | 4 bytes | \`3.14f\` | \`%f\` (\`%.2f\`) |
| \`double\` | 8 bytes | \`3.14159265\` | \`%lf\` / \`%f\` |
| \`char\` | 1 byte | \`'A'\` | \`%c\` |
| \`char[]\` | দৈর্ঘ্য অনুযায়ী | \`"Naiem"\` | \`%s\` |

\`\`\`c
#include <stdio.h>

int main(void) {
    int age = 24;
    double gpa = 3.85;
    char grade = 'A';

    printf("Age: %d | GPA: %.2f | Grade: %c\\n", age, gpa, grade);
    return 0;
}
\`\`\`

## TryIt: লাইভ \`printf()\` Format Specifier বিল্ডার

নিচের \`int\`, \`double\` ও \`char\` মান বদলে দেখো কীভাবে \`%d\`, \`%.2f\` এবং \`%c\` সঠিক আউটপুট তৈরি করে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#1d4ed8;">C Variables & Format Specifiers</h3>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;font-size:12px;">
    <label>int age: <input id="vAge" type="number" value="24" oninput="drawVar()" style="width:62px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <label>double gpa: <input id="vGpa" type="number" step="0.01" value="3.85" oninput="drawVar()" style="width:72px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <label>char grade: <input id="vGrd" type="text" maxlength="1" value="A" oninput="drawVar()" style="width:42px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  </div>
  <pre id="vOut" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;"></pre>
</div>
<script>
  function drawVar() {
    const a = parseInt(document.getElementById('vAge').value, 10) || 0;
    const g = (Number(document.getElementById('vGpa').value) || 0).toFixed(2);
    const c = (document.getElementById('vGrd').value || 'A')[0];
    document.getElementById('vOut').textContent =
      'printf("Age: %d | GPA: %.2f | Grade: %c\\\\n", age, gpa, grade);\\n' +
      '→ Age: ' + a + ' | GPA: ' + g + ' | Grade: ' + c +
      '\\n(Memory used: 4 + 8 + 1 = 13 bytes)';
  }
  drawVar();
</script>
\`\`\`

[[important]]
**সর্বদা ভেরিয়েবল ইনিশিয়ালাইজ করো!** মান না বসিয়ে \`int x;\` রেখে পড়লে তাতে মেমোরির পুরোনো এলোমেলো (garbage) মান থাকে, যা ভয়ংকর বাগ তৈরি করে।
[[/important]]

[[tip]]
একটি মাত্র অক্ষর (\`char\`) রাখতে সিঙ্গেল কোট **\`'A'\`** ব্যবহার করো; আর স্ট্রিং রাখতে ডাবল কোট **\`"Hello"\`** ব্যবহার করো।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `C is **statically typed**: every variable declares its exact type—and memory footprint—before use. When printing with \`printf()\`, match each variable with the corresponding **format specifier**.

## Core Data Types & Format Specifiers

| Type | Typical Size | Example | Format Specifier |
|---|---|---|---|
| \`int\` | 4 bytes | \`42\` | \`%d\` or \`%i\` |
| \`float\` | 4 bytes | \`3.14f\` | \`%f\` (\`%.2f\`) |
| \`double\` | 8 bytes | \`3.14159265\` | \`%lf\` / \`%f\` |
| \`char\` | 1 byte | \`'A'\` | \`%c\` |
| \`char[]\` | Variable | \`"Naiem"\` | \`%s\` |

\`\`\`c
#include <stdio.h>

int main(void) {
    int age = 24;
    double gpa = 3.85;
    char grade = 'A';

    printf("Age: %d | GPA: %.2f | Grade: %c\\n", age, gpa, grade);
    return 0;
}
\`\`\`

## TryIt: Live \`printf()\` Format Specifier Builder

Adjust the typed values below to inspect the formatted output and total byte footprint:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#1d4ed8;">C Variables & Format Specifiers</h3>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;font-size:12px;">
    <label>int age: <input id="vAge" type="number" value="24" oninput="drawVar()" style="width:62px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <label>double gpa: <input id="vGpa" type="number" step="0.01" value="3.85" oninput="drawVar()" style="width:72px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <label>char grade: <input id="vGrd" type="text" maxlength="1" value="A" oninput="drawVar()" style="width:42px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  </div>
  <pre id="vOut" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;"></pre>
</div>
<script>
  function drawVar() {
    const a = parseInt(document.getElementById('vAge').value, 10) || 0;
    const g = (Number(document.getElementById('vGpa').value) || 0).toFixed(2);
    const c = (document.getElementById('vGrd').value || 'A')[0];
    document.getElementById('vOut').textContent =
      'printf("Age: %d | GPA: %.2f | Grade: %c\\\\n", age, gpa, grade);\\n' +
      '→ Age: ' + a + ' | GPA: ' + g + ' | Grade: ' + c +
      '\\n(Memory used: 4 + 8 + 1 = 13 bytes)';
  }
  drawVar();
</script>
\`\`\`

[[important]]
**Always initialize variables!** Reading an uninitialized local \`int x;\` triggers undefined behavior filled with unpredictable garbage bits.
[[/important]]

[[tip]]
Use single quotes **\`'A'\`** for a single \`char\` and double quotes **\`"Hello"\`** for strings.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `double` দশমিক সংখ্যাকে ঠিক ২ দশমিক ঘর পর্যন্ত প্রিন্ট করতে কোন Format Specifier লিখবে?',
        questionEn: 'Which format specifier prints a floating-point value rounded to exactly 2 decimal places?',
        explanationBn: '`%.2f` দশমিকের পর ঠিক ২ ঘর প্রদর্শন করে (যেমন `3.85`)।',
        explanationEn: '`%.2f` formats floating-point values with exactly two digits after the decimal point.',
        options: [
          { textBn: '%.2f', textEn: '%.2f', isCorrect: true },
          { textBn: '%2d', textEn: '%2d', isCorrect: false },
          { textBn: '%c.2', textEn: '%c.2', isCorrect: false },
          { textBn: '%s2', textEn: '%s2', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোন ডেটা টাইপটি সাধারণত `float`-এর তুলনায় বেশি সূক্ষ্মতা (precision — 8 bytes) দেয়?',
        questionEn: 'Which type provides higher floating-point precision (typically 8 bytes vs 4 bytes for `float`)?',
        explanationBn: '`double` ডাবল-প্রিসিশন দশমিক সংখ্যা সংরক্ষণ করে, তাই বৈজ্ঞানিক ও আর্থিক হিসাবের জন্য এটি নিরাপদ।',
        explanationEn: '`double` stores 64-bit IEEE-754 double-precision numbers, offering far more precision than `float`.',
        options: [
          { textBn: 'double', textEn: 'double', isCorrect: true },
          { textBn: 'char', textEn: 'char', isCorrect: false },
          { textBn: 'short', textEn: 'short', isCorrect: false },
          { textBn: 'bool', textEn: 'bool', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'constants-typecasting',
    groupKey: 'c-basics',
    sortOrder: 5,
    titleBn: 'const, Type Conversion ও Casting',
    titleEn: 'const, Type Conversion & Casting',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার প্রোগ্রামে \`5 / 2\` ভাগ করছো—উত্তর কত আশা করছো? \`2.5\`? কিন্তু C ভাষায় দুটি \`int\` ভাগ করলে ফলাফল হয় **\`2\`** (দশমিক অংশ কেটে ফেলে)! ঠিক এখানেই দরকার হয় **Explicit Type Casting** (\`(double)5 / 2\`)!

## \`const\` — অপরিবর্তনীয় মান

যেই মান প্রোগ্রাম চলাকালে কখনো বদলানো উচিত নয় (যেমন \`PI\`, ট্যাক্স রেট বা ম্যাক্স সাইজ), তার আগে **\`const\`** লেখো:

\`\`\`c
const int MAX_USERS = 100;
const double PI = 3.14159;
// MAX_USERS = 200; // কম্পাইল এরর!
\`\`\`

## Implicit বনাম Explicit Type Casting

\`\`\`c
#include <stdio.h>

int main(void) {
    int a = 5, b = 2;

    int intDiv = a / b;              // 2 (দশমিক অংশ হারিয়ে যাবে!)
    double realDiv = (double)a / b;  // 2.50 (Explicit Cast)

    printf("Integer division: %d\\n", intDiv);
    printf("Float division:   %.2f\\n", realDiv);
    return 0;
}
\`\`\`

## TryIt: লাইভ Integer Division বনাম Type Casting সিমুলেটর

লব (\`a\`) ও হর (\`b\`) বদলে দেখো কীভাবে \`a / b\` বনাম \`(double)a / b\` ভিন্ন ফলাফল দেয়:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#1d4ed8;">C Type Casting Simulator</h3>
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;font-size:13px;">
    <label>int a = <input id="tcA" type="number" value="5" oninput="calcCast()" style="width:65px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <label>int b = <input id="tcB" type="number" value="2" oninput="calcCast()" style="width:65px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  </div>
  <pre id="tcOut" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;line-height:1.6;"></pre>
</div>
<script>
  function calcCast() {
    const a = parseInt(document.getElementById('tcA').value, 10) || 0;
    const b = parseInt(document.getElementById('tcB').value, 10) || 0;
    if (b === 0) {
      document.getElementById('tcOut').textContent = 'Error: Division by zero is undefined in C!';
      return;
    }
    const intRes = Math.trunc(a / b);
    const dblRes = (a / b).toFixed(2);
    document.getElementById('tcOut').textContent =
      'a / b           = ' + intRes + '   (integer truncation!)\\n' +
      '(double)a / b   = ' + dblRes + ' (explicit cast preserves fraction)';
  }
  calcCast();
</script>
\`\`\`

[[warn]]
**ভুল জায়গায় কাস্ট করো না!** \`(double)(a / b)\` লিখলে আগে \`a / b\` পূর্ণসংখ্যায় ভাগ হয়ে \`2\` হয়ে যায়, তারপর \`2.00\` হয়! সঠিক উপায় হলো **\`(double)a / b\`**।
[[/warn]]

[[tip]]
কনস্ট্যান্টের নাম সাধারণত বড় হাতের (**\`UPPER_SNAKE_CASE\`**) লেখা হয়—যেমন \`MAX_SCORE\`, \`MINUTES_PER_HOUR\`।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `In C, dividing two integers like \`5 / 2\` produces **\`2\`**, silently truncating the decimal portion. To preserve precision cleanly, use **explicit type casting**: \`(double)5 / 2\`.

## Read-Only Values with \`const\`

Mark values that must never change during execution with \`const\`:

\`\`\`c
const int MAX_USERS = 100;
const double PI = 3.14159;
// MAX_USERS = 200; // compile error!
\`\`\`

## Implicit vs Explicit Casting

\`\`\`c
#include <stdio.h>

int main(void) {
    int a = 5, b = 2;

    int intDiv = a / b;              // 2 (truncated!)
    double realDiv = (double)a / b;  // 2.50 (explicit cast)

    printf("Integer division: %d\\n", intDiv);
    printf("Float division:   %.2f\\n", realDiv);
    return 0;
}
\`\`\`

## TryIt: Integer Division vs Explicit Cast Simulator

Change \`a\` and \`b\` below to compare truncation against \`(double)a / b\`:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#1d4ed8;">C Type Casting Simulator</h3>
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;font-size:13px;">
    <label>int a = <input id="tcA" type="number" value="5" oninput="calcCast()" style="width:65px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
    <label>int b = <input id="tcB" type="number" value="2" oninput="calcCast()" style="width:65px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  </div>
  <pre id="tcOut" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;line-height:1.6;"></pre>
</div>
<script>
  function calcCast() {
    const a = parseInt(document.getElementById('tcA').value, 10) || 0;
    const b = parseInt(document.getElementById('tcB').value, 10) || 0;
    if (b === 0) {
      document.getElementById('tcOut').textContent = 'Error: Division by zero is undefined in C!';
      return;
    }
    const intRes = Math.trunc(a / b);
    const dblRes = (a / b).toFixed(2);
    document.getElementById('tcOut').textContent =
      'a / b           = ' + intRes + '   (integer truncation!)\\n' +
      '(double)a / b   = ' + dblRes + ' (explicit cast preserves fraction)';
  }
  calcCast();
</script>
\`\`\`

[[warn]]
Watch operator precedence! \`(double)(a / b)\` divides as integers *first* (yielding \`2.00\`). Always cast at least one operand *before* division: **\`(double)a / b\`**.
[[/warn]]

[[tip]]
By convention, name constants in **\`UPPER_SNAKE_CASE\`** so readers spot read-only configuration values immediately.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`int a = 7, b = 2;` হলে `(double)(a / b)`-এর মান কত হবে?',
        questionEn: 'Given `int a = 7, b = 2;`, what value does `(double)(a / b)` produce?',
        explanationBn: 'ব্র্যাকেটের ভেতরের `7 / 2` আগে পূর্ণসংখ্যায় ভাগ হয়ে `3` হয়, তারপর cast হয়ে `3.0` হয়!',
        explanationEn: 'Integer division runs inside parentheses first (`7 / 2 == 3`), then casts to `3.0`.',
        options: [
          { textBn: '3.0', textEn: '3.0', isCorrect: true },
          { textBn: '3.5', textEn: '3.5', isCorrect: false },
          { textBn: '4.0', textEn: '4.0', isCorrect: false },
          { textBn: 'কম্পাইল এরর', textEn: 'Compile error', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোনো ভেরিয়েবলের মান যেন পরে পরিবর্তন করা না যায়, সে জন্য কোন কীওয়ার্ড ব্যবহার করবে?',
        questionEn: 'Which keyword declares a read-only constant variable in C?',
        explanationBn: '`const` দিলে কম্পাইলার ওই ভেরিয়েবলে পুনরায় অ্যাসাইনমেন্ট করতে দেয় না।',
        explanationEn: 'Prefixing a declaration with `const` prevents accidental modification after initialization.',
        options: [
          { textBn: 'const', textEn: 'const', isCorrect: true },
          { textBn: 'let', textEn: 'let', isCorrect: false },
          { textBn: 'fixed', textEn: 'fixed', isCorrect: false },
          { textBn: 'readonly', textEn: 'readonly', isCorrect: false },
        ],
      },
    ],
  },
]
