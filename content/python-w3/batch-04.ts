import type { PyChapterDef } from './types'

export const PYTHON_BATCH_04: PyChapterDef[] = [
  {
    slug: 'while-break-continue',
    groupKey: 'py-structures',
    sortOrder: 16,
    titleBn: '`while` লুপ, `break` ও `continue`',
    titleEn: '`while` Loops, `break` & `continue`',
    shortTitleBn: 'while, break ও continue',
    shortTitleEn: 'while, break & continue',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কতবার লুপ চলবে তা আগে থেকে জানা না থাকলে—যেমন ব্যবহারকারী সঠিক পাসওয়ার্ড না দেওয়া পর্যন্ত বা সেন্সরের মান নির্দিষ্ট সীমার নিচে না নামা পর্যন্ত—Python-এ **\`while\`** লুপ ব্যবহার করা হয়।

## শর্তনির্ভর \`while\` ও অসীম লুপ (Infinite Loop) এড়ানো

\`while\` লুপের ভেতর শর্ত বদলানোর ব্যবস্থা (যেমন কাউন্টার বাড়ানো বা \`break\`) না রাখলে লুপটি চিরকাল চলতে থাকবে।

\`\`\`python
attempts = 0
while attempts < 3:
    print(f"Try #{attempts + 1}")
    attempts += 1
\`\`\`

## \`break\`, \`continue\` ও লুপের সাথে \`else\`

- **\`break\`**: শর্ত পূর্ণ হলে সাথে সাথেই পুরো লুপ থামিয়ে বেরিয়ে আসে।
- **\`continue\`**: চলমান ধাপের বাকি কোড বাদ দিয়ে সরাসরি পরের ধাপে চলে যায়।
- **\`while ... else:\`**: লুপ যদি \`break\` ছাড়া স্বাভাবিকভাবে শেষ হয়, তখনই \`else\` ব্লক চলে।

\`\`\`python
nums = [4, -1, 7, 0, 9]
i = 0
while i < len(nums):
    val = nums[i]
    i += 1
    if val < 0:
        continue       # ঋণাত্মক মান এড়িয়ে যাও
    if val == 0:
        break          # ০ পেলে সাথে সাথে থামো
    print("Valid:", val)
\`\`\`

[[warn]]
\`continue\` দেওয়ার আগে কাউন্টার আপডেট (\`i += 1\`) নিশ্চিত করো! না হলে একই ইনডেক্সে আটকে অসীম লুপ তৈরি হতে পারে।
[[/warn]]

## নিজে চেষ্টা করো: \`break\` বনাম \`continue\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simLoop('break')">break at 4</button>
<button class="alt" onclick="simLoop('cont')">continue on 4</button>
<pre id="out"></pre>

<script>
  function simLoop(mode) {
    var out = [];
    for (var i = 1; i <= 6; i++) {
      if (i === 4) {
        if (mode === 'break') break;
        continue;
      }
      out.push(i);
    }
    document.getElementById('out').textContent = 'Processed values: ' + JSON.stringify(out);
  }
  simLoop('break');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When you don't know upfront how many iterations are needed—such as retrying until valid input arrives or polling a queue—Python provides the condition-driven **\`while\`** loop.

## Condition-Based \`while\` Loops

Every \`while\` loop must guarantee progress toward stopping (updating a counter or hitting a \`break\`), otherwise it loops forever.

\`\`\`python
attempts = 0
while attempts < 3:
    print(f"Try #{attempts + 1}")
    attempts += 1
\`\`\`

## \`break\`, \`continue\` & Loop \`else\`

- **\`break\`**: Exits the enclosing loop immediately.
- **\`continue\`**: Skips the rest of the current iteration and re-checks the loop condition.
- **\`while ... else:\`**: Runs only if the loop terminates naturally without hitting \`break\`.

\`\`\`python
nums = [4, -1, 7, 0, 9]
i = 0
while i < len(nums):
    val = nums[i]
    i += 1
    if val < 0:
        continue       # Skip negative entries
    if val == 0:
        break          # Stop immediately at sentinel 0
    print("Valid:", val)
\`\`\`

[[warn]]
Always increment your loop index (\`i += 1\`) **before** any \`continue\` branch inside a \`while\` loop, or the counter will freeze and trigger an infinite loop.
[[/warn]]

## Try It: \`break\` vs \`continue\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simLoop('break')">break at 4</button>
<button class="alt" onclick="simLoop('cont')">continue on 4</button>
<pre id="out"></pre>

<script>
  function simLoop(mode) {
    var out = [];
    for (var i = 1; i <= 6; i++) {
      if (i === 4) {
        if (mode === 'break') break;
        continue;
      }
      out.push(i);
    }
    document.getElementById('out').textContent = 'Processed values: ' + JSON.stringify(out);
  }
  simLoop('break');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন স্টেটমেন্টটি পুরো লুপ বন্ধ না করে শুধুমাত্র বর্তমান ধাপের বাকি অংশ বাদ দিয়ে পরের ধাপে চলে যায়?',
        questionEn: 'Which statement skips only the remainder of the current iteration without exiting the loop?',
        explanationBn: '`continue` বর্তমান ইটারেশনের বাকি কোড বাদ দিয়ে লুপের পরবর্তী ধাপ শুরু করে; পুরোপুরি বেরিয়ে আসে `break`।',
        explanationEn: '`continue` jumps directly to the next iteration, whereas `break` terminates the entire loop.',
        options: [
          { textBn: '`continue`', textEn: '`continue`', isCorrect: true },
          { textBn: '`break`', textEn: '`break`', isCorrect: false },
          { textBn: '`pass`', textEn: '`pass`', isCorrect: false },
          { textBn: '`stop`', textEn: '`stop`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একটি `while` লুপের সাথে যুক্ত `else:` ব্লক কখন রান হয়?',
        questionEn: 'When does an `else:` block attached to a `while` loop execute?',
        explanationBn: 'লুপের ভেতর `break` ব্যবহার না হয়ে স্বাভাবিক নিয়মে শর্ত মিথ্যা হয়ে লুপ শেষ হলে `else:` ব্লক চলে।',
        explanationEn: 'Loop `else:` executes when the loop finishes naturally without hitting a `break`.',
        options: [
          { textBn: 'লুপটি কোনো `break` ছাড়া স্বাভাবিকভাবে শেষ হলে', textEn: 'When the loop finishes normally without hitting `break`', isCorrect: true },
          { textBn: 'যখনই `break` দিয়ে লুপ ভাঙা হয়', textEn: 'Only when `break` is triggered', isCorrect: false },
          { textBn: 'প্রতিটি ধাপ শেষ হওয়ার পরপরই', textEn: 'After every single iteration', isCorrect: false },
          { textBn: 'শুধু প্রথম শর্তটি শুরুতে মিথ্যা হলে নয়, বরং কখনোই না', textEn: 'Python forbids `else` on `while` loops', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'comprehensions',
    groupKey: 'py-structures',
    sortOrder: 17,
    titleBn: 'লিস্ট, ডিক্ট ও সেট কম্প্রিহেনশন',
    titleEn: 'List, Dict & Set Comprehensions',
    shortTitleBn: 'Comprehensions',
    shortTitleEn: 'Comprehensions',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি তালিকা থেকে নতুন রূপান্তরিত বা ফিল্টার করা তালিকা বানাতে একাধিক লাইনের \`for\` লুপ না লিখে Python-এ এক লাইনে **Comprehension** লেখা হয়। এটি দ্রুত, পরিচ্ছন্ন এবং অত্যন্ত Pythonic।

## লিস্ট কম্প্রিহেনশন (ফিল্টারসহ)

\`\`\`python
# সাধারণ for লুপ
squares = []
for n in range(1, 6):
    squares.append(n * n)

# সমতুল্য List Comprehension: [expression for item in iterable if condition]
squares = [n * n for n in range(1, 6)]            # [1, 4, 9, 16, 25]
even_sq = [n * n for n in range(1, 7) if n % 2 == 0]  # [4, 16, 36]
\`\`\`

## ডিক্ট ও সেট কম্প্রিহেনশন

একই নিয়ম দ্বিতীয় বন্ধনী \`{}\` ব্যবহার করে **Dictionary** এবং **Set**-এও কাজ করে।

\`\`\`python
words = ["apple", "tea", "banana"]
lengths = {w: len(w) for w in words}          # {"apple": 5, "tea": 3, "banana": 6}
initials = {w[0].upper() for w in words}      # {"A", "T", "B"}
\`\`\`

[[tip]]
কম্প্রিহেনশন এক-দুটি সরল রূপান্তর বা ফিল্টারের জন্য দারুণ। কিন্তু নেস্টেড লুপ জটিল হয়ে পড়লে পাঠযোগ্যতা বজায় রাখতে সাধারণ \`for\` লুপ লেখাই ভালো।
[[/tip]]

## নিজে চেষ্টা করো: Comprehension রূপান্তর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runComp('list')">[n*2 for n in nums if n > 2]</button>
<button class="alt" onclick="runComp('dict')">{n: n*n for n in nums}</button>
<pre id="out"></pre>

<script>
  var nums = [1, 2, 3, 4, 5];
  function runComp(type) {
    if (type === 'list') {
      var res = nums.filter(function(n) { return n > 2; }).map(function(n) { return n * 2; });
      document.getElementById('out').textContent = 'nums = [1, 2, 3, 4, 5]\\n→ ' + JSON.stringify(res);
    } else {
      var obj = {};
      nums.forEach(function(n) { obj[n] = n * n; });
      document.getElementById('out').textContent = 'Dict map:\\n→ ' + JSON.stringify(obj);
    }
  }
  runComp('list');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Python **comprehensions** let you build transformed or filtered lists, dictionaries, and sets in a single readable expression rather than writing multi-line accumulator loops.

## List Comprehensions with Optional Filtering

\`\`\`python
# Traditional loop
squares = []
for n in range(1, 6):
    squares.append(n * n)

# Equivalent List Comprehension: [expr for item in iterable if cond]
squares = [n * n for n in range(1, 6)]               # [1, 4, 9, 16, 25]
even_sq = [n * n for n in range(1, 7) if n % 2 == 0]  # [4, 16, 36]
\`\`\`

## Dictionary & Set Comprehensions

Use curly braces \`{}\` with \`key: value\` for a dict comprehension, or single items for a deduplicated set comprehension.

\`\`\`python
words = ["apple", "tea", "banana"]
lengths = {w: len(w) for w in words}          # {"apple": 5, "tea": 3, "banana": 6}
initials = {w[0].upper() for w in words}      # {"A", "T", "B"}
\`\`\`

[[tip]]
Keep comprehensions concise—one loop and at most one condition. When nested loops start hurting readability, switch back to a regular \`for\` block.
[[/tip]]

## Try It: Comprehension Explorer

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runComp('list')">[n*2 for n in nums if n > 2]</button>
<button class="alt" onclick="runComp('dict')">{n: n*n for n in nums}</button>
<pre id="out"></pre>

<script>
  var nums = [1, 2, 3, 4, 5];
  function runComp(type) {
    if (type === 'list') {
      var res = nums.filter(function(n) { return n > 2; }).map(function(n) { return n * 2; });
      document.getElementById('out').textContent = 'nums = [1, 2, 3, 4, 5]\\n→ ' + JSON.stringify(res);
    } else {
      var obj = {};
      nums.forEach(function(n) { obj[n] = n * n; });
      document.getElementById('out').textContent = 'Dict map:\\n→ ' + JSON.stringify(obj);
    }
  }
  runComp('list');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`[x * 10 for x in [1, 2, 3, 4] if x > 2]` এর আউটপুট কী হবে?',
        questionEn: 'What does `[x * 10 for x in [1, 2, 3, 4] if x > 2]` produce?',
        explanationBn: '`x > 2` শর্তে শুধু `3` ও `4` নির্বাচিত হয় এবং প্রতিটিকে `10` দিয়ে গুণ করলে `[30, 40]` পাওয়া যায়।',
        explanationEn: 'Only `3` and `4` satisfy `x > 2`; multiplying each by `10` returns `[30, 40]`.',
        options: [
          { textBn: '`[30, 40]`', textEn: '`[30, 40]`', isCorrect: true },
          { textBn: '`[10, 20, 30, 40]`', textEn: '`[10, 20, 30, 40]`', isCorrect: false },
          { textBn: '`[3, 4]`', textEn: '`[3, 4]`', isCorrect: false },
          { textBn: '`[20, 30, 40]`', textEn: '`[20, 30, 40]`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'তালিকা থেকে `{word: len(word)}` ডিকশনারি বানাতে সঠিক Dict Comprehension সিনট্যাক্স কোনটি?',
        questionEn: 'Which syntax creates a dictionary mapping each word to its length?',
        explanationBn: 'ডিক্ট কম্প্রিহেনশনে দ্বিতীয় বন্ধনী `{}` এবং `key: value` জোড়া ব্যবহার করা হয়।',
        explanationEn: 'Dictionary comprehensions use `{}` with a `key: value` expression before `for`.',
        options: [
          { textBn: '`{w: len(w) for w in words}`', textEn: '`{w: len(w) for w in words}`', isCorrect: true },
          { textBn: '`[w: len(w) for w in words]`', textEn: '`[w: len(w) for w in words]`', isCorrect: false },
          { textBn: '`{len(w) for w in words}`', textEn: '`{len(w) for w in words}`', isCorrect: false },
          { textBn: '`dict(w -> len(w) for w in words)`', textEn: '`dict(w -> len(w) for w in words)`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'functions-params',
    groupKey: 'py-structures',
    sortOrder: 18,
    titleBn: 'ফাংশন (`def`), ডিফল্ট আর্গুমেন্ট ও `*args / **kwargs`',
    titleEn: 'Functions (`def`), Default Args & `*args / **kwargs`',
    shortTitleBn: 'Functions ও *args',
    shortTitleEn: 'Functions & *args',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুনঃব্যবহারযোগ্য কোড ব্লক তৈরির জন্য Python-এ **\`def\`** কীওয়ার্ড দিয়ে ফাংশন লেখা হয়। আর্গুমেন্ট পাস করা ও \`return\` দিয়ে মান ফেরত পাঠানোর নমনীয় সুবিধা Python-কে সহজ করে তুলেছে।

## \`def\`, Keyword Args ও Default Parameter

\`\`\`python
def greet(name, role="Learner"):
    return f"Hello {name} ({role})"

print(greet("Rafi"))                     # ডিফল্ট role="Learner"
print(greet(role="Mentor", name="Anik")) # Keyword arguments—ক্রম জরুরি নয়
\`\`\`

## \*args এবং \*\*kwargs এর ব্যবহার

কতগুলো আর্গুমেন্ট আসবে তা অজানা থাকলে পজিশনাল আর্গুমেন্ট ধরতে **\`*args\`** (tuple হিসেবে) এবং নামযুক্ত আর্গুমেন্ট ধরতে **\`**kwargs\`** (dict হিসেবে) ব্যবহার করা হয়।

\`\`\`python
def log_order(customer, *items, **meta):
    print("Customer:", customer)
    print("Items:", items)   # Tuple: ("Pen", "Notebook")
    print("Meta:", meta)     # Dict: {"paid": True}

log_order("Siam", "Pen", "Notebook", paid=True)
\`\`\`

[[important]]
কখনোই ডিফল্ট প্যারামিটার হিসেবে \`def add(x, items=[]):\` দিও না! এই \`[]\` লিস্টটি একবারই তৈরি হয় এবং প্রতিটি কলে ডেটা জমতে থাকে। বরং **\`items=None\`** দিয়ে ভেতরে \`if items is None: items = []\` লেখো।
[[/important]]

## নিজে চেষ্টা করো: ফাংশন ও ডিফল্ট প্যারামিটার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="callFn('def')">greet("Rafi")</button>
<button class="alt" onclick="callFn('kw')">greet(role="Pro", name="Mina")</button>
<button class="alt" onclick="callFn('args')">sum_all(4, 5, 6)</button>
<pre id="out"></pre>

<script>
  function callFn(mode) {
    if (mode === 'def') document.getElementById('out').textContent = 'return → "Hello Rafi (Learner)"';
    else if (mode === 'kw') document.getElementById('out').textContent = 'return → "Hello Mina (Pro)"';
    else document.getElementById('out').textContent = 'args = (4, 5, 6)\\nsum(args) → 15';
  }
  callFn('def');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Functions defined with **\`def\`** group reusable logic into named blocks. Python functions support positional, keyword, default, and variable-length arguments seamlessly.

## \`def\`, Default Values & Keyword Arguments

\`\`\`python
def greet(name, role="Learner"):
    return f"Hello {name} ({role})"

print(greet("Rafi"))                     # Uses default role="Learner"
print(greet(role="Mentor", name="Anik")) # Keyword args can be reordered
\`\`\`

## Variable Arguments with \`*args\` and \`**kwargs\`

When a function accepts an arbitrary number of positional inputs, collect them as a tuple with **\`*args\`**. Arbitrary keyword options are collected into a dict with **\`**kwargs\`**.

\`\`\`python
def log_order(customer, *items, **meta):
    print("Customer:", customer)
    print("Items:", items)   # ("Pen", "Notebook")
    print("Meta:", meta)     # {"paid": True}

log_order("Siam", "Pen", "Notebook", paid=True)
\`\`\`

[[important]]
Never use a mutable object like \`[]\` as a default parameter (\`def append_item(x, buf=[]):\`)—Python creates that default list once at function definition, sharing mutations across calls. Use \`buf=None\` instead!
[[/important]]

## Try It: Function Calls & \`*args\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="callFn('def')">greet("Rafi")</button>
<button class="alt" onclick="callFn('kw')">greet(role="Pro", name="Mina")</button>
<button class="alt" onclick="callFn('args')">sum_all(4, 5, 6)</button>
<pre id="out"></pre>

<script>
  function callFn(mode) {
    if (mode === 'def') document.getElementById('out').textContent = 'return → "Hello Rafi (Learner)"';
    else if (mode === 'kw') document.getElementById('out').textContent = 'return → "Hello Mina (Pro)"';
    else document.getElementById('out').textContent = 'args = (4, 5, 6)\\nsum(args) → 15';
  }
  callFn('def');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ফাংশনের প্যারামিটারে `*nums` লেখা হলে ফাংশনের ভেতর `nums` কোন ডেটা টাইপ হিসেবে পাওয়া যায়?',
        questionEn: 'Inside a function taking `*nums`, what data type is `nums`?',
        explanationBn: '`*args` প্যারামিটার একাধিক পজিশনাল আর্গুমেন্টকে একটি `tuple` হিসেবে সংগ্রহ করে।',
        explanationEn: 'A `*args` parameter collects extra positional arguments into a `tuple`.',
        options: [
          { textBn: '`tuple`', textEn: '`tuple`', isCorrect: true },
          { textBn: '`dict`', textEn: '`dict`', isCorrect: false },
          { textBn: '`set`', textEn: '`set`', isCorrect: false },
          { textBn: '`str`', textEn: '`str`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোনো ফাংশনের শেষে `return` না থাকলে বা শুধু `return` লিখলে ফাংশনটি কী ফেরত দেয়?',
        questionEn: 'What does a Python function return if execution reaches the end without returning an explicit value?',
        explanationBn: 'কোনো মান `return` না করলে Python স্বয়ংক্রিয়ভাবে `None` ফেরত দেয়।',
        explanationEn: 'Python functions implicitly return `None` when no explicit return expression runs.',
        options: [
          { textBn: '`None`', textEn: '`None`', isCorrect: true },
          { textBn: '`0`', textEn: '`0`', isCorrect: false },
          { textBn: '`False`', textEn: '`False`', isCorrect: false },
          { textBn: 'একটি `ValueError`', textEn: 'A `ValueError`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'scope-lambda',
    groupKey: 'py-structures',
    sortOrder: 19,
    titleBn: 'স্কোপ (LEGB) ও ল্যাম্বডা ফাংশন',
    titleEn: 'Scope (LEGB) & Lambda Functions',
    shortTitleBn: 'Scope ও Lambda',
    shortTitleEn: 'Scope & Lambda',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি ভেরিয়েবল কোডের কোথায় দৃশ্যমান ও পরিবর্তনযোগ্য হবে, তা নির্ধারিত হয় Python-এর **LEGB Scope Rule** অনুযায়ী। পাশাপাশি এক-লাইনের ছোট অ্যানোনিমাস ফাংশন লিখতে ব্যবহার হয় **\`lambda\`**।

## LEGB স্কোপ নিয়ম (Local → Enclosing → Global → Built-in)

Python কোনো নাম খোঁজার সময় ঠিক এই ক্রমে এগোয়: প্রথমে বর্তমান ফাংশনের ভেতর (**Local**), তারপর বাইরের ফাংশন (**Enclosing**), তারপর মডিউলের শীর্ষে (**Global**), এবং সবশেষে Python-এর **Built-in** (\`len\`, \`print\`)।

\`\`\`python
tax_rate = 0.15         # Global scope

def calc_total(price):
    discount = 20       # Local scope (বাইরে থেকে দেখা যাবে না)
    return price * (1 + tax_rate) - discount
\`\`\`

## \`lambda\` ফাংশন ও \`sorted(..., key=...)\`

**\`lambda args: expression\`** দিয়ে নামহীন ছোট ফাংশন লেখা যায়—বিশেষ করে \`sorted()\`, \`min()\`, বা \`max()\`-এ কাস্টম সর্টিং কী দেওয়ার জন্য এটি দারুণ কার্যকর।

\`\`\`python
add = lambda a, b: a + b
print(add(3, 5))        # 8

users = [("Nadia", 24), ("Kamal", 19), ("Ritu", 29)]
# দ্বিতীয় উপাদান (বয়স) ধরে সর্ট করা
by_age = sorted(users, key=lambda u: u[1])
print(by_age)           # [("Kamal", 19), ("Nadia", 24), ("Ritu", 29)]
\`\`\`

[[note]]
পুনঃব্যবহারের জন্য ভেরিয়েবলে \`f = lambda x: ...\` না বেঁধে সরাসরি \`def f(x):\` লেখাই PEP 8 স্ট্যান্ডার্ড। \`lambda\` মূলত \`key=\` বা কলব্যাক আর্গুমেন্টে সবচেয়ে মানানসই।
[[/note]]

## নিজে চেষ্টা করো: \`lambda\` দিয়ে কাস্টম সর্টিং

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="sortBy('price')">Sort by price (u["price"])</button>
<button class="alt" onclick="sortBy('name')">Sort by name</button>
<pre id="out"></pre>

<script>
  var items = [{ name: 'Mouse', price: 650 }, { name: 'Cable', price: 180 }, { name: 'SSD', price: 3200 }];
  function sortBy(field) {
    var copy = items.slice().sort(function(a, b) {
      return field === 'price' ? a.price - b.price : a.name.localeCompare(b.name);
    });
    document.getElementById('out').textContent = copy.map(function(x) { return x.name + ': ' + x.price; }).join('\\n');
  }
  sortBy('price');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Variable visibility in Python follows the **LEGB** rule, while **\`lambda\`** creates concise, single-expression anonymous functions commonly passed to helpers like \`sorted()\`.

## The LEGB Lookup Order

When resolving a name, Python searches four scopes in strict order: **L**ocal (current function) → **E**nclosing (outer function) → **G**lobal (module level) → **B**uilt-in (\`len\`, \`sum\`).

\`\`\`python
tax_rate = 0.15         # Global scope

def calc_total(price):
    discount = 20       # Local scope (invisible outside)
    return price * (1 + tax_rate) - discount
\`\`\`

## Inline \`lambda\` Functions & Custom Sorting

A **\`lambda\`** takes zero or more arguments and evaluates **one expression** (automatically returned—no \`return\` keyword allowed).

\`\`\`python
add = lambda a, b: a + b
print(add(3, 5))        # 8

users = [("Nadia", 24), ("Kamal", 19), ("Ritu", 29)]
by_age = sorted(users, key=lambda u: u[1])
print(by_age)           # [("Kamal", 19), ("Nadia", 24), ("Ritu", 29)]
\`\`\`

[[note]]
Per PEP 8, always prefer \`def\` when naming a reusable function. Reserve \`lambda\` for quick inline callbacks such as \`sorted(..., key=lambda ...)\`.
[[/note]]

## Try It: Custom Sorting with \`lambda\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="sortBy('price')">Sort by price (u["price"])</button>
<button class="alt" onclick="sortBy('name')">Sort by name</button>
<pre id="out"></pre>

<script>
  var items = [{ name: 'Mouse', price: 650 }, { name: 'Cable', price: 180 }, { name: 'SSD', price: 3200 }];
  function sortBy(field) {
    var copy = items.slice().sort(function(a, b) {
      return field === 'price' ? a.price - b.price : a.name.localeCompare(b.name);
    });
    document.getElementById('out').textContent = copy.map(function(x) { return x.name + ': ' + x.price; }).join('\\n');
  }
  sortBy('price');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Python-এর LEGB স্কোপ ক্রমে **E** বলতে কোন স্কোপকে বোঝানো হয়?',
        questionEn: 'In Python\'s **LEGB** scope resolution order, what does **E** stand for?',
        explanationBn: 'LEGB মানে Local, Enclosing (বাইরের নেস্টেড ফাংশন), Global এবং Built-in।',
        explanationEn: 'LEGB stands for Local, Enclosing (outer function scopes), Global, and Built-in.',
        options: [
          { textBn: 'Enclosing (বাইরের নেস্টেড ফাংশনের স্কোপ)', textEn: 'Enclosing (outer nested function scope)', isCorrect: true },
          { textBn: 'External (বাইরের ডেটাবেজ)', textEn: 'External module cache', isCorrect: false },
          { textBn: 'Exception (এরর ব্লক)', textEn: 'Exception handler scope', isCorrect: false },
          { textBn: 'Evaluated (রানটাইম কনস্ট্যান্ট)', textEn: 'Evaluated global constant', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'নিচের কোন `lambda` ফাংশনটি একটি সংখ্যার বর্গ (square) ফেরত দেয়?',
        questionEn: 'Which `lambda` expression correctly returns the square of `x`?',
        explanationBn: '`lambda x: x * x` হলো সঠিক সিনট্যাক্স; ল্যাম্বডার ভেতরে `return` কীওয়ার্ড লেখা যায় না।',
        explanationEn: 'A `lambda` omits the `return` keyword and evaluates a single expression (`lambda x: x * x`).',
        options: [
          { textBn: '`lambda x: x * x`', textEn: '`lambda x: x * x`', isCorrect: true },
          { textBn: '`lambda x: return x * x`', textEn: '`lambda x: return x * x`', isCorrect: false },
          { textBn: '`lambda (x) => x * x`', textEn: '`lambda (x) => x * x`', isCorrect: false },
          { textBn: '`def lambda(x): x * x`', textEn: '`def lambda(x): x * x`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'type-hints',
    groupKey: 'py-structures',
    sortOrder: 20,
    titleBn: 'আধুনিক Python টাইপ হিন্টস ও অ্যানোটেশন',
    titleEn: 'Modern Python Type Hints & Annotations',
    shortTitleBn: 'Type Hints ও Annotations',
    shortTitleEn: 'Type Hints & Annotations',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Python ডাইনামিক টাইপের ভাষা হলেও আধুনিক Python (3.10+) কোডবেস ও FastAPI-এর মতো ফ্রেমওয়ার্কে **Type Hints** লেখা এখন ইন্ডাস্ট্রি স্ট্যান্ডার্ড। এতে এডিটরে স্বয়ংক্রিয় সাজেশন মেলে এবং রান করার আগেই বাগ ধরা যায়।

## ভেরিয়েবল ও ফাংশন অ্যানোটেশন (\`->\`)

\`\`\`python
username: str = "Farhan"
score: int = 95

def format_price(amount: float, currency: str = "BDT") -> str:
    return f"{amount:.2f} {currency}"
\`\`\`

## আধুনিক Python 3.10+ জেনেরিক ও ইউনিয়ন (\`|\`) সিনট্যাক্স

এখন আর \`typing.List\` বা \`typing.Optional\` আমদানি করতে হয় না—সরাসরি বিল্ট-ইন **\`list[str]\`**, **\`dict[str, int]\`** এবং **\`str | None\`** ব্যবহার করা যায়!

\`\`\`python
def find_user(users: dict[str, int], name: str) -> int | None:
    return users.get(name)

tags: list[str] = ["python", "api"]
\`\`\`

[[important]]
টাইপ হিন্টস Python রানটাইমে জোর করে এরর ছুড়ে দেয় না—বরং **\`mypy\`**, **\`pyright\`** বা IDE-এর স্ট্যাটিক অ্যানালাইসিস ও **Pydantic / FastAPI** ভ্যালিডেশনে ব্যবহৃত হয়।
[[/important]]

## নিজে চেষ্টা করো: Type Hints ও \`mypy\` চেক প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="checkType('ok')">add(10, 5) — int, int</button>
<button class="alt" onclick="checkType('err')">add("10", 5) — mypy check</button>
<pre id="out"></pre>

<script>
  function checkType(state) {
    if (state === 'ok') document.getElementById('out').textContent = 'def add(a: int, b: int) -> int\\nmypy check: Success: no issues found!';
    else document.getElementById('out').textContent = 'error: Argument 1 to "add" has incompatible type "str"; expected "int"';
  }
  checkType('ok');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Although Python remains dynamically typed at runtime, **type hints** are standard practice in modern Python 3.10+ codebases, powers editor autocomplete, and drives frameworks like FastAPI and Pydantic.

## Annotating Variables & Function Signatures (\`->\`)

\`\`\`python
username: str = "Farhan"
score: int = 95

def format_price(amount: float, currency: str = "BDT") -> str:
    return f"{amount:.2f} {currency}"
\`\`\`

## Modern 3.10+ Generics & Union (\`|\`) Syntax

You no longer need \`from typing import List, Optional\`. Built-in containers support generics directly, and \`|\` expresses union types cleanly:

\`\`\`python
def find_user(users: dict[str, int], name: str) -> int | None:
    return users.get(name)

tags: list[str] = ["python", "api"]
\`\`\`

[[important]]
Type hints do **not** crash normal Python execution when mismatched values are passed. Tools like **\`mypy\`**, **\`pyright\`**, and IDEs inspect them statically ahead of time.
[[/important]]

## Try It: Type Hints & Static Check Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="checkType('ok')">add(10, 5) — int, int</button>
<button class="alt" onclick="checkType('err')">add("10", 5) — mypy check</button>
<pre id="out"></pre>

<script>
  function checkType(state) {
    if (state === 'ok') document.getElementById('out').textContent = 'def add(a: int, b: int) -> int\\nmypy check: Success: no issues found!';
    else document.getElementById('out').textContent = 'error: Argument 1 to "add" has incompatible type "str"; expected "int"';
  }
  checkType('ok');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক Python 3.10+ সংস্করণে কোনো ফাংশন `str` অথবা `None` ফেরত দিলে রিটার্ন টাইপ কীভাবে লেখা হয়?',
        questionEn: 'In modern Python 3.10+, how do you annotate a function returning either `str` or `None`?',
        explanationBn: 'Python 3.10 থেকে ইউনিয়ন অপারেটর `|` ব্যবহার করে `-> str | None:` লেখা হয়।',
        explanationEn: 'Since Python 3.10, union syntax uses the pipe operator: `-> str | None:`.',
        options: [
          { textBn: '`-> str | None:`', textEn: '`-> str | None:`', isCorrect: true },
          { textBn: '`-> str && None:`', textEn: '`-> str && None:`', isCorrect: false },
          { textBn: '`-> nullable str:`', textEn: '`-> nullable str:`', isCorrect: false },
          { textBn: '`-> ?str:`', textEn: '`-> ?str:`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`def add(a: int, b: int) -> int:` ফাংশনে রানটাইমে ভুলবশত `add("hi", "!")` পাঠালে Python ইন্টারপ্রেটার নিজে থেকে কী করে?',
        questionEn: 'What does the standard Python interpreter do at runtime if someone calls `add("hi", "!")` on `def add(a: int, b: int) -> int:`?',
        explanationBn: 'Python ইন্টারপ্রেটার টাইপ হিন্টস এনফোর্স করে না (`"hi" + "!"` = `"hi!"` চলবে); টাইপ ভুল ধরতে `mypy` বা `pyright` চালাতে হয়।',
        explanationEn: 'Python ignores type annotations at runtime (`"hi" + "!"` runs); static checkers like `mypy` catch mismatches.',
        options: [
          { textBn: 'টাইপ হিন্টস এনফোর্স না করে স্বাভাবিক কোড চালিয়ে যায় (স্ট্যাটিক চেকার `mypy` ভুল ধরে)', textEn: 'Ignores annotations at runtime (`mypy`/`pyright` catch the mismatch)', isCorrect: true },
          { textBn: 'সাথে সাথে `CompileTypeError` ছুড়ে দেয়', textEn: 'Immediately throws a `CompileTypeError`', isCorrect: false },
          { textBn: 'স্বয়ংক্রিয়ভাবে স্ট্রিংকে `int`-এ বদলে নেয়', textEn: 'Coerces strings into integers automatically', isCorrect: false },
          { textBn: 'ফাংশনটি রান না করে `None` ফেরত দেয়', textEn: 'Skips execution and returns `None`', isCorrect: false },
        ],
      },
    ],
  },
]
