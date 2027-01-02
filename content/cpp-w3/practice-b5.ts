import type { CppPracticeDef } from './types'

export const CPP_PRACTICE_B5: Record<string, CppPracticeDef> = {
  'std-map-set': {
    shortTitleBn: 'std::map ও std::set',
    shortTitleEn: 'std::map & std::set',
    exercise: {
      promptBn: 'একটি অ্যারে থেকে ডুপ্লিকেট বাদ দিয়ে ইউনিক ও সর্টেড `std::set` তৈরি করো।',
      promptEn: 'Deduplicate and sort a list of numbers like a `std::set<int>`.',
      cppExample: `std::vector<int> raw{5, 2, 5, 1, 2, 9};
std::set<int> uniq(raw.begin(), raw.end()); // {1, 2, 5, 9}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="stRaw" value="5 2 5 1 2 9" oninput="mkSet()" />
  <pre id="stOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="stRaw" value="5 2 5 1 2 9" oninput="mkSet()" style="width:100%;box-sizing:border-box;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="stOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function mkSet() {
    const nums = document.getElementById('stRaw').value.trim().split(/\\s+/).map(Number).filter(n => !Number.isNaN(n));
    const uniq = Array.from(new Set(nums)).sort((a, b) => a - b);
    document.getElementById('stOut').textContent = 'std::set: {' + uniq.join(', ') + '} (size=' + uniq.length + ')';
  }
  mkSet();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++17-এ ম্যাপের কী ও ভ্যালু একসাথে ভেঙে লুপ করার পরিষ্কার সিনট্যাক্স কোনটি?',
          questionEn: 'Which C++17 feature cleanly unpacks key-value pairs inside a range-based `for` over a map?',
          explanationBn: 'Structured bindings (`const auto& [k, v]`) সরাসরি কী ও ভ্যালু আলাদা করে দেয়।',
          explanationEn: 'Structured bindings (`const auto& [key, val]`) avoid verbose `.first`/`.second`.',
          options: [
            { textBn: 'for (const auto& [k, v] : map)', textEn: 'for (const auto& [k, v] : map)', isCorrect: true },
            { textBn: 'for (auto k, v : map)', textEn: 'for (auto k, v : map)', isCorrect: false },
            { textBn: 'for (map.each((k, v)))', textEn: 'for (map.each((k, v)))', isCorrect: false },
            { textBn: 'for (int k : map)', textEn: 'for (int k : map)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ফোনবুক লুকআপ টুল বানাও যা `contains()` দিয়ে নিরাপদে নম্বর খুঁজে বের করবে (মিসিং কী ইনসার্ট না করে)।',
      briefEn: 'Build a read-only phonebook lookup simulating `std::unordered_map::contains()`.',
      tasksBn: [
        'তিনটি নাম (Arif, Nila, Rafi) ম্যাপে রাখো।',
        'সার্চ ইনপুটে নাম লিখে নিরাপদ লুকআপ রেজাল্ট দেখাও।',
      ],
      tasksEn: [
        'Seed a map with Arif, Nila, and Rafi.',
        'Return the number if present or a safe miss message without mutating the map.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="pbQ" value="Arif" oninput="pbFind()" />
  <pre id="pbOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="pbQ" value="Arif" oninput="pbFind()" style="width:100%;box-sizing:border-box;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="pbOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const PB = { Arif: '01711-000111', Nila: '01812-222333', Rafi: '01913-444555' };
  function pbFind() {
    const q = document.getElementById('pbQ').value.trim();
    const out = document.getElementById('pbOut');
    if (Object.prototype.hasOwnProperty.call(PB, q)) out.textContent = 'contains("' + q + '") = true -> ' + PB[q];
    else out.textContent = 'contains("' + q + '") = false (map size unchanged: 3)';
  }
  pbFind();
</script>`,
      hintBn: '`hasOwnProperty` দিয়ে চেক করে না পেলে ম্যাপ পরিবর্তন কোরো না।',
      hintEn: 'Check membership safely without inserting missing keys.',
    },
  },

  'std-stack-queue-pair': {
    shortTitleBn: 'stack, queue ও pair',
    shortTitleEn: 'stack, queue & pair',
    exercise: {
      promptBn: '`std::stack` ব্যবহার করে একটি ব্র্যাকেট ব্যালেন্স চেকার (`()`, `{}`, `[]`) সিমুলেট করো।',
      promptEn: 'Simulate balanced-bracket validation using a `std::stack<char>`.',
      cppExample: `std::stack<char> st;
for (char c : s) {
    if (c == '(' || c == '[' || c == '{') st.push(c);
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="brIn" value="{[()]}" oninput="chkBr()" />
  <pre id="brOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="brIn" value="{[()]}" oninput="chkBr()" style="width:100%;box-sizing:border-box;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="brOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function chkBr() {
    const s = document.getElementById('brIn').value;
    const st = [], map = { ')': '(', ']': '[', '}': '{' };
    let ok = true;
    for (const c of s) {
      if (c === '(' || c === '[' || c === '{') st.push(c);
      else if (map[c]) { if (st.pop() !== map[c]) { ok = false; break; } }
    }
    ok = ok && st.length === 0;
    document.getElementById('brOut').textContent = 'isBalanced = ' + ok;
  }
  chkBr();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++ STL-এ **min-heap** বানাতে কোন `priority_queue` ডিক্লেয়ারেশনটি সঠিক?',
          questionEn: 'Which declaration creates a min-heap using `std::priority_queue`?',
          explanationBn: '`std::greater<int>` কম্পারেটর দিলে সবচেয়ে ছোট মানটি শীর্ষে (`top()`) থাকে।',
          explanationEn: 'Passing `std::vector<int>` and `std::greater<int>` reverses the heap to a min-heap.',
          options: [
            { textBn: 'std::priority_queue<int, std::vector<int>, std::greater<int>>', textEn: 'std::priority_queue<int, std::vector<int>, std::greater<int>>', isCorrect: true },
            { textBn: 'std::priority_queue<int, min>', textEn: 'std::priority_queue<int, min>', isCorrect: false },
            { textBn: 'std::min_heap<int>', textEn: 'std::min_heap<int>', isCorrect: false },
            { textBn: 'std::priority_queue<int>', textEn: 'std::priority_queue<int>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি টাস্ক প্রিয়োরিটি কিউ বানাও যেখানে সবচেয়ে ছোট নম্বর (highest priority) আগে প্রসেস হবে (Min-Heap)।',
      briefEn: 'Build a min-heap task scheduler that always dequeues the lowest priority number first.',
      tasksBn: [
        'টাস্ক নাম ও প্রায়োরিটি দিয়ে যোগ করার বাটন রাখো।',
        'Pop Next চাপলে সবচেয়ে কম প্রায়োরিটির টাস্কটি বের করে দেখাও।',
      ],
      tasksEn: [
        'Allow adding labeled tasks with numeric priorities.',
        'Pop the task with the smallest priority number first.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="tqPop()">Pop Min Task</button>
  <pre id="tqOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="tqName" value="Backup" style="width:90px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="tqPrio" type="number" value="1" style="width:55px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="tqAdd()" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Push</button>
    <button type="button" onclick="tqPop()" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">Pop Min</button>
  </div>
  <pre id="tqOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const tq = [{ p: 3, n: 'Logs' }, { p: 2, n: 'Email' }];
  function tqDraw(note) {
    tq.sort((a, b) => a.p - b.p);
    document.getElementById('tqOut').textContent =
      'next top(): ' + (tq.length ? '(' + tq[0].p + ', "' + tq[0].n + '")' : 'empty') + '\\n' + note;
  }
  function tqAdd() {
    tq.push({ p: Number(document.getElementById('tqPrio').value) || 0, n: document.getElementById('tqName').value.trim() || 'Job' });
    tqDraw('Pushed!');
  }
  function tqPop() {
    if (!tq.length) return tqDraw('Queue empty');
    const item = tq.shift();
    tqDraw('Processed: ' + item.n + ' (prio ' + item.p + ')');
  }
  tqDraw('Ready');
</script>`,
      hintBn: 'প্রায়োরিটি অনুযায়ী অ্যাসেন্ডিং সর্ট করে সামনে থেকে `shift()` করো।',
      hintEn: 'Keep entries ordered by lowest priority and dequeue from the front.',
    },
  },

  'iterators-algorithms': {
    shortTitleBn: 'Iterators ও <algorithm>',
    shortTitleEn: 'Iterators & <algorithm>',
    exercise: {
      promptBn: '`std::erase(v, val)` (C++20) এর মতো একটি লিস্ট থেকে নির্দিষ্ট মান সব জায়গা থেকে মুছে ফেলো।',
      promptEn: 'Simulate C++20 `std::erase(v, target)` removing all matching elements in one call.',
      cppExample: `std::vector<int> v{3, 7, 2, 7, 9};
std::erase(v, 7); // {3, 2, 9}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="erVal" type="number" value="7" />
  <button type="button" onclick="erDo()">std::erase</button>
  <pre id="erOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="erVal" type="number" value="7" style="width:65px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="erDo()" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">std::erase</button>
    <button type="button" onclick="erRst()" style="padding:4px 9px;background:#475569;color:#fff;border:none;border-radius:4px;cursor:pointer;">Reset</button>
  </div>
  <pre id="erOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let erArr = [3, 7, 2, 7, 9, 7];
  function erShow(note) { document.getElementById('erOut').textContent = 'v = [' + erArr.join(', ') + ']\\n' + note; }
  function erDo() {
    const t = Number(document.getElementById('erVal').value);
    const before = erArr.length;
    erArr = erArr.filter(x => x !== t);
    erShow('erased ' + (before - erArr.length) + ' element(s)');
  }
  function erRst() { erArr = [3, 7, 2, 7, 9, 7]; erShow('reset'); }
  erShow('ready');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++20-এ `std::sort(v.begin(), v.end())`-এর সংক্ষিপ্ত আধুনিক রূপ কোনটি?',
          questionEn: 'What is the shorter C++20 ranges equivalent of `std::sort(v.begin(), v.end())`?',
          explanationBn: '`<algorithm>` হেডারেই `std::ranges::sort(v)` সরাসরি কন্টেইনার নেয়।',
          explanationEn: '`std::ranges::sort(v)` accepts the container directly without iterator pairs.',
          options: [
            { textBn: 'std::ranges::sort(v)', textEn: 'std::ranges::sort(v)', isCorrect: true },
            { textBn: 'v.sortAll()', textEn: 'v.sortAll()', isCorrect: false },
            { textBn: 'std::sort_vec(v)', textEn: 'std::sort_vec(v)', isCorrect: false },
            { textBn: 'sort<v>()', textEn: 'sort<v>()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `min / max / avg` অ্যানালাইজার বানাও যা কমা-সেপারেটেড সংখ্যায় `min_element`, `max_element` ও `accumulate` দেখাবে।',
      briefEn: 'Build a stats analyzer mirroring `std::minmax_element` and `std::accumulate`.',
      tasksBn: [
        'কমা-সেপারেটেড সংখ্যা ইনপুট দাও।',
        'Min, Max এবং Average হিসাব করে দেখাও।',
      ],
      tasksEn: [
        'Parse comma-separated numbers from an input box.',
        'Compute min, max, sum, and average cleanly.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="mmIn" value="12, 4, 29, 8, 17" oninput="mmRun()" />
  <pre id="mmOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="mmIn" value="12, 4, 29, 8, 17" oninput="mmRun()" style="width:100%;box-sizing:border-box;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="mmOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function mmRun() {
    const nums = document.getElementById('mmIn').value.split(',').map(s => Number(s.trim())).filter(n => !Number.isNaN(n));
    const out = document.getElementById('mmOut');
    if (!nums.length) { out.textContent = 'Enter at least one number'; return; }
    const mn = Math.min(...nums), mx = Math.max(...nums), sum = nums.reduce((a, b) => a + b, 0);
    out.textContent = 'min=' + mn + ' | max=' + mx + ' | sum=' + sum + ' | avg=' + (sum / nums.length).toFixed(2);
  }
  mmRun();
</script>`,
      hintBn: 'খালি ইনপুটের ক্ষেত্রে গার্ড করে তারপর min/max/average বের করো।',
      hintEn: 'Guard against an empty parsed array before computing statistics.',
    },
  },

  'lambdas-closures': {
    shortTitleBn: 'Lambdas ও Closures',
    shortTitleEn: 'Lambdas & Closures',
    exercise: {
      promptBn: 'কাস্টম ল্যাম্বডা কম্পারেটর দিয়ে স্ট্রিং অ্যারে দৈর্ঘ্য অনুযায়ী (ছোট থেকে বড়) সর্ট করো।',
      promptEn: 'Sort strings by length using an inline lambda comparator.',
      cppExample: `std::sort(words.begin(), words.end(),
    [](const auto& a, const auto& b) { return a.size() < b.size(); });`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="lsDo('len')">Sort by Length</button>
  <pre id="lsOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="lsDo('len')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">By Length</button>
    <button type="button" onclick="lsDo('alpha')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Alphabetical</button>
  </div>
  <pre id="lsOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const LS_WORDS = ['algorithm', 'cpp', 'lambda', 'io', 'ranges'];
  function lsDo(mode) {
    const arr = LS_WORDS.slice();
    if (mode === 'len') arr.sort((a, b) => a.length - b.length);
    else arr.sort();
    document.getElementById('lsOut').textContent = '[' + arr.join(', ') + ']';
  }
  lsDo('len');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফাংশনের লোকাল ভ্যারিয়েবল ক্যাপচার করা ল্যাম্বডা যদি ওই ফাংশন থেকে রিটার্ন করা হয়, তবে কোন ক্যাপচার নিরাপদ?',
          questionEn: 'Which capture mode is safe when returning a lambda that outlives the local scope?',
          explanationBn: 'বাই-ভ্যালু ক্যাপচার (`[=]` বা `[x]`) নিরাপদ, কারণ `[&]` dangling reference তৈরি করে।',
          explanationEn: 'Capture by value (`[x]` / `[=]`) copies state safely instead of holding dangling references.',
          options: [
            { textBn: 'বাই-ভ্যালু ([x] বা [=])', textEn: 'By value ([x] or [=])', isCorrect: true },
            { textBn: 'বাই-রেফারেন্স ([&x] বা [&])', textEn: 'By reference ([&x] or [&])', isCorrect: false },
            { textBn: 'পয়েন্টার [&x] ঠিক আছে', textEn: 'Raw pointer to local', isCorrect: false },
            { textBn: 'কোনোটিই নিরাপদ নয়', textEn: 'None are safe', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `makeMultiplier(factor)` ক্লোজার ফ্যাক্টরি বানাও যা রিটার্ন করা ফাংশন দিয়ে ইনপুট গুণ করবে।',
      briefEn: 'Build a `makeMultiplier(factor)` closure factory simulator capturing `factor` by value.',
      tasksBn: [
        '`factor` এবং `value` ইনপুট দাও।',
        'ক্যাপচার্ড ল্যাম্বডার আউটপুট `factor * value` দেখাও।',
      ],
      tasksEn: [
        'Accept `factor` and `value` inputs.',
        'Evaluate the captured closure and display the generated C++ lambda snippet.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="mfF" type="number" value="3" oninput="mfRun()" />
  <pre id="mfOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;font-size:12px;">
    factor: <input id="mfF" type="number" value="3" oninput="mfRun()" style="width:55px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    x: <input id="mfX" type="number" value="14" oninput="mfRun()" style="width:55px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  </div>
  <pre id="mfOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function mfRun() {
    const f = Number(document.getElementById('mfF').value) || 0;
    const x = Number(document.getElementById('mfX').value) || 0;
    document.getElementById('mfOut').textContent =
      'auto mul = [' + f + '](int x) { return x * ' + f + '; };\\nmul(' + x + ') -> ' + (f * x);
  }
  mfRun();
</script>`,
      hintBn: 'ফ্যাক্টরের মান `[f]` হিসেবে ক্যাপচার করে গুণফল প্রিন্ট করো।',
      hintEn: 'Format the captured factor inside `[factor]` and evaluate `factor * x`.',
    },
  },

  'smart-pointers': {
    shortTitleBn: 'Smart Pointers',
    shortTitleEn: 'Smart Pointers',
    exercise: {
      promptBn: '`unique_ptr` মালিকানা স্থানান্তরের পর পুরোনো পয়েন্টার কেন `nullptr` হয়ে যায় তা ডেমো করো।',
      promptEn: 'Trace ownership transfer of a `std::unique_ptr` via `std::move`.',
      cppExample: `auto a = std::make_unique<int>(42);
auto b = std::move(a); // a == nullptr, *b == 42`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="upMv()">std::move(a -> b)</button>
  <pre id="upOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="upMv()" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Toggle std::move</button>
  <pre id="upOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let atA = true;
  function upShow() {
    document.getElementById('upOut').textContent =
      'a = ' + (atA ? '0x88f0 (*a = 42)' : 'nullptr') + '\\n' +
      'b = ' + (atA ? 'nullptr' : '0x88f0 (*b = 42)');
  }
  function upMv() { atA = !atA; upShow(); }
  upShow();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ফাংশনটি `std::shared_ptr` তৈরি করার সবচেয়ে নিরাপদ ও দ্রুত উপায়?',
          questionEn: 'Which helper is preferred for creating a `std::shared_ptr` in a single allocation?',
          explanationBn: '`std::make_shared<T>(args...)` কন্ট্রোল ব্লক ও অবজেক্ট একই অ্যালোকেশনে তৈরি করে।',
          explanationEn: '`std::make_shared<T>` allocates the object and control block together for safety and speed.',
          options: [
            { textBn: 'std::make_shared<T>(...)', textEn: 'std::make_shared<T>(...)', isCorrect: true },
            { textBn: 'std::shared_ptr<T>(new T)', textEn: 'std::shared_ptr<T>(new T)', isCorrect: false },
            { textBn: 'malloc(sizeof(T))', textEn: 'malloc(sizeof(T))', isCorrect: false },
            { textBn: 'std::new_shared<T>()', textEn: 'std::new_shared<T>()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Smart Pointer নির্বাচক টুল বানাও যা তোমার প্রয়োজন অনুযায়ী `unique_ptr`, `shared_ptr`, বা `weak_ptr` সাজেস্ট করবে।',
      briefEn: 'Create a smart pointer decision helper mapping ownership needs to the right pointer type.',
      tasksBn: [
        'Single Owner, Shared Owners ও Cycle Observer বাটন রাখো।',
        'প্রতিটির জন্য সেরা পয়েন্টার ও ১ লাইনের কারণ দেখাও।',
      ],
      tasksEn: [
        'Add buttons for single owner, shared owners, and cycle-breaking observer.',
        'Display the recommended smart pointer type and rationale.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="spPick('one')">Single Owner</button>
  <pre id="spPickOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="spPick('one')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Single Owner</button>
    <button type="button" onclick="spPick('shr')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">Shared Owners</button>
    <button type="button" onclick="spPick('obs')" style="padding:4px 8px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">Break Cycle</button>
  </div>
  <pre id="spPickOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const SPM = {
    one: 'Use std::unique_ptr<T> (std::make_unique)\\nZero overhead, move-only default!',
    shr: 'Use std::shared_ptr<T> (std::make_shared)\\nReference-counted shared lifetime.',
    obs: 'Use std::weak_ptr<T>\\nObserves without owning; call .lock() to read.'
  };
  function spPick(k) { document.getElementById('spPickOut').textContent = SPM[k]; }
  spPick('one');
</script>`,
      hintBn: 'লুকআপ অবজেক্টে তিনটি মালিকানা কেস ও সমাধান রাখো।',
      hintEn: 'Map each ownership scenario to its idiomatic smart pointer recommendation.',
    },
  },
}
