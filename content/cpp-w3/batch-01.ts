import type { CppChapterDef } from './types'

export const CPP_BATCH_01: CppChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'cpp-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'C++ টিউটোরিয়াল হোম',
    titleEn: 'C++ Tutorial Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সহজ বাংলায় **Modern C++ (C++20/C++23)** শিখো—একদম বেসিক সিনট্যাক্স থেকে শুরু করে **OOP, STL, Smart Pointers, Competitive Programming** এবং একটি পূর্ণাঙ্গ ব্যাংকিং প্রোজেক্ট পর্যন্ত!

## তোমার প্রথম C++20 প্রোগ্রাম

\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello, Modern C++!" << '\\n';
    return 0;
}
\`\`\`

## এই কোর্সে কী কী থাকছে (৪টি গ্রুপ, ৩৫টি অধ্যায়)

| গ্রুপ | মূল বিষয়সমূহ |
| --- | --- |
| 1. C++ Basics & Control Flow | \`g++\` সেটআপ, \`cin/cout\`, \`auto\`, \`std::string\`, লুপ, ফাংশন ও রেফারেন্স |
| 2. Object-Oriented Programming | Class, Constructor, Encapsulation, Inheritance, Polymorphism, RAII ও Exceptions |
| 3. Templates, STL & Smart Pointers | \`vector\`, \`map\`, \`set\`, \`algorithm\`, Lambdas, \`unique_ptr\` ও File Streams |
| 4. Modern C++20, CP & Project | Ranges, Concepts, Threads, Fast I/O, Bit Tricks ও Banking Capstone |

[[note]]
এই কোর্সে পুরোনো \`using namespace std;\` শর্টকাটের বদলে আধুনিক ও পরিষ্কার **\`std::\` প্রিফিক্স**, \`'\\n'\` (অপ্রয়োজনীয় flush এড়াতে), এবং **C++20** স্ট্যান্ডার্ড অনুসরণ করা হয়েছে।
[[/note]]

[[important]]
C++ তোমাকে একই সাথে **সর্বোচ্চ পারফরম্যান্স** (গেম ইঞ্জিন, ব্রাউজার, OS, HFT) এবং **শক্তিশালী অ্যাবস্ট্রাকশন** (Classes, Templates, STL) দেয়।
[[/important]]

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Learn **Modern C++ (C++20/C++23)** step by step — from clean syntax and \`std::string\` all the way through **OOP, STL, Smart Pointers, Competitive Programming patterns**, and a capstone Banking Ledger CLI app.

## Your First C++20 Program

\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello, Modern C++!" << '\\n';
    return 0;
}
\`\`\`

## Curriculum Roadmap (4 Groups, 35 Chapters)

| Group | Core Topics |
| --- | --- |
| 1. C++ Basics & Control Flow | \`g++\` setup, \`cin/cout\`, \`auto\`, \`std::string\`, loops, functions & references |
| 2. Object-Oriented Programming | Classes, constructors, encapsulation, inheritance, polymorphism, RAII & exceptions |
| 3. Templates, STL & Smart Pointers | \`vector\`, \`map\`, \`set\`, \`<algorithm>\`, lambdas, \`unique_ptr\` & file streams |
| 4. Modern C++20, CP & Project | Ranges, concepts, threads, Fast I/O, bit tricks & Banking capstone |

[[note]]
This track uses modern **C++20** habits: explicit \`std::\` qualification, \`'\\n'\` over unnecessary \`std::endl\` flushes, and safe RAII resource management.
[[/note]]

[[important]]
C++ powers browsers, game engines, databases, embedded systems, and competitive programming by pairing zero-cost abstractions with direct hardware control.
[[/important]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C++ ভাষায় টার্মিনালে আউটপুট প্রিন্ট করার জন্য `<iostream>`-এর কোন অবজেক্টটি ব্যবহৃত হয়?',
        questionEn: 'Which `<iostream>` object writes standard output in C++?',
        explanationBn: '`std::cout` (character output) এবং `<<` অপারেটর দিয়ে স্ক্রিনে আউটপুট দেখানো হয়।',
        explanationEn: 'Use `std::cout` with the stream insertion operator `<<` to print output.',
        options: [
          { textBn: 'std::cout', textEn: 'std::cout', isCorrect: true },
          { textBn: 'std::cin', textEn: 'std::cin', isCorrect: false },
          { textBn: 'std::vector', textEn: 'std::vector', isCorrect: false },
          { textBn: 'std::move', textEn: 'std::move', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'দ্রুত আউটপুটের জন্য `std::endl`-এর বদলে `\'\\n\'` ব্যবহার করা উত্তম কেন?',
        questionEn: 'Why is `\'\\n\'` often preferred over `std::endl` inside loops?',
        explanationBn: '`std::endl` প্রতিবার আউটপুট বাফার flush করে দেয়, যা অনেক ধীর; `\'\\n\'` কেবল নতুন লাইন যোগ করে।',
        explanationEn: '`std::endl` flushes the buffer every time, slowing down heavy output; `\'\\n\'` only writes a newline.',
        options: [
          { textBn: 'std::endl প্রতিবার বাফার flush করে গতি কমায়', textEn: 'std::endl forces an expensive buffer flush', isCorrect: true },
          { textBn: '\\n অক্ষরগুলো রঙিন করে', textEn: '\\n prints colored text', isCorrect: false },
          { textBn: 'std::endl C++20-এ নিষিদ্ধ', textEn: 'std::endl is banned in C++20', isCorrect: false },
          { textBn: 'কোনো পার্থক্য নেই', textEn: 'There is no difference', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'intro-setup',
    groupKey: 'cpp-basics',
    sortOrder: 2,
    titleBn: 'C++ Intro, C++20 ও g++ Setup',
    titleEn: 'C++ Intro, C++20 & g++ Setup',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `১৯৭৯ সালে **Bjarne Stroustrup** C ভাষার সাথে ক্লাস ও অবজেক্ট-ওরিয়েন্টেড সুবিধা যোগ করে C++ তৈরি করেন। আধুনিক **C++17 / C++20 / C++23** এখন C-এর চেয়ে অনেক নিরাপদ, প্রকাশক্ষম ও শক্তিশালী!

## কম্পাইল ও রান করার স্ট্যান্ডার্ড কমান্ড

\`\`\`cpp
// টার্মিনালে Modern C++20 কম্পাইল:
// g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp -o main && ./main

#include <iostream>
#include <string>

int main() {
    std::string lang = "C++20";
    std::cout << "Running with " << lang << "!" << '\\n';
    return 0;
}
\`\`\`

[[tip]]
- **Windows:** MinGW-w64 (MSYS2) বা MSVC (Visual Studio) ইনস্টল করে \`g++ --version\` চেক করো।
- **macOS / Linux:** \`xcode-select --install\` অথবা \`sudo apt install g++\` দাও।
[[/tip]]

## Try It: \`g++\` কমান্ড বিল্ডার

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="cppFile" value="main" oninput="mkGpp()" style="width:90px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <select id="cppStd" onchange="mkGpp()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">
      <option value="c++17">-std=c++17</option>
      <option value="c++20" selected>-std=c++20</option>
      <option value="c++23">-std=c++23</option>
    </select>
    <label style="font-size:12px;display:flex;align-items:center;gap:4px;"><input id="cppOpt" type="checkbox" checked onchange="mkGpp()" /> -O2</label>
  </div>
  <pre id="gppOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;white-space:pre-wrap;"></pre>
</div>
<script>
  function mkGpp() {
    const f = (document.getElementById('cppFile').value.trim() || 'main').replace(/\\.cpp$/i, '');
    const std = document.getElementById('cppStd').value;
    const opt = document.getElementById('cppOpt').checked ? ' -O2' : '';
    document.getElementById('gppOut').textContent =
      'g++ -std=' + std + opt + ' -Wall -Wextra ' + f + '.cpp -o ' + f + ' && ./' + f;
  }
  mkGpp();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Created by **Bjarne Stroustrup** as an extension of C with classes, modern **C++17 / C++20 / C++23** combines high-level safety features with raw C-level speed.

## Compiling Modern C++20 with \`g++\`

\`\`\`cpp
// Terminal command:
// g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp -o main && ./main

#include <iostream>
#include <string>

int main() {
    std::string lang = "C++20";
    std::cout << "Running with " << lang << "!" << '\\n';
    return 0;
}
\`\`\`

[[tip]]
- **Windows:** Install MSYS2 MinGW-w64 or Visual Studio Build Tools.
- **macOS / Linux:** Run \`xcode-select --install\` or \`sudo apt install g++\`.
[[/tip]]

## Try It: \`g++\` Command Builder

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="cppFile" value="main" oninput="mkGpp()" style="width:90px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <select id="cppStd" onchange="mkGpp()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">
      <option value="c++17">-std=c++17</option>
      <option value="c++20" selected>-std=c++20</option>
      <option value="c++23">-std=c++23</option>
    </select>
    <label style="font-size:12px;display:flex;align-items:center;gap:4px;"><input id="cppOpt" type="checkbox" checked onchange="mkGpp()" /> -O2</label>
  </div>
  <pre id="gppOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;white-space:pre-wrap;"></pre>
</div>
<script>
  function mkGpp() {
    const f = (document.getElementById('cppFile').value.trim() || 'main').replace(/\\.cpp$/i, '');
    const std = document.getElementById('cppStd').value;
    const opt = document.getElementById('cppOpt').checked ? ' -O2' : '';
    document.getElementById('gppOut').textContent =
      'g++ -std=' + std + opt + ' -Wall -Wextra ' + f + '.cpp -o ' + f + ' && ./' + f;
  }
  mkGpp();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C++20 স্ট্যান্ডার্ড চালু করে `g++` দিয়ে কম্পাইল করতে কোন ফ্ল্যাগটি ব্যবহার করা হয়?',
        questionEn: 'Which `g++` flag enables the C++20 language standard?',
        explanationBn: '`-std=c++20` ফ্ল্যাগটি কম্পাইলারকে আধুনিক C++20 ফিচারসহ কোড কম্পাইল করতে বলে।',
        explanationEn: 'Pass `-std=c++20` to opt into the C++20 standard.',
        options: [
          { textBn: '-std=c++20', textEn: '-std=c++20', isCorrect: true },
          { textBn: '-cpp=20', textEn: '-cpp=20', isCorrect: false },
          { textBn: '-v20', textEn: '-v20', isCorrect: false },
          { textBn: '-O20', textEn: '-O20', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C++ ভাষাটির মূল উদ্ভাবক কে?',
        questionEn: 'Who originally created the C++ programming language?',
        explanationBn: 'Bjarne Stroustrup ১৯৭৯ সালে Bell Labs-এ C++ তৈরি করেন।',
        explanationEn: 'Bjarne Stroustrup created C++ at Bell Labs starting in 1979.',
        options: [
          { textBn: 'Bjarne Stroustrup', textEn: 'Bjarne Stroustrup', isCorrect: true },
          { textBn: 'Guido van Rossum', textEn: 'Guido van Rossum', isCorrect: false },
          { textBn: 'James Gosling', textEn: 'James Gosling', isCorrect: false },
          { textBn: 'Brendan Eich', textEn: 'Brendan Eich', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'syntax-cout-cin',
    groupKey: 'cpp-basics',
    sortOrder: 3,
    titleBn: 'Syntax, std::cout, std::cin ও Namespaces',
    titleEn: 'Syntax, std::cout, std::cin & Namespaces',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `C++-এ **Stream I/O** খুবই সহজ ও টাইপ-সেফ! C-এর \`%d\` বা \`%f\` ফরম্যাট স্পেসিফায়ার মুখস্থ করার দরকার নেই—**\`std::cout <<\`** দিয়ে আউটপুট এবং **\`std::cin >>\`** দিয়ে ইনপুট সরাসরি কাজ করে!

## \`std::cout\`, \`std::cin\` ও \`std::cerr\`

\`\`\`cpp
#include <iostream>
#include <string>

int main() {
    std::string city;
    int temp = 0;

    std::cout << "Enter city and temp: ";
    if (std::cin >> city >> temp) {
        std::cout << city << " is " << temp << "°C" << '\\n';
    } else {
        std::cerr << "Invalid input!" << '\\n';
        return 1;
    }
    return 0;
}
\`\`\`

[[warn]]
বড় প্রোজেক্ট বা হেডার ফাইলে \`using namespace std;\` লিখলে নাম সংঘাত (name collision) তৈরি হতে পারে (যেমন \`count\`, \`min\`, \`distance\`)। তাই সবসময় **\`std::\`** লিখে অভ্যাস করো!
[[/warn]]

## Try It: Live \`std::cout <<\` চেইনিং সিমুলেটর

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="ioCity" value="Dhaka" oninput="simCppIo()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="ioTemp" type="number" value="31" oninput="simCppIo()" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="ioOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function simCppIo() {
    const c = document.getElementById('ioCity').value.trim().split(/\\s+/)[0] || 'City';
    const t = Number(document.getElementById('ioTemp').value) || 0;
    document.getElementById('ioOut').textContent =
      'std::cin >> city >> temp;  // city="' + c + '", temp=' + t + '\\n' +
      'Output: ' + c + ' is ' + t + '°C';
  }
  simCppIo();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `C++ replaces format specifiers with type-safe **I/O streams**: use **\`std::cout <<\`** (insertion) to print output and **\`std::cin >>\`** (extraction) to read input.

## Chaining \`std::cout\`, \`std::cin\`, and \`std::cerr\`

\`\`\`cpp
#include <iostream>
#include <string>

int main() {
    std::string city;
    int temp = 0;

    std::cout << "Enter city and temp: ";
    if (std::cin >> city >> temp) {
        std::cout << city << " is " << temp << "°C" << '\\n';
    } else {
        std::cerr << "Invalid input!" << '\\n';
        return 1;
    }
    return 0;
}
\`\`\`

[[warn]]
Avoid \`using namespace std;\` in headers and larger projects — qualifying with \`std::\` prevents subtle clashes with standard names like \`count\`, \`size\`, or \`distance\`.
[[/warn]]

## Try It: Live Stream Chaining Simulator

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="ioCity" value="Dhaka" oninput="simCppIo()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="ioTemp" type="number" value="31" oninput="simCppIo()" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="ioOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function simCppIo() {
    const c = document.getElementById('ioCity').value.trim().split(/\\s+/)[0] || 'City';
    const t = Number(document.getElementById('ioTemp').value) || 0;
    document.getElementById('ioOut').textContent =
      'std::cin >> city >> temp;  // city="' + c + '", temp=' + t + '\\n' +
      'Output: ' + c + ' is ' + t + '°C';
  }
  simCppIo();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`std::cin`-এর সাথে ইনপুট নেওয়ার জন্য কোন অপারেটরটি ব্যবহার করা হয়?',
        questionEn: 'Which stream extraction operator is paired with `std::cin`?',
        explanationBn: '`std::cin >> variable;` দিয়ে কিবোর্ড থেকে ডেটা ভ্যারিয়েবলে পাঠানো হয়।',
        explanationEn: 'Use `>>` (extraction) to read input from `std::cin` into a variable.',
        options: [
          { textBn: '>>', textEn: '>>', isCorrect: true },
          { textBn: '<<', textEn: '<<', isCorrect: false },
          { textBn: '->', textEn: '->', isCorrect: false },
          { textBn: '::', textEn: '::', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C++-এ `std::cout`-এর `::` চিহ্নটিকে কী বলা হয়?',
        questionEn: 'What is the `::` symbol in `std::cout` called?',
        explanationBn: '`::` হলো **Scope Resolution Operator**, যা বোঝায় `cout` স্ট্যান্ডার্ড (`std`) নেমস্পেসের অন্তর্গত।',
        explanationEn: '`::` is the scope resolution operator selecting `cout` inside namespace `std`.',
        options: [
          { textBn: 'Scope Resolution Operator', textEn: 'Scope Resolution Operator', isCorrect: true },
          { textBn: 'Pointer Operator', textEn: 'Pointer Operator', isCorrect: false },
          { textBn: 'Modulo Operator', textEn: 'Modulo Operator', isCorrect: false },
          { textBn: 'Ternary Operator', textEn: 'Ternary Operator', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'variables-datatypes',
    groupKey: 'cpp-basics',
    sortOrder: 4,
    titleBn: 'Variables, auto, Types ও constexpr',
    titleEn: 'Variables, auto, Types & constexpr',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আধুনিক C++-এ ভ্যারিয়েবল ইনিশিয়ালাইজ করার সবচেয়ে নিরাপদ উপায় হলো **Brace Initialization (\`{}\`)**—এটি ভুল করে ডেটা হারানো (narrowing conversion) কম্পাইল-টাইমেই আটকে দেয়! আর **\`auto\`** কম্পাইলারকে ডানপাশের মান দেখে টাইপ নির্ণয় করতে দেয়।

## আধুনিক ভ্যারিয়েবল, \`auto\` ও \`constexpr\`

\`\`\`cpp
#include <iostream>
#include <string>

int main() {
    int age{22};              // Brace init (নিরাপদ!)
    // int bad{3.14};         // কম্পাইল এরর! narrowing আটকায়
    double gpa{3.91};
    bool isActive{true};      // C++-এ বিল্ট-ইন bool!
    char grade{'A'};
    std::string name{"Rafi"};

    auto ratio = 42.5;        // double হিসেবে নির্ণীত
    constexpr int MAX_USERS{100}; // কম্পাইল-টাইম ধ্রুবক!

    std::cout << name << " (" << age << "), GPA=" << gpa
              << ", active=" << std::boolalpha << isActive
              << ", max=" << MAX_USERS << ", ratio=" << ratio
              << ", grade=" << grade << '\\n';
    return 0;
}
\`\`\`

[[note]]
- **\`const\`:** রানটাইমে একবার মান বসানোর পর আর বদলানো যাবে না।
- **\`constexpr\`:** মানটি অবশ্যই **কম্পাইল-টাইমেই** জানা থাকতে হবে—এতে প্রোগ্রাম আরও দ্রুত হয়!
[[/note]]

## Try It: C++ Type ও \`auto\` Deduction পরিদর্শক

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="showAuto('42')" style="padding:4px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">auto x = 42;</button>
    <button type="button" onclick="showAuto('3.14')" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">auto x = 3.14;</button>
    <button type="button" onclick="showAuto('true')" style="padding:4px 9px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">auto x = true;</button>
    <button type="button" onclick="showAuto('str')" style="padding:4px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">auto x = "Hi"s;</button>
  </div>
  <pre id="atOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const M = {
    '42':   'Deduced type: int (typically 4 bytes)',
    '3.14': 'Deduced type: double (8 bytes IEEE-754)',
    'true': 'Deduced type: bool (1 byte, native keyword)',
    'str':  'Deduced type: std::string (with std::string_literals)'
  };
  function showAuto(k) { document.getElementById('atOut').textContent = M[k]; }
  showAuto('42');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Modern C++ favors **brace initialization (\`{}\`)** because it catches silent narrowing conversions at compile time, plus **\`auto\`** for clean type deduction and **\`constexpr\`** for compile-time constants.

## Modern Initialization, \`auto\`, and \`constexpr\`

\`\`\`cpp
#include <iostream>
#include <string>

int main() {
    int age{22};              // safe brace initialization
    // int bad{3.14};         // compile error: prevents narrowing!
    double gpa{3.91};
    bool isActive{true};      // native bool keyword
    char grade{'A'};
    std::string name{"Rafi"};

    auto ratio = 42.5;        // deduced as double
    constexpr int MAX_USERS{100}; // compile-time constant

    std::cout << name << " (" << age << "), GPA=" << gpa
              << ", active=" << std::boolalpha << isActive
              << ", max=" << MAX_USERS << ", ratio=" << ratio
              << ", grade=" << grade << '\\n';
    return 0;
}
\`\`\`

[[note]]
- **\`const\`:** Immutable after initialization (value may be computed at runtime).
- **\`constexpr\`:** Evaluated at **compile time** whenever used in a constant expression.
[[/note]]

## Try It: \`auto\` Type Deduction Inspector

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="showAuto('42')" style="padding:4px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">auto x = 42;</button>
    <button type="button" onclick="showAuto('3.14')" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">auto x = 3.14;</button>
    <button type="button" onclick="showAuto('true')" style="padding:4px 9px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">auto x = true;</button>
    <button type="button" onclick="showAuto('str')" style="padding:4px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">auto x = "Hi"s;</button>
  </div>
  <pre id="atOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const M = {
    '42':   'Deduced type: int (typically 4 bytes)',
    '3.14': 'Deduced type: double (8 bytes IEEE-754)',
    'true': 'Deduced type: bool (1 byte, native keyword)',
    'str':  'Deduced type: std::string (with std::string_literals)'
  };
  function showAuto(k) { document.getElementById('atOut').textContent = M[k]; }
  showAuto('42');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক C++-এ `int x{3.9};` লিখলে কম্পাইলার কী করে?',
        questionEn: 'What happens when you write `int x{3.9};` in modern C++?',
        explanationBn: 'Brace initialization (`{}`) narrowing conversion (ভগ্নাংশ হারিয়ে যাওয়া) নিষিদ্ধ করে, তাই কম্পাইল এরর দেয়!',
        explanationEn: 'Brace initialization forbids silent narrowing conversions and raises a compile-time error.',
        options: [
          { textBn: 'কম্পাইল এরর দেয় (narrowing আটকায়)', textEn: 'Compile error (blocks narrowing)', isCorrect: true },
          { textBn: 'x-কে 4 বানিয়ে দেয়', textEn: 'Rounds x to 4 silently', isCorrect: false },
          { textBn: 'x-কে double বানিয়ে দেয়', textEn: 'Promotes x to double', isCorrect: false },
          { textBn: 'রানটাইমে ক্র্যাশ করে', textEn: 'Crashes at runtime', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোন কীওয়ার্ডটি নিশ্চিত করে যে একটি ধ্রুবকের মান কম্পাইল-টাইমেই হিসাব করা হবে?',
        questionEn: 'Which keyword guarantees a constant expression can be evaluated at compile time?',
        explanationBn: '`constexpr` কম্পাইলারকে কম্পাইল-টাইমে মান নির্ণয় করার নিশ্চয়তা দেয়।',
        explanationEn: 'Use `constexpr` for constants and functions evaluable at compile time.',
        options: [
          { textBn: 'constexpr', textEn: 'constexpr', isCorrect: true },
          { textBn: 'auto', textEn: 'auto', isCorrect: false },
          { textBn: 'mutable', textEn: 'mutable', isCorrect: false },
          { textBn: 'extern', textEn: 'extern', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'operators-strings',
    groupKey: 'cpp-basics',
    sortOrder: 5,
    titleBn: 'Operators, std::string ও std::getline',
    titleEn: 'Operators, std::string & std::getline',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `C-এর \`char[]\` ও \`\\0\` ঝামেলার দিন শেষ! C++-এর **\`std::string\`** নিজেই মেমোরি বড়/ছোট করে, সরাসরি \`+\` দিয়ে জোড়া লাগে, এবং \`==\` দিয়ে তুলনা করা যায়! স্পেসসহ পুরো লাইন পড়তে ব্যবহার করো **\`std::getline()\`**।

## \`std::string\` মেথড ও \`std::getline\`

\`\`\`cpp
#include <iostream>
#include <string>

int main() {
    std::string fullName;
    std::cout << "Enter full name: ";
    std::getline(std::cin, fullName); // স্পেসসহ পুরো লাইন পড়ে!

    std::string greeting = "Welcome, " + fullName + "!";
    std::cout << greeting << '\\n';
    std::cout << "Length: " << greeting.size() << '\\n';
    std::cout << "Empty? " << greeting.empty() << '\\n';

    if (fullName == "Rafi Hasan") { // সরাসরি == দিয়ে তুলনা করা যায়!
        std::cout << "Admin matched!" << '\\n';
    }
    return 0;
}
\`\`\`

[[tip]]
\`std::cin >> age;\` চালানোর ঠিক পরেই \`std::getline()\` কল করলে আগে পড়ে থাকা \`'\\n'\` পরিষ্কার করতে **\`std::cin >> std::ws\`** ব্যবহার করো: \`std::getline(std::cin >> std::ws, fullName);\`!
[[/tip]]

## Try It: \`std::string\` লাইভ ল্যাব

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="cppS1" value="Modern" oninput="runCppStr()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="cppS2" value="C++20" oninput="runCppStr()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="cppSOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runCppStr() {
    const a = document.getElementById('cppS1').value;
    const b = document.getElementById('cppS2').value;
    const combined = a + ' ' + b;
    document.getElementById('cppSOut').textContent =
      'a + " " + b = "' + combined + '"\\n' +
      '.size() = ' + combined.length + ' | (a == b) = ' + (a === b) + '\\n' +
      '.substr(0, 4) = "' + combined.slice(0, 4) + '"';
  }
  runCppStr();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Forget manual \`char[]\` resizing and \`strcmp()\` — C++'s **\`std::string\`** manages its own memory, supports \`+\` concatenation, and compares characters naturally with \`==\`.

## \`std::string\` Methods & \`std::getline\`

\`\`\`cpp
#include <iostream>
#include <string>

int main() {
    std::string fullName;
    std::cout << "Enter full name: ";
    std::getline(std::cin, fullName); // reads spaces safely!

    std::string greeting = "Welcome, " + fullName + "!";
    std::cout << greeting << '\\n';
    std::cout << "Length: " << greeting.size() << '\\n';
    std::cout << "Empty? " << greeting.empty() << '\\n';

    if (fullName == "Rafi Hasan") { // direct value comparison!
        std::cout << "Admin matched!" << '\\n';
    }
    return 0;
}
\`\`\`

[[tip]]
When calling \`std::getline\` after \`std::cin >> x\`, consume leading whitespace/newlines cleanly using **\`std::getline(std::cin >> std::ws, line);\`**.
[[/tip]]

## Try It: \`std::string\` Live Lab

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="cppS1" value="Modern" oninput="runCppStr()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="cppS2" value="C++20" oninput="runCppStr()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="cppSOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runCppStr() {
    const a = document.getElementById('cppS1').value;
    const b = document.getElementById('cppS2').value;
    const combined = a + ' ' + b;
    document.getElementById('cppSOut').textContent =
      'a + " " + b = "' + combined + '"\\n' +
      '.size() = ' + combined.length + ' | (a == b) = ' + (a === b) + '\\n' +
      '.substr(0, 4) = "' + combined.slice(0, 4) + '"';
  }
  runCppStr();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C++-এ স্পেসসহ একটি পূর্ণ লাইন `std::string`-এ পড়ার সঠিক ফাংশন কোনটি?',
        questionEn: 'Which function reads a full line including spaces into a `std::string`?',
        explanationBn: '`std::getline(std::cin, line)` স্পেসসহ পুরো লাইন পড়ে `line`-এ রাখে।',
        explanationEn: 'Use `std::getline(std::cin, line)` to capture spaces until the newline character.',
        options: [
          { textBn: 'std::getline(std::cin, line)', textEn: 'std::getline(std::cin, line)', isCorrect: true },
          { textBn: 'std::cin >> line', textEn: 'std::cin >> line', isCorrect: false },
          { textBn: 'gets(line)', textEn: 'gets(line)', isCorrect: false },
          { textBn: 'std::read(line)', textEn: 'std::read(line)', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'দুটি `std::string` ভ্যারিয়েবল সমান কিনা যাচাই করতে C++-এ সরাসরি কোন অপারেটরটি ব্যবহার করা যায়?',
        questionEn: 'Which operator compares the contents of two `std::string` objects directly?',
        explanationBn: 'C++-এ `std::string` নিজেই `==` অপারেটর ওভারলোড করে রাখে, তাই সরাসরি অক্ষর-বাই-অক্ষর তুলনা হয়।',
        explanationEn: '`std::string` overloads `==` to compare characters safely by value.',
        options: [
          { textBn: '==', textEn: '==', isCorrect: true },
          { textBn: '===', textEn: '===', isCorrect: false },
          { textBn: ':=', textEn: ':=', isCorrect: false },
          { textBn: '<=> (bool only)', textEn: '<=> (bool only)', isCorrect: false },
        ],
      },
    ],
  },
]
