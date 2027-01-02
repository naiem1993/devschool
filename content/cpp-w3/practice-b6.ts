import type { CppPracticeDef } from './types'

export const CPP_PRACTICE_B6: Record<string, CppPracticeDef> = {
  'string-view-optional': {
    shortTitleBn: 'string_view ও optional',
    shortTitleEn: 'string_view & optional',
    exercise: {
      promptBn: '`std::optional<int>` ব্যবহার করে একটি লিস্টে প্রথম জোড় সংখ্যাটি খুঁজে বের করো।',
      promptEn: 'Simulate returning `std::optional<int>` for the first even element in a sequence.',
      cppExample: `std::optional<int> firstEven(const std::vector<int>& v) {
    for (int x : v) if (x % 2 == 0) return x;
    return std::nullopt;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="feIn" value="3 7 12 9" oninput="feRun()" />
  <pre id="feOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="feIn" value="3 7 12 9" oninput="feRun()" style="width:100%;box-sizing:border-box;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="feOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function feRun() {
    const nums = document.getElementById('feIn').value.trim().split(/\\s+/).map(Number).filter(n => !Number.isNaN(n));
    const found = nums.find(x => x % 2 === 0);
    document.getElementById('feOut').textContent =
      found !== undefined ? 'has_value() = true -> ' + found : 'std::nullopt (no even found)';
  }
  feRun();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`std::variant` থেকে বর্তমানে সক্রিয় টাইপটি নিরাপদে প্রসেস করতে কোন স্ট্যান্ডার্ড ফাংশনটি ব্যবহার করা হয়?',
          questionEn: 'Which standard helper safely dispatches on the active alternative inside a `std::variant`?',
          explanationBn: '`std::visit(visitor, variant)` কম্পাইল টাইমে সব টাইপ কাভার হয়েছে কিনা তাও যাচাই করে।',
          explanationEn: '`std::visit` invokes a visitor with the active type and enforces exhaustiveness at compile time.',
          options: [
            { textBn: 'std::visit', textEn: 'std::visit', isCorrect: true },
            { textBn: 'std::switch', textEn: 'std::switch', isCorrect: false },
            { textBn: 'std::cast', textEn: 'std::cast', isCorrect: false },
            { textBn: 'std::unwrap', textEn: 'std::unwrap', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `std::string_view::remove_prefix/suffix` ট্রিমার বানাও যা কপি ছাড়াই স্পেস বাদ দেবে।',
      briefEn: 'Create a zero-copy `string_view` trimmer stripping leading and trailing spaces.',
      tasksBn: [
        'স্পেসসহ একটি টেক্সট ইনপুট রাখো।',
        'ট্রিম করার আগে ও পরের লেন্থ দেখাও।',
      ],
      tasksEn: [
        'Accept input text padded with spaces.',
        'Display trimmed substring and byte length before/after.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="svIn" value="   C++20   " oninput="svRun()" />
  <pre id="svOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="svIn" value="   C++20   " oninput="svRun()" style="width:100%;box-sizing:border-box;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="svOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function svRun() {
    const raw = document.getElementById('svIn').value;
    const tr = raw.trim();
    document.getElementById('svOut').textContent =
      'raw len = ' + raw.length + ' | view len = ' + tr.length + '\\nresult  = "' + tr + '" (0 allocs)';
  }
  svRun();
</script>`,
      hintBn: 'মূল দৈর্ঘ্য ও `trim()` করার পরের দৈর্ঘ্য পাশাপাশি প্রিন্ট করো।',
      hintEn: 'Compare raw `.length` with trimmed `.length`.',
    },
  },

  'file-streams': {
    shortTitleBn: 'File Streams (I/O)',
    shortTitleEn: 'File Streams (I/O)',
    exercise: {
      promptBn: '`std::ofstream` দিয়ে একটি মাল্টি-লাইন টেক্সট ফাইলে লাইন যোগ করো ও মোট লাইন সংখ্যা দেখাও।',
      promptEn: 'Simulate writing lines to a file buffer and reading them back via `std::getline`.',
      cppExample: `std::ofstream out{"log.txt", std::ios::app};
out << "Entry saved\\n";`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="flAdd()">Append Line</button>
  <pre id="flOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="flTxt" value="Saved score 95" style="flex:1;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="flAdd()" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Append</button>
  </div>
  <pre id="flOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const flLines = ['Header: log.txt'];
  function flShow() { document.getElementById('flOut').textContent = flLines.join('\\n') + '\\n--- lines: ' + flLines.length; }
  function flAdd() {
    const t = document.getElementById('flTxt').value.trim();
    if (t) flLines.push(t);
    flShow();
  }
  flShow();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`std::ifstream` অবজেক্ট স্কোপ থেকে বের হলে `.close()` না লিখলে কী ঘটে?',
          questionEn: 'What happens if you omit `.close()` on a local `std::ifstream`?',
          explanationBn: 'RAII নিয়ম অনুযায়ী destructor স্বয়ংক্রিয়ভাবে ফাইল ক্লোজ করে দেয়।',
          explanationEn: 'Its destructor closes the file automatically when leaving scope (RAII).',
          options: [
            { textBn: 'Destructor নিজেই নিরাপদে ফাইল ক্লোজ করে দেয়', textEn: 'Its destructor closes the file automatically', isCorrect: true },
            { textBn: 'ফাইল চিরকাল লক থাকে', textEn: 'The file stays locked forever', isCorrect: false },
            { textBn: 'কম্পাইল এরর দেয়', textEn: 'Causes a compile error', isCorrect: false },
            { textBn: 'ফাইল ডিলিট হয়ে যায়', textEn: 'Deletes the file', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি লাইন-ওয়ার্ড-ক্যারেক্টার (`wc`) কাউন্টার বানাও যা মাল্টি-লাইন টেক্সটের স্ট্যাটস দেখাবে।',
      briefEn: 'Build an in-browser `wc` analyzer mirroring reading a stream via `std::getline`.',
      tasksBn: [
        'একটি textarea-তে একাধিক লাইন লিখতে দাও।',
        'Lines, Words এবং Characters হিসাব করে দেখাও।',
      ],
      tasksEn: [
        'Provide a multiline textarea input.',
        'Compute line, word, and character counts in real time.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <textarea id="wcIn" rows="3" oninput="wcRun()">Hello C++20
File streams</textarea>
  <pre id="wcOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <textarea id="wcIn" rows="3" oninput="wcRun()" style="width:100%;box-sizing:border-box;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;">Hello C++20
File streams rock!</textarea>
  <pre id="wcOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function wcRun() {
    const txt = document.getElementById('wcIn').value;
    const lines = txt ? txt.split('\\n').length : 0;
    const words = txt.trim() ? txt.trim().split(/\\s+/).length : 0;
    document.getElementById('wcOut').textContent = 'lines=' + lines + ' | words=' + words + ' | chars=' + txt.length;
  }
  wcRun();
</script>`,
      hintBn: 'খালি টেক্সটে লাইন/ওয়ার্ড সংখ্যা ০ দেখাতে গার্ড ব্যবহার করো।',
      hintEn: 'Guard empty strings so line and word counts stay 0.',
    },
  },

  'ranges-concepts': {
    shortTitleBn: 'Ranges ও Concepts',
    shortTitleEn: 'Ranges & Concepts',
    exercise: {
      promptBn: '`std::views::iota(1, N)` দিয়ে সংখ্যা জেনারেট করে `filter` ও `reverse` পাইপলাইন দেখাও।',
      promptEn: 'Simulate `std::views::iota(1, N) | filter(odd) | reverse`.',
      cppExample: `for (int x : std::views::iota(1, 10)
             | std::views::filter([](int n){ return n % 2; })
             | std::views::reverse) {}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="ioN" type="number" value="10" min="2" max="20" oninput="ioRun()" />
  <pre id="ioRst"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="font-size:13px;">N: <input id="ioN" type="number" value="10" min="2" max="20" oninput="ioRun()" style="width:60px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  <pre id="ioRst" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function ioRun() {
    const n = Math.max(2, Math.min(20, Number(document.getElementById('ioN').value) || 10));
    const arr = [];
    for (let i = 1; i < n; ++i) if (i % 2 === 1) arr.push(i);
    arr.reverse();
    document.getElementById('ioRst').textContent = 'iota(1,' + n + ') | odd | reverse -> [' + arr.join(', ') + ']';
  }
  ioRun();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++20 Ranges পাইপলাইনে একাধিক অ্যাডাপ্টার যুক্ত করতে কোন অপারেটর ব্যবহার করা হয়?',
          questionEn: 'Which operator composes C++20 range view adaptors into a pipeline?',
          explanationBn: 'পাইপ অপারেটর `|` (যেমন `nums | std::views::filter(...) | std::views::take(3)`).',
          explanationEn: 'The pipe operator `|` chains range adaptors left to right.',
          options: [
            { textBn: '| (pipe operator)', textEn: '| (pipe operator)', isCorrect: true },
            { textBn: '>>', textEn: '>>', isCorrect: false },
            { textBn: '->', textEn: '->', isCorrect: false },
            { textBn: '::', textEn: '::', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Concept চেকার বানাও যা `int`, `double` এবং `std::string` কোন কোন C++20 Concept পাস করে তা দেখাবে।',
      briefEn: 'Build a C++20 Concept checker showing whether `int`, `double`, and `string` satisfy standard concepts.',
      tasksBn: [
        'তিনটি টাইপের বাটন দাও।',
        '`std::integral`, `std::floating_point` ও `std::equality_comparable` ফলাফল দেখাও।',
      ],
      tasksEn: [
        'Add buttons for `int`, `double`, and `std::string`.',
        'Print pass/fail for `integral`, `floating_point`, and `equality_comparable`.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="cpChk('int')">int</button>
  <pre id="cpOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="cpChk('int')" style="padding:4px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">int</button>
    <button type="button" onclick="cpChk('dbl')" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">double</button>
    <button type="button" onclick="cpChk('str')" style="padding:4px 9px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">std::string</button>
  </div>
  <pre id="cpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const CPM = {
    int: 'integral: PASS\\nfloating_point: FAIL\\nequality_comparable: PASS',
    dbl: 'integral: FAIL\\nfloating_point: PASS\\nequality_comparable: PASS',
    str: 'integral: FAIL\\nfloating_point: FAIL\\nequality_comparable: PASS'
  };
  function cpChk(k) { document.getElementById('cpOut').textContent = CPM[k]; }
  cpChk('int');
</script>`,
      hintBn: 'প্রতিটি টাইপের জন্য তিনটি Concept-এর PASS/FAIL ম্যাপ করে দেখাও।',
      hintEn: 'Use a lookup map containing the concept results for each type.',
    },
  },

  'concurrency-threads': {
    shortTitleBn: 'Concurrency ও Threads',
    shortTitleEn: 'Concurrency & Threads',
    exercise: {
      promptBn: '`std::async` দিয়ে ৩টি প্যারালাল টাস্ক চালালে মোট সময় কীভাবে কমে তা সিমুলেট করো।',
      promptEn: 'Compare sequential vs parallel `std::async` execution time across 3 jobs.',
      cppExample: `auto f1 = std::async(std::launch::async, job1);
auto f2 = std::async(std::launch::async, job2);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="asSim(true)">Run Parallel</button>
  <pre id="asOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="asSim(false)" style="padding:4px 9px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">Sequential</button>
    <button type="button" onclick="asSim(true)" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Parallel (async)</button>
  </div>
  <pre id="asOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function asSim(par) {
    document.getElementById('asOut').textContent = par
      ? 'Tasks: [200ms, 300ms, 250ms]\\nParallel total = max(200,300,250) = 300 ms!'
      : 'Tasks: [200ms, 300ms, 250ms]\\nSequential total = 200+300+250 = 750 ms';
  }
  asSim(true);
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একাধিক মিউটেক্স একসাথে ডেডলক ছাড়াই লক করতে C++17-এর কোন গার্ডটি সেরা?',
          questionEn: 'Which C++17 RAII lock guard locks multiple mutexes simultaneously without deadlock?',
          explanationBn: '`std::scoped_lock lock(m1, m2);` ডেডলক-মুক্ত অ্যালগরিদমে সব মিউটেক্স লক করে।',
          explanationEn: '`std::scoped_lock` uses a deadlock-avoidance algorithm to acquire multiple mutexes safely.',
          options: [
            { textBn: 'std::scoped_lock', textEn: 'std::scoped_lock', isCorrect: true },
            { textBn: 'std::raw_lock', textEn: 'std::raw_lock', isCorrect: false },
            { textBn: 'std::atomic_lock', textEn: 'std::atomic_lock', isCorrect: false },
            { textBn: 'std::spin_guard', textEn: 'std::spin_guard', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `std::atomic` কাউন্টার ও `mutex` ডিসিশন গাইড বানাও যা কোন পরিস্থিতিতে কোনটি ভালো তা দেখাবে।',
      briefEn: 'Build a concurrency primitive selector mapping use cases to `atomic`, `scoped_lock`, or `async`.',
      tasksBn: [
        'Counter, Multi-Field State ও Background Result বাটন রাখো।',
        'প্রতিটির জন্য সেরা C++20 টুল দেখাও।',
      ],
      tasksEn: [
        'Add buttons for simple counter, multi-field state, and returning a background result.',
        'Display the recommended C++ synchronization primitive.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="cnPick('cnt')">Counter</button>
  <pre id="cnOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="cnPick('cnt')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Counter</button>
    <button type="button" onclick="cnPick('mul')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">Multi-Field</button>
    <button type="button" onclick="cnPick('bg')" style="padding:4px 8px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">Future Value</button>
  </div>
  <pre id="cnOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const CNM = {
    cnt: 'Use std::atomic<int> — lock-free and fastest!',
    mul: 'Use std::mutex + std::scoped_lock — atomic across fields.',
    bg:  'Use std::async(std::launch::async, ...) -> std::future<T>'
  };
  function cnPick(k) { document.getElementById('cnOut').textContent = CNM[k]; }
  cnPick('cnt');
</script>`,
      hintBn: 'লুকআপ অবজেক্টে তিনটি কেসের জন্য উপযুক্ত C++ প্রিমিটিভ রাখো।',
      hintEn: 'Map each concurrency scenario to its matching standard library primitive.',
    },
  },

  'fast-io-cp': {
    shortTitleBn: 'Fast I/O ও CP Template',
    shortTitleEn: 'Fast I/O & CP Template',
    exercise: {
      promptBn: 'একটি কাস্টমাইজযোগ্য CP টেমপ্লেট জেনারেটর বানাও (multi-test toggle ও Fast I/Oসহ)।',
      promptEn: 'Build a toggleable Competitive Programming C++20 boilerplate generator.',
      cppExample: `std::ios::sync_with_stdio(false);
std::cin.tie(nullptr);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <label><input id="cpMulti" type="checkbox" checked onchange="genCp()" /> Multi-test</label>
  <pre id="cpTplOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="font-size:13px;"><input id="cpMulti" type="checkbox" checked onchange="genCp()" /> Multi-test (<code>int t; cin &gt;&gt; t;</code>)</label>
  <pre id="cpTplOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function genCp() {
    const m = document.getElementById('cpMulti').checked;
    document.getElementById('cpTplOut').textContent =
      'std::ios::sync_with_stdio(false);\\nstd::cin.tie(nullptr);\\n' +
      (m ? 'int t{}; std::cin >> t;\\nwhile (t--) solve();' : 'solve();');
  }
  genCp();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কম্পিটিটিভ প্রোগ্রামিংয়ে `10^12` পর্যন্ত যোগফল রাখতে কোন ইন্টিজার টাইপটি নিরাপদ?',
          questionEn: 'Which integer type safely stores sums up to `10^12` (or `10^18`) without overflowing 32-bit `int`?',
          explanationBn: '৬৪-বিট `long long` প্রায় `9 × 10^18` পর্যন্ত মান ধরে রাখতে পারে।',
          explanationEn: 'Signed 64-bit `long long` holds values up to ~`9 × 10^18`.',
          options: [
            { textBn: 'long long', textEn: 'long long', isCorrect: true },
            { textBn: 'int', textEn: 'int', isCorrect: false },
            { textBn: 'short', textEn: 'short', isCorrect: false },
            { textBn: 'char', textEn: 'char', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Time Complexity বাজেট ক্যালকুলেটর বানাও যা `N` ইনপুটের ওপর `O(N)`, `O(N log N)`, ও `O(N^2)` অপারেশন দেখাবে (১ সেকেন্ড ≈ `10^8` ops)।',
      briefEn: 'Create a CP time-complexity budget estimator comparing `O(N)`, `O(N log N)`, and `O(N^2)` against ~10⁸ ops/sec.',
      tasksBn: [
        '`N` সিলেক্ট করার অপশন দাও (`10^3`, `10^5`, `10^6`)।',
        'প্রতিটি কমপ্লেক্সিটিতে AC হবে নাকি TLE হবে তা দেখাও।',
      ],
      tasksEn: [
        'Offer presets for `N = 10^3`, `10^5`, and `10^6`.',
        'Label each complexity as AC or TLE relative to ~10⁸ operations per second.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="tcRun(100000)">N = 10^5</button>
  <pre id="tcOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="tcRun(1000)" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">10^3</button>
    <button type="button" onclick="tcRun(100000)" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">10^5</button>
    <button type="button" onclick="tcRun(1000000)" style="padding:4px 8px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">10^6</button>
  </div>
  <pre id="tcOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function tag(ops) { return ops <= 1e8 ? 'AC' : 'TLE'; }
  function tcRun(n) {
    const nlogn = Math.round(n * Math.log2(n));
    const n2 = n * n;
    document.getElementById('tcOut').textContent =
      'N = ' + n.toLocaleString() + '\\n' +
      'O(N)       -> ' + n.toExponential(1) + ' (' + tag(n) + ')\\n' +
      'O(N log N) -> ' + nlogn.toExponential(1) + ' (' + tag(nlogn) + ')\\n' +
      'O(N^2)     -> ' + n2.toExponential(1) + ' (' + tag(n2) + ')';
  }
  tcRun(100000);
</script>`,
      hintBn: 'অপারেশন সংখ্যা `1e8`-এর কম বা সমান হলে AC, বেশি হলে TLE দেখাও।',
      hintEn: 'Compare estimated operation counts against the `1e8` threshold.',
    },
  },
}
