import type { CppChapterDef } from './types'

export const CPP_BATCH_06: CppChapterDef[] = [
  {
    slug: 'string-view-optional',
    groupKey: 'cpp-stl',
    sortOrder: 26,
    titleBn: 'C++ std::string_view, std::optional ও std::variant',
    titleEn: 'C++ std::string_view, std::optional & std::variant',
    shortTitleBn: 'string_view ও optional',
    shortTitleEn: 'string_view & optional',
    contentBn: `C++17-এ যুক্ত হওয়া তিনটি অসাধারণ ভোকাবুলারি টাইপ তোমার কোড থেকে অপ্রয়োজনীয় স্ট্রিং কপি, ম্যাজিক \`-1\` রিটার্ন ভ্যালু আর বিপজ্জনক \`union\` চিরতরে দূর করে: **\`std::string_view\`**, **\`std::optional\`**, ও **\`std::variant\`**!

## ১. \`std::string_view\` (জিরো-কপি রিড-অনলি স্ট্রিং)

\`\`\`cpp
#include <iostream>
#include <string_view>

void greet(std::string_view name) { // no heap allocation for literals!
    std::cout << "Hello, " << name << '\\n';
}

int main() {
    greet("DevSchool"); // zero copy!
    return 0;
}
\`\`\`

## ২. \`std::optional<T>\` (থাকতে পারে অথবা \`std::nullopt\`)

\`\`\`cpp
#include <iostream>
#include <optional>
#include <string>

std::optional<int> parseAge(int raw) {
    if (raw < 0 || raw > 130) return std::nullopt;
    return raw;
}

int main() {
    auto age = parseAge(24);
    std::cout << age.value_or(0) << '\\n'; // 24
    return 0;
}
\`\`\`

## ৩. \`std::variant<Ts...>\` (টাইপ-সেফ Union)

\`\`\`cpp
#include <iostream>
#include <string>
#include <variant>

using Value = std::variant<int, double, std::string>;

int main() {
    Value v = std::string{"C++20"};
    std::visit([](const auto& x) { std::cout << x << '\\n'; }, v);
    return 0;
}
\`\`\`

[[warn]]
কখনো অস্থায়ী (temporary) \`std::string\`-কে নির্দেশ করে \`std::string_view\` রিটার্ন করবে না — স্ট্রিং ধ্বংস হলে সেটি **dangling view** হয়ে যাবে!
[[/warn]]

## ৪. ইন্টারঅ্যাক্টিভ \`optional\` ও \`variant\` সিমুলেটর (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="optIn" type="number" value="24" oninput="runOpt()" style="width:75px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="setVar('int')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">variant&lt;int&gt;</button>
    <button type="button" onclick="setVar('str')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">variant&lt;string&gt;</button>
  </div>
  <pre id="optOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let curVar = 'int(42)';
  function runOpt() {
    const n = Number(document.getElementById('optIn').value);
    const valid = !Number.isNaN(n) && n >= 0 && n <= 130;
    document.getElementById('optOut').textContent =
      'parseAge(' + n + ')     -> ' + (valid ? 'optional{' + n + '}' : 'std::nullopt') + '\\n' +
      'value_or(0)        -> ' + (valid ? n : 0) + '\\n' +
      'std::visit(variant)-> ' + curVar;
  }
  function setVar(k) { curVar = k === 'int' ? 'int(42)' : 'std::string("C++20")'; runOpt(); }
  runOpt();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `C++17 introduced three vocabulary types that eliminate wasted string copies, magic \`-1\` sentinel values, and unsafe C unions: **\`std::string_view\`**, **\`std::optional\`**, and **\`std::variant\`**.

## 1. \`std::string_view\` (Zero-Copy Read-Only View)

\`\`\`cpp
#include <iostream>
#include <string_view>

void greet(std::string_view name) { // avoids heap alloc for literals
    std::cout << "Hello, " << name << '\\n';
}

int main() {
    greet("DevSchool");
    return 0;
}
\`\`\`

## 2. \`std::optional<T>\` (Value or \`std::nullopt\`)

\`\`\`cpp
#include <iostream>
#include <optional>

std::optional<int> parseAge(int raw) {
    if (raw < 0 || raw > 130) return std::nullopt;
    return raw;
}

int main() {
    auto age = parseAge(24);
    std::cout << age.value_or(0) << '\\n'; // 24
    return 0;
}
\`\`\`

## 3. \`std::variant<Ts...>\` (Type-Safe Discriminated Union)

\`\`\`cpp
#include <iostream>
#include <string>
#include <variant>

using Value = std::variant<int, double, std::string>;

int main() {
    Value v = std::string{"C++20"};
    std::visit([](const auto& x) { std::cout << x << '\\n'; }, v);
    return 0;
}
\`\`\`

[[warn]]
Never return a \`std::string_view\` pointing to a local or temporary \`std::string\` — it becomes a dangling view as soon as the string is destroyed.
[[/warn]]

## 4. Interactive \`optional\` & \`variant\` Simulator (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="optIn" type="number" value="24" oninput="runOpt()" style="width:75px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="setVar('int')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">variant&lt;int&gt;</button>
    <button type="button" onclick="setVar('str')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">variant&lt;string&gt;</button>
  </div>
  <pre id="optOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let curVar = 'int(42)';
  function runOpt() {
    const n = Number(document.getElementById('optIn').value);
    const valid = !Number.isNaN(n) && n >= 0 && n <= 130;
    document.getElementById('optOut').textContent =
      'parseAge(' + n + ')     -> ' + (valid ? 'optional{' + n + '}' : 'std::nullopt') + '\\n' +
      'value_or(0)        -> ' + (valid ? n : 0) + '\\n' +
      'std::visit(variant)-> ' + curVar;
  }
  function setVar(k) { curVar = k === 'int' ? 'int(42)' : 'std::string("C++20")'; runOpt(); }
  runOpt();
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
        questionBn: 'একটি খালি `std::optional<int>`-এ মান না থাকলে ডিফল্ট `0` রিটার্ন করতে কোন মেথডটি সবচেয়ে পরিষ্কার?',
        questionEn: 'Which `std::optional` method returns the contained value or a fallback if empty?',
        explanationBn: '`opt.value_or(0)` খালি থাকলে `0` দেয়, আর মান থাকলে ওই মানটিই রিটার্ন করে।',
        explanationEn: '`value_or(fallback)` returns the stored value when present, or the fallback otherwise.',
        options: [
          { textBn: 'opt.value_or(0)', textEn: 'opt.value_or(0)', isCorrect: true },
          { textBn: 'opt.default(0)', textEn: 'opt.default(0)', isCorrect: false },
          { textBn: 'opt.orElse(0)', textEn: 'opt.orElse(0)', isCorrect: false },
          { textBn: 'opt.get(0)', textEn: 'opt.get(0)', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ফাংশন প্যারামিটারে `const std::string&`-এর বদলে `std::string_view` ব্যবহার করলে মূল সুবিধা কী?',
        questionEn: 'What is a key advantage of `std::string_view` over `const std::string&` for read-only string parameters?',
        explanationBn: 'স্ট্রিং লিটারাল (`"hello"`) বা সাবস্ট্রিং পাঠালেও কোনো heap allocation/copy তৈরি হয় না।',
        explanationEn: 'Passing string literals or slices avoids constructing a temporary `std::string` on the heap.',
        options: [
          { textBn: 'লিটারাল বা স্লাইসে শূন্য কপি ও কোনো heap alloc হয় না', textEn: 'Zero copy/heap allocation for literals and slices', isCorrect: true },
          { textBn: 'ভেতরের টেক্সট পরিবর্তন করা যায়', textEn: 'Allows mutating the text in place', isCorrect: false },
          { textBn: 'এটি নিজেই মেমোরি মালিকানা রাখে', textEn: 'It owns the underlying buffer', isCorrect: false },
          { textBn: 'শুধু C99-এ কাজ করে', textEn: 'Works only in C99', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'file-streams',
    groupKey: 'cpp-stl',
    sortOrder: 27,
    titleBn: 'C++ File Streams (ifstream, ofstream, stringstream)',
    titleEn: 'C++ File Streams (ifstream, ofstream, stringstream)',
    shortTitleBn: 'File Streams (I/O)',
    shortTitleEn: 'File Streams (I/O)',
    contentBn: `C++-এ ফাইল পড়া-লেখার জন্য \`<fstream>\`-এ আছে **\`std::ofstream\`** (লেখা) ও **\`std::ifstream\`** (পড়া), আর ইন-মেমোরি টেক্সট পার্সিংয়ের জন্য \`<sstream>\`-এ **\`std::istringstream\`**! RAII-এর কারণে স্কোপ শেষে ফাইল **নিজেই ক্লোজ** হয়ে যায়। এই অধ্যায়েই **গ্রুপ ৩ (STL)** শেষ হচ্ছে!

## ১. লেখা ও পড়া (\`ofstream\` / \`ifstream\`)

\`\`\`cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    // Write to file (RAII closes automatically)
    if (std::ofstream out{"notes.txt"}) {
        out << "C++20 File I/O\\n";
        out << "RAII closes streams safely!\\n";
    }

    // Read line by line
    if (std::ifstream in{"notes.txt"}) {
        std::string line;
        while (std::getline(in, line)) {
            std::cout << "> " << line << '\\n';
        }
    }
    return 0;
}
\`\`\`

## ২. \`std::istringstream\` দিয়ে CSV/টোকেন পার্সিং

\`\`\`cpp
#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::string row{"Arif,92,Dhaka"};
    std::istringstream iss{row};
    std::string name, scoreStr, city;

    std::getline(iss, name, ',');
    std::getline(iss, scoreStr, ',');
    std::getline(iss, city, ',');

    std::cout << name << " -> " << scoreStr << " (" << city << ")\\n";
    return 0;
}
\`\`\`

[[tip]]
আগের ফাইলের শেষে নতুন লাইন যোগ (append) করতে চাইলে \`std::ofstream out{"log.txt", std::ios::app};\` ফ্ল্যাগটি ব্যবহার করো।
[[/tip]]

## ৩. ইন্টারঅ্যাক্টিভ CSV \`istringstream\` পার্সার (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="csvIn" value="Arif,92,Dhaka" oninput="runCsv()" style="width:100%;box-sizing:border-box;padding:5px 7px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;margin-bottom:8px;" />
  <pre id="csvOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runCsv() {
    const parts = document.getElementById('csvIn').value.split(',');
    const name = (parts[0] || '').trim();
    const score = (parts[1] || '').trim();
    const city = (parts[2] || '').trim();
    document.getElementById('csvOut').textContent =
      'std::getline(iss, field, \',\'):\\n' +
      '  name  = "' + name + '"\\n' +
      '  score = "' + score + '"\\n' +
      '  city  = "' + city + '"';
  }
  runCsv();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Modern C++ handles files via \`<fstream>\` (**\`std::ofstream\`** for writing, **\`std::ifstream\`** for reading) and parses in-memory text with \`<sstream>\` (**\`std::istringstream\`**). RAII closes every stream automatically on scope exit — finishing **Group 3 (STL)**!

## 1. Writing & Reading Files

\`\`\`cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    if (std::ofstream out{"notes.txt"}) {
        out << "C++20 File I/O\\n";
        out << "RAII closes streams safely!\\n";
    }

    if (std::ifstream in{"notes.txt"}) {
        std::string line;
        while (std::getline(in, line)) {
            std::cout << "> " << line << '\\n';
        }
    }
    return 0;
}
\`\`\`

## 2. Parsing Delimited Text with \`std::istringstream\`

\`\`\`cpp
#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::string row{"Arif,92,Dhaka"};
    std::istringstream iss{row};
    std::string name, scoreStr, city;

    std::getline(iss, name, ',');
    std::getline(iss, scoreStr, ',');
    std::getline(iss, city, ',');

    std::cout << name << " -> " << scoreStr << " (" << city << ")\\n";
    return 0;
}
\`\`\`

[[tip]]
To append instead of overwriting an existing file, open it with \`std::ios::app\`.
[[/tip]]

## 3. Interactive CSV \`istringstream\` Parser (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="csvIn" value="Arif,92,Dhaka" oninput="runCsv()" style="width:100%;box-sizing:border-box;padding:5px 7px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;margin-bottom:8px;" />
  <pre id="csvOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runCsv() {
    const parts = document.getElementById('csvIn').value.split(',');
    const name = (parts[0] || '').trim();
    const score = (parts[1] || '').trim();
    const city = (parts[2] || '').trim();
    document.getElementById('csvOut').textContent =
      'std::getline(iss, field, \',\'):\\n' +
      '  name  = "' + name + '"\\n' +
      '  score = "' + score + '"\\n' +
      '  city  = "' + city + '"';
  }
  runCsv();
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
        questionBn: 'ফাইলের আগের কনটেন্ট না মুছে শেষে নতুন লাইন যোগ (append) করতে কোন মোড ফ্ল্যাগটি ব্যবহার করা হয়?',
        questionEn: 'Which open-mode flag appends new output to the end of an existing file without truncating it?',
        explanationBn: '`std::ios::app` ফাইলের শেষে নতুন ডেটা যোগ করে।',
        explanationEn: '`std::ios::app` seeks to the end before every write, preserving existing contents.',
        options: [
          { textBn: 'std::ios::app', textEn: 'std::ios::app', isCorrect: true },
          { textBn: 'std::ios::trunc', textEn: 'std::ios::trunc', isCorrect: false },
          { textBn: 'std::ios::in', textEn: 'std::ios::in', isCorrect: false },
          { textBn: 'std::ios::binary', textEn: 'std::ios::binary', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'মেমোরির একটি `std::string`-কে কমা দিয়ে ভাগ করে পড়তে কোন ক্লাসটি সবচেয়ে সুবিধাজনক?',
        questionEn: 'Which stream class lets you parse delimited tokens out of an in-memory `std::string`?',
        explanationBn: '`<sstream>` হেডারের `std::istringstream` দিয়ে `std::getline(iss, token, \',\')` সহজেই কাজ করে।',
        explanationEn: '`std::istringstream` from `<sstream>` supports `>>` and `std::getline` over strings.',
        options: [
          { textBn: 'std::istringstream', textEn: 'std::istringstream', isCorrect: true },
          { textBn: 'std::ofstream', textEn: 'std::ofstream', isCorrect: false },
          { textBn: 'std::string_view', textEn: 'std::string_view', isCorrect: false },
          { textBn: 'std::cerr', textEn: 'std::cerr', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'ranges-concepts',
    groupKey: 'cpp-pro',
    sortOrder: 28,
    titleBn: 'C++20 Ranges, Views ও Concepts',
    titleEn: 'C++20 Ranges, Views & Concepts',
    shortTitleBn: 'Ranges ও Concepts',
    shortTitleEn: 'Ranges & Concepts',
    contentBn: `স্বাগতম **গ্রুপ ৪: C++20, Concurrency & Competitive Programming**-এ! **C++20 Ranges (\`|\`)** দিয়ে Python-এর মতো পরিষ্কার lazy পাইপলাইন লেখা যায়, আর **Concepts** টেমপ্লেট এররকে মানুষ-পাঠযোগ্য করে তোলে!

## ১. Lazy Pipelines with \`std::views\`

\`\`\`cpp
#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> nums{1, 2, 3, 4, 5, 6, 7, 8};

    // Lazy pipeline: NO intermediate vectors allocated!
    auto pipeline = nums
        | std::views::filter([](int x) { return x % 2 == 0; })
        | std::views::transform([](int x) { return x * x; })
        | std::views::take(3);

    for (int v : pipeline) {
        std::cout << v << ' '; // 4 16 36
    }
    return 0;
}
\`\`\`

## ২. C++20 Concepts (\`<concepts>\`)

\`\`\`cpp
#include <concepts>
#include <iostream>

template <std::integral T>
T gcdSimple(T a, T b) {
    while (b != 0) { T t = a % b; a = b; b = t; }
    return a;
}
\`\`\`

[[tip]]
\`std::views\` সম্পূর্ণ **lazy** — কোনো লুপ চালানোর আগ পর্যন্ত এক ফোঁটা হিসাবও হয় না এবং মাঝখানে কোনো বাড়তি \`std::vector\` অ্যালোকেট হয় না!
[[/tip]]

## ৩. ইন্টারঅ্যাক্টিভ Ranges পাইপলাইন (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;font-size:12px;">
    take(<input id="rgTake" type="number" value="3" min="1" max="5" oninput="runRg()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />)
    <label><input id="rgSq" type="checkbox" checked onchange="runRg()" /> transform(x*x)</label>
  </div>
  <pre id="rgOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const RG_SRC = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  function runRg() {
    const tk = Math.max(1, Math.min(5, Number(document.getElementById('rgTake').value) || 3));
    const sq = document.getElementById('rgSq').checked;
    let res = RG_SRC.filter(x => x % 2 === 0);
    if (sq) res = res.map(x => x * x);
    res = res.slice(0, tk);
    document.getElementById('rgOut').textContent =
      'src | filter(even)' + (sq ? ' | transform(x*x)' : '') + ' | take(' + tk + ')\\n-> [' + res.join(', ') + ']';
  }
  runRg();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Welcome to **Group 4: C++20, Concurrency & Competitive Programming**! **Ranges (\`|\`)** bring expressive lazy data pipelines to C++, while **Concepts** constrain templates with crisp compile-time errors.

## 1. Lazy Pipelines with \`std::views\`

\`\`\`cpp
#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> nums{1, 2, 3, 4, 5, 6, 7, 8};

    auto pipeline = nums
        | std::views::filter([](int x) { return x % 2 == 0; })
        | std::views::transform([](int x) { return x * x; })
        | std::views::take(3);

    for (int v : pipeline) {
        std::cout << v << ' '; // 4 16 36
    }
    return 0;
}
\`\`\`

## 2. C++20 Concepts (\`<concepts>\`)

\`\`\`cpp
#include <concepts>

template <std::integral T>
T gcdSimple(T a, T b) {
    while (b != 0) { T t = a % b; a = b; b = t; }
    return a;
}
\`\`\`

[[tip]]
\`std::views\` are **lazy** — they allocate zero intermediate vectors and compute elements on demand as you iterate.
[[/tip]]

## 3. Interactive Ranges Pipeline (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;font-size:12px;">
    take(<input id="rgTake" type="number" value="3" min="1" max="5" oninput="runRg()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />)
    <label><input id="rgSq" type="checkbox" checked onchange="runRg()" /> transform(x*x)</label>
  </div>
  <pre id="rgOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const RG_SRC = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  function runRg() {
    const tk = Math.max(1, Math.min(5, Number(document.getElementById('rgTake').value) || 3));
    const sq = document.getElementById('rgSq').checked;
    let res = RG_SRC.filter(x => x % 2 === 0);
    if (sq) res = res.map(x => x * x);
    res = res.slice(0, tk);
    document.getElementById('rgOut').textContent =
      'src | filter(even)' + (sq ? ' | transform(x*x)' : '') + ' | take(' + tk + ')\\n-> [' + res.join(', ') + ']';
  }
  runRg();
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
        questionBn: 'C++20 `std::views::filter | std::views::transform` পাইপলাইন কি মধ্যবর্তী কোনো নতুন ভেক্টর অ্যালোকেট করে?',
        questionEn: 'Does a `std::views::filter | std::views::transform` pipeline allocate intermediate vectors?',
        explanationBn: 'না — views সম্পূর্ণ lazy; ইটারেট করার সময় প্রতিটি উপাদান অন-ডিমান্ড প্রসেস হয়।',
        explanationEn: 'No — views evaluate lazily on demand with zero intermediate allocations.',
        options: [
          { textBn: 'না, এটি lazy ও শূন্য মধ্যবর্তী অ্যালোকেশন করে', textEn: 'No, views are lazy with zero intermediate allocations', isCorrect: true },
          { textBn: 'হ্যাঁ, প্রতি ধাপে নতুন ভেক্টর বানায়', textEn: 'Yes, allocates a vector per stage', isCorrect: false },
          { textBn: 'হ্যাঁ, শুধু হিপে কাজ করে', textEn: 'Yes, always heap allocates', isCorrect: false },
          { textBn: 'শুধু ১০০টির কম হলে না', textEn: 'Only below 100 items', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোন C++20 Concept নিশ্চিত করে যে টেমপ্লেট টাইপ `T` অবশ্যই একটি integer টাইপ হবে?',
        questionEn: 'Which C++20 standard concept constrains a template type `T` to integral types?',
        explanationBn: '`<concepts>` হেডারের `std::integral`।',
        explanationEn: '`std::integral` from `<concepts>` accepts integer types and rejects floats/strings.',
        options: [
          { textBn: 'std::integral', textEn: 'std::integral', isCorrect: true },
          { textBn: 'std::floating_point', textEn: 'std::floating_point', isCorrect: false },
          { textBn: 'std::number', textEn: 'std::number', isCorrect: false },
          { textBn: 'std::whole_int', textEn: 'std::whole_int', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'concurrency-threads',
    groupKey: 'cpp-pro',
    sortOrder: 29,
    titleBn: 'C++ Concurrency (std::thread, jthread, mutex, async)',
    titleEn: 'C++ Concurrency (std::thread, jthread, mutex, async)',
    shortTitleBn: 'Concurrency ও Threads',
    shortTitleEn: 'Concurrency & Threads',
    contentBn: `আধুনিক মাল্টি-কোর CPU-এর পুরো শক্তি কাজে লাগাতে C++20-এ আছে **\`std::jthread\`** (অটো-জয়েনিং RAII থ্রেড!), **\`std::mutex\` + \`std::scoped_lock\`**, **\`std::atomic\`**, এবং **\`std::async\`**!

## ১. \`std::mutex\` ও \`std::lock_guard\` (ডাটা রেস রোধ)

\`\`\`cpp
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    int counter{0};
    std::mutex mtx;

    auto worker = [&]() {
        for (int i = 0; i < 10000; ++i) {
            std::lock_guard<std::mutex> lock(mtx); // RAII unlock!
            ++counter;
        }
    };

    std::jthread t1(worker); // C++20: joins automatically on destruction!
    std::jthread t2(worker);
    return 0; // t1 & t2 join cleanly before main ends
}
\`\`\`

## ২. \`std::async\` দিয়ে ফিউচার রেজাল্ট

\`\`\`cpp
#include <future>
#include <iostream>

int main() {
    auto fut = std::async(std::launch::async, [] { return 21 * 2; });
    std::cout << "Result: " << fut.get() << '\\n'; // 42
    return 0;
}
\`\`\`

[[important]]
শেয়ার্ড ভ্যারিয়েবলে একাধিক থ্রেড একসাথে লিখলে (lock বা \`std::atomic\` ছাড়া) **data race (undefined behavior)** হয়। আর সাধারণ কাউন্টারের জন্য **\`std::atomic<int>\`** লকের চেয়েও অনেক দ্রুত!
[[/important]]

## ৩. ইন্টারঅ্যাক্টিভ Race Condition বনাম Mutex ডেমো (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="thSim(false)" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">No Mutex (Race)</button>
    <button type="button" onclick="thSim(true)" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">With lock_guard</button>
  </div>
  <pre id="thSimOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function thSim(safe) {
    const target = 20000;
    const got = safe ? target : (target - Math.floor(Math.random() * 2500 + 300));
    document.getElementById('thSimOut').textContent =
      'expected: ' + target + '\\n' +
      'actual  : ' + got + '\\n' +
      'status  : ' + (safe ? 'SAFE (deterministic!)' : 'DATA RACE (lost increments!)');
  }
  thSim(true);
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Modern C++20 gives you safe, high-performance concurrency primitives: **\`std::jthread\`** (auto-joining RAII thread), **\`std::mutex\` + \`std::lock_guard\`**, **\`std::atomic\`**, and **\`std::async\`**.

## 1. Preventing Data Races with \`std::mutex\` & \`std::jthread\`

\`\`\`cpp
#include <mutex>
#include <thread>

int main() {
    int counter{0};
    std::mutex mtx;

    auto worker = [&]() {
        for (int i = 0; i < 10000; ++i) {
            std::lock_guard<std::mutex> lock(mtx);
            ++counter;
        }
    };

    std::jthread t1(worker); // C++20 auto-joins!
    std::jthread t2(worker);
    return 0;
}
\`\`\`

## 2. Returning Values via \`std::async\`

\`\`\`cpp
#include <future>
#include <iostream>

int main() {
    auto fut = std::async(std::launch::async, [] { return 21 * 2; });
    std::cout << "Result: " << fut.get() << '\\n'; // 42
    return 0;
}
\`\`\`

[[important]]
Unsynchronized concurrent writes to shared data cause a **data race (undefined behavior)**. Use \`std::lock_guard\`/\`std::scoped_lock\` or **\`std::atomic<T>\`** for simple counters.
[[/important]]

## 3. Interactive Race Condition vs Mutex Demo (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="thSim(false)" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">No Mutex (Race)</button>
    <button type="button" onclick="thSim(true)" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">With lock_guard</button>
  </div>
  <pre id="thSimOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function thSim(safe) {
    const target = 20000;
    const got = safe ? target : (target - Math.floor(Math.random() * 2500 + 300));
    document.getElementById('thSimOut').textContent =
      'expected: ' + target + '\\n' +
      'actual  : ' + got + '\\n' +
      'status  : ' + (safe ? 'SAFE (deterministic!)' : 'DATA RACE (lost increments!)');
  }
  thSim(true);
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
        questionBn: 'C++11-এর `std::thread`-এর তুলনায় C++20-এর `std::jthread`-এর প্রধান সুবিধা কী?',
        questionEn: 'What key advantage does C++20 `std::jthread` offer over `std::thread`?',
        explanationBn: '`std::jthread` স্কোপ থেকে বের হলে নিজেই `join()` করে (ভুলে গেলেও ক্র্যাশ হয় না)।',
        explanationEn: '`std::jthread` automatically joins on destruction (RAII) and supports cooperative stop tokens.',
        options: [
          { textBn: 'Destructor-এ স্বয়ংক্রিয়ভাবে join() করে', textEn: 'Automatically joins on destruction', isCorrect: true },
          { textBn: 'কখনো মেমোরি ব্যবহার করে না', textEn: 'Uses zero stack memory', isCorrect: false },
          { textBn: 'সব ডাটা রেস অটো ঠিক করে', textEn: 'Auto-locks all globals', isCorrect: false },
          { textBn: 'শুধু GPU-তে চলে', textEn: 'Runs exclusively on GPUs', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'শুধু একটি সাধারণ শেয়ার্ড `int` কাউন্টার নিরাপদে বাড়ানোর জন্য মিউটেক্সের চেয়েও দ্রুত সমাধান কোনটি?',
        questionEn: 'What lock-free utility safely increments a shared counter faster than a mutex?',
        explanationBn: '`std::atomic<int>` হার্ডওয়্যার অ্যাটমিক অপারেশন ব্যবহার করে লক ছাড়াই নিরাপদে আপডেট করে।',
        explanationEn: '`std::atomic<int>` uses lock-free atomic CPU instructions for simple shared counters.',
        options: [
          { textBn: 'std::atomic<int>', textEn: 'std::atomic<int>', isCorrect: true },
          { textBn: 'volatile int', textEn: 'volatile int', isCorrect: false },
          { textBn: 'static int', textEn: 'static int', isCorrect: false },
          { textBn: 'mutable int', textEn: 'mutable int', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'fast-io-cp',
    groupKey: 'cpp-pro',
    sortOrder: 30,
    titleBn: 'C++ Fast I/O ও Competitive Programming Template',
    titleEn: 'C++ Fast I/O & Competitive Programming Template',
    shortTitleBn: 'Fast I/O ও CP Template',
    shortTitleEn: 'Fast I/O & CP Template',
    contentBn: `Codeforces, AtCoder, বা ICPC-তে ১০^৫+ লাইন ইনপুট পড়তে গেলে সাধারণ \`std::cin / std::endl\` Time Limit Exceeded (TLE) দিতে পারে! মাত্র ২ লাইনের **Fast I/O** দিয়েই I/O ১০ গুণ পর্যন্ত দ্রুত হয়ে যায়!

## ১. স্ট্যান্ডার্ড Fast I/O টেমপ্লেট

\`\`\`cpp
#include <iostream>
#include <vector>

void solve() {
    int n{};
    std::cin >> n;
    long long sum{0};
    for (int i{0}; i < n; ++i) {
        long long x{};
        std::cin >> x;
        sum += x;
    }
    std::cout << sum << '\\n'; // NEVER std::endl in tight loops!
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int t{1};
    // std::cin >> t; // uncomment for multi-test problems
    while (t--) solve();
    return 0;
}
\`\`\`

## ২. TLE এড়ানোর ৩টি গোল্ডেন রুল

1. **\`std::ios::sync_with_stdio(false);\`** — C-এর \`stdio\` এর সাথে সিঙ্ক বন্ধ করে। (এর পর আর \`printf/scanf\` মেশাবে না!)
2. **\`std::cin.tie(nullptr);\`** — প্রতিটি \`cin\`-এর আগে \`cout\` ফ্লাশ হওয়া বন্ধ করে।
3. **\`'\\n'\` ব্যবহার করো** — \`std::endl\` প্রতিবার ফ্লাশ করে, যা লুপে ভয়াবহ ধীর।

[[warn]]
\`sync_with_stdio(false)\` চালু করার পর একই প্রোগ্রামে কখনো \`std::cin/cout\` এবং \`scanf/printf\` মিশিয়ে ব্যবহার করবে না — আউটপুটের ক্রম এলোমেলো হয়ে যাবে!
[[/warn]]

## ৩. ইন্টারঅ্যাক্টিভ Fast I/O স্পিড তুলনা (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="ioCmp('slow')" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">Default + endl</button>
    <button type="button" onclick="ioCmp('fast')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Fast I/O + '\\n'</button>
  </div>
  <pre id="ioOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function ioCmp(mode) {
    document.getElementById('ioOut').textContent = mode === 'slow'
      ? '200,000 lines with default cin/endl:\\nFlushes buffer 200,000 times -> ~1200 ms (Risk: TLE!)'
      : '200,000 lines with sync_with_stdio(false) + tie(nullptr) + \\\\n:\\nBuffered bulk I/O -> ~45 ms (AC!)';
  }
  ioCmp('fast');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `On Codeforces, AtCoder, or ICPC problems with 10⁵+ input lines, default \`std::cin\` and \`std::endl\` can trigger **Time Limit Exceeded (TLE)**. Two setup lines make C++ stream I/O blazingly fast!

## 1. Clean Competitive Programming Template

\`\`\`cpp
#include <iostream>

void solve() {
    int n{};
    std::cin >> n;
    long long sum{0};
    for (int i{0}; i < n; ++i) {
        long long x{};
        std::cin >> x;
        sum += x;
    }
    std::cout << sum << '\\n'; // NEVER std::endl in tight loops
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int t{1};
    // std::cin >> t; // uncomment for multi-test cases
    while (t--) solve();
    return 0;
}
\`\`\`

## 2. Three Rules to Avoid I/O TLE

1. **\`std::ios::sync_with_stdio(false);\`** — disables synchronization with C's \`stdio\`.
2. **\`std::cin.tie(nullptr);\`** — stops \`cin\` from flushing \`cout\` on every read.
3. **Always emit \`'\\n'\`** instead of \`std::endl\` inside loops.

[[warn]]
After calling \`sync_with_stdio(false)\`, **never mix** \`cin/cout\` with \`scanf/printf\` in the same program, or output ordering becomes unpredictable.
[[/warn]]

## 3. Interactive Fast I/O Comparison (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="ioCmp('slow')" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">Default + endl</button>
    <button type="button" onclick="ioCmp('fast')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Fast I/O + '\\n'</button>
  </div>
  <pre id="ioOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function ioCmp(mode) {
    document.getElementById('ioOut').textContent = mode === 'slow'
      ? '200,000 lines with default cin/endl:\\nFlushes buffer 200,000 times -> ~1200 ms (Risk: TLE!)'
      : '200,000 lines with sync_with_stdio(false) + tie(nullptr) + \\\\n:\\nBuffered bulk I/O -> ~45 ms (AC!)';
  }
  ioCmp('fast');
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
        questionBn: 'কম্পিটিটিভ প্রোগ্রামিংয়ে লুপের ভেতরে `std::endl`-এর বদলে `\'\\n\'` ব্যবহার করা উচিত কেন?',
        questionEn: 'Why should `\'\\n\'` replace `std::endl` inside loops in competitive programming?',
        explanationBn: '`std::endl` প্রতিবার বাফার ফ্লাশ করে, যা বড় আউটপুটে অনেক ধীর করে দেয়।',
        explanationEn: '`std::endl` forces an expensive output buffer flush on every single line.',
        options: [
          { textBn: 'std::endl প্রতিবার বাফার ফ্লাশ করে ধীর করে দেয়', textEn: 'std::endl flushes the buffer every time', isCorrect: true },
          { textBn: 'std::endl শুধু Linux-এ কাজ করে', textEn: 'std::endl works only on Linux', isCorrect: false },
          { textBn: '\\n সংখ্যাকে স্ট্রিংয়ে বদলায়', textEn: '\\n formats integers faster', isCorrect: false },
          { textBn: 'std::endl নতুন লাইন দেয় না', textEn: 'std::endl skips the newline', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`std::ios::sync_with_stdio(false);` চালু করার পর কোন কাজটি কখনো করা যাবে না?',
        questionEn: 'What must you avoid after calling `std::ios::sync_with_stdio(false);`?',
        explanationBn: 'C-এর `scanf/printf` এবং C++-এর `cin/cout` একসাথে মেশানো যাবে না।',
        explanationEn: 'Never mix C stdio (`scanf/printf`) with C++ iostreams (`cin/cout`).',
        options: [
          { textBn: 'cin/cout-এর সাথে scanf/printf মেশানো', textEn: 'Mixing cin/cout with scanf/printf', isCorrect: true },
          { textBn: 'std::vector ব্যবহার করা', textEn: 'Using std::vector', isCorrect: false },
          { textBn: 'long long ব্যবহার করা', textEn: 'Using long long', isCorrect: false },
          { textBn: 'return 0; লেখা', textEn: 'Writing return 0;', isCorrect: false },
        ],
      },
    ],
  },
]
