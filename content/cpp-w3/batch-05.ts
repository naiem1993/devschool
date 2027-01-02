import type { CppChapterDef } from './types'

export const CPP_BATCH_05: CppChapterDef[] = [
  {
    slug: 'std-map-set',
    groupKey: 'cpp-stl',
    sortOrder: 21,
    titleBn: 'C++ std::map, std::unordered_map ও std::set',
    titleEn: 'C++ std::map, std::unordered_map & std::set',
    shortTitleBn: 'std::map ও std::set',
    shortTitleEn: 'std::map & std::set',
    contentBn: `কী-ভ্যালু লুকআপ আর ইউনিক এলিমেন্ট সংরক্ষণের জন্য STL-এ আছে **\`std::map\`** (সর্টেড), **\`std::unordered_map\`** (হ্যাশ টেবিল, গড়ে \`O(1)\`), এবং **\`std::set\` / \`std::unordered_set\`**!

## ১. \`std::unordered_map\` বনাম \`std::map\`

| কন্টেইনার | ভেতরের কাঠামো | গড় সার্চ সময় | ক্রম (Order) |
| --- | --- | --- | --- |
| \`std::unordered_map\` | Hash table | **\`O(1)\`** | অনির্দিষ্ট |
| \`std::map\` | Balanced BST (Red-Black) | \`O(log n)\` | **সর্টেড কী** |
| \`std::set\` | Balanced BST | \`O(log n)\` | ইউনিক + সর্টেড |

## ২. C++17 Structured Bindings ও C++20 \`.contains()\`

\`\`\`cpp
#include <iostream>
#include <string>
#include <unordered_map>

int main() {
    std::unordered_map<std::string, int> freq;
    for (const std::string& w : {"cpp", "stl", "cpp", "map"}) {
        ++freq[w]; // inserts 0 if missing, then increments
    }

    if (freq.contains("cpp")) { // C++20!
        std::cout << "cpp count = " << freq["cpp"] << '\\n';
    }

    // C++17 structured bindings
    for (const auto& [word, count] : freq) {
        std::cout << word << ": " << count << '\\n';
    }
    return 0;
}
\`\`\`

[[warn]]
\`map[missingKey]\` শুধু পড়ার জন্য ব্যবহার কোরো না — কারণ কী না থাকলে এটি স্বয়ংক্রিয়ভাবে একটি ডিফল্ট ভ্যালু ইনসার্ট করে ফেলে! শুধু চেক করতে C++20-এর **\`.contains(key)\`** অথবা **\`.find(key)\`** ব্যবহার করো।
[[/warn]]

## ৩. ইন্টারঅ্যাক্টিভ ফ্রিকোয়েন্সি কাউন্টার (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="mpIn" value="cpp stl cpp map set cpp" oninput="runMap()" style="width:100%;box-sizing:border-box;padding:5px 7px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;margin-bottom:8px;" />
  <pre id="mpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runMap() {
    const words = document.getElementById('mpIn').value.trim().split(/\\s+/).filter(Boolean);
    const freq = {};
    for (const w of words) freq[w] = (freq[w] || 0) + 1;
    const keys = Object.keys(freq).sort();
    const lines = keys.map(k => k + ': ' + freq[k]);
    document.getElementById('mpOut').textContent =
      'std::set (unique sorted): {' + keys.join(', ') + '}\\n' +
      'std::map counts:\\n' + (lines.join('\\n') || '(empty)');
  }
  runMap();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `For fast key-value lookups and unique collections, the STL provides **\`std::map\`** (sorted), **\`std::unordered_map\`** (average \`O(1)\` hash table), and **\`std::set\` / \`std::unordered_set\`**.

## 1. \`std::unordered_map\` vs \`std::map\` vs \`std::set\`

| Container | Backing Structure | Average Lookup | Ordering |
| --- | --- | --- | --- |
| \`std::unordered_map\` | Hash table | **\`O(1)\`** | Unordered |
| \`std::map\` | Balanced BST | \`O(log n)\` | **Sorted keys** |
| \`std::set\` | Balanced BST | \`O(log n)\` | Unique + sorted |

## 2. Structured Bindings (C++17) & \`.contains()\` (C++20)

\`\`\`cpp
#include <iostream>
#include <string>
#include <unordered_map>

int main() {
    std::unordered_map<std::string, int> freq;
    for (const std::string& w : {"cpp", "stl", "cpp", "map"}) {
        ++freq[w];
    }

    if (freq.contains("cpp")) { // C++20
        std::cout << "cpp count = " << freq["cpp"] << '\\n';
    }

    for (const auto& [word, count] : freq) {
        std::cout << word << ": " << count << '\\n';
    }
    return 0;
}
\`\`\`

[[warn]]
Avoid reading a key with \`operator[]\` unless you want a missing key inserted with a default value. Use C++20 **\`.contains(key)\`** or **\`.find(key)\`** for safe read-only lookups.
[[/warn]]

## 3. Interactive Frequency Counter (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <input id="mpIn" value="cpp stl cpp map set cpp" oninput="runMap()" style="width:100%;box-sizing:border-box;padding:5px 7px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;margin-bottom:8px;" />
  <pre id="mpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runMap() {
    const words = document.getElementById('mpIn').value.trim().split(/\\s+/).filter(Boolean);
    const freq = {};
    for (const w of words) freq[w] = (freq[w] || 0) + 1;
    const keys = Object.keys(freq).sort();
    const lines = keys.map(k => k + ': ' + freq[k]);
    document.getElementById('mpOut').textContent =
      'std::set (unique sorted): {' + keys.join(', ') + '}\\n' +
      'std::map counts:\\n' + (lines.join('\\n') || '(empty)');
  }
  runMap();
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
        questionBn: 'C++20-এ নতুন কোনো কী ইনসার্ট না করেই ম্যাপে কী আছে কিনা তা দেখার সবচেয়ে পরিষ্কার মেথড কোনটি?',
        questionEn: 'Which C++20 method checks if a key exists in a `std::map`/`std::unordered_map` without inserting it?',
        explanationBn: '`.contains(key)` একটি `bool` রিটার্ন করে এবং ম্যাপে কোনো পরিবর্তন করে না।',
        explanationEn: '`.contains(key)` returns `true` or `false` with zero side effects.',
        options: [
          { textBn: 'm.contains(key)', textEn: 'm.contains(key)', isCorrect: true },
          { textBn: 'm[key]', textEn: 'm[key]', isCorrect: false },
          { textBn: 'm.exists(key)', textEn: 'm.exists(key)', isCorrect: false },
          { textBn: 'm.has(key)', textEn: 'm.has(key)', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'গড়ে `O(1)` লুকআপ দরকার হলে এবং কী সর্টেড রাখার প্রয়োজন না থাকলে কোন কন্টেইনারটি সেরা?',
        questionEn: 'Which container offers average `O(1)` lookups when sorted key order is not required?',
        explanationBn: '`std::unordered_map` হ্যাশ টেবিল ব্যবহার করে গড়ে `O(1)` সময়ে সার্চ করে।',
        explanationEn: '`std::unordered_map` is hash-based and averages `O(1)` lookup time.',
        options: [
          { textBn: 'std::unordered_map', textEn: 'std::unordered_map', isCorrect: true },
          { textBn: 'std::map', textEn: 'std::map', isCorrect: false },
          { textBn: 'std::set', textEn: 'std::set', isCorrect: false },
          { textBn: 'std::vector', textEn: 'std::vector', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'std-stack-queue-pair',
    groupKey: 'cpp-stl',
    sortOrder: 22,
    titleBn: 'C++ std::stack, std::queue, std::priority_queue ও std::pair',
    titleEn: 'C++ std::stack, std::queue, std::priority_queue & std::pair',
    shortTitleBn: 'stack, queue ও pair',
    shortTitleEn: 'stack, queue & pair',
    contentBn: `DFS, BFS, Dijkstra আর টাস্ক শিডিউলিংয়ের মূল ভিত্তি হলো চারটি STL টুল: **\`std::stack\` (LIFO)**, **\`std::queue\` (FIFO)**, **\`std::priority_queue\` (Max-Heap)**, এবং **\`std::pair\` / \`std::tuple\`**!

## ১. Stack, Queue ও Priority Queue

\`\`\`cpp
#include <functional>
#include <iostream>
#include <queue>
#include <stack>
#include <utility>

int main() {
    std::stack<int> st;        // LIFO
    st.push(10); st.push(20);
    std::cout << "stack top: " << st.top() << '\\n'; // 20

    std::queue<int> q;         // FIFO
    q.push(10); q.push(20);
    std::cout << "queue front: " << q.front() << '\\n'; // 10

    // Max-heap by default
    std::priority_queue<int> maxH;
    maxH.push(5); maxH.push(18); maxH.push(12);
    std::cout << "maxHeap top: " << maxH.top() << '\\n'; // 18

    // Min-heap pattern (very popular in Dijkstra!)
    std::priority_queue<int, std::vector<int>, std::greater<int>> minH;
    minH.push(5); minH.push(18); minH.push(2);
    std::cout << "minHeap top: " << minH.top() << '\\n'; // 2

    auto [dist, node] = std::pair{7, 3}; // C++17 structured binding
    std::cout << dist << " -> node " << node << '\\n';
    return 0;
}
\`\`\`

[[tip]]
কম্পিটিটিভ প্রোগ্রামিংয়ে min-heap বানাতে মনে রাখো: **\`std::priority_queue<T, std::vector<T>, std::greater<T>>\`** — আর \`pop()\` কোনো ভ্যালু রিটার্ন করে না, তাই আগে \`top()\` পড়ে তারপর \`pop()\` করো!
[[/tip]]

## ২. ইন্টারঅ্যাক্টিভ Stack / Queue / Heap সিমুলেটর (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="sqVal" type="number" value="15" style="width:60px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="sqPush()" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Push</button>
    <button type="button" onclick="sqPop()" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">Pop All 1</button>
  </div>
  <pre id="sqOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let stA = [5, 12], qA = [5, 12], hA = [12, 5];
  function sqDraw() {
    const mx = hA.length ? Math.max(...hA) : 'empty';
    document.getElementById('sqOut').textContent =
      'stack (LIFO top)  : ' + (stA.length ? stA[stA.length - 1] : 'empty') + ' | [' + stA.join(', ') + ']\\n' +
      'queue (FIFO front): ' + (qA.length ? qA[0] : 'empty') + ' | [' + qA.join(', ') + ']\\n' +
      'priority_queue top: ' + mx;
  }
  function sqPush() {
    const v = Number(document.getElementById('sqVal').value) || 0;
    stA.push(v); qA.push(v); hA.push(v);
    sqDraw();
  }
  function sqPop() {
    if (stA.length) stA.pop();
    if (qA.length) qA.shift();
    if (hA.length) { const idx = hA.indexOf(Math.max(...hA)); hA.splice(idx, 1); }
    sqDraw();
  }
  sqDraw();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `DFS, BFS, Dijkstra's shortest path, and task schedulers all rely on four STL helpers: **\`std::stack\` (LIFO)**, **\`std::queue\` (FIFO)**, **\`std::priority_queue\` (Max-Heap)**, and **\`std::pair\`**.

## 1. Stack, Queue, Min/Max Heap & \`std::pair\`

\`\`\`cpp
#include <functional>
#include <iostream>
#include <queue>
#include <stack>
#include <utility>

int main() {
    std::stack<int> st; // LIFO
    st.push(10); st.push(20);
    std::cout << "stack top: " << st.top() << '\\n'; // 20

    std::queue<int> q;  // FIFO
    q.push(10); q.push(20);
    std::cout << "queue front: " << q.front() << '\\n'; // 10

    // Max-heap by default
    std::priority_queue<int> maxH;
    maxH.push(5); maxH.push(18); maxH.push(12);
    std::cout << "maxHeap top: " << maxH.top() << '\\n'; // 18

    // Min-heap for Dijkstra / scheduling
    std::priority_queue<int, std::vector<int>, std::greater<int>> minH;
    minH.push(5); minH.push(18); minH.push(2);
    std::cout << "minHeap top: " << minH.top() << '\\n'; // 2

    auto [dist, node] = std::pair{7, 3};
    std::cout << dist << " -> node " << node << '\\n';
    return 0;
}
\`\`\`

[[tip]]
In C++ STL, \`pop()\` returns \`void\` — always read \`top()\` (or \`front()\`) **before** calling \`pop()\`.
[[/tip]]

## 2. Interactive Stack / Queue / Heap Simulator (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <input id="sqVal" type="number" value="15" style="width:60px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="sqPush()" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Push</button>
    <button type="button" onclick="sqPop()" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">Pop All 1</button>
  </div>
  <pre id="sqOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let stA = [5, 12], qA = [5, 12], hA = [12, 5];
  function sqDraw() {
    const mx = hA.length ? Math.max(...hA) : 'empty';
    document.getElementById('sqOut').textContent =
      'stack (LIFO top)  : ' + (stA.length ? stA[stA.length - 1] : 'empty') + ' | [' + stA.join(', ') + ']\\n' +
      'queue (FIFO front): ' + (qA.length ? qA[0] : 'empty') + ' | [' + qA.join(', ') + ']\\n' +
      'priority_queue top: ' + mx;
  }
  function sqPush() {
    const v = Number(document.getElementById('sqVal').value) || 0;
    stA.push(v); qA.push(v); hA.push(v);
    sqDraw();
  }
  function sqPop() {
    if (stA.length) stA.pop();
    if (qA.length) qA.shift();
    if (hA.length) { const idx = hA.indexOf(Math.max(...hA)); hA.splice(idx, 1); }
    sqDraw();
  }
  sqDraw();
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
        questionBn: 'ডিফল্টভাবে `std::priority_queue<int>` কোন ধরনের হিপ (heap) তৈরি করে?',
        questionEn: 'By default, what kind of heap does `std::priority_queue<int>` create?',
        explanationBn: 'ডিফল্টভাবে `std::priority_queue` একটি max-heap, তাই `top()` সবচেয়ে বড় মানটি দেয়।',
        explanationEn: 'By default `std::priority_queue` is a max-heap (`top()` returns the largest element).',
        options: [
          { textBn: 'Max-heap (সবচেয়ে বড় মান শীর্ষে)', textEn: 'Max-heap (largest on top)', isCorrect: true },
          { textBn: 'Min-heap (সবচেয়ে ছোট মান শীর্ষে)', textEn: 'Min-heap (smallest on top)', isCorrect: false },
          { textBn: 'FIFO Queue', textEn: 'FIFO Queue', isCorrect: false },
          { textBn: 'Sorted Linked List', textEn: 'Sorted Linked List', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একটি `std::queue<int>`-এ `q.pop()` কল করলে কী রিটার্ন করে?',
        questionEn: 'What does `q.pop()` return on a `std::queue<int>`?',
        explanationBn: '`pop()` শুধু সামনের উপাদান সরিয়ে দেয় এবং `void` রিটার্ন করে — মান পড়তে আগে `q.front()` ডাকতে হয়।',
        explanationEn: '`pop()` returns `void`; you must inspect `front()` before calling `pop()`.',
        options: [
          { textBn: 'void (কিছু রিটার্ন করে না)', textEn: 'void (returns nothing)', isCorrect: true },
          { textBn: 'সরানো int মানটি', textEn: 'The removed int value', isCorrect: false },
          { textBn: 'বাকি সাইজ', textEn: 'The remaining size', isCorrect: false },
          { textBn: 'একটি iterator', textEn: 'An iterator', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'iterators-algorithms',
    groupKey: 'cpp-stl',
    sortOrder: 23,
    titleBn: 'C++ Iterators ও <algorithm> (sort, find, transform)',
    titleEn: 'C++ Iterators & <algorithm> (sort, find, transform)',
    shortTitleBn: 'Iterators ও <algorithm>',
    shortTitleEn: 'Iterators & <algorithm>',
    contentBn: `কাঁচা \`for\` লুপ লেখার বদলে STL-এর **\`<algorithm>\`** ও **Iterators** (\`begin()\` থেকে \`end()\`) ব্যবহার করলে কোড ছোট, দ্রুত এবং বাগমুক্ত হয়!

## ১. অপরিহার্য \`<algorithm>\` ফাংশনসমূহ

\`\`\`cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> v{42, 7, 19, 7, 25};

    // Sort ascending (or use std::ranges::sort(v) in C++20!)
    std::sort(v.begin(), v.end());

    // Find first occurrence
    if (auto it = std::find(v.begin(), v.end(), 19); it != v.end()) {
        std::cout << "Found 19 at index " << (it - v.begin()) << '\\n';
    }

    // Count & sum (<numeric>)
    auto sevens = std::count(v.begin(), v.end(), 7);
    int total = std::accumulate(v.begin(), v.end(), 0);

    // Erase-remove idiom (C++20 std::erase makes it 1 line!)
    std::erase(v, 7);

    std::cout << "sevens=" << sevens << ", total=" << total << '\\n';
    return 0;
}
\`\`\`

[[tip]]
C++20-এ **\`std::erase(v, val)\`** এবং **\`std::ranges::sort(v)\`** ব্যবহার করলে পুরোনো \`erase-remove\` বয়লারপ্লেট আর \`v.begin(), v.end()\` লিখতে হয় না!
[[/tip]]

## ২. ইন্টারঅ্যাক্টিভ \`<algorithm>\` পাইপলাইন (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="algDo('sort')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">sort</button>
    <button type="button" onclick="algDo('rev')" style="padding:4px 8px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">reverse</button>
    <button type="button" onclick="algDo('dbl')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">transform x2</button>
    <button type="button" onclick="algDo('rst')" style="padding:4px 8px;background:#475569;color:#fff;border:none;border-radius:4px;cursor:pointer;">Reset</button>
  </div>
  <pre id="algOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let algArr = [42, 7, 19, 25];
  function algShow(op) {
    const sum = algArr.reduce((a, b) => a + b, 0);
    document.getElementById('algOut').textContent =
      'op        : ' + op + '\\n' +
      'vector    : [' + algArr.join(', ') + ']\\n' +
      'accumulate: ' + sum;
  }
  function algDo(k) {
    if (k === 'sort') algArr.sort((a, b) => a - b);
    if (k === 'rev') algArr.reverse();
    if (k === 'dbl') algArr = algArr.map(x => x * 2);
    if (k === 'rst') algArr = [42, 7, 19, 25];
    algShow(k);
  }
  algShow('init');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Instead of hand-writing loops, lean on **\`<algorithm>\`** and **iterators** (\`begin()\` to \`end()\`) for expressive, optimized, bug-free transformations.

## 1. Essential \`<algorithm>\` & \`<numeric>\` Helpers

\`\`\`cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> v{42, 7, 19, 7, 25};

    std::sort(v.begin(), v.end()); // or std::ranges::sort(v) in C++20

    if (auto it = std::find(v.begin(), v.end(), 19); it != v.end()) {
        std::cout << "Found 19 at index " << (it - v.begin()) << '\\n';
    }

    auto sevens = std::count(v.begin(), v.end(), 7);
    int total = std::accumulate(v.begin(), v.end(), 0);

    // C++20 one-liner replaces erase-remove idiom!
    std::erase(v, 7);

    std::cout << "sevens=" << sevens << ", total=" << total << '\\n';
    return 0;
}
\`\`\`

[[tip]]
In C++20 prefer **\`std::erase(v, val)\`** and **\`std::ranges::sort(v)\`** to eliminate verbose iterator pairs and erase-remove boilerplate.
[[/tip]]

## 2. Interactive \`<algorithm>\` Pipeline (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="algDo('sort')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">sort</button>
    <button type="button" onclick="algDo('rev')" style="padding:4px 8px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">reverse</button>
    <button type="button" onclick="algDo('dbl')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">transform x2</button>
    <button type="button" onclick="algDo('rst')" style="padding:4px 8px;background:#475569;color:#fff;border:none;border-radius:4px;cursor:pointer;">Reset</button>
  </div>
  <pre id="algOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let algArr = [42, 7, 19, 25];
  function algShow(op) {
    const sum = algArr.reduce((a, b) => a + b, 0);
    document.getElementById('algOut').textContent =
      'op        : ' + op + '\\n' +
      'vector    : [' + algArr.join(', ') + ']\\n' +
      'accumulate: ' + sum;
  }
  function algDo(k) {
    if (k === 'sort') algArr.sort((a, b) => a - b);
    if (k === 'rev') algArr.reverse();
    if (k === 'dbl') algArr = algArr.map(x => x * 2);
    if (k === 'rst') algArr = [42, 7, 19, 25];
    algShow(k);
  }
  algShow('init');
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
        questionBn: 'C++-এ `std::find` কোনো উপাদান খুঁজে না পেলে কী রিটার্ন করে?',
        questionEn: 'What does `std::find(v.begin(), v.end(), target)` return when the target is not found?',
        explanationBn: 'খুঁজে না পেলে এটি সবসময় `end()` ইটারেটর (`v.end()`) রিটার্ন করে।',
        explanationEn: 'When the value is absent, `std::find` returns the past-the-end iterator (`v.end()`).',
        options: [
          { textBn: 'v.end()', textEn: 'v.end()', isCorrect: true },
          { textBn: '-1', textEn: '-1', isCorrect: false },
          { textBn: 'nullptr', textEn: 'nullptr', isCorrect: false },
          { textBn: 'v.begin()', textEn: 'v.begin()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`std::accumulate` ফাংশনটি কোন স্ট্যান্ডার্ড হেডারে থাকে?',
        questionEn: 'Which standard header defines `std::accumulate`?',
        explanationBn: '`std::accumulate` থাকে `<numeric>` হেডারে (`<algorithm>`-এ নয়)।',
        explanationEn: '`std::accumulate` lives in `<numeric>`.',
        options: [
          { textBn: '<numeric>', textEn: '<numeric>', isCorrect: true },
          { textBn: '<algorithm>', textEn: '<algorithm>', isCorrect: false },
          { textBn: '<vector>', textEn: '<vector>', isCorrect: false },
          { textBn: '<math>', textEn: '<math>', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'lambdas-closures',
    groupKey: 'cpp-stl',
    sortOrder: 24,
    titleBn: 'C++ Lambda Expressions ও Closures',
    titleEn: 'C++ Lambda Expressions & Closures',
    shortTitleBn: 'Lambdas ও Closures',
    shortTitleEn: 'Lambdas & Closures',
    contentBn: `**Lambda expression** হলো যেখানে দরকার ঠিক সেখানেই ছোট্ট অ্যানোনিমাস ফাংশন লেখার আধুনিক উপায় — বিশেষ করে \`std::sort\`, \`std::find_if\`, ও কলব্যাকে অসাধারণ কাজে লাগে!

## ১. ল্যাম্বডা সিনট্যাক্স ও Capture List (\`[]\`)

\`[capture](params) -> return_type { body }\`

\`\`\`cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    int threshold{50};
    std::vector<int> scores{35, 82, 48, 91, 64};

    // Capture threshold by value [= or threshold]
    auto passed = std::count_if(scores.begin(), scores.end(),
        [threshold](int s) { return s >= threshold; });

    // Custom descending sort with generic C++14 lambda
    std::sort(scores.begin(), scores.end(),
        [](const auto& a, const auto& b) { return a > b; });

    std::cout << "Passed: " << passed << ", Top: " << scores.front() << '\\n';
    return 0;
}
\`\`\`

## ২. Capture অপশনসমূহ

| Capture | অর্থ |
| --- | --- |
| \`[]\` | কিছুই ক্যাপচার করবে না |
| \`[x]\` / \`[=]\` | ভ্যালু (কপি) দিয়ে ক্যাপচার |
| \`[&x]\` / \`[&]\` | রেফারেন্স দিয়ে ক্যাপচার |
| \`[x = std::move(p)]\` | C++14 মুভ-ক্যাপচার |

[[warn]]
কোনো ল্যাম্বডাকে ফাংশনের বাইরে রিটার্ন করলে কখনো লোকাল ভ্যারিয়েবলকে \`[&]\` রেফারেন্সে ক্যাপচার করবে না — ফাংশন শেষ হলে সেটি **dangling reference** হয়ে যাবে!
[[/warn]]

## ৩. ইন্টারঅ্যাক্টিভ ল্যাম্বডা ফিল্টার ডেমো (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <label style="font-size:13px;font-weight:600;">[threshold = <span id="lbThV">50</span>]</label>
  <input id="lbTh" type="range" min="0" max="100" value="50" oninput="runLb()" style="width:100%;margin:6px 0;" />
  <pre id="lbOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const LB_SCORES = [35, 82, 48, 91, 64, 55, 29];
  function runLb() {
    const t = Number(document.getElementById('lbTh').value);
    document.getElementById('lbThV').textContent = t;
    const kept = LB_SCORES.filter(s => s >= t).sort((a, b) => b - a);
    document.getElementById('lbOut').textContent =
      'count_if (>= ' + t + ') = ' + kept.length + '\\n' +
      'sorted desc      = [' + kept.join(', ') + ']';
  }
  runLb();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `**Lambda expressions** let you define compact inline functions right where needed — perfect for \`std::sort\`, \`std::count_if\`, ranges, and callbacks.

## 1. Lambda Syntax & Captures

\`[capture](params) -> return_type { body }\`

\`\`\`cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    int threshold{50};
    std::vector<int> scores{35, 82, 48, 91, 64};

    auto passed = std::count_if(scores.begin(), scores.end(),
        [threshold](int s) { return s >= threshold; });

    std::sort(scores.begin(), scores.end(),
        [](const auto& a, const auto& b) { return a > b; });

    std::cout << "Passed: " << passed << ", Top: " << scores.front() << '\\n';
    return 0;
}
\`\`\`

## 2. Capture Modes

| Capture | Meaning |
| --- | --- |
| \`[]\` | Capture nothing |
| \`[x]\` / \`[=]\` | Capture by value (copy) |
| \`[&x]\` / \`[&]\` | Capture by reference |
| \`[p = std::move(q)]\` | C++14 move-capture |

[[warn]]
Never capture local variables by reference (\`[&]\`) in a lambda that outlives the current function — doing so creates a dangling reference!
[[/warn]]

## 3. Interactive Lambda Filter Demo (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <label style="font-size:13px;font-weight:600;">[threshold = <span id="lbThV">50</span>]</label>
  <input id="lbTh" type="range" min="0" max="100" value="50" oninput="runLb()" style="width:100%;margin:6px 0;" />
  <pre id="lbOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  const LB_SCORES = [35, 82, 48, 91, 64, 55, 29];
  function runLb() {
    const t = Number(document.getElementById('lbTh').value);
    document.getElementById('lbThV').textContent = t;
    const kept = LB_SCORES.filter(s => s >= t).sort((a, b) => b - a);
    document.getElementById('lbOut').textContent =
      'count_if (>= ' + t + ') = ' + kept.length + '\\n' +
      'sorted desc      = [' + kept.join(', ') + ']';
  }
  runLb();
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
        questionBn: 'বাইরের ভ্যারিয়েবল `x`-কে ভ্যালু (কপি) দিয়ে ল্যাম্বডায় ক্যাপচার করতে কোন সিনট্যাক্স ব্যবহৃত হয়?',
        questionEn: 'Which lambda capture list captures an outer variable `x` by value?',
        explanationBn: '`[x]` ভ্যারিয়েবলটিকে কপি করে ল্যাম্বডার ক্লোজারে ধরে রাখে।',
        explanationEn: '`[x]` captures `x` by value into the closure object.',
        options: [
          { textBn: '[x]', textEn: '[x]', isCorrect: true },
          { textBn: '[&x]', textEn: '[&x]', isCorrect: false },
          { textBn: '(*x)', textEn: '(*x)', isCorrect: false },
          { textBn: '[]', textEn: '[]', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'বাই-ভ্যালু ক্যাপচার করা ভ্যারিয়েবল ল্যাম্বডার ভেতরে পরিবর্তন করতে চাইলে প্যারামিটার লিস্টের পরে কোন কিওয়ার্ড লিখতে হয়?',
        questionEn: 'Which keyword after the parameter list allows a lambda to modify variables captured by value?',
        explanationBn: 'ডিফল্টভাবে বাই-ভ্যালু ক্যাপচার `const` থাকে; পরিবর্তন করতে `mutable` লাগে।',
        explanationEn: 'By-value captures are `const` by default unless the lambda is marked `mutable`.',
        options: [
          { textBn: 'mutable', textEn: 'mutable', isCorrect: true },
          { textBn: 'const', textEn: 'const', isCorrect: false },
          { textBn: 'static', textEn: 'static', isCorrect: false },
          { textBn: 'override', textEn: 'override', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'smart-pointers',
    groupKey: 'cpp-stl',
    sortOrder: 25,
    titleBn: 'C++ Smart Pointers (unique_ptr, shared_ptr, weak_ptr)',
    titleEn: 'C++ Smart Pointers (unique_ptr, shared_ptr, weak_ptr)',
    shortTitleBn: 'Smart Pointers',
    shortTitleEn: 'Smart Pointers',
    contentBn: `আধুনিক C++-এর সোনার নিয়ম: **কখনো হাতে \`new\` বা \`delete\` লিখবে না!** \`<memory>\` হেডারের **Smart Pointers** RAII ব্যবহার করে হিপ মেমোরি স্বয়ংক্রিয়ভাবে মুক্ত করে — মেমোরি লিক আর ডাবল-ফ্রি প্রায় অসম্ভব!

## ১. তিনটি Smart Pointer

| স্মার্ট পয়েন্টার | মালিকানা (Ownership) | কখন ব্যবহার করবে |
| --- | --- | --- |
| **\`std::unique_ptr<T>\`** | একক (Exclusive), শূন্য ওভারহেড | **৯০% ক্ষেত্রে ডিফল্ট পছন্দ!** |
| **\`std::shared_ptr<T>\`** | যৌথ (Reference counted) | একাধিক মালিক সত্যিই দরকার হলে |
| **\`std::weak_ptr<T>\`** | মালিকানাহীন Observer | \`shared_ptr\` সাইকেল লিক ভাঙতে |

## ২. \`std::make_unique\` ও \`std::make_shared\`

\`\`\`cpp
#include <iostream>
#include <memory>
#include <string>

struct Resource {
    std::string name;
    explicit Resource(std::string n) : name{std::move(n)} {
        std::cout << "Acquired " << name << '\\n';
    }
    ~Resource() { std::cout << "Released " << name << '\\n'; }
};

int main() {
    // Exclusive ownership (move-only, cannot copy!)
    auto up = std::make_unique<Resource>("Socket");
    auto up2 = std::move(up); // transfer ownership

    // Shared ownership (ref count)
    auto sp1 = std::make_shared<Resource>("Cache");
    {
        auto sp2 = sp1; // use_count() == 2
        std::weak_ptr<Resource> wp = sp1; // does NOT increment use_count
        std::cout << "refs: " << sp1.use_count() << '\\n';
    } // sp2 destroyed -> use_count() == 1
    std::cout << "refs after block: " << sp1.use_count() << '\\n';
    return 0;
} // automatic cleanup for both!
\`\`\`

[[important]]
\`std::unique_ptr\` **কপি করা যায় না** — মালিকানা সরাতে \`std::move(p)\` ব্যবহার করো। আর কখনো সরাসরি \`new\` দিয়ে পয়েন্টার বানিয়ে র‍্যাপ না করে সবসময় **\`std::make_unique\` / \`std::make_shared\`** ব্যবহার করো।
[[/important]]

## ৩. ইন্টারঅ্যাক্টিভ রেফারেন্স কাউন্ট ভিজ্যুয়ালাইজার (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="spOp('add')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">+ Copy shared_ptr</button>
    <button type="button" onclick="spOp('weak')" style="padding:4px 8px;background:#0284c7;color:#fff;border:none;border-radius:4px;cursor:pointer;">+ weak_ptr</button>
    <button type="button" onclick="spOp('drop')" style="padding:4px 8px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">Reset 1 Owner</button>
  </div>
  <pre id="spPtrOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let strongCnt = 1, weakCnt = 0;
  function spDraw(msg) {
    const alive = strongCnt > 0;
    document.getElementById('spPtrOut').textContent =
      'use_count() : ' + strongCnt + ' | weak_ptrs: ' + weakCnt + '\\n' +
      'object      : ' + (alive ? 'ALIVE on heap' : 'DESTROYED (~Resource ran!)') + '\\n' +
      'event       : ' + msg;
  }
  function spOp(k) {
    if (k === 'add') { if (strongCnt === 0) strongCnt = 1; else ++strongCnt; spDraw('Copied shared_ptr'); }
    if (k === 'weak') { ++weakCnt; spDraw('Added weak_ptr (ref count unchanged)'); }
    if (k === 'drop') { if (strongCnt > 0) --strongCnt; spDraw('Released one shared_ptr'); }
  }
  spDraw('std::make_shared initialized');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Modern C++'s golden rule: **avoid raw \`new\` and \`delete\`**. Smart pointers in \`<memory>\` automate heap cleanup via RAII, virtually eliminating leaks and double-frees.

## 1. Choosing the Right Smart Pointer

| Smart Pointer | Ownership Model | When to Use |
| --- | --- | --- |
| **\`std::unique_ptr<T>\`** | Exclusive (zero overhead) | **Default choice ~90% of the time** |
| **\`std::shared_ptr<T>\`** | Shared (atomic ref count) | When multiple owners genuinely share lifetime |
| **\`std::weak_ptr<T>\`** | Non-owning observer | Breaking \`shared_ptr\` reference cycles |

## 2. \`std::make_unique\` & \`std::make_shared\`

\`\`\`cpp
#include <iostream>
#include <memory>
#include <string>

struct Resource {
    std::string name;
    explicit Resource(std::string n) : name{std::move(n)} {
        std::cout << "Acquired " << name << '\\n';
    }
    ~Resource() { std::cout << "Released " << name << '\\n'; }
};

int main() {
    auto up = std::make_unique<Resource>("Socket");
    auto up2 = std::move(up); // move-only ownership transfer

    auto sp1 = std::make_shared<Resource>("Cache");
    {
        auto sp2 = sp1; // use_count() == 2
        std::weak_ptr<Resource> wp = sp1; // does not bump use_count
        std::cout << "refs: " << sp1.use_count() << '\\n';
    }
    std::cout << "refs after block: " << sp1.use_count() << '\\n';
    return 0;
}
\`\`\`

[[important]]
\`std::unique_ptr\` is **move-only** (not copyable). Always construct smart pointers with **\`std::make_unique\`** / **\`std::make_shared\`** instead of raw \`new\`.
[[/important]]

## 3. Interactive Reference Count Visualizer (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="spOp('add')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">+ Copy shared_ptr</button>
    <button type="button" onclick="spOp('weak')" style="padding:4px 8px;background:#0284c7;color:#fff;border:none;border-radius:4px;cursor:pointer;">+ weak_ptr</button>
    <button type="button" onclick="spOp('drop')" style="padding:4px 8px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">Reset 1 Owner</button>
  </div>
  <pre id="spPtrOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let strongCnt = 1, weakCnt = 0;
  function spDraw(msg) {
    const alive = strongCnt > 0;
    document.getElementById('spPtrOut').textContent =
      'use_count() : ' + strongCnt + ' | weak_ptrs: ' + weakCnt + '\\n' +
      'object      : ' + (alive ? 'ALIVE on heap' : 'DESTROYED (~Resource ran!)') + '\\n' +
      'event       : ' + msg;
  }
  function spOp(k) {
    if (k === 'add') { if (strongCnt === 0) strongCnt = 1; else ++strongCnt; spDraw('Copied shared_ptr'); }
    if (k === 'weak') { ++weakCnt; spDraw('Added weak_ptr (ref count unchanged)'); }
    if (k === 'drop') { if (strongCnt > 0) --strongCnt; spDraw('Released one shared_ptr'); }
  }
  spDraw('std::make_shared initialized');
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
        questionBn: 'দুটি `std::shared_ptr` পরস্পরকে নির্দেশ করলে তৈরি হওয়া মেমোরি লিক (reference cycle) ভাঙতে কোনটি ব্যবহার করবে?',
        questionEn: 'Which smart pointer breaks circular reference cycles between `std::shared_ptr` objects?',
        explanationBn: '`std::weak_ptr` strong reference count বাড়ায় না, তাই চক্র ভাঙা যায়।',
        explanationEn: '`std::weak_ptr` observes a managed object without incrementing its strong reference count.',
        options: [
          { textBn: 'std::weak_ptr', textEn: 'std::weak_ptr', isCorrect: true },
          { textBn: 'std::unique_ptr', textEn: 'std::unique_ptr', isCorrect: false },
          { textBn: 'std::auto_ptr', textEn: 'std::auto_ptr', isCorrect: false },
          { textBn: 'raw void*', textEn: 'raw void*', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`std::unique_ptr`-এর মালিকানা অন্য একটি `unique_ptr`-এ সরাতে কী করতে হয়?',
        questionEn: 'How do you transfer ownership from one `std::unique_ptr` to another?',
        explanationBn: '`std::unique_ptr` কপি করা যায় না; `std::move(p)` দিয়ে মালিকানা স্থানান্তর করতে হয়।',
        explanationEn: '`std::unique_ptr` is move-only, so ownership transfers via `std::move`.',
        options: [
          { textBn: 'std::move(ptr)', textEn: 'std::move(ptr)', isCorrect: true },
          { textBn: 'ptr2 = ptr1 (সরাসরি কপি)', textEn: 'ptr2 = ptr1 (direct copy)', isCorrect: false },
          { textBn: 'std::copy(ptr1)', textEn: 'std::copy(ptr1)', isCorrect: false },
          { textBn: 'delete ptr1;', textEn: 'delete ptr1;', isCorrect: false },
        ],
      },
    ],
  },
]
