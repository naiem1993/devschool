import type { CppChapterDef } from './types'

export const CPP_BATCH_04: CppChapterDef[] = [
  {
    slug: 'rule-of-zero-five',
    groupKey: 'cpp-oop',
    sortOrder: 16,
    titleBn: 'C++ Copy/Move Semantics ও Rule of Zero/Five',
    titleEn: 'C++ Copy/Move Semantics & Rule of Zero/Five',
    shortTitleBn: 'Rule of Zero/Five',
    shortTitleEn: 'Rule of Zero/Five',
    contentBn: `আধুনিক C++-এর সবচেয়ে শক্তিশালী পারফরম্যান্স ফিচার হলো **Move Semantics (\`std::move\`)** — বড় স্ট্রিং বা ভেক্টর কপি না করে মুহূর্তের মধ্যে তার ভেতরের মেমোরি মালিকানা স্থানান্তর করা! আর **Rule of Zero** বলে: নিজের ক্লাসে \`std::string\`, \`std::vector\`, \`std::unique_ptr\` ব্যবহার করলে কাস্টম destructor/copy/move লেখার দরকারই নেই।

## ১. Rule of Zero (ডিফল্ট আধুনিক পছন্দ)

\`\`\`cpp
#include <string>
#include <vector>

struct Document {
    std::string title;
    std::vector<std::string> lines;
    // No custom destructor, copy, or move needed!
    // Compiler generates optimal copy AND move automatically.
};
\`\`\`

## ২. Copy বনাম Move (\`std::move\`)

- **Copy (\`Document b = a;\`)**: \`a\`-এর ডেটা হুবহু নকল হয়; \`a\` ও \`b\` দুটি আলাদা বাফার ধরে রাখে।
- **Move (\`Document c = std::move(a);\`)**: শুধু পয়েন্টার ও সাইজ স্থানান্তর হয় (\`O(1)\`); \`a\` একটি বৈধ কিন্তু খালি (moved-from) অবস্থায় থাকে।

\`\`\`cpp
#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> src{10, 20, 30, 40};
    std::vector<int> dst = std::move(src); // O(1) pointer steal!

    std::cout << "dst size: " << dst.size() << '\\n'; // 4
    std::cout << "src size: " << src.size() << '\\n'; // 0 (valid, empty)
    return 0;
}
\`\`\`

## ৩. Rule of Five (যখন কাঁচা রিসোর্স ম্যানেজ করতেই হয়)

তুমি যদি নিচের যেকোনো **একটি** কাস্টমভাবে লেখো, তবে বাকি ৪টিও (\`= default\`, \`= delete\`, অথবা কাস্টম) স্পষ্টভাবে লিখে দাও:
1. Destructor (\`~T()\`)
2. Copy constructor (\`T(const T&)\`)
3. Copy assignment (\`T& operator=(const T&)\`)
4. Move constructor (\`T(T&&) noexcept\`)
5. Move assignment (\`T& operator=(T&&) noexcept\`)

[[tip]]
Move constructor ও move assignment-এ সবসময় **\`noexcept\`** দাও — এতে \`std::vector\` বড় হওয়ার সময় (reallocate) কপির বদলে দ্রুত move ব্যবহার করতে পারে!
[[/tip]]

## ৪. ইন্টারঅ্যাক্টিভ Copy বনাম Move ভিজ্যুয়ালাইজার (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="cmRun('copy')" style="padding:5px 9px;background:#b45309;color:#fff;border:none;border-radius:5px;cursor:pointer;">Copy (dst = src)</button>
    <button type="button" onclick="cmRun('move')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Move (std::move)</button>
  </div>
  <pre id="cmOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function cmRun(mode) {
    document.getElementById('cmOut').textContent = mode === 'copy'
      ? 'Action : Deep Copy O(n)\\nsrc    : ptr=0x100 size=4 [10,20,30,40]\\ndst    : ptr=0x900 size=4 [10,20,30,40] (new alloc)'
      : 'Action : Move O(1) — zero allocation!\\nsrc    : ptr=nullptr size=0 [] (valid, empty)\\ndst    : ptr=0x100 size=4 [10,20,30,40] (stole buffer)';
  }
  cmRun('move');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `**Move semantics (\`std::move\`)** transfer ownership of internal heap buffers in \`O(1)\` instead of deep-copying. Paired with the **Rule of Zero**, modern C++ classes stay tiny, fast, and leak-free.

## 1. Rule of Zero (Modern Default)

\`\`\`cpp
#include <string>
#include <vector>

struct Document {
    std::string title;
    std::vector<std::string> lines;
    // No custom destructor, copy, or move needed!
    // Compiler generates optimal copy AND move automatically.
};
\`\`\`

## 2. Copy vs Move (\`std::move\`)

- **Copy**: allocates a brand-new buffer and duplicates every element (\`O(n)\`).
- **Move**: steals the existing pointer and size (\`O(1)\`), leaving the source in a valid, empty state.

\`\`\`cpp
#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> src{10, 20, 30, 40};
    std::vector<int> dst = std::move(src);

    std::cout << "dst size: " << dst.size() << '\\n'; // 4
    std::cout << "src size: " << src.size() << '\\n'; // 0
    return 0;
}
\`\`\`

## 3. Rule of Five (Custom Resource Owners Only)

If your class manually manages a raw resource and defines any **one** of these, explicitly define, \`= default\`, or \`= delete\` all five:
1. Destructor (\`~T()\`)
2. Copy constructor (\`T(const T&)\`)
3. Copy assignment (\`T& operator=(const T&)\`)
4. Move constructor (\`T(T&&) noexcept\`)
5. Move assignment (\`T& operator=(T&&) noexcept\`)

[[tip]]
Always mark move constructors and move assignment operators **\`noexcept\`** so \`std::vector\` can safely move instead of copying during reallocation.
[[/tip]]

## 4. Interactive Copy vs Move Visualizer (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="cmRun('copy')" style="padding:5px 9px;background:#b45309;color:#fff;border:none;border-radius:5px;cursor:pointer;">Copy (dst = src)</button>
    <button type="button" onclick="cmRun('move')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Move (std::move)</button>
  </div>
  <pre id="cmOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function cmRun(mode) {
    document.getElementById('cmOut').textContent = mode === 'copy'
      ? 'Action : Deep Copy O(n)\\nsrc    : ptr=0x100 size=4 [10,20,30,40]\\ndst    : ptr=0x900 size=4 [10,20,30,40] (new alloc)'
      : 'Action : Move O(1) — zero allocation!\\nsrc    : ptr=nullptr size=0 [] (valid, empty)\\ndst    : ptr=0x100 size=4 [10,20,30,40] (stole buffer)';
  }
  cmRun('move');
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
        questionBn: 'Move constructor-এ `noexcept` ব্যবহার করা কেন এত গুরুত্বপূর্ণ?',
        questionEn: 'Why is marking a move constructor `noexcept` so important in C++?',
        explanationBn: '`noexcept` থাকলে `std::vector` রিসাইজ হওয়ার সময় নিরাপদে move ব্যবহার করে (নতুবা fallback কপি করে)।',
        explanationEn: 'Without `noexcept`, `std::vector` falls back to copying during reallocation to maintain strong exception safety.',
        options: [
          { textBn: 'std::vector রিসাইজে কপির বদলে move ব্যবহার করতে পারে', textEn: 'Allows std::vector to move instead of copying on resize', isCorrect: true },
          { textBn: 'মেমোরি সাইজ অর্ধেক হয়', textEn: 'Halves object byte size', isCorrect: false },
          { textBn: 'destructors বন্ধ করে দেয়', textEn: 'Skips destructor calls', isCorrect: false },
          { textBn: 'শুধু C-এর সাথে কাজ করে', textEn: 'Required for C linkage', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '**Rule of Zero** আমাদের কী পরামর্শ দেয়?',
        questionEn: 'What does the **Rule of Zero** recommend?',
        explanationBn: 'কাঁচা পয়েন্টারের বদলে STL ও স্মার্ট পয়েন্টার ব্যবহার করো যাতে কাস্টম special member functions না লিখতে হয়।',
        explanationEn: 'Compose classes from RAII types (`std::string`, `std::vector`, `std::unique_ptr`) so you write zero custom special member functions.',
        options: [
          { textBn: 'RAII/STL টাইপ ব্যবহার করে কাস্টম copy/move/dtor না লেখা', textEn: 'Use RAII/STL members and write no custom copy/move/dtor', isCorrect: true },
          { textBn: 'প্রতিটি ক্লাসে ৫টি ফাংশন অবশ্যই হাতে লেখা', textEn: 'Manually implement all 5 special members everywhere', isCorrect: false },
          { textBn: 'কোনো ভ্যারিয়েবল ০ দিয়ে ইনিশিয়ালাইজ না করা', textEn: 'Never initialize members to zero', isCorrect: false },
          { textBn: 'কনস্ট্রাক্টর ব্যবহার বন্ধ করা', textEn: 'Avoid constructors completely', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'exceptions-raii',
    groupKey: 'cpp-oop',
    sortOrder: 17,
    titleBn: 'C++ Exceptions ও RAII Resource Safety',
    titleEn: 'C++ Exceptions & RAII Resource Safety',
    shortTitleBn: 'Exceptions ও RAII',
    shortTitleEn: 'Exceptions & RAII',
    contentBn: `**RAII** (Resource Acquisition Is Initialization)-এর সাথে **Exceptions (\`try / catch / throw\`)** মিলে C++-এ এমন নিরাপদ এরর হ্যান্ডলিং দেয় যেখানে এরর ঘটলেও ফাইল, মিউটেক্স বা মেমোরি কখনো লিক হয় না!

## ১. \`try\`, \`throw\`, \`catch\` (const রেফারেন্সে ধরো!)

\`\`\`cpp
#include <iostream>
#include <stdexcept>

double safeDivide(double a, double b) {
    if (b == 0.0) {
        throw std::invalid_argument("Division by zero is not allowed");
    }
    return a / b;
}

int main() {
    try {
        std::cout << safeDivide(10.0, 0.0) << '\\n';
    } catch (const std::invalid_argument& ex) {
        std::cerr << "Invalid input: " << ex.what() << '\\n';
    } catch (const std::exception& ex) {
        std::cerr << "General error: " << ex.what() << '\\n';
    }
    return 0;
}
\`\`\`

[[important]]
সবসময় **\`catch (const std::exception& ex)\`** ব্যবহার করো — কখনো বাই-ভ্যালু ক্যাচ করবে না (object slicing হয়), এবং কখনো **destructor থেকে exception throw করবে না**!
[[/important]]

## ২. Stack Unwinding ও RAII

যখন কোনো ফাংশন থেকে exception throw হয়, C++ স্বয়ংক্রিয়ভাবে কল-স্ট্যাক গুটিয়ে (stack unwinding) প্রতিটা লোকাল RAII অবজেক্টের **\`~Destructor()\`** চালিয়ে দেয় — তাই ফাইল হ্যান্ডেল, লক (\`std::lock_guard\`) ও স্মার্ট পয়েন্টার নিজেই নিরাপদে পরিষ্কার হয়।

## ৩. ইন্টারঅ্যাক্টিভ \`try / catch\` ডিভাইডার (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;">
    <input id="exA" type="number" value="10" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /> /
    <input id="exB" type="number" value="0" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="runDiv()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">Divide</button>
  </div>
  <pre id="exOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runDiv() {
    const a = Number(document.getElementById('exA').value);
    const b = Number(document.getElementById('exB').value);
    const out = document.getElementById('exOut');
    if (b === 0) {
      out.textContent = 'throw std::invalid_argument("Division by zero")\\n~RAII guard ran cleanly!\\ncaught: Division by zero';
    } else {
      out.textContent = 'Result = ' + (a / b).toFixed(3) + '\\n~RAII guard ran cleanly!';
    }
  }
  runDiv();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Combining **RAII** with **exceptions (\`try / catch / throw\`)** guarantees that even when an error unwinds the call stack, files, mutexes, and memory are automatically released.

## 1. \`try\`, \`throw\`, and Catching by \`const&\`

\`\`\`cpp
#include <iostream>
#include <stdexcept>

double safeDivide(double a, double b) {
    if (b == 0.0) {
        throw std::invalid_argument("Division by zero is not allowed");
    }
    return a / b;
}

int main() {
    try {
        std::cout << safeDivide(10.0, 0.0) << '\\n';
    } catch (const std::invalid_argument& ex) {
        std::cerr << "Invalid input: " << ex.what() << '\\n';
    } catch (const std::exception& ex) {
        std::cerr << "General error: " << ex.what() << '\\n';
    }
    return 0;
}
\`\`\`

[[important]]
Always **catch exceptions by \`const&\`** to prevent object slicing, and **never let a destructor throw** during stack unwinding (it calls \`std::terminate\`).
[[/important]]

## 2. Stack Unwinding & RAII

When an exception is thrown, C++ unwinds the stack and calls destructors on every fully constructed local object — automatically releasing \`std::lock_guard\`, streams, and smart pointers without needing \`finally\` blocks.

## 3. Interactive \`try / catch\` Divider (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;">
    <input id="exA" type="number" value="10" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /> /
    <input id="exB" type="number" value="0" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="runDiv()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">Divide</button>
  </div>
  <pre id="exOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runDiv() {
    const a = Number(document.getElementById('exA').value);
    const b = Number(document.getElementById('exB').value);
    const out = document.getElementById('exOut');
    if (b === 0) {
      out.textContent = 'throw std::invalid_argument("Division by zero")\\n~RAII guard ran cleanly!\\ncaught: Division by zero';
    } else {
      out.textContent = 'Result = ' + (a / b).toFixed(3) + '\\n~RAII guard ran cleanly!';
    }
  }
  runDiv();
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
        questionBn: 'C++-এ exception catch করার সবচেয়ে নিরাপদ উপায় কোনটি?',
        questionEn: 'What is the recommended way to catch standard exceptions in C++?',
        explanationBn: '`const std::exception&` দিয়ে ধরলে object slicing ও অপ্রয়োজনীয় কপি দুটোই এড়ানো যায়।',
        explanationEn: 'Catching by `const&` avoids both object slicing and extra copies.',
        options: [
          { textBn: 'catch (const std::exception& ex)', textEn: 'catch (const std::exception& ex)', isCorrect: true },
          { textBn: 'catch (std::exception ex)', textEn: 'catch (std::exception ex)', isCorrect: false },
          { textBn: 'catch (std::exception* ex)', textEn: 'catch (std::exception* ex)', isCorrect: false },
          { textBn: 'catch (int ex)', textEn: 'catch (int ex)', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'Stack unwinding চলাকালীন কোনো destructor থেকে নতুন exception throw হলে কী ঘটে?',
        questionEn: 'What happens if a destructor throws an uncaught exception during stack unwinding?',
        explanationBn: 'C++ তাৎক্ষণিকভাবে `std::terminate()` কল করে প্রোগ্রাম বন্ধ করে দেয়।',
        explanationEn: 'The C++ runtime calls `std::terminate()`, aborting the program immediately.',
        options: [
          { textBn: 'std::terminate() কল হয়ে প্রোগ্রাম বন্ধ হয়', textEn: 'std::terminate() aborts the program', isCorrect: true },
          { textBn: 'দ্বিতীয় exception উপেক্ষা করা হয়', textEn: 'The second exception is ignored', isCorrect: false },
          { textBn: 'দুটো মিলে একটি নতুন লিস্ট হয়', textEn: 'Both exceptions are merged', isCorrect: false },
          { textBn: 'আগের স্টেট রোলব্যাক হয়', textEn: 'Memory rolls back automatically', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'namespaces-modules',
    groupKey: 'cpp-oop',
    sortOrder: 18,
    titleBn: 'C++ Namespaces, Headers ও C++20 Modules Intro',
    titleEn: 'C++ Namespaces, Headers & C++20 Modules Intro',
    shortTitleBn: 'Namespaces ও Modules',
    shortTitleEn: 'Namespaces & Modules',
    contentBn: `বড় প্রজেক্টে নামের সংঘর্ষ (name collision) ঠেকাতে **Namespaces**, পরিষ্কার হেডার ফাইল (\`#pragma once\`), এবং আধুনিক **C++20 Modules (\`import / export\`)** ব্যবহৃত হয়! এই অধ্যায়ের মাধ্যমে **গ্রুপ ২ (OOP)** শেষ হচ্ছে।

## ১. Nested Namespaces (C++17+) ও Anonymous Namespace

\`\`\`cpp
#include <iostream>

// C++17 compact nested namespace syntax
namespace devschool::math {
    constexpr int add(int a, int b) { return a + b; }
}

// File-local helper (replaces static free functions)
namespace {
    constexpr int secretOffset = 10;
}

int main() {
    namespace dm = devschool::math; // short alias inside function
    std::cout << dm::add(5, secretOffset) << '\\n'; // 15
    return 0;
}
\`\`\`

## ২. হেডার ফাইল (\`.hpp\`) ও \`#pragma once\`

- ডিক্লেয়ারেশন রাখো **\`math_utils.hpp\`**-এ, ইমপ্লিমেন্টেশন **\`math_utils.cpp\`**-এ।
- হেডারের একদম শুরুতে \`#pragma once\` দাও — যাতে একই হেডার দুবার include না হয়।
- **হেডার ফাইলে কখনো \`using namespace std;\` লিখবে না!**

## ৩. C++20 Modules (ভবিষ্যতের দ্রুত কম্পাইলেশন)

C++20-এ হেডারের টেক্সট কপি-পেস্ট বাদ দিয়ে মডিউল ব্যবহার করা যায়:

\`\`\`cpp
// math_mod.cppm
export module math_mod;
export constexpr int square(int x) { return x * x; }

// main.cpp
import math_mod;
import <iostream>; // or import std; in C++23
\`\`\`

[[note]]
সব কম্পাইলার ও বিল্ড টুল (GCC 14+, Clang 18+, MSVC, CMake 3.28+) দ্রুত C++20/C++23 মডিউল সাপোর্ট উন্নত করছে; বর্তমানে বেশিরভাগ প্রোডাকশন কোড এখনো হেডার + \`#pragma once\` ব্যবহার করে।
[[/note]]

## ৪. ইন্টারঅ্যাক্টিভ Namespace বনাম Module এক্সপ্লোরার (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="nsShow('hdr')" style="padding:5px 9px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">Header (.hpp)</button>
    <button type="button" onclick="nsShow('mod')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">C++20 Module</button>
    <button type="button" onclick="nsShow('anon')" style="padding:5px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">Anon Namespace</button>
  </div>
  <pre id="nsOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const NSM = {
    hdr:  '#pragma once\\nnamespace app::utils { int add(int, int); }\\n// Textual copy per .cpp file',
    mod:  'export module app.utils;\\nexport int add(int a, int b) { return a + b; }\\n// Parsed once -> fast builds!',
    anon: 'namespace { void localHelper() {} }\\n// Visible ONLY inside the current .cpp file'
  };
  function nsShow(k) { document.getElementById('nsOut').textContent = NSM[k]; }
  nsShow('hdr');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Large C++ projects avoid name collisions with **namespaces**, **\`#pragma once\` headers**, and modern **C++20 modules (\`import / export\`)**. This chapter wraps up **Group 2 (Object-Oriented C++)**!

## 1. Nested Namespaces (C++17+) & Anonymous Namespaces

\`\`\`cpp
#include <iostream>

namespace devschool::math {
    constexpr int add(int a, int b) { return a + b; }
}

// Internal linkage — private to this .cpp file
namespace {
    constexpr int secretOffset = 10;
}

int main() {
    namespace dm = devschool::math;
    std::cout << dm::add(5, secretOffset) << '\\n'; // 15
    return 0;
}
\`\`\`

## 2. Header Files & \`#pragma once\`

- Keep declarations in \`.hpp\` and definitions in \`.cpp\`.
- Put \`#pragma once\` at the top of every header to prevent duplicate inclusion.
- **Never put \`using namespace std;\` inside a header file!**

## 3. C++20 Modules Intro

Modules replace textual header copy-pasting with fast, isolated binary interfaces:

\`\`\`cpp
// math_mod.cppm
export module math_mod;
export constexpr int square(int x) { return x * x; }

// main.cpp
import math_mod;
\`\`\`

[[note]]
Compiler and CMake module support has matured rapidly in GCC 14+, Clang 18+, and MSVC, though classic headers + \`#pragma once\` remain widespread in existing codebases.
[[/note]]

## 4. Interactive Header vs Module Explorer (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="nsShow('hdr')" style="padding:5px 9px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">Header (.hpp)</button>
    <button type="button" onclick="nsShow('mod')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">C++20 Module</button>
    <button type="button" onclick="nsShow('anon')" style="padding:5px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">Anon Namespace</button>
  </div>
  <pre id="nsOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const NSM = {
    hdr:  '#pragma once\\nnamespace app::utils { int add(int, int); }\\n// Textual copy per .cpp file',
    mod:  'export module app.utils;\\nexport int add(int a, int b) { return a + b; }\\n// Parsed once -> fast builds!',
    anon: 'namespace { void localHelper() {} }\\n// Visible ONLY inside the current .cpp file'
  };
  function nsShow(k) { document.getElementById('nsOut').textContent = NSM[k]; }
  nsShow('hdr');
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
        questionBn: 'কোনো একটি `.cpp` ফাইলের ভেতরেই সীমাবদ্ধ হেল্পার ফাংশন রাখতে আধুনিক C++-এ কোনটি ব্যবহৃত হয়?',
        questionEn: 'What modern C++ construct keeps helper functions private to a single `.cpp` translation unit?',
        explanationBn: 'Anonymous (নামহীন) namespace-এর ভেতরের সব ফাংশন শুধু ওই ফাইলেই দৃশ্যমান থাকে।',
        explanationEn: 'An anonymous `namespace { ... }` gives its declarations internal linkage.',
        options: [
          { textBn: 'Anonymous namespace { ... }', textEn: 'Anonymous namespace { ... }', isCorrect: true },
          { textBn: 'public namespace { ... }', textEn: 'public namespace { ... }', isCorrect: false },
          { textBn: 'using namespace std;', textEn: 'using namespace std;', isCorrect: false },
          { textBn: 'export module local;', textEn: 'export module local;', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'হেডার ফাইলের শুরুতে `#pragma once` ব্যবহারের কাজ কী?',
        questionEn: 'What does `#pragma once` at the top of a header file prevent?',
        explanationBn: 'একই translation unit-এ হেডার ফাইলটি একাধিকবার include হওয়া রোধ করে।',
        explanationEn: 'It ensures the header is included at most once per translation unit, preventing redefinition errors.',
        options: [
          { textBn: 'একই হেডার একাধিকবার include হওয়া রোধ করে', textEn: 'Prevents duplicate header inclusion', isCorrect: true },
          { textBn: 'প্রোগ্রামকে একবার রান করে বন্ধ করে', textEn: 'Runs main() only once', isCorrect: false },
          { textBn: 'সব ভ্যারিয়েবল const করে দেয়', textEn: 'Makes all globals const', isCorrect: false },
          { textBn: 'রানটাইম মেমোরি কমায়', textEn: 'Reduces runtime memory usage', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'templates-basics',
    groupKey: 'cpp-stl',
    sortOrder: 19,
    titleBn: 'C++ Function ও Class Templates',
    titleEn: 'C++ Function & Class Templates',
    shortTitleBn: 'Templates Basics',
    shortTitleEn: 'Templates Basics',
    contentBn: `স্বাগতম **গ্রুপ ৩: Templates, STL & Modern C++**-এ! **Templates**-এর মাধ্যমে তুমি একবারে জেনেরিক ফাংশন বা ক্লাস লিখবে — কম্পাইলার প্রতিটি টাইপের (\`int\`, \`double\`, \`std::string\`) জন্য শূন্য রানটাইম ওভারহেডে দ্রুত মেশিন কোড তৈরি করে দেবে।

## ১. Function Template

\`\`\`cpp
#include <iostream>
#include <string>

template <typename T>
T maxOf(const T& a, const T& b) {
    return (a > b) ? a : b;
}

int main() {
    std::cout << maxOf(12, 7) << '\\n';                    // T = int
    std::cout << maxOf(3.14, 2.71) << '\\n';               // T = double
    std::cout << maxOf<std::string>("go", "cpp") << '\\n'; // explicit T
    return 0;
}
\`\`\`

## ২. Class Template (\`Box<T>\`)

\`\`\`cpp
template <typename T>
class Box {
    T value_;
public:
    explicit Box(T value) : value_{std::move(value)} {}
    const T& get() const { return value_; }
};

Box b1{42};          // C++17 CTAD deduces Box<int>!
Box b2{std::string{"DevSchool"}}; // Box<std::string>
\`\`\`

[[tip]]
C++20-এ সংক্ষিপ্ত টেমপ্লেট সিনট্যাক্স ব্যবহার করা যায়: **\`auto maxOf(const auto& a, const auto& b)\`** (abbreviated function template)!
[[/tip]]

## ৩. ইন্টারঅ্যাক্টিভ টেমপ্লেট ইনস্ট্যানশিয়েশন ভিউয়ার (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="tplRun('int')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">maxOf(12, 7)</button>
    <button type="button" onclick="tplRun('dbl')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">maxOf(3.14, 2.71)</button>
    <button type="button" onclick="tplRun('str')" style="padding:5px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">maxOf("go", "cpp")</button>
  </div>
  <pre id="tplOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const TPM = {
    int: 'Compiler generates: int maxOf<int>(const int&, const int&)\\nResult: 12',
    dbl: 'Compiler generates: double maxOf<double>(const double&, const double&)\\nResult: 3.14',
    str: 'Compiler generates: std::string maxOf<std::string>(...)\\nResult: "go" (lexicographical)'
  };
  function tplRun(k) { document.getElementById('tplOut').textContent = TPM[k]; }
  tplRun('int');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Welcome to **Group 3: Templates, STL & Modern C++**! **Templates** enable zero-overhead generic programming — write an algorithm or container once and let the compiler stamp out specialized machine code for every type used.

## 1. Function Templates

\`\`\`cpp
#include <iostream>
#include <string>

template <typename T>
T maxOf(const T& a, const T& b) {
    return (a > b) ? a : b;
}

int main() {
    std::cout << maxOf(12, 7) << '\\n';                    // T = int
    std::cout << maxOf(3.14, 2.71) << '\\n';               // T = double
    std::cout << maxOf<std::string>("go", "cpp") << '\\n'; // explicit T
    return 0;
}
\`\`\`

## 2. Class Templates & C++17 CTAD

\`\`\`cpp
template <typename T>
class Box {
    T value_;
public:
    explicit Box(T value) : value_{std::move(value)} {}
    const T& get() const { return value_; }
};

Box b1{42}; // CTAD deduces Box<int>
Box b2{std::string{"DevSchool"}}; // Box<std::string>
\`\`\`

[[tip]]
C++20 also allows abbreviated function templates with \`auto\`: **\`auto maxOf(const auto& a, const auto& b)\`**.
[[/tip]]

## 3. Interactive Template Instantiation Viewer (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="tplRun('int')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">maxOf(12, 7)</button>
    <button type="button" onclick="tplRun('dbl')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">maxOf(3.14, 2.71)</button>
    <button type="button" onclick="tplRun('str')" style="padding:5px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">maxOf("go", "cpp")</button>
  </div>
  <pre id="tplOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const TPM = {
    int: 'Compiler generates: int maxOf<int>(const int&, const int&)\\nResult: 12',
    dbl: 'Compiler generates: double maxOf<double>(const double&, const double&)\\nResult: 3.14',
    str: 'Compiler generates: std::string maxOf<std::string>(...)\\nResult: "go" (lexicographical)'
  };
  function tplRun(k) { document.getElementById('tplOut').textContent = TPM[k]; }
  tplRun('int');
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
        questionBn: 'C++ templates কখন টাইপ-নির্দিষ্ট কোড তৈরি (instantiate) করে?',
        questionEn: 'When does C++ instantiate type-specific code for templates?',
        explanationBn: 'কম্পাইল টাইমে — তাই কোনো রানটাইম ওভারহেড থাকে না।',
        explanationEn: 'Templates are instantiated at compile time with zero runtime dispatch overhead.',
        options: [
          { textBn: 'কম্পাইল টাইমে', textEn: 'At compile time', isCorrect: true },
          { textBn: 'রানটাইমে', textEn: 'At runtime', isCorrect: false },
          { textBn: 'শুধু debug মোডে', textEn: 'Only in debug mode', isCorrect: false },
          { textBn: 'garbage collector চলাকালীন', textEn: 'During garbage collection', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C++17-এ `Box b{42};` লিখে টাইপ না বলেই `Box<int>` ডিরাইভ করার ফিচারটিকে কী বলে?',
        questionEn: 'What C++17 feature lets `Box b{42};` deduce `Box<int>` automatically?',
        explanationBn: 'CTAD (Class Template Argument Deduction)।',
        explanationEn: 'Class Template Argument Deduction (CTAD).',
        options: [
          { textBn: 'CTAD (Class Template Argument Deduction)', textEn: 'CTAD (Class Template Argument Deduction)', isCorrect: true },
          { textBn: 'RTTI', textEn: 'RTTI', isCorrect: false },
          { textBn: 'RAII', textEn: 'RAII', isCorrect: false },
          { textBn: 'VTable', textEn: 'VTable', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'std-vector-array',
    groupKey: 'cpp-stl',
    sortOrder: 20,
    titleBn: 'C++ std::vector, std::array ও std::span',
    titleEn: 'C++ std::vector, std::array & std::span',
    shortTitleBn: 'std::vector ও array',
    shortTitleEn: 'std::vector & array',
    contentBn: `আধুনিক C++-এ কাঁচা C অ্যারে (\`int arr[10]\`) বা \`malloc\`-এর বদলে তিনটি সোনালি কন্টেইনার ব্যবহার করো: **\`std::array\`** (ফিক্সড সাইজ), **\`std::vector\`** (ডাইনামিক সাইজ), এবং **\`std::span\`** (C++20 জিরো-কপি ভিউ)!

## ১. \`std::vector<T>\` (সর্বাধিক ব্যবহৃত কন্টেইনার)

\`\`\`cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores{85, 92};
    scores.reserve(10);      // pre-allocate to avoid repeated reallocs
    scores.push_back(78);
    scores.emplace_back(96); // construct in-place

    std::cout << "size=" << scores.size()
              << ", cap=" << scores.capacity()
              << ", safe[1]=" << scores.at(1) << '\\n';
    return 0;
}
\`\`\`

## ২. \`std::array<T, N>\` ও C++20 \`std::span<const T>\`

\`\`\`cpp
#include <array>
#include <iostream>
#include <span>
#include <vector>

int sumAll(std::span<const int> view) {
    int total{0};
    for (int x : view) total += x;
    return total;
}

int main() {
    std::array<int, 3> fixed{1, 2, 3};
    std::vector<int> dynamic{4, 5, 6, 7};
    std::cout << sumAll(fixed) << ' ' << sumAll(dynamic) << '\\n'; // 6 22
    return 0;
}
\`\`\`

[[tip]]
ফাংশন প্যারামিটারে যদি শুধু একটি contiguous সিকোয়েন্স পড়তে হয় (array, vector বা C-array যেটাই আসুক), তাহলে **\`std::span<const T>\`** (C++20) ব্যবহার করো — শূন্য কপি ও সর্বোচ্চ ফ্লেক্সিবিলিটি!
[[/tip]]

## ৩. ইন্টারঅ্যাক্টিভ \`std::vector\` Size বনাম Capacity ডেমো (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="vecPush()" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">push_back()</button>
    <button type="button" onclick="vecPop()" style="padding:5px 9px;background:#b45309;color:#fff;border:none;border-radius:5px;cursor:pointer;">pop_back()</button>
    <button type="button" onclick="vecRst()" style="padding:5px 9px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">Reset</button>
  </div>
  <pre id="vaOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let va = [10, 20], vCap = 2, vNext = 30;
  function vaDraw(note) {
    document.getElementById('vaOut').textContent =
      'elements : [' + va.join(', ') + ']\\n' +
      'size()   : ' + va.length + ' | capacity() : ' + vCap + '\\n' +
      'note     : ' + note;
  }
  function vecPush() {
    let note = 'Appended in O(1)';
    if (va.length === vCap) { vCap = vCap === 0 ? 1 : vCap * 2; note = 'Reallocated! capacity doubled -> ' + vCap; }
    va.push(vNext); vNext += 10;
    vaDraw(note);
  }
  function vecPop() {
    if (va.length === 0) return vaDraw('Already empty');
    va.pop();
    vaDraw('Popped (capacity unchanged)');
  }
  function vecRst() { va = [10, 20]; vCap = 2; vNext = 30; vaDraw('Reset'); }
  vaDraw('Ready');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `In modern C++ replace raw C arrays and manual \`malloc\` buffers with the trio: **\`std::array\`** (fixed size), **\`std::vector\`** (dynamic), and **\`std::span\`** (C++20 non-owning view).

## 1. \`std::vector<T>\`

\`\`\`cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores{85, 92};
    scores.reserve(10);      // avoid repeated reallocations
    scores.push_back(78);
    scores.emplace_back(96); // construct in-place

    std::cout << "size=" << scores.size()
              << ", cap=" << scores.capacity()
              << ", safe[1]=" << scores.at(1) << '\\n';
    return 0;
}
\`\`\`

## 2. \`std::array<T, N>\` & C++20 \`std::span<const T>\`

\`\`\`cpp
#include <array>
#include <iostream>
#include <span>
#include <vector>

int sumAll(std::span<const int> view) {
    int total{0};
    for (int x : view) total += x;
    return total;
}

int main() {
    std::array<int, 3> fixed{1, 2, 3};
    std::vector<int> dynamic{4, 5, 6, 7};
    std::cout << sumAll(fixed) << ' ' << sumAll(dynamic) << '\\n'; // 6 22
    return 0;
}
\`\`\`

[[tip]]
Accept **\`std::span<const T>\`** in functions that only read a contiguous sequence — it works seamlessly with \`std::vector\`, \`std::array\`, and C arrays with zero copying.
[[/tip]]

## 3. Interactive \`std::vector\` Size vs Capacity Demo (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="vecPush()" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">push_back()</button>
    <button type="button" onclick="vecPop()" style="padding:5px 9px;background:#b45309;color:#fff;border:none;border-radius:5px;cursor:pointer;">pop_back()</button>
    <button type="button" onclick="vecRst()" style="padding:5px 9px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">Reset</button>
  </div>
  <pre id="vaOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let va = [10, 20], vCap = 2, vNext = 30;
  function vaDraw(note) {
    document.getElementById('vaOut').textContent =
      'elements : [' + va.join(', ') + ']\\n' +
      'size()   : ' + va.length + ' | capacity() : ' + vCap + '\\n' +
      'note     : ' + note;
  }
  function vecPush() {
    let note = 'Appended in O(1)';
    if (va.length === vCap) { vCap = vCap === 0 ? 1 : vCap * 2; note = 'Reallocated! capacity doubled -> ' + vCap; }
    va.push(vNext); vNext += 10;
    vaDraw(note);
  }
  function vecPop() {
    if (va.length === 0) return vaDraw('Already empty');
    va.pop();
    vaDraw('Popped (capacity unchanged)');
  }
  function vecRst() { va = [10, 20]; vCap = 2; vNext = 30; vaDraw('Reset'); }
  vaDraw('Ready');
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
        questionBn: 'C++20-এ যেকোনো contiguous সিকোয়েন্স (vector/array/C-array) কপি না করে পড়তে ফাংশন প্যারামিটারে কোন টাইপটি সেরা?',
        questionEn: 'Which C++20 view type accepts a `std::vector`, `std::array`, or C array read-only with zero copying?',
        explanationBn: '`std::span<const T>` হলো একটি লাইটওয়েট পয়েন্টার+সাইজ ভিউ যা কোনো মেমোরি মালিকানা নেয় না।',
        explanationEn: '`std::span<const T>` is a lightweight non-owning (pointer, size) view.',
        options: [
          { textBn: 'std::span<const T>', textEn: 'std::span<const T>', isCorrect: true },
          { textBn: 'std::vector<T>', textEn: 'std::vector<T>', isCorrect: false },
          { textBn: 'std::list<T>', textEn: 'std::list<T>', isCorrect: false },
          { textBn: 'std::queue<T>', textEn: 'std::queue<T>', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ভেক্টরে বাউন্ড-চেকসহ (bounds-checked) নিরাপদভাবে কোনো ইনডেক্স পড়তে কোনটি ব্যবহার করবে?',
        questionEn: 'Which `std::vector` member function performs bounds checking and throws `std::out_of_range` on invalid indices?',
        explanationBn: '`v.at(i)` বাউন্ড চেক করে এবং অবৈধ ইনডেক্সে exception throw করে।',
        explanationEn: '`at(i)` checks bounds and throws `std::out_of_range` when `i >= size()`.',
        options: [
          { textBn: 'v.at(i)', textEn: 'v.at(i)', isCorrect: true },
          { textBn: 'v[i]', textEn: 'v[i]', isCorrect: false },
          { textBn: 'v.front(i)', textEn: 'v.front(i)', isCorrect: false },
          { textBn: 'v.get(i)', textEn: 'v.get(i)', isCorrect: false },
        ],
      },
    ],
  },
]
