import type { CppChapterDef } from './types'

export const CPP_BATCH_02: CppChapterDef[] = [
  {
    slug: 'booleans-conditions',
    groupKey: 'cpp-basics',
    sortOrder: 6,
    titleBn: 'C++ Booleans, if / else, switch ও Ternary',
    titleEn: 'C++ Booleans, Conditions, switch & Ternary',
    shortTitleBn: 'Booleans ও Conditions',
    shortTitleEn: 'Booleans & Conditions',
    contentBn: `C++-এ **\`bool\`** বিল্ট-ইন টাইপ (\`<stdbool.h>\` লাগে না!) — যার মান \`true\` বা \`false\`। আধুনিক C++20-এ কন্ডিশনাল লজিক লেখার জন্য \`if / else if / else\`, **init-statementসহ \`if\`** (C++17+), \`switch\`, এবং ternary অপারেটর \`? :\` ব্যবহার করা হয়।

## ১. Booleans ও \`std::boolalpha\`

ডিফল্টভাবে \`std::cout\` বুলিয়ান মানকে \`1\` বা \`0\` হিসেবে প্রিন্ট করে। \`true\` / \`false\` দেখতে \`std::boolalpha\` ব্যবহার করো:

\`\`\`cpp
#include <iostream>

int main() {
    bool isMember{true};
    bool hasCoupon{false};

    std::cout << isMember << '\\n';                       // 1
    std::cout << std::boolalpha << isMember << '\\n';     // true
    std::cout << (isMember && !hasCoupon) << '\\n';       // true
    return 0;
}
\`\`\`

## ২. \`if / else if / else\` এবং C++17 Init-Statement

C++17 থেকে \`if\`-এর ভেতরেই ভ্যারিয়েবল ডিক্লেয়ার করা যায়, ফলে ওই ভ্যারিয়েবল বাইরে লিক হয় না:

\`\`\`cpp
#include <iostream>

int main() {
    int score{84};

    if (score >= 80) {
        std::cout << "Grade: A+\\n";
    } else if (score >= 70) {
        std::cout << "Grade: A\\n";
    } else if (score >= 60) {
        std::cout << "Grade: B\\n";
    } else {
        std::cout << "Keep practicing!\\n";
    }

    // C++17: if with init-statement
    if (int bonus{score >= 80 ? 10 : 0}; bonus > 0) {
        std::cout << "Bonus unlocked: " << bonus << '\\n';
    }
    return 0;
}
\`\`\`

## ৩. \`switch\` ও \`[[fallthrough]]\`

একাধিক নির্দিষ্ট integer/char/enum মান যাচাই করতে \`switch\` পরিষ্কার ও দ্রুত:

\`\`\`cpp
#include <iostream>

int main() {
    int day{5};

    switch (day) {
        case 1: std::cout << "Saturday\\n"; break;
        case 2: std::cout << "Sunday\\n"; break;
        case 3: std::cout << "Monday\\n"; break;
        case 4: std::cout << "Tuesday\\n"; break;
        case 5:
            std::cout << "Wednesday\\n";
            break;
        default:
            std::cout << "Weekend or invalid\\n";
    }
    return 0;
}
\`\`\`

[[warn]]
\`case\`-এর শেষে \`break;\` না দিলে পরের কেসে কোড চলে যাবে (fallthrough)। সত্যিই ইচ্ছা করে fallthrough চাইলে আধুনিক C++17-এ \`[[fallthrough]];\` লিখে কম্পাইলার ও অন্য ডেভেলপারকে স্পষ্ট করে দাও।
[[/warn]]

## ৪. Ternary Operator (\`condition ? A : B\`)

ছোট মান নির্বাচনের জন্য ternary দারুণ সংক্ষিপ্ত:

\`\`\`cpp
int age{19};
const char* status = (age >= 18) ? "Adult" : "Minor";
\`\`\`

## ৫. ইন্টারঅ্যাক্টিভ গ্রেড ও ডিসকাউন্ট সিমুলেটর (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <label style="font-size:13px;font-weight:600;">Score:</label>
    <input id="bcScore" type="number" value="84" min="0" max="100" oninput="runCond()" style="width:70px;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <label style="font-size:13px;"><input id="bcMem" type="checkbox" checked onchange="runCond()" /> Member</label>
  </div>
  <pre id="bcOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runCond() {
    const s = Math.max(0, Math.min(100, Number(document.getElementById('bcScore').value) || 0));
    const m = document.getElementById('bcMem').checked;
    const grade = s >= 80 ? 'A+' : s >= 70 ? 'A' : s >= 60 ? 'B' : s >= 40 ? 'Pass' : 'Fail';
    const passed = s >= 40;
    const bonus = (passed && m) ? 10 : 0;
    document.getElementById('bcOut').textContent =
      'std::boolalpha passed = ' + passed + '\\n' +
      'if/else grade         = ' + grade + '\\n' +
      'ternary bonus         = +' + bonus;
  }
  runCond();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `C++ provides a built-in **\`bool\`** type (no header needed!) holding \`true\` or \`false\`. Modern C++20 combines \`if / else if / else\`, **C++17 init-statements**, \`switch\`, and the ternary operator \`? :\` for clear, bug-free branching.

## 1. Booleans & \`std::boolalpha\`

By default \`std::cout\` prints booleans as \`1\` or \`0\`. Insert \`std::boolalpha\` to print \`true\` / \`false\`:

\`\`\`cpp
#include <iostream>

int main() {
    bool isMember{true};
    bool hasCoupon{false};

    std::cout << isMember << '\\n';                       // 1
    std::cout << std::boolalpha << isMember << '\\n';     // true
    std::cout << (isMember && !hasCoupon) << '\\n';       // true
    return 0;
}
\`\`\`

## 2. \`if / else if / else\` & C++17 Init-Statements

Since C++17 you can declare a scoped helper variable directly inside the \`if\` header so it never leaks outside:

\`\`\`cpp
#include <iostream>

int main() {
    int score{84};

    if (score >= 80) {
        std::cout << "Grade: A+\\n";
    } else if (score >= 70) {
        std::cout << "Grade: A\\n";
    } else if (score >= 60) {
        std::cout << "Grade: B\\n";
    } else {
        std::cout << "Keep practicing!\\n";
    }

    if (int bonus{score >= 80 ? 10 : 0}; bonus > 0) {
        std::cout << "Bonus unlocked: " << bonus << '\\n';
    }
    return 0;
}
\`\`\`

## 3. \`switch\` & \`[[fallthrough]]\`

Use \`switch\` for clean multi-way dispatch on integers, characters, or enums:

\`\`\`cpp
#include <iostream>

int main() {
    int day{5};

    switch (day) {
        case 1: std::cout << "Saturday\\n"; break;
        case 2: std::cout << "Sunday\\n"; break;
        case 3: std::cout << "Monday\\n"; break;
        case 4: std::cout << "Tuesday\\n"; break;
        case 5: std::cout << "Wednesday\\n"; break;
        default: std::cout << "Weekend or invalid\\n";
    }
    return 0;
}
\`\`\`

[[warn]]
Forgetting \`break;\` causes execution to fall through into the next \`case\`. If fallthrough is intentional, mark it with C++17 \`[[fallthrough]];\` to silence compiler warnings and signal intent.
[[/warn]]

## 4. Ternary Operator (\`condition ? A : B\`)

Ideal for concise value selection:

\`\`\`cpp
int age{19};
const char* status = (age >= 18) ? "Adult" : "Minor";
\`\`\`

## 5. Interactive Grade & Branch Simulator (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <label style="font-size:13px;font-weight:600;">Score:</label>
    <input id="bcScore" type="number" value="84" min="0" max="100" oninput="runCond()" style="width:70px;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <label style="font-size:13px;"><input id="bcMem" type="checkbox" checked onchange="runCond()" /> Member</label>
  </div>
  <pre id="bcOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runCond() {
    const s = Math.max(0, Math.min(100, Number(document.getElementById('bcScore').value) || 0));
    const m = document.getElementById('bcMem').checked;
    const grade = s >= 80 ? 'A+' : s >= 70 ? 'A' : s >= 60 ? 'B' : s >= 40 ? 'Pass' : 'Fail';
    const passed = s >= 40;
    const bonus = (passed && m) ? 10 : 0;
    document.getElementById('bcOut').textContent =
      'std::boolalpha passed = ' + passed + '\\n' +
      'if/else grade         = ' + grade + '\\n' +
      'ternary bonus         = +' + bonus;
  }
  runCond();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`std::cout`-এ বুলিয়ান মানকে `1`/`0`-এর বদলে `true`/`false` হিসেবে দেখাতে কোন ম্যানিপুলেটর ব্যবহার করা হয়?',
        questionEn: 'Which stream manipulator prints booleans as `true`/`false` instead of `1`/`0` in `std::cout`?',
        explanationBn: '`std::boolalpha` স্ট্রিমে বুলিয়ান টেক্সট আউটপুট চালু করে।',
        explanationEn: '`std::boolalpha` formats boolean values as `true` and `false`.',
        options: [
          { textBn: 'std::boolalpha', textEn: 'std::boolalpha', isCorrect: true },
          { textBn: 'std::showbool', textEn: 'std::showbool', isCorrect: false },
          { textBn: 'std::truefalse', textEn: 'std::truefalse', isCorrect: false },
          { textBn: 'std::booltext', textEn: 'std::booltext', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একটি `switch` কেসের শেষে `break;` না লিখলে কী ঘটে?',
        questionEn: 'What happens if you omit `break;` at the end of a `switch` case?',
        explanationBn: 'পরবর্তী `case` ব্লকের কোডও ক্রমান্বয়ে চলতে থাকে (fallthrough)।',
        explanationEn: 'Execution falls through into the next `case` block until a `break` or the end of `switch`.',
        options: [
          { textBn: 'পরবর্তী case-এ fallthrough হয়', textEn: 'Execution falls through to the next case', isCorrect: true },
          { textBn: 'কম্পাইল এরর হয়', textEn: 'It causes a compile error', isCorrect: false },
          { textBn: 'শুধু default চলে', textEn: 'Only default runs', isCorrect: false },
          { textBn: 'প্রোগ্রাম সাথে সাথে বন্ধ হয়', textEn: 'The program exits immediately', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'loops-range-for',
    groupKey: 'cpp-basics',
    sortOrder: 7,
    titleBn: 'C++ Loops ও Range-Based for',
    titleEn: 'C++ Loops & Range-Based for',
    shortTitleBn: 'Loops ও Range-for',
    shortTitleEn: 'Loops & Range-for',
    contentBn: `C++-এ প্রথাগত \`for\`, \`while\`, \`do-while\` লুপের পাশাপাশি আধুনিক ও অত্যন্ত নিরাপদ **Range-Based \`for\` লুপ** (\`for (const auto& x : items)\`) রয়েছে।

## ১. ক্লাসিক \`for\`, \`while\` এবং \`do-while\`

\`\`\`cpp
#include <iostream>

int main() {
    // Classic for loop
    for (int i{1}; i <= 5; ++i) {
        std::cout << i << ' ';
    }
    std::cout << '\\n';

    // while loop
    int n{3};
    while (n > 0) {
        std::cout << "Countdown: " << n << '\\n';
        --n;
    }

    // do-while runs at least once
    int attempt{0};
    do {
        ++attempt;
    } while (attempt < 1);
    std::cout << "Attempts: " << attempt << '\\n';
    return 0;
}
\`\`\`

## ২. Range-Based \`for\` (আধুনিক C++ সুপারপাওয়ার)

ইনডেক্স ভুল বা off-by-one বাগ এড়াতে কন্টেইনারের সব উপাদান ঘোরার সময় **Range-Based \`for\`** ব্যবহার করো:

\`\`\`cpp
#include <iostream>
#include <vector>
#include <string>

int main() {
    std::vector<std::string> langs{"C++20", "Rust", "Python"};

    // Read-only without copying each string!
    for (const auto& lang : langs) {
        std::cout << lang << '\\n';
    }

    // Modify in-place using reference
    std::vector<int> nums{1, 2, 3, 4};
    for (int& x : nums) {
        x *= 10;
    }
    return 0;
}
\`\`\`

[[tip]]
পড়ার জন্য সবসময় \`const auto&\` ব্যবহার করো — এতে \`std::string\` বা বড় অবজেক্ট অকারণে কপি হয় না। পরিবর্তনের দরকার হলে \`auto&\` ব্যবহার করো।
[[/tip]]

## ৩. \`break\`, \`continue\` ও C++20 Init-Statement

\`\`\`cpp
for (int i{1}; i <= 10; ++i) {
    if (i % 2 == 0) continue; // skip even numbers
    if (i > 7) break;         // stop early
    std::cout << i << ' ';    // 1 3 5 7
}
\`\`\`

C++20-এ range-for লুপের ভেতরেও init-statement লেখা যায়: \`for (int idx{0}; const auto& v : langs)\`।

## ৪. ইন্টারঅ্যাক্টিভ লুপ ট্রেসার (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <label style="font-size:13px;font-weight:600;">Limit N:</label>
    <input id="lpN" type="number" value="9" min="1" max="20" oninput="runLp()" style="width:60px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <label style="font-size:13px;"><input id="lpSkip" type="checkbox" checked onchange="runLp()" /> continue evens</label>
  </div>
  <pre id="lpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runLp() {
    const n = Math.max(1, Math.min(20, Number(document.getElementById('lpN').value) || 1));
    const skip = document.getElementById('lpSkip').checked;
    const out = [];
    for (let i = 1; i <= n; ++i) {
      if (skip && i % 2 === 0) continue;
      out.push(i);
    }
    const sum = out.reduce((a, b) => a + b, 0);
    document.getElementById('lpOut').textContent =
      'visited : [' + out.join(', ') + ']\\n' +
      'count   : ' + out.length + '\\n' +
      'sum     : ' + sum;
  }
  runLp();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Alongside classic \`for\`, \`while\`, and \`do-while\` loops, modern C++ shines with the **range-based \`for\` loop** (\`for (const auto& x : items)\`), eliminating off-by-one indexing bugs.

## 1. Classic \`for\`, \`while\`, and \`do-while\`

\`\`\`cpp
#include <iostream>

int main() {
    for (int i{1}; i <= 5; ++i) {
        std::cout << i << ' ';
    }
    std::cout << '\\n';

    int n{3};
    while (n > 0) {
        std::cout << "Countdown: " << n << '\\n';
        --n;
    }

    int attempt{0};
    do {
        ++attempt;
    } while (attempt < 1);
    std::cout << "Attempts: " << attempt << '\\n';
    return 0;
}
\`\`\`

## 2. Range-Based \`for\` (Modern C++ Workhorse)

Prefer range-based \`for\` whenever you iterate through every element of a container:

\`\`\`cpp
#include <iostream>
#include <vector>
#include <string>

int main() {
    std::vector<std::string> langs{"C++20", "Rust", "Python"};

    // Read-only without copying each string
    for (const auto& lang : langs) {
        std::cout << lang << '\\n';
    }

    // Mutate elements in place via reference
    std::vector<int> nums{1, 2, 3, 4};
    for (int& x : nums) {
        x *= 10;
    }
    return 0;
}
\`\`\`

[[tip]]
Default to \`const auto&\` for read-only iteration so large objects like \`std::string\` are never copied. Drop \`const\` (\`auto&\`) when mutating elements in place.
[[/tip]]

## 3. \`break\`, \`continue\` & C++20 Init-Statements

\`\`\`cpp
for (int i{1}; i <= 10; ++i) {
    if (i % 2 == 0) continue; // skip evens
    if (i > 7) break;         // stop early
    std::cout << i << ' ';    // 1 3 5 7
}
\`\`\`

C++20 also lets you attach an init-statement to range-based loops: \`for (int idx{0}; const auto& v : langs)\`.

## 4. Interactive Loop Tracer (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <label style="font-size:13px;font-weight:600;">Limit N:</label>
    <input id="lpN" type="number" value="9" min="1" max="20" oninput="runLp()" style="width:60px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <label style="font-size:13px;"><input id="lpSkip" type="checkbox" checked onchange="runLp()" /> continue evens</label>
  </div>
  <pre id="lpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runLp() {
    const n = Math.max(1, Math.min(20, Number(document.getElementById('lpN').value) || 1));
    const skip = document.getElementById('lpSkip').checked;
    const out = [];
    for (let i = 1; i <= n; ++i) {
      if (skip && i % 2 === 0) continue;
      out.push(i);
    }
    const sum = out.reduce((a, b) => a + b, 0);
    document.getElementById('lpOut').textContent =
      'visited : [' + out.join(', ') + ']\\n' +
      'count   : ' + out.length + '\\n' +
      'sum     : ' + sum;
  }
  runLp();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় `std::string` ভেক্টর কপি না করে শুধু পড়ার জন্য কোন range-based `for` হেডারটি সবচেয়ে ভালো?',
        questionEn: 'Which range-based `for` header is best for read-only iteration over a `std::vector<std::string>` without copying?',
        explanationBn: '`const auto&` রেফারেন্স হিসেবে পড়ে, তাই কোনো কপি হয় না এবং দুর্ঘটনাবশত পরিবর্তনও রোধ করে।',
        explanationEn: '`const auto&` binds by const reference, preventing both copies and accidental mutation.',
        options: [
          { textBn: 'for (const auto& s : words)', textEn: 'for (const auto& s : words)', isCorrect: true },
          { textBn: 'for (auto s : words)', textEn: 'for (auto s : words)', isCorrect: false },
          { textBn: 'for (int s : words)', textEn: 'for (int s : words)', isCorrect: false },
          { textBn: 'for (const auto s : words)', textEn: 'for (const auto s : words)', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোন লুপ শর্ত মিথ্যা হলেও অন্তত একবার অবশ্যই চলে?',
        questionEn: 'Which loop always executes its body at least once even if the condition starts out false?',
        explanationBn: '`do-while` লুপ বডি আগে চালায় এবং শেষে শর্ত যাচাই করে।',
        explanationEn: 'A `do-while` loop evaluates its condition after the first iteration.',
        options: [
          { textBn: 'do-while', textEn: 'do-while', isCorrect: true },
          { textBn: 'while', textEn: 'while', isCorrect: false },
          { textBn: 'for', textEn: 'for', isCorrect: false },
          { textBn: 'range-based for', textEn: 'range-based for', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'functions-overloading',
    groupKey: 'cpp-basics',
    sortOrder: 8,
    titleBn: 'C++ Functions, Default Args ও Overloading',
    titleEn: 'C++ Functions, Default Arguments & Overloading',
    shortTitleBn: 'Functions ও Overloading',
    shortTitleEn: 'Functions & Overloading',
    contentBn: `C++-এ ফাংশন শুধু কোড পুনরায় ব্যবহারই করে না — **Default Arguments**, **Function Overloading**, **\`constexpr\`** ও **Pass by \`const&\`** ফিচারের মাধ্যমে কোডকে নিরাপদ ও দ্রুত করে।

## ১. ডিফল্ট আর্গুমেন্ট ও \`[[nodiscard]]\`

ডানদিক থেকে ডিফল্ট মান দেওয়া যায়। আর \`[[nodiscard]]\` (C++17+) দিলে রিটার্ন ভ্যালু উপেক্ষা করলে কম্পাইলার সতর্ক করবে:

\`\`\`cpp
#include <iostream>
#include <string>

[[nodiscard]] int addTax(int amount, int ratePercent = 15) {
    return amount + (amount * ratePercent) / 100;
}

int main() {
    std::cout << addTax(1000) << '\\n';      // 1150 (uses default 15%)
    std::cout << addTax(1000, 5) << '\\n';   // 1050
    return 0;
}
\`\`\`

## ২. Function Overloading

একই নামে ভিন্ন **প্যারামিটার টাইপ বা সংখ্যা** দিয়ে একাধিক ফাংশন লেখা যায় — কম্পাইলার কল করার সময় সঠিকটি বেছে নেয়:

\`\`\`cpp
#include <iostream>
#include <string>

int square(int x) { return x * x; }
double square(double x) { return x * x; }

void greet(const std::string& name) {
    std::cout << "Hello, " << name << "!\\n";
}
void greet(const std::string& name, int times) {
    for (int i{0}; i < times; ++i) greet(name);
}

int main() {
    std::cout << square(5) << '\\n';    // calls int overload -> 25
    std::cout << square(2.5) << '\\n';  // calls double overload -> 6.25
    greet("DevSchool", 2);
    return 0;
}
\`\`\`

[[important]]
শুধু রিটার্ন টাইপ আলাদা হলে overload করা **যায় না**! প্যারামিটারের সংখ্যা বা টাইপ অবশ্যই ভিন্ন হতে হবে।
[[/important]]

## ৩. \`constexpr\` ফাংশন ও \`inline\`

কম্পাইল টাইমে হিসাব করা যায় এমন ছোট ফাংশনে \`constexpr\` ব্যবহার করো:

\`\`\`cpp
constexpr int cube(int n) { return n * n * n; }
static_assert(cube(3) == 27);
\`\`\`

## ৪. ইন্টারঅ্যাক্টিভ ওভারলোড রেজোলিউশন ডেমো (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="pickOv('int')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">add(4, 5)</button>
    <button type="button" onclick="pickOv('dbl')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">add(2.5, 1.2)</button>
    <button type="button" onclick="pickOv('str')" style="padding:5px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">add("Hi ", "C++")</button>
    <button type="button" onclick="pickOv('def')" style="padding:5px 9px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">addTax(1000)</button>
  </div>
  <pre id="ovOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const OV = {
    int: 'Resolved: int add(int, int)\\nResult  : 9',
    dbl: 'Resolved: double add(double, double)\\nResult  : 3.7',
    str: 'Resolved: std::string add(const std::string&, const std::string&)\\nResult  : "Hi C++"',
    def: 'Resolved: int addTax(int amount, int ratePercent = 15)\\nResult  : 1150'
  };
  function pickOv(k) { document.getElementById('ovOut').textContent = OV[k]; }
  pickOv('int');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Modern C++ functions go far beyond simple code reuse with **default arguments**, **function overloading**, **\`constexpr\` evaluation**, and **\`[[nodiscard]]\`** safety attributes.

## 1. Default Arguments & \`[[nodiscard]]\`

Default parameter values must appear from right to left. \`[[nodiscard]]\` (C++17+) warns if a caller accidentally ignores a return value:

\`\`\`cpp
#include <iostream>

[[nodiscard]] int addTax(int amount, int ratePercent = 15) {
    return amount + (amount * ratePercent) / 100;
}

int main() {
    std::cout << addTax(1000) << '\\n';      // 1150 (uses default 15%)
    std::cout << addTax(1000, 5) << '\\n';   // 1050
    return 0;
}
\`\`\`

## 2. Function Overloading

Define multiple functions with the same name as long as their **parameter list** differs (type or count):

\`\`\`cpp
#include <iostream>
#include <string>

int square(int x) { return x * x; }
double square(double x) { return x * x; }

void greet(const std::string& name) {
    std::cout << "Hello, " << name << "!\\n";
}
void greet(const std::string& name, int times) {
    for (int i{0}; i < times; ++i) greet(name);
}

int main() {
    std::cout << square(5) << '\\n';    // int overload -> 25
    std::cout << square(2.5) << '\\n';  // double overload -> 6.25
    greet("DevSchool", 2);
    return 0;
}
\`\`\`

[[important]]
Functions **cannot** be overloaded by return type alone — parameter types or counts must differ.
[[/important]]

## 3. \`constexpr\` Functions

Mark pure, lightweight functions \`constexpr\` so they can execute at compile time:

\`\`\`cpp
constexpr int cube(int n) { return n * n * n; }
static_assert(cube(3) == 27);
\`\`\`

## 4. Interactive Overload Resolution Demo (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="pickOv('int')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">add(4, 5)</button>
    <button type="button" onclick="pickOv('dbl')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">add(2.5, 1.2)</button>
    <button type="button" onclick="pickOv('str')" style="padding:5px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">add("Hi ", "C++")</button>
    <button type="button" onclick="pickOv('def')" style="padding:5px 9px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">addTax(1000)</button>
  </div>
  <pre id="ovOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const OV = {
    int: 'Resolved: int add(int, int)\\nResult  : 9',
    dbl: 'Resolved: double add(double, double)\\nResult  : 3.7',
    str: 'Resolved: std::string add(const std::string&, const std::string&)\\nResult  : "Hi C++"',
    def: 'Resolved: int addTax(int amount, int ratePercent = 15)\\nResult  : 1150'
  };
  function pickOv(k) { document.getElementById('ovOut').textContent = OV[k]; }
  pickOv('int');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C++-এ দুটি ফাংশনকে overload করার জন্য কোনটি অবশ্যই ভিন্ন হতে হবে?',
        questionEn: 'What must differ between two overloaded functions in C++?',
        explanationBn: 'ওভারলোডিং শুধু প্যারামিটারের সংখ্যা বা টাইপের ওপর নির্ভর করে — শুধু রিটার্ন টাইপ ভিন্ন হলে হবে না।',
        explanationEn: 'Overloading depends on the parameter list (count or types), never the return type alone.',
        options: [
          { textBn: 'প্যারামিটারের সংখ্যা বা টাইপ', textEn: 'Parameter count or types', isCorrect: true },
          { textBn: 'শুধু রিটার্ন টাইপ', textEn: 'Return type only', isCorrect: false },
          { textBn: 'ফাংশনের নাম', textEn: 'Function name', isCorrect: false },
          { textBn: 'ভ্যারিয়েবলের নাম', textEn: 'Local variable names', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C++17-এর `[[nodiscard]]` অ্যাট্রিবিউটটি কী করে?',
        questionEn: 'What does the C++17 `[[nodiscard]]` attribute do?',
        explanationBn: 'ফাংশনের রিটার্ন ভ্যালু ব্যবহার না করলে কম্পাইলার সতর্কবার্তা (warning) দেখায়।',
        explanationEn: 'It instructs the compiler to warn if a caller ignores the function return value.',
        options: [
          { textBn: 'রিটার্ন ভ্যালু উপেক্ষা করলে ওয়ার্নিং দেয়', textEn: 'Warns if the return value is ignored', isCorrect: true },
          { textBn: 'ফাংশনটিকে ইনলাইন করে', textEn: 'Forces the function to be inlined', isCorrect: false },
          { textBn: 'ভ্যারিয়েবলটিকে const বানায়', textEn: 'Makes local variables const', isCorrect: false },
          { textBn: 'ফাংশনটিকে কম্পাইল থেকে বাদ দেয়', textEn: 'Excludes the function from compilation', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'references-pointers',
    groupKey: 'cpp-basics',
    sortOrder: 9,
    titleBn: 'C++ References (&), const& ও Raw Pointers',
    titleEn: 'C++ References (&), const& & Raw Pointers',
    shortTitleBn: 'References ও Pointers',
    shortTitleEn: 'References & Pointers',
    contentBn: `C++-এ **Reference (\`T&\`)** হলো একটি বিদ্যমান ভ্যারিয়েবলের নিরাপদ ছদ্মনাম (alias) — এটি কখনো null হয় না এবং পুনঃবাইন্ড (rebind) করা যায় না। অন্যদিকে **Pointer (\`T*\`)** একটি মেমোরি অ্যাড্রেস ধরে রাখে এবং \`nullptr\` হতে পারে।

## ১. References ও Pass by \`const&\`

\`\`\`cpp
#include <iostream>
#include <string>

void swapInts(int& a, int& b) {
    int temp{a};
    a = b;
    b = temp;
}

void printLen(const std::string& text) {
    // Zero copy, cannot accidentally modify text!
    std::cout << text << " -> " << text.size() << " chars\\n";
}

int main() {
    int x{10}, y{25};
    swapInts(x, y);
    std::cout << x << ", " << y << '\\n'; // 25, 10

    std::string msg{"Modern C++20"};
    printLen(msg);
    return 0;
}
\`\`\`

## ২. Raw Pointers ও \`nullptr\`

C++-এ \`NULL\` বা \`0\` নয় — সবসময় টাইপ-সেফ **\`nullptr\`** ব্যবহার করো:

\`\`\`cpp
#include <iostream>

int main() {
    int score{95};
    int* ptr{&score}; // stores address of score

    if (ptr != nullptr) {
        *ptr = 100;   // dereference to modify score
    }
    std::cout << score << '\\n'; // 100

    ptr = nullptr;    // safe empty state
    return 0;
}
\`\`\`

## ৩. Reference বনাম Pointer তুলনা

| বৈশিষ্ট্য | Reference (\`T&\`) | Pointer (\`T*\`) |
| --- | --- | --- |
| null হতে পারে? | **না** | হ্যাঁ (\`nullptr\`) |
| অন্য ভ্যারিয়েবলে পুনঃবাইন্ড? | **না** | হ্যাঁ |
| ডিরিফারেন্স সিনট্যাক্স | সরাসরি নাম | \`*ptr\` / \`ptr->\` |
| আধুনিক C++ রুল | **ডিফল্ট পছন্দ** | অপশনাল/নন-ওনিং লিংক |

[[warn]]
আধুনিক C++-এ কাঁচা \`new\` ও \`delete\` এড়িয়ে চলো — মেমোরি ওনারশিপের জন্য গ্রুপ ৩-এ আমরা **\`std::unique_ptr\`** ও **\`std::shared_ptr\`** (RAII) শিখব।
[[/warn]]

## ৪. ইন্টারঅ্যাক্টিভ মেমোরি ও অ্যালিয়াস ভিজ্যুয়ালাইজার (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="memOp('ref')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">ref += 5</button>
    <button type="button" onclick="memOp('ptr')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">*ptr = 100</button>
    <button type="button" onclick="memOp('null')" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">ptr = nullptr</button>
    <button type="button" onclick="memOp('reset')" style="padding:5px 9px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">Reset</button>
  </div>
  <pre id="memOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let score = 40;
  let ptrAlive = true;
  function renderMem() {
    document.getElementById('memOut').textContent =
      'int score   @ 0x7ff1 = ' + score + '\\n' +
      'int& ref    (alias)  = ' + score + ' (always bound to score)\\n' +
      'int* ptr             = ' + (ptrAlive ? '0x7ff1 (*ptr = ' + score + ')' : 'nullptr');
  }
  function memOp(op) {
    if (op === 'ref') score += 5;
    if (op === 'ptr' && ptrAlive) score = 100;
    if (op === 'null') ptrAlive = false;
    if (op === 'reset') { score = 40; ptrAlive = true; }
    renderMem();
  }
  renderMem();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `A C++ **reference (\`T&\`)** is a safe alias for an existing variable — it can never be null and cannot be rebound. A **pointer (\`T*\`)** holds a memory address and may be set to \`nullptr\`.

## 1. References & Pass by \`const&\`

\`\`\`cpp
#include <iostream>
#include <string>

void swapInts(int& a, int& b) {
    int temp{a};
    a = b;
    b = temp;
}

void printLen(const std::string& text) {
    // Zero copy, read-only guarantee
    std::cout << text << " -> " << text.size() << " chars\\n";
}

int main() {
    int x{10}, y{25};
    swapInts(x, y);
    std::cout << x << ", " << y << '\\n'; // 25, 10

    std::string msg{"Modern C++20"};
    printLen(msg);
    return 0;
}
\`\`\`

## 2. Raw Pointers & \`nullptr\`

Always use type-safe **\`nullptr\`** instead of C's \`NULL\` or \`0\`:

\`\`\`cpp
#include <iostream>

int main() {
    int score{95};
    int* ptr{&score};

    if (ptr != nullptr) {
        *ptr = 100; // dereference to update score
    }
    std::cout << score << '\\n'; // 100

    ptr = nullptr;
    return 0;
}
\`\`\`

## 3. Reference vs Pointer

| Feature | Reference (\`T&\`) | Pointer (\`T*\`) |
| --- | --- | --- |
| Can be null? | **No** | Yes (\`nullptr\`) |
| Rebindable? | **No** | Yes |
| Syntax | Direct variable name | \`*ptr\` / \`ptr->\` |
| Modern C++ Rule | **Default choice** | Optional non-owning link |

[[warn]]
Avoid raw \`new\` / \`delete\` for owning memory in modern C++ — we will use **\`std::unique_ptr\`** and **\`std::shared_ptr\`** (RAII) in Group 3.
[[/warn]]

## 4. Interactive Memory & Alias Visualizer (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="memOp('ref')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">ref += 5</button>
    <button type="button" onclick="memOp('ptr')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">*ptr = 100</button>
    <button type="button" onclick="memOp('null')" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">ptr = nullptr</button>
    <button type="button" onclick="memOp('reset')" style="padding:5px 9px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">Reset</button>
  </div>
  <pre id="memOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let score = 40;
  let ptrAlive = true;
  function renderMem() {
    document.getElementById('memOut').textContent =
      'int score   @ 0x7ff1 = ' + score + '\\n' +
      'int& ref    (alias)  = ' + score + ' (always bound to score)\\n' +
      'int* ptr             = ' + (ptrAlive ? '0x7ff1 (*ptr = ' + score + ')' : 'nullptr');
  }
  function memOp(op) {
    if (op === 'ref') score += 5;
    if (op === 'ptr' && ptrAlive) score = 100;
    if (op === 'null') ptrAlive = false;
    if (op === 'reset') { score = 40; ptrAlive = true; }
    renderMem();
  }
  renderMem();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক C++-এ খালি (empty) পয়েন্টার বোঝাতে কোনটি ব্যবহার করা উচিত?',
        questionEn: 'Which keyword should represent an empty pointer in modern C++?',
        explanationBn: '`nullptr` হলো টাইপ-সেফ নাল পয়েন্টার লিটারাল, যা `NULL` বা `0`-এর চেয়ে নিরাপদ।',
        explanationEn: '`nullptr` is a type-safe null pointer literal introduced in C++11.',
        options: [
          { textBn: 'nullptr', textEn: 'nullptr', isCorrect: true },
          { textBn: 'NULL', textEn: 'NULL', isCorrect: false },
          { textBn: 'void', textEn: 'void', isCorrect: false },
          { textBn: 'empty', textEn: 'empty', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'Reference (`int&`) ও Pointer (`int*`)-এর মধ্যে কোন বক্তব্যটি সঠিক?',
        questionEn: 'Which statement accurately compares a reference (`int&`) to a pointer (`int*`)?',
        explanationBn: 'রেফারেন্সকে ডিক্লেয়ার করার সময়ই ইনিশিয়ালাইজ করতে হয় এবং পরে অন্য অবজেক্টে বাইন্ড করা যায় না।',
        explanationEn: 'A reference cannot be null and cannot be rebound after initialization.',
        options: [
          { textBn: 'রেফারেন্স কখনো null বা পুনঃবাইন্ড হতে পারে না', textEn: 'A reference cannot be null or rebound', isCorrect: true },
          { textBn: 'পয়েন্টার কখনো null হতে পারে না', textEn: 'A pointer cannot be null', isCorrect: false },
          { textBn: 'রেফারেন্স সবসময় ডিপ কপি তৈরি করে', textEn: 'A reference always creates a deep copy', isCorrect: false },
          { textBn: 'দুটির মধ্যে কোনো পার্থক্য নেই', textEn: 'They are completely identical', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'classes-objects',
    groupKey: 'cpp-oop',
    sortOrder: 10,
    titleBn: 'C++ Classes, Objects ও Member Functions',
    titleEn: 'C++ Classes, Objects & Member Functions',
    shortTitleBn: 'Classes ও Objects',
    shortTitleEn: 'Classes & Objects',
    contentBn: `স্বাগতম **গ্রুপ ২: Object-Oriented C++**-এ! **Class** হলো একটি ব্লুপ্রিন্ট যেখানে ডেটা (member variables) ও আচরণ (member functions) একসাথে বান্ডেল করা হয়, আর **Object** হলো সেই ব্লুপ্রিন্ট থেকে তৈরি বাস্তব ইন্সট্যান্স।

## ১. ক্লাস তৈরি ও অবজেক্ট ব্যবহার

\`\`\`cpp
#include <iostream>
#include <string>

class Student {
public:
    std::string name{};
    int score{0};

    void printSummary() const {
        std::cout << name << " scored " << score << "/100\\n";
    }

    bool hasPassed() const {
        return score >= 40;
    }
};

int main() {
    Student s1{"Arif", 88};
    s1.printSummary();
    std::cout << std::boolalpha << "Passed? " << s1.hasPassed() << '\\n';
    return 0;
}
\`\`\`

[[note]]
যেসব মেম্বার ফাংশন অবজেক্টের কোনো ডেটা পরিবর্তন করে না, তাদের শেষে **\`const\`** লাগাও (যেমন \`void printSummary() const\`) — এতে \`const Student&\`-এও ফাংশনটি কল করা যাবে।
[[/note]]

## ২. \`class\` বনাম \`struct\`

C++-এ \`struct\` ও \`class\` প্রায় একই — পার্থক্য শুধু **ডিফল্ট অ্যাক্সেসে**:
- **\`struct\`**: মেম্বারগুলো ডিফল্টভাবে \`public\` (সাধারণ প্লেইন ডেটা বান্ডেলের জন্য দারুণ)।
- **\`class\`**: মেম্বারগুলো ডিফল্টভাবে \`private\` (ইনভ্যারিয়েন্ট ও এনক্যাপসুলেশন রক্ষার জন্য)।

## ৩. ইনলাইন বনাম আউট-অফ-লাইন মেম্বার ফাংশন

বড় প্রজেক্টে হেডার ফাইলে (\`.hpp\`) ডিক্লেয়ারেশন আর সোর্স ফাইলে (\`.cpp\`) স্কোপ রেজোলিউশন \`::\` দিয়ে ইমপ্লিমেন্টেশন রাখা হয়:

\`\`\`cpp
class Counter {
    int count{0}; // private by default!
public:
    void increment();
    int value() const { return count; }
};

void Counter::increment() {
    ++count;
}
\`\`\`

## ৪. ইন্টারঅ্যাক্টিভ অবজেক্ট ইন্সপেক্টর (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="stName" value="Arif" oninput="updStu()" style="width:100px;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="chgScore(10)" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">+10 Score</button>
    <button type="button" onclick="chgScore(-10)" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">-10 Score</button>
  </div>
  <pre id="stOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let stuScore = 80;
  function updStu() {
    const nm = document.getElementById('stName').value.trim() || 'Student';
    const passed = stuScore >= 40;
    document.getElementById('stOut').textContent =
      'Student s{"' + nm + '", ' + stuScore + '};\\n' +
      's.printSummary() -> ' + nm + ' scored ' + stuScore + '/100\\n' +
      's.hasPassed()    -> ' + passed;
  }
  function chgScore(d) { stuScore = Math.max(0, Math.min(100, stuScore + d)); updStu(); }
  updStu();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Welcome to **Group 2: Object-Oriented C++**! A **class** bundles data (members) and behavior (methods) into a reusable blueprint, while an **object** is a live instance of that blueprint.

## 1. Defining a Class & Creating Objects

\`\`\`cpp
#include <iostream>
#include <string>

class Student {
public:
    std::string name{};
    int score{0};

    void printSummary() const {
        std::cout << name << " scored " << score << "/100\\n";
    }

    bool hasPassed() const {
        return score >= 40;
    }
};

int main() {
    Student s1{"Arif", 88};
    s1.printSummary();
    std::cout << std::boolalpha << "Passed? " << s1.hasPassed() << '\\n';
    return 0;
}
\`\`\`

[[note]]
Mark read-only member functions with a trailing **\`const\`** (e.g., \`void printSummary() const\`) so they can safely be called on \`const Student&\` objects.
[[/note]]

## 2. \`class\` vs \`struct\`

In C++, \`struct\` and \`class\` differ only in **default access**:
- **\`struct\`**: members default to \`public\` (ideal for plain data aggregates).
- **\`class\`**: members default to \`private\` (ideal for enforcing invariants).

## 3. Out-of-Line Method Definitions (\`::\`)

In larger codebases declarations live in headers (\`.hpp\`) and definitions use \`ClassName::method\` in source files (\`.cpp\`):

\`\`\`cpp
class Counter {
    int count{0}; // private by default
public:
    void increment();
    int value() const { return count; }
};

void Counter::increment() {
    ++count;
}
\`\`\`

## 4. Interactive Object Inspector (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="stName" value="Arif" oninput="updStu()" style="width:100px;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="chgScore(10)" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">+10 Score</button>
    <button type="button" onclick="chgScore(-10)" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">-10 Score</button>
  </div>
  <pre id="stOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let stuScore = 80;
  function updStu() {
    const nm = document.getElementById('stName').value.trim() || 'Student';
    const passed = stuScore >= 40;
    document.getElementById('stOut').textContent =
      'Student s{"' + nm + '", ' + stuScore + '};\\n' +
      's.printSummary() -> ' + nm + ' scored ' + stuScore + '/100\\n' +
      's.hasPassed()    -> ' + passed;
  }
  function chgScore(d) { stuScore = Math.max(0, Math.min(100, stuScore + d)); updStu(); }
  updStu();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C++-এ `class` ও `struct`-এর প্রধান পার্থক্য কী?',
        questionEn: 'What is the only default difference between `class` and `struct` in C++?',
        explanationBn: '`class`-এর মেম্বার ডিফল্টভাবে `private`, আর `struct`-এর মেম্বার ডিফল্টভাবে `public`।',
        explanationEn: 'Members of a `class` default to `private`, whereas members of a `struct` default to `public`.',
        options: [
          { textBn: 'ডিফল্ট অ্যাক্সেস (class: private, struct: public)', textEn: 'Default access (class: private, struct: public)', isCorrect: true },
          { textBn: 'struct-এ ফাংশন লেখা যায় না', textEn: 'A struct cannot contain methods', isCorrect: false },
          { textBn: 'class ইনহেরিট করতে পারে না', textEn: 'A class cannot use inheritance', isCorrect: false },
          { textBn: 'struct সবসময় heap-এ তৈরি হয়', textEn: 'A struct is always heap-allocated', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোনো মেম্বার ফাংশনের শেষে `const` লিখলে কী বোঝায়?',
        questionEn: 'What does a trailing `const` on a member function promise?',
        explanationBn: 'ফাংশনটি অবজেক্টের কোনো ডেটা মেম্বার পরিবর্তন করবে না এবং `const` অবজেক্টেও কল করা যাবে।',
        explanationEn: 'It promises not to modify the object state and allows calls on `const` instances.',
        options: [
          { textBn: 'ফাংশনটি অবজেক্টের state পরিবর্তন করবে না', textEn: 'It will not modify the object state', isCorrect: true },
          { textBn: 'ফাংশনটি শুধু একবার কল করা যাবে', textEn: 'It can only be called once', isCorrect: false },
          { textBn: 'ফাংশনটি static হয়ে যাবে', textEn: 'It becomes a static method', isCorrect: false },
          { textBn: 'রিটার্ন ভ্যালু বাধ্যতামূলকভাবে int হবে', textEn: 'It must return an int', isCorrect: false },
        ],
      },
    ],
  },
]
