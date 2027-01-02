import type { CppPracticeDef } from './types'

export const CPP_PRACTICE_B4: Record<string, CppPracticeDef> = {
  'rule-of-zero-five': {
    shortTitleBn: 'Rule of Zero/Five',
    shortTitleEn: 'Rule of Zero/Five',
    exercise: {
      promptBn: '`std::move` দিয়ে একটি `std::string` বা `std::vector` স্থানান্তর করলে সোর্স ও ডেস্টিনেশনের অবস্থা কী হয় তা পরীক্ষা করো।',
      promptEn: 'Trace source and destination buffer ownership during copy vs `std::move`.',
      cppExample: `std::vector<int> a{1, 2, 3};
std::vector<int> b = std::move(a); // a is valid & empty`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="mvDo()">std::move(a -> b)</button>
  <pre id="mvOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="mvDo()" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Swap Ownership (Move)</button>
  <pre id="mvOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let ma = '[1, 2, 3]', mb = '[]';
  function mvShow() { document.getElementById('mvOut').textContent = 'a = ' + ma + '\\nb = ' + mb; }
  function mvDo() { const tmp = ma; ma = mb; mb = tmp; mvShow(); }
  mvShow();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`std::move(x)` আসলে রানটাইমে কী করে?',
          questionEn: 'What does `std::move(x)` actually do at runtime?',
          explanationBn: '`std::move` নিজে কোনো ডেটা সরায় না — এটি শুধু `x`-কে rvalue রেফারেন্সে কাস্ট করে।',
          explanationEn: '`std::move` performs no runtime move itself; it is just a cast to an rvalue reference.',
          options: [
            { textBn: 'শুধু rvalue রেফারেন্সে কাস্ট করে', textEn: 'Only casts to an rvalue reference', isCorrect: true },
            { textBn: 'সরাসরি heap থেকে ডেটা ডিলিট করে', textEn: 'Deletes heap memory immediately', isCorrect: false },
            { textBn: 'সর্বদা ডিপ কপি করে', textEn: 'Always performs a deep copy', isCorrect: false },
            { textBn: 'নতুন থ্রেড তৈরি করে', textEn: 'Spawns a worker thread', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Rule of Five চেকলিস্ট এক্সপ্লোরার বানাও যা প্রতিটি স্পেশাল মেম্বার ফাংশনের সিগনেচার দেখাবে।',
      briefEn: 'Build an interactive Rule of Five signature reference card.',
      tasksBn: [
        'Destructor, Copy ও Move বাটন রাখো।',
        'প্রতিটির সঠিক আধুনিক C++ সিগনেচার প্রিন্ট করো।',
      ],
      tasksEn: [
        'Add buttons for Destructor, Copy pair, and Move pair.',
        'Show exact canonical C++ signatures including `noexcept` on moves.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="r5('move')">Move Pair</button>
  <pre id="r5Out"></pre>
</div>`,
      solutionHtml: `<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="r5('dtor')" style="padding:4px 8px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">Dtor</button>
    <button type="button" onclick="r5('copy')" style="padding:4px 8px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">Copy Pair</button>
    <button type="button" onclick="r5('move')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Move Pair</button>
  </div>
  <pre id="r5Out" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const R5M = {
    dtor: '~Buf();',
    copy: 'Buf(const Buf& other);\\nBuf& operator=(const Buf& other);',
    move: 'Buf(Buf&& other) noexcept;\\nBuf& operator=(Buf&& other) noexcept;'
  };
  function r5(k) { document.getElementById('r5Out').textContent = R5M[k]; }
  r5('move');
</script>`,
      hintBn: 'Move অপারেটরগুলোতে `noexcept` উল্লেখ করতে ভুলো না।',
      hintEn: 'Include `noexcept` on both the move constructor and move assignment operator.',
    },
  },

  'exceptions-raii': {
    shortTitleBn: 'Exceptions ও RAII',
    shortTitleEn: 'Exceptions & RAII',
    exercise: {
      promptBn: 'একটি স্ট্রিং থেকে সংখ্যা পার্স করার সময় অবৈধ ইনপুটে `std::invalid_argument` ক্যাচ করার আচরণ দেখাও।',
      promptEn: 'Simulate parsing an integer with `std::stoi` and catching invalid input exceptions.',
      cppExample: `try {
    int x = std::stoi("abc");
} catch (const std::invalid_argument& e) {
    std::cerr << e.what() << '\\n';
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="piIn" value="abc" oninput="runPi()" />
  <pre id="piOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="piIn" value="abc" oninput="runPi()" style="padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="piOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runPi() {
    const raw = document.getElementById('piIn').value.trim();
    const out = document.getElementById('piOut');
    if (/^-?\\d+$/.test(raw)) out.textContent = 'Parsed int: ' + parseInt(raw, 10);
    else out.textContent = 'caught std::invalid_argument ("' + raw + '")';
  }
  runPi();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++-এ `finally` ব্লকের বদলে কোন প্যাটার্নটি স্বয়ংক্রিয়ভাবে রিসোর্স পরিষ্কার করে?',
          questionEn: 'What C++ idiom replaces `finally` blocks for guaranteed cleanup?',
          explanationBn: 'RAII — স্কোপ থেকে বের হলে (স্বাভাবিকভাবে বা exception-এ) destructor স্বয়ংক্রিয়ভাবে চলে।',
          explanationEn: 'RAII runs destructors deterministically whenever scope exits, even during exceptions.',
          options: [
            { textBn: 'RAII (destructor cleanup)', textEn: 'RAII (destructor cleanup)', isCorrect: true },
            { textBn: 'goto cleanup;', textEn: 'goto cleanup;', isCorrect: false },
            { textBn: 'std::exit(0)', textEn: 'std::exit(0)', isCorrect: false },
            { textBn: 'manual free()', textEn: 'manual free()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি স্কোপ-গার্ড লগ সিমুলেটর বানাও যা স্বাভাবিক রিটার্ন এবং exception উভয় ক্ষেত্রেই ফাইল ক্লোজ দেখায়।',
      briefEn: 'Build an RAII file-guard simulator proving cleanup occurs on both normal return and exception throw.',
      tasksBn: [
        'Normal Return এবং Throw Error বাটন রাখো।',
        'উভয় ক্ষেত্রেই `~FileGuard()` ক্লোজ হওয়ার লগ দেখাও।',
      ],
      tasksEn: [
        'Add Normal Return and Throw Error buttons.',
        'Verify `~FileGuard()` executes deterministically in both paths.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="fgRun(false)">Normal</button>
  <button type="button" onclick="fgRun(true)">Throw</button>
  <pre id="fgOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="fgRun(false)" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Normal Return</button>
    <button type="button" onclick="fgRun(true)" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">Throw Exception</button>
  </div>
  <pre id="fgOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function fgRun(isErr) {
    document.getElementById('fgOut').textContent = isErr
      ? '1. FileGuard("data.txt") opened\\n2. throw std::runtime_error("boom")\\n3. ~FileGuard() closed data.txt\\n4. caught in main()'
      : '1. FileGuard("data.txt") opened\\n2. Processing succeeded\\n3. ~FileGuard() closed data.txt';
  }
  fgRun(false);
</script>`,
      hintBn: 'দুই পথেই ৩ নম্বর ধাপে `~FileGuard()` লগ করো।',
      hintEn: 'Log `~FileGuard()` cleanup before leaving scope in both branches.',
    },
  },

  'namespaces-modules': {
    shortTitleBn: 'Namespaces ও Modules',
    shortTitleEn: 'Namespaces & Modules',
    exercise: {
      promptBn: 'একটি nested namespace ও alias সিমুলেটর বানাও (`devschool::math::add`)।',
      promptEn: 'Generate valid C++17 nested namespace syntax and call expressions.',
      cppExample: `namespace devschool::math {
    constexpr int add(int a, int b) { return a + b; }
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="nsName" value="devschool::math" oninput="genNs()" />
  <pre id="nsgOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="nsName" value="devschool::math" oninput="genNs()" style="width:180px;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="nsgOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function genNs() {
    const ns = document.getElementById('nsName').value.trim() || 'app::core';
    document.getElementById('nsgOut').textContent =
      'namespace ' + ns + ' {\\n  constexpr int version{1};\\n}\\n// Alias: namespace a = ' + ns + ';';
  }
  genNs();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'হেডার ফাইলে (`.hpp`) `using namespace std;` লেখা উচিত নয় কেন?',
          questionEn: 'Why should `using namespace std;` never appear at global scope inside a header file?',
          explanationBn: 'হেডার include করা সব ফাইলের গ্লোবাল স্কোপে নাম সংঘর্ষ (name collision) তৈরি করে।',
          explanationEn: 'It pollutes the global namespace of every source file that includes the header.',
          options: [
            { textBn: 'সব ইনক্লুডকারী ফাইলে name collision তৈরি করে', textEn: 'Pollutes every includer and risks name collisions', isCorrect: true },
            { textBn: 'কম্পাইল সম্পূর্ণ বন্ধ হয়ে যায়', textEn: 'It is a syntax error', isCorrect: false },
            { textBn: 'মেমোরি দ্বিগুণ লাগে', textEn: 'Doubles binary size', isCorrect: false },
            { textBn: 'std::cout কাজ করে না', textEn: 'Disables std::cout', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `.hpp` vs `.cppm` (C++20 Module) তুলনা কার্ড বানাও।',
      briefEn: 'Create a quick switcher comparing classic header+source layout vs C++20 modules.',
      tasksBn: [
        'Classic Header ও C++20 Module বাটন রাখো।',
        'উভয়ের ফাইল গঠন ও বিল্ড সুবিধা দেখাও।',
      ],
      tasksEn: [
        'Provide buttons toggling between classic headers and C++20 modules.',
        'Display file layout and build-time implications.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="hm('cppm')">C++20 Module</button>
  <pre id="hmOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="hm('hpp')" style="padding:4px 9px;background:#475569;color:#fff;border:none;border-radius:4px;cursor:pointer;">Classic (.hpp/.cpp)</button>
    <button type="button" onclick="hm('cppm')" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">C++20 (.cppm)</button>
  </div>
  <pre id="hmOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function hm(k) {
    document.getElementById('hmOut').textContent = k === 'hpp'
      ? 'math.hpp (#pragma once)\\nmath.cpp (#include "math.hpp")\\nPro: universal toolchain support'
      : 'math.cppm (export module math;)\\nmain.cpp  (import math;)\\nPro: no macro leaks, faster rebuilds';
  }
  hm('cppm');
</script>`,
      hintBn: 'দুই মোডের সুবিধা ও ফাইল স্ট্রাকচার স্পষ্টভাবে দেখাও।',
      hintEn: 'Highlight file extensions and key advantages for each mode.',
    },
  },

  'templates-basics': {
    shortTitleBn: 'Templates Basics',
    shortTitleEn: 'Templates Basics',
    exercise: {
      promptBn: 'একটি জেনেরিক `clampValue<T>(val, lo, hi)` ফাংশন টেমপ্লেটের আচরণ পরীক্ষা করো।',
      promptEn: 'Simulate a generic `clampValue<T>(val, lo, hi)` function template across numeric inputs.',
      cppExample: `template <typename T>
T clampValue(T v, T lo, T hi) {
    return (v < lo) ? lo : (v > hi) ? hi : v;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="clV" type="number" value="150" oninput="runCl()" />
  <pre id="clOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="font-size:13px;">val: <input id="clV" type="number" value="150" oninput="runCl()" style="width:70px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /> (bounds 0..100)</label>
  <pre id="clOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function runCl() {
    const v = Number(document.getElementById('clV').value) || 0;
    const res = v < 0 ? 0 : v > 100 ? 100 : v;
    document.getElementById('clOut').textContent = 'clampValue<int>(' + v + ', 0, 100) -> ' + res;
  }
  runCl();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++20-এ `template <typename T>` না লিখে কোন সংক্ষিপ্ত ফাংশন টেমপ্লেট সিনট্যাক্স ব্যবহার করা যায়?',
          questionEn: 'What C++20 syntax creates an abbreviated function template without writing `template <typename T>`?',
          explanationBn: 'প্যারামিটারে `auto` ব্যবহার করলে কম্পাইলার স্বয়ংক্রিয়ভাবে ফাংশন টেমপ্লেট বানিয়ে নেয়।',
          explanationEn: 'Using `auto` in function parameters creates an abbreviated function template in C++20.',
          options: [
            { textBn: 'auto f(const auto& a, const auto& b)', textEn: 'auto f(const auto& a, const auto& b)', isCorrect: true },
            { textBn: 'var f(var a, var b)', textEn: 'var f(var a, var b)', isCorrect: false },
            { textBn: 'any f(any a, any b)', textEn: 'any f(any a, any b)', isCorrect: false },
            { textBn: 'generic f(T a, T b)', textEn: 'generic f(T a, T b)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `Pair<A, B>` জেনেরিক ক্লাস মেকার বানাও যা ইনপুট টাইপ অনুযায়ী CTAD আউটপুট দেখাবে।',
      briefEn: 'Build a `Pair<A, B>` CTAD explorer showing deduced template arguments for different value pairs.',
      tasksBn: [
        'তিনটি উদাহরণ বাটন রাখো (`int+double`, `string+int`, `bool+char`)।',
        'প্রতিটির জন্য C++17 CTAD ডিডাক্টেড টাইপ দেখাও।',
      ],
      tasksEn: [
        'Provide buttons for `int+double`, `string+int`, and `bool+char`.',
        'Print the exact deduced `Pair<First, Second>` specialization.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="prShow('id')">int, double</button>
  <pre id="prOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="prShow('id')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">(1, 2.5)</button>
    <button type="button" onclick="prShow('si')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">("Age", 21)</button>
    <button type="button" onclick="prShow('bc')" style="padding:4px 8px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">(true, \'A\')</button>
  </div>
  <pre id="prOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const PRM = {
    id: 'Pair p{1, 2.5}; -> deduced Pair<int, double>',
    si: 'Pair p{std::string{"Age"}, 21}; -> Pair<std::string, int>',
    bc: 'Pair p{true, \'A\'}; -> deduced Pair<bool, char>'
  };
  function prShow(k) { document.getElementById('prOut').textContent = PRM[k]; }
  prShow('id');
</script>`,
      hintBn: 'লুকআপ অবজেক্টে প্রতিটি কলের বিপরীতে deduced টাইপ স্ট্রিং রাখো।',
      hintEn: 'Map each preset key to its CTAD-deduced template specialization.',
    },
  },

  'std-vector-array': {
    shortTitleBn: 'std::vector ও array',
    shortTitleEn: 'std::vector & array',
    exercise: {
      promptBn: '`std::vector` এ `reserve(8)` করলে লুপে push করার সময় বারবার reallocation বন্ধ হয় — তা সিমুলেট করো।',
      promptEn: 'Simulate calling `reserve(8)` on a `std::vector` to avoid repeated reallocations.',
      cppExample: `std::vector<int> v;
v.reserve(8);
for (int i = 0; i < 6; ++i) v.push_back(i);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="resSim(true)">With reserve(8)</button>
  <pre id="resOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="resSim(false)" style="padding:4px 8px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">No reserve</button>
    <button type="button" onclick="resSim(true)" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">reserve(8)</button>
  </div>
  <pre id="resOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function resSim(useRes) {
    let cap = useRes ? 8 : 0, allocs = useRes ? 1 : 0;
    for (let sz = 0; sz < 8; ++sz) {
      if (sz === cap) { cap = cap === 0 ? 1 : cap * 2; ++allocs; }
    }
    document.getElementById('resOut').textContent =
      'Pushed 8 items | final cap=' + cap + ' | allocations=' + allocs;
  }
  resSim(true);
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন কন্টেইনারটি ফিক্সড কম্পাইল-টাইম সাইজের ডেটার জন্য স্ট্যাকে কোনো হিপ অ্যালোকেশন ছাড়াই ব্যবহৃত হয়?',
          questionEn: 'Which container stores a fixed compile-time number of elements directly on the stack with zero heap allocation?',
          explanationBn: '`std::array<T, N>` হলো নিরাপদ C++-স্টাইল ফিক্সড অ্যারে যার সাইজ কম্পাইল টাইমে নির্দিষ্ট থাকে।',
          explanationEn: '`std::array<T, N>` wraps a fixed-size stack array with STL iterators and `.size()`.',
          options: [
            { textBn: 'std::array<T, N>', textEn: 'std::array<T, N>', isCorrect: true },
            { textBn: 'std::vector<T>', textEn: 'std::vector<T>', isCorrect: false },
            { textBn: 'std::map<K, V>', textEn: 'std::map<K, V>', isCorrect: false },
            { textBn: 'std::set<T>', textEn: 'std::set<T>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `std::span` স্লাইস টুল বানাও যা মূল ভেক্টর কপি না করেই `subspan(offset, count)` দেখাবে।',
      briefEn: 'Create a zero-copy `std::span::subspan(offset, count)` slice previewer over a base array.',
      tasksBn: [
        'offset ও count ইনপুট দাও।',
        'মূল অ্যারের কোনো কপি ছাড়াই স্লাইস ও তার যোগফল দেখাও।',
      ],
      tasksEn: [
        'Accept offset and count controls.',
        'Display the sliced view and its sum over `[10, 20, 30, 40, 50, 60]`.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="spO" type="number" value="1" min="0" max="5" oninput="spRun()" />
  <pre id="spOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;font-size:12px;">
    offset: <input id="spO" type="number" value="1" min="0" max="5" oninput="spRun()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    count: <input id="spC" type="number" value="3" min="0" max="6" oninput="spRun()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  </div>
  <pre id="spOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const BASE = [10, 20, 30, 40, 50, 60];
  function spRun() {
    const o = Math.max(0, Math.min(BASE.length, Number(document.getElementById('spO').value) || 0));
    const c = Math.max(0, Math.min(BASE.length - o, Number(document.getElementById('spC').value) || 0));
    const sub = BASE.slice(o, o + c);
    const sum = sub.reduce((a, b) => a + b, 0);
    document.getElementById('spOut').textContent =
      'subspan(' + o + ', ' + c + ') = [' + sub.join(', ') + ']\\nsum = ' + sum + ' (zero copy!)';
  }
  spRun();
</script>`,
      hintBn: 'offset এবং count কে ভেক্টরের সীমার ভেতরে clamp করে `slice(o, o + c)` দেখাও।',
      hintEn: 'Clamp offset and count to array bounds before slicing.',
    },
  },
}
