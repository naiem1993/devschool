import type { PyChapterDef } from './types'

export const PYTHON_BATCH_03: PyChapterDef[] = [
  {
    slug: 'lists-basics',
    groupKey: 'py-structures',
    sortOrder: 11,
    titleBn: 'Python লিস্ট (Lists) ও ইনডেক্সিং',
    titleEn: 'Python Lists & Indexing',
    shortTitleBn: 'Lists ও Indexing',
    shortTitleEn: 'Lists & Indexing',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বাস্তব প্রোগ্রামে একজন শিক্ষার্থীর একাধিক নম্বর, পণ্যের তালিকা বা শহরের নাম একসাথে সংরক্ষণ করতে হয়। Python-এ ক্রমবদ্ধ ও পরিবর্তনযোগ্য (ordered & mutable) কালেকশন তৈরি করতে **\`list\`** ব্যবহার করা হয়—যা থার্ড ব্র্যাকেট \`[]\` দিয়ে লেখা হয়।

## লিস্ট তৈরি, ইনডেক্সিং ও দৈর্ঘ্য

স্ট্রিংয়ের মতোই লিস্টের ইনডেক্স শুরু হয় \`0\` থেকে, এবং নেগেটিভ ইনডেক্স \`-1\` শেষ উপাদান নির্দেশ করে। \`len()\` দিয়ে মোট উপাদানের সংখ্যা পাওয়া যায়।

\`\`\`python
fruits = ["Mango", "Jackfruit", "Litchi", "Banana"]

print(fruits[0])      # "Mango" (প্রথম উপাদান)
print(fruits[-1])     # "Banana" (শেষ উপাদান)
print(len(fruits))    # 4

# একই লিস্টে ভিন্ন টাইপের ডেটাও রাখা যায়
profile = ["Nadia", 22, True]
\`\`\`

## লিস্টে মান পরিবর্তন (Mutability) ও \`in\` চেক

স্ট্রিং অপরিবর্তনযোগ্য (immutable), কিন্তু লিস্ট **mutable**—অর্থাৎ ইনডেক্স ধরে সরাসরি কোনো উপাদান বদলানো যায়।

\`\`\`python
scores = [78, 84, 91]
scores[1] = 89        # দ্বিতীয় মান ৮৪ বদলে ৮৯ হলো
print(scores)         # [78, 89, 91]

print(91 in scores)   # True (সদস্যতা যাচাই)
print(50 in scores)   # False
\`\`\`

[[warn]]
লিস্টের সীমার বাইরের ইনডেক্সে মান খুঁজতে বা বদলাতে গেলে—যেমন ৩ উপাদানের লিস্টে \`scores[5]\`—Python **\`IndexError\`** দেয়। নিরাপদ থাকার জন্য আগে \`len(scores)\` দেখে নাও।
[[/warn]]

## নিজে চেষ্টা করো: লিস্ট ইনডেক্সিং ও আপডেট

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showItem('first')">items[0]</button>
<button class="alt" onclick="showItem('last')">items[-1]</button>
<button class="alt" onclick="showItem('edit')">items[1] = "Go"</button>
<pre id="out"></pre>

<script>
  var items = ['Python', 'JS', 'SQL', 'Rust'];
  function showItem(mode) {
    if (mode === 'first') document.getElementById('out').textContent = 'items = ["Python", "JS", "SQL", "Rust"]\\nitems[0] → "' + items[0] + '" (len: ' + items.length + ')';
    else if (mode === 'last') document.getElementById('out').textContent = 'items[-1] → "' + items[items.length - 1] + '"\\n"SQL" in items → ' + items.includes('SQL');
    else {
      var copy = items.slice();
      copy[1] = 'Go';
      document.getElementById('out').textContent = 'আপডেটের পর: ' + JSON.stringify(copy);
    }
  }
  showItem('first');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real programs routinely track collections of scores, user names, or tasks together. In Python, a **\`list\`** is an ordered, mutable sequence written with square brackets \`[]\`.

## Creating Lists, Indexing & \`len()\`

Like strings, list indexing starts at \`0\` from the front and \`-1\` from the end. Use \`len()\` to inspect how many elements a list currently holds.

\`\`\`python
fruits = ["Mango", "Jackfruit", "Litchi", "Banana"]

print(fruits[0])      # "Mango" (first item)
print(fruits[-1])     # "Banana" (last item)
print(len(fruits))    # 4

# Lists can even hold mixed types
profile = ["Nadia", 22, True]
\`\`\`

## Mutability & Membership (\`in\`)

Unlike strings, lists are **mutable**—you can overwrite any existing slot in place by assigning to its index.

\`\`\`python
scores = [78, 84, 91]
scores[1] = 89        # Replaces 84 with 89
print(scores)         # [78, 89, 91]

print(91 in scores)   # True
print(50 in scores)   # False
\`\`\`

[[warn]]
Reading or assigning past the end of a list—such as \`scores[5]\` on a 3-item list—raises an **\`IndexError\`**. Always ensure the index is strictly below \`len(list_name)\`.
[[/warn]]

## Try It: List Indexing & In-Place Update

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showItem('first')">items[0]</button>
<button class="alt" onclick="showItem('last')">items[-1]</button>
<button class="alt" onclick="showItem('edit')">items[1] = "Go"</button>
<pre id="out"></pre>

<script>
  var items = ['Python', 'JS', 'SQL', 'Rust'];
  function showItem(mode) {
    if (mode === 'first') document.getElementById('out').textContent = 'items = ["Python", "JS", "SQL", "Rust"]\\nitems[0] → "' + items[0] + '" (len: ' + items.length + ')';
    else if (mode === 'last') document.getElementById('out').textContent = 'items[-1] → "' + items[items.length - 1] + '"\\n"SQL" in items → ' + items.includes('SQL');
    else {
      var copy = items.slice();
      copy[1] = 'Go';
      document.getElementById('out').textContent = 'After update: ' + JSON.stringify(copy);
    }
  }
  showItem('first');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`langs = ["Python", "JS", "SQL"]` লিস্টে `langs[-2]` এর মান কোনটি?',
        questionEn: 'Given `langs = ["Python", "JS", "SQL"]`, what is `langs[-2]`?',
        explanationBn: 'শেষ উপাদান `"SQL"` হলো `-1`, আর তার ঠিক আগের `"JS"` হলো `-2` ইনডেক্সে।',
        explanationEn: 'Negative index `-1` points to `"SQL"`, so `-2` points to `"JS"`.',
        options: [
          { textBn: '`"JS"`', textEn: '`"JS"`', isCorrect: true },
          { textBn: '`"Python"`', textEn: '`"Python"`', isCorrect: false },
          { textBn: '`"SQL"`', textEn: '`"SQL"`', isCorrect: false },
          { textBn: '`IndexError`', textEn: '`IndexError`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ইনডেক্স ব্যবহার করে সরাসরি লিস্টের একটি মান বদলানো (যেমন `nums[0] = 99`) কেন সম্ভব?',
        questionEn: 'Why does assigning `nums[0] = 99` work on a Python list?',
        explanationBn: 'Python লিস্ট mutable ডেটা স্ট্রাকচার—অর্থাৎ তৈরি করার পরও এর উপাদান পরিবর্তন করা যায়।',
        explanationEn: 'Python lists are mutable sequences, allowing elements to be replaced in place.',
        options: [
          { textBn: 'কারণ লিস্ট **mutable** (পরিবর্তনযোগ্য)', textEn: 'Because lists are **mutable**', isCorrect: true },
          { textBn: 'কারণ লিস্টের ভেতর শুধু সংখ্যা রাখা যায়', textEn: 'Because lists only hold integers', isCorrect: false },
          { textBn: 'কারণ Python স্বয়ংক্রিয়ভাবে নতুন লিস্ট বানিয়ে ভেরিয়েবল সরায়', textEn: 'Because Python implicitly builds a tuple', isCorrect: false },
          { textBn: 'এটি আসলে `TypeError` দেয়', textEn: 'It actually raises a `TypeError`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'list-methods-slicing',
    groupKey: 'py-structures',
    sortOrder: 12,
    titleBn: 'লিস্ট মেথড, সর্টিং ও মিউট্যাবিলিটি',
    titleEn: 'List Methods, Sorting & Mutability',
    shortTitleBn: 'List Methods ও Sorting',
    shortTitleEn: 'List Methods & Sorting',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `লিস্টে নতুন উপাদান যোগ করা, মুছে ফেলা, স্লাইস নেওয়া বা ছোট থেকে বড় সাজানো—এসব কাজ Python-এর বিল্ট-ইন মেথড দিয়ে কয়েক অক্ষরে করা যায়। তবে \`sort()\` এবং \`sorted()\`-এর পার্থক্য বোঝা জরুরি।

## যোগ ও মুছে ফেলার মেথড: \`append\`, \`insert\`, \`pop\`, \`remove\`

- **\`append(x)\`**: লিস্টের একদম শেষে নতুন আইটেম যোগ করে।
- **\`insert(i, x)\`**: নির্দিষ্ট \`i\` ইনডেক্সে আইটেম বসায়।
- **\`pop(i)\`**: নির্দিষ্ট ইনডেক্স (না দিলে শেষেরটি) মুছে **মানটি ফেরত দেয়**।
- **\`remove(x)\`**: প্রথম মিল পাওয়া মান \`x\` মুছে ফেলে।

\`\`\`python
tasks = ["Plan", "Code"]
tasks.append("Test")         # ["Plan", "Code", "Test"]
tasks.insert(1, "Design")    # ["Plan", "Design", "Code", "Test"]

done = tasks.pop()           # "Test" বের করে ফেরত দেয়
tasks.remove("Design")       # ["Plan", "Code"]
\`\`\`

## \`sort()\` বনাম \`sorted()\` ও লিস্ট কপি করা

\`nums.sort()\` মূল লিস্টকেই বদলে দেয় এবং \`None\` ফেরত দেয়। অন্যদিকে **\`sorted(nums)\`** মূল লিস্ট অক্ষত রেখে **নতুন একটি সর্টেড লিস্ট** ফেরত দেয়।

\`\`\`python
prices = [350, 120, 490, 210]
ranked = sorted(prices, reverse=True)  # [490, 350, 210, 120]
print(prices)                          # মূল লিস্ট অপরিবর্তিত!

# নিরাপদে কপি তৈরি (aliasing এড়াতে)
backup = prices.copy()                 # অথবা prices[:]
\`\`\`

[[important]]
\`b = a\` লিখলে নতুন কপি তৈরি হয় না—দুটি নামই মেমোরির **একই লিস্ট** নির্দেশ করে! আলাদা কপি চাইলে \`a.copy()\` বা \`a[:]\` ব্যবহার করো।
[[/important]]

## নিজে চেষ্টা করো: লিস্ট মেথড ও স্লাইসিং

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runList('append')">.append("Deploy")</button>
<button class="alt" onclick="runList('sort')">sorted(nums)</button>
<button class="alt" onclick="runList('slice')">nums[1:4]</button>
<pre id="out"></pre>

<script>
  function runList(op) {
    var nums = [40, 10, 90, 25, 60];
    if (op === 'append') {
      var t = ['Code', 'Test'];
      t.push('Deploy');
      document.getElementById('out').textContent = 'tasks.append("Deploy")\\n→ ' + JSON.stringify(t);
    } else if (op === 'sort') {
      var s = nums.slice().sort(function(a, b) { return a - b; });
      document.getElementById('out').textContent = 'মূল: ' + JSON.stringify(nums) + '\\nsorted(nums): ' + JSON.stringify(s);
    } else {
      document.getElementById('out').textContent = 'nums = ' + JSON.stringify(nums) + '\\nnums[1:4] → ' + JSON.stringify(nums.slice(1, 4));
    }
  }
  runList('append');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Adding items, popping elements, slicing ranges, and sorting data are everyday operations with Python lists. Knowing which methods mutate in place and which return new lists prevents subtle bugs.

## Core Mutating Methods: \`append\`, \`insert\`, \`pop\`, \`remove\`

- **\`append(x)\`**: Adds \`x\` to the end of the list.
- **\`insert(i, x)\`**: Inserts \`x\` at index \`i\`, shifting later elements right.
- **\`pop(i)\`**: Removes the item at \`i\` (default: last item) and **returns it**.
- **\`remove(x)\`**: Removes the first matching occurrence of value \`x\`.

\`\`\`python
tasks = ["Plan", "Code"]
tasks.append("Test")         # ["Plan", "Code", "Test"]
tasks.insert(1, "Design")    # ["Plan", "Design", "Code", "Test"]

done = tasks.pop()           # Removes & returns "Test"
tasks.remove("Design")       # ["Plan", "Code"]
\`\`\`

## \`sort()\` vs \`sorted()\` and Safe Copying

Calling \`prices.sort()\` rearranges the list **in place** and returns \`None\`. By contrast, **\`sorted(prices)\`** leaves the original intact and returns a **new sorted list**.

\`\`\`python
prices = [350, 120, 490, 210]
ranked = sorted(prices, reverse=True)  # [490, 350, 210, 120]
print(prices)                          # Original stays unchanged!

# Copy without aliasing
backup = prices.copy()                 # or prices[:]
\`\`\`

[[important]]
Writing \`b = a\` does **not** duplicate a list—both variables point to the exact same object in memory. Use \`a.copy()\` or \`a[:]\` when you need an independent shallow copy.
[[/important]]

## Try It: List Methods & Slicing

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runList('append')">.append("Deploy")</button>
<button class="alt" onclick="runList('sort')">sorted(nums)</button>
<button class="alt" onclick="runList('slice')">nums[1:4]</button>
<pre id="out"></pre>

<script>
  function runList(op) {
    var nums = [40, 10, 90, 25, 60];
    if (op === 'append') {
      var t = ['Code', 'Test'];
      t.push('Deploy');
      document.getElementById('out').textContent = 'tasks.append("Deploy")\\n→ ' + JSON.stringify(t);
    } else if (op === 'sort') {
      var s = nums.slice().sort(function(a, b) { return a - b; });
      document.getElementById('out').textContent = 'Original: ' + JSON.stringify(nums) + '\\nsorted(nums): ' + JSON.stringify(s);
    } else {
      document.getElementById('out').textContent = 'nums = ' + JSON.stringify(nums) + '\\nnums[1:4] → ' + JSON.stringify(nums.slice(1, 4));
    }
  }
  runList('append');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`result = nums.sort()` লিখলে `result` ভেরিয়েবলের মান কী হবে?',
        questionEn: 'If you write `result = nums.sort()`, what value is stored in `result`?',
        explanationBn: '`.sort()` মূল লিস্টটিকে in-place সর্ট করে এবং নিজে `None` ফেরত দেয়। নতুন সর্টেড লিস্ট পেতে `sorted(nums)` ব্যবহার করতে হয়।',
        explanationEn: '`.sort()` mutates the list in place and returns `None`; use `sorted(nums)` when you need a new sorted list returned.',
        options: [
          { textBn: '`None`', textEn: '`None`', isCorrect: true },
          { textBn: 'সর্ট করা নতুন একটি লিস্ট', textEn: 'A newly sorted list', isCorrect: false },
          { textBn: 'লিস্টের সবচেয়ে বড় সংখ্যা', textEn: 'The largest element', isCorrect: false },
          { textBn: '`True`', textEn: '`True`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোন মেথডটি লিস্টের নির্দিষ্ট ইনডেক্স থেকে উপাদান মুছে সেই মানটি ফেরতও দেয়?',
        questionEn: 'Which list method removes an item at a given index and returns the removed value?',
        explanationBn: '`.pop(index)` উপাদান মুছে তা ফেরত দেয়; আর `.remove(value)` শুধু মান খুঁজে মোছে এবং `None` ফেরত দেয়।',
        explanationEn: '`.pop(index)` removes the element and returns it, whereas `.remove(value)` returns `None`.',
        options: [
          { textBn: '`.pop()`', textEn: '`.pop()`', isCorrect: true },
          { textBn: '`.remove()`', textEn: '`.remove()`', isCorrect: false },
          { textBn: '`.append()`', textEn: '`.append()`', isCorrect: false },
          { textBn: '`.clear()`', textEn: '`.clear()`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'tuples-sets',
    groupKey: 'py-structures',
    sortOrder: 13,
    titleBn: 'টাপল (Tuples) ও সেট (Sets)',
    titleEn: 'Tuples & Sets',
    shortTitleBn: 'Tuples ও Sets',
    shortTitleEn: 'Tuples & Sets',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সব ডেটা পরিবর্তন করার জন্য নয়। স্থির ডেটা (যেমন স্থানাঙ্ক বা কনফিগ) রাখতে **Tuple** আর ডুপ্লিকেট বাদ দিয়ে ইউনিক আইটেম রাখতে **Set** ব্যবহার করা হয়।

## Tuple \`()\` — অপরিবর্তনযোগ্য ও আনপ্যাকিং

Tuple দেখতে লিস্টের মতোই, তবে প্রথম বন্ধনী \`()\` দিয়ে লেখা হয় এবং একবার তৈরি হলে ভেতরের মান **বদলানো যায় না (immutable)**। এতে **tuple unpacking** খুব জনপ্রিয়।

\`\`\`python
point = (23.81, 90.41)
lat, lng = point        # Unpacking: lat=23.81, lng=90.41
print(lat, lng)

single = (42,)          # এক-উপাদানের টাপলে কমা (,) বাধ্যতামূলক!
# point[0] = 24.0       # TypeError: tuple বদলানো যায় না
\`\`\`

## Set \`{}\` — ইউনিক মান ও সেট অপারেশন

Set দ্বিতীয় বন্ধনী \`{}\` দিয়ে তৈরি হয়, যেখানে কোনো **ডুপ্লিকেট থাকে না** এবং নির্দিষ্ট কোনো ক্রম (order) বজায় থাকে না। তবে \`in\` চেক অত্যন্ত দ্রুত (\`O(1)\`)।

\`\`\`python
tags = {"python", "web", "python", "api"}
print(tags)             # {"python", "web", "api"} — ডুপ্লিকেট বাদ!

a = {"py", "sql", "js"}
b = {"sql", "go"}
print(a & b)            # {"sql"}      (Intersection — কমন উপাদান)
print(a | b)            # {"py", "sql", "js", "go"}  (Union)
print(a - b)            # {"py", "js"} (Difference)
\`\`\`

[[tip]]
খালি সেট বানাতে অবশ্যই **\`set()\`** লিখতে হবে! শুধু \`{}\` লিখলে Python সেটিকে খালি Dictionary (\`dict\`) হিসেবে ধরে নেয়।
[[/tip]]

## নিজে চেষ্টা করো: Tuple Unpacking ও Set অপারেশন

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="demo('unpack')">Tuple Unpack</button>
<button class="alt" onclick="demo('dedup')">Set Deduplicate</button>
<button class="alt" onclick="demo('ops')">a &amp; b / a | b</button>
<pre id="out"></pre>

<script>
  function demo(mode) {
    if (mode === 'unpack') document.getElementById('out').textContent = 'point = (23.81, 90.41)\\nlat, lng = point\\n→ lat = 23.81, lng = 90.41';
    else if (mode === 'dedup') document.getElementById('out').textContent = 'set(["py", "sql", "py", "api"])\\n→ {"py", "sql", "api"} (ডুপ্লিকেট বাদ)';
    else document.getElementById('out').textContent = 'a = {"py", "sql", "js"} | b = {"sql", "go"}\\na & b → {"sql"}\\na - b → {"py", "js"}';
  }
  demo('unpack');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Not every collection should be editable. When you want fixed records (such as coordinates) use a **Tuple**, and when you want automatically deduplicated unique items with fast membership checks use a **Set**.

## Tuple \`()\` — Immutable Records & Unpacking

Tuples use parentheses \`()\`. Because they are **immutable**, you cannot reassign items after creation—making them ideal for fixed pairs and clean unpacking.

\`\`\`python
point = (23.81, 90.41)
lat, lng = point        # Unpacking: lat=23.81, lng=90.41
print(lat, lng)

single = (42,)          # Trailing comma is required for a 1-item tuple!
# point[0] = 24.0       # TypeError: 'tuple' object does not support item assignment
\`\`\`

## Set \`{}\` — Unique Values & Set Math

Sets store unordered, **unique** hashable elements. Duplicates are automatically discarded, and \`x in my_set\` lookups run in constant average time.

\`\`\`python
tags = {"python", "web", "python", "api"}
print(tags)             # {"python", "web", "api"}

a = {"py", "sql", "js"}
b = {"sql", "go"}
print(a & b)            # {"sql"}                    (Intersection)
print(a | b)            # {"py", "sql", "js", "go"}  (Union)
print(a - b)            # {"py", "js"}               (Difference)
\`\`\`

[[tip]]
Always create an empty set with **\`set()\`**. Writing empty braces \`{}\` creates an empty **dictionary (\`dict\`)**, not a set!
[[/tip]]

## Try It: Tuple Unpacking & Set Operations

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="demo('unpack')">Tuple Unpack</button>
<button class="alt" onclick="demo('dedup')">Set Deduplicate</button>
<button class="alt" onclick="demo('ops')">a &amp; b / a | b</button>
<pre id="out"></pre>

<script>
  function demo(mode) {
    if (mode === 'unpack') document.getElementById('out').textContent = 'point = (23.81, 90.41)\\nlat, lng = point\\n→ lat = 23.81, lng = 90.41';
    else if (mode === 'dedup') document.getElementById('out').textContent = 'set(["py", "sql", "py", "api"])\\n→ {"py", "sql", "api"} (duplicates removed)';
    else document.getElementById('out').textContent = 'a = {"py", "sql", "js"} | b = {"sql", "go"}\\na & b → {"sql"}\\na - b → {"py", "js"}';
  }
  demo('unpack');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Python-এ একটি এক-উপাদানের টাপল (single-element tuple) সঠিকভাবে লিখতে কোনটি ব্যবহার করতে হয়?',
        questionEn: 'How do you write a valid single-element tuple in Python?',
        explanationBn: 'শুধু `(5)` লিখলে Python সেটিকে পূর্ণসংখ্যা `5` হিসেবে দেখে; এক-উপাদানের টাপল বানাতে শেষে কমা `(5,)` দিতে হয়।',
        explanationEn: 'Without a trailing comma, `(5)` is just grouped integer `5`; `(5,)` creates a 1-item tuple.',
        options: [
          { textBn: '`x = (5,)`', textEn: '`x = (5,)`', isCorrect: true },
          { textBn: '`x = (5)`', textEn: '`x = (5)`', isCorrect: false },
          { textBn: '`x = [5]`', textEn: '`x = [5]`', isCorrect: false },
          { textBn: '`x = {5}`', textEn: '`x = {5}`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`empty = {}` কোডটি Python-এ কোন ডেটা টাইপ তৈরি করে?',
        questionEn: 'What type does `empty = {}` create in Python?',
        explanationBn: 'খালি দ্বিতীয় বন্ধনী `{}` সব সময় একটি খালি ডিকশনারি (`dict`) তৈরি করে। খালি সেট বানাতে `set()` লিখতে হয়।',
        explanationEn: 'Empty braces `{}` always create a `dict`. You must call `set()` to create an empty set.',
        options: [
          { textBn: '`dict` (ডিকশনারি)', textEn: '`dict` (dictionary)', isCorrect: true },
          { textBn: '`set` (সেট)', textEn: '`set`', isCorrect: false },
          { textBn: '`tuple` (টাপল)', textEn: '`tuple`', isCorrect: false },
          { textBn: '`list` (লিস্ট)', textEn: '`list`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'dictionaries',
    groupKey: 'py-structures',
    sortOrder: 14,
    titleBn: 'ডিকশনারি (`dict`), Key ও `.get()`',
    titleEn: 'Dictionaries (`dict`), Keys & `.get()`',
    shortTitleBn: 'Dictionaries ও .get()',
    shortTitleEn: 'Dictionaries & .get()',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ইনডেক্স নম্বরের বদলে অর্থবহ নামের (**key**) বিপরীতে মান (**value**) সংরক্ষণ করতে Python-এ **\`dict\` (Dictionary)** ব্যবহার করা হয়। JSON ডেটা, API রেসপন্স ও কনফিগারেশন ম্যানেজ করার প্রধান মাধ্যম এটি।

## ডিকশনারি তৈরি, আপডেট ও \`del\`

\`\`\`python
user = {
    "name": "Tariq",
    "role": "student",
    "points": 120,
}

user["points"] += 30        # বিদ্যমান মান আপডেট → 150
user["city"] = "Dhaka"      # নতুন key-value যোগ
removed = user.pop("role")  # key মুছে মান ফেরত নেওয়া
\`\`\`

## নিরাপদ লুকআপ: \`[]\` বনাম \`.get()\`

যদি এমন কোনো \`key\` খোঁজো যা ডিকশনারিতে নেই, তাহলে \`user["phone"]\` কোডটি **\`KeyError\`** ছুড়ে প্রোগ্রাম থামিয়ে দেবে। এর চেয়ে নিরাপদ উপায় হলো **\`.get(key, default)\`**।

\`\`\`python
phone = user.get("phone", "N/A")   # না থাকলে এরর না দিয়ে "N/A" দেবে
print(phone)                       # "N/A"

# সব keys, values বা items (জোড়া) দেখা
print(list(user.keys()))
print(list(user.items()))          # [("name", "Tariq"), ...]
\`\`\`

[[note]]
ডিকশনারির \`key\` অবশ্যই অপরিবর্তনযোগ্য (hashable) হতে হবে—যেমন \`str\`, \`int\`, বা \`tuple\`। কোনো \`list\` সরাসরি \`dict\`-এর key হিসেবে বসানো যায় না।
[[/note]]

## নিজে চেষ্টা করো: \`dict\` অ্যাক্সেস ও \`.get()\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="inspectDict('get')">user.get("tier", "Free")</button>
<button class="alt" onclick="inspectDict('err')">user["tier"]</button>
<button class="alt" onclick="inspectDict('items')">user.items()</button>
<pre id="out"></pre>

<script>
  var user = { name: 'Tariq', points: 150, city: 'Dhaka' };
  function inspectDict(k) {
    if (k === 'get') document.getElementById('out').textContent = 'user.get("tier", "Free")\\n→ "Free" (নিরাপদ ডিফল্ট, কোনো ক্র্যাশ নেই)';
    else if (k === 'err') document.getElementById('out').textContent = 'user["tier"]\\n→ KeyError: \'tier\'';
    else document.getElementById('out').textContent = 'list(user.items())\\n→ [("name", "Tariq"), ("points", 150), ("city", "Dhaka")]';
  }
  inspectDict('get');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Instead of looking up data by numeric position, a Python **\`dict\` (dictionary)** maps meaningful **keys** to **values**. Dictionaries power JSON handling, API payloads, lookups, and configuration maps.

## Creating, Updating & Removing Keys

\`\`\`python
user = {
    "name": "Tariq",
    "role": "student",
    "points": 120,
}

user["points"] += 30        # Update existing key -> 150
user["city"] = "Dhaka"      # Insert new key-value pair
removed = user.pop("role")  # Remove key & return its value
\`\`\`

## Safe Lookups: \`[]\` vs \`.get()\`

Bracket lookup \`user["phone"]\` crashes with a **\`KeyError\`** if the key is missing. Use **\`.get(key, default)\`** whenever a key might be absent.

\`\`\`python
phone = user.get("phone", "N/A")   # Returns "N/A" safely instead of crashing
print(phone)                       # "N/A"

print(list(user.keys()))           # View all keys
print(list(user.items()))          # [("name", "Tariq"), ...]
\`\`\`

[[note]]
Dictionary keys must be **hashable** (immutable types like \`str\`, \`int\`, or \`tuple\`). Mutable containers such as a \`list\` cannot be used as a dict key.
[[/note]]

## Try It: Dictionary Lookups & \`.get()\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="inspectDict('get')">user.get("tier", "Free")</button>
<button class="alt" onclick="inspectDict('err')">user["tier"]</button>
<button class="alt" onclick="inspectDict('items')">user.items()</button>
<pre id="out"></pre>

<script>
  var user = { name: 'Tariq', points: 150, city: 'Dhaka' };
  function inspectDict(k) {
    if (k === 'get') document.getElementById('out').textContent = 'user.get("tier", "Free")\\n→ "Free" (safe default, no exception)';
    else if (k === 'err') document.getElementById('out').textContent = 'user["tier"]\\n→ KeyError: \'tier\'';
    else document.getElementById('out').textContent = 'list(user.items())\\n→ [("name", "Tariq"), ("points", 150), ("city", "Dhaka")]';
  }
  inspectDict('get');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`cfg = {"theme": "dark"}` ডিকশনারিতে `cfg.get("lang", "bn")` কল করলে ফলাফল কী হবে?',
        questionEn: 'For `cfg = {"theme": "dark"}`, what does `cfg.get("lang", "bn")` return?',
        explanationBn: '`"lang"` কী না থাকায় `.get()` কোনো `KeyError` না দিয়ে দ্বিতীয় আর্গুমেন্ট `"bn"` ফেরত দেয়।',
        explanationEn: 'Because `"lang"` is absent, `.get()` returns the fallback value `"bn"` instead of raising `KeyError`.',
        options: [
          { textBn: '`"bn"`', textEn: '`"bn"`', isCorrect: true },
          { textBn: '`None`', textEn: '`None`', isCorrect: false },
          { textBn: '`KeyError`', textEn: '`KeyError`', isCorrect: false },
          { textBn: '`"dark"`', textEn: '`"dark"`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোন মেথডটি ডিকশনারির প্রতিটি `(key, value)` জোড়া লুপ করার জন্য সবচেয়ে উপযোগী?',
        questionEn: 'Which dictionary method yields `(key, value)` pairs ready for tuple unpacking in a loop?',
        explanationBn: '`.items()` প্রতিটি কী ও তার মান একসাথে টাপল হিসেবে দেয়—যেমন `for k, v in cfg.items():`।',
        explanationEn: '`.items()` yields `(key, value)` tuples so you can unpack both directly (`for k, v in d.items():`).',
        options: [
          { textBn: '`.items()`', textEn: '`.items()`', isCorrect: true },
          { textBn: '`.keys()`', textEn: '`.keys()`', isCorrect: false },
          { textBn: '`.values()`', textEn: '`.values()`', isCorrect: false },
          { textBn: '`.get()`', textEn: '`.get()`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'for-loops-range',
    groupKey: 'py-structures',
    sortOrder: 15,
    titleBn: '`for` লুপ, `range()` ও `enumerate()`',
    titleEn: '`for` Loops, `range()` & `enumerate()`',
    shortTitleBn: 'for Loop ও range()',
    shortTitleEn: 'for Loops & range()',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Python-এর **\`for\`** লুপ সরাসরি যেকোনো iterable—যেমন লিস্ট, স্ট্রিং, ডিকশনারি বা \`range()\`—এর প্রতিটি উপাদানের ওপর দিয়ে ঘুরে আসে। C বা Java-এর মতো আলাদা কাউন্টার \`i++\` লেখার ঝামেলা নেই।

## লিস্ট, স্ট্রিং ও \`range()\` নিয়ে লুপ

\`range(start, stop, step)\` ফাংশনটি \`start\` থেকে শুরু করে **\`stop\`-এর ঠিক আগে** থেমে যায়।

\`\`\`python
# ০ থেকে ৪ পর্যন্ত (৫টি সংখ্যা)
for n in range(5):
    print(n, end=" ")    # 0 1 2 3 4

# ১ থেকে ৯ পর্যন্ত বিজোড় সংখ্যা (step = 2)
for odd in range(1, 10, 2):
    print(odd, end=" ")  # 1 3 5 7 9
\`\`\`

## \`enumerate()\` ও \`zip()\` দিয়ে পরিচ্ছন্ন কোড

লুপের ভেতর উপাদানের সাথে তার **ক্রমিক নম্বর (index)** দরকার হলে \`range(len(items))\` না লিখে Pythonic উপায় **\`enumerate()\`** ব্যবহার করো। আর দুটি লিস্ট পাশাপাশি চালাতে ব্যবহার করো **\`zip()\`**।

\`\`\`python
langs = ["Python", "SQL", "TypeScript"]
for idx, name in enumerate(langs, start=1):
    print(f"{idx}. {name}")

scores = [95, 88, 92]
for name, score in zip(langs, scores):
    print(f"{name}: {score}")
\`\`\`

[[tip]]
ডিকশনারির ওপর লুপ চালাতে \`for key, val in my_dict.items():\` লিখলে কী ও ভ্যালু একসাথেই আনপ্যাক হয়ে যায়।
[[/tip]]

## নিজে চেষ্টা করো: \`range()\` ও \`enumerate()\` সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runLoop('range')">range(2, 11, 2)</button>
<button class="alt" onclick="runLoop('enum')">enumerate(langs, 1)</button>
<button class="alt" onclick="runLoop('zip')">zip(names, scores)</button>
<pre id="out"></pre>

<script>
  function runLoop(mode) {
    if (mode === 'range') {
      var res = [];
      for (var i = 2; i < 11; i += 2) res.push(i);
      document.getElementById('out').textContent = 'list(range(2, 11, 2))\\n→ ' + JSON.stringify(res);
    } else if (mode === 'enum') {
      document.getElementById('out').textContent = '1. Python\\n2. SQL\\n3. TypeScript';
    } else {
      document.getElementById('out').textContent = 'Python: 95\\nSQL: 88\\nTypeScript: 92';
    }
  }
  runLoop('range');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Python's **\`for\`** loop iterates directly over items of any sequence or iterable—lists, strings, dictionaries, or number ranges—without manual index counters like \`i++\`.

## Looping with \`range(start, stop, step)\`

\`range()\` generates numbers lazily from \`start\` up to—but **not including**—\`stop\`.

\`\`\`python
# 0 through 4 (5 iterations)
for n in range(5):
    print(n, end=" ")    # 0 1 2 3 4

# Odd numbers from 1 to 9 (step = 2)
for odd in range(1, 10, 2):
    print(odd, end=" ")  # 1 3 5 7 9
\`\`\`

## Pythonic Loops with \`enumerate()\` & \`zip()\`

Instead of writing \`for i in range(len(items)):\`, use **\`enumerate()\`** to get both index and value cleanly. Use **\`zip()\`** to pair elements across two or more sequences.

\`\`\`python
langs = ["Python", "SQL", "TypeScript"]
for idx, name in enumerate(langs, start=1):
    print(f"{idx}. {name}")

scores = [95, 88, 92]
for name, score in zip(langs, scores):
    print(f"{name}: {score}")
\`\`\`

[[tip]]
When iterating a dictionary, use \`for key, val in stats.items():\` to unpack each key and value directly in the loop header.
[[/tip]]

## Try It: \`range()\`, \`enumerate()\` & \`zip()\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runLoop('range')">range(2, 11, 2)</button>
<button class="alt" onclick="runLoop('enum')">enumerate(langs, 1)</button>
<button class="alt" onclick="runLoop('zip')">zip(names, scores)</button>
<pre id="out"></pre>

<script>
  function runLoop(mode) {
    if (mode === 'range') {
      var res = [];
      for (var i = 2; i < 11; i += 2) res.push(i);
      document.getElementById('out').textContent = 'list(range(2, 11, 2))\\n→ ' + JSON.stringify(res);
    } else if (mode === 'enum') {
      document.getElementById('out').textContent = '1. Python\\n2. SQL\\n3. TypeScript';
    } else {
      document.getElementById('out').textContent = 'Python: 95\\nSQL: 88\\nTypeScript: 92';
    }
  }
  runLoop('range');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`list(range(1, 7, 2))` এর আউটপুট কোনটি?',
        questionEn: 'What does `list(range(1, 7, 2))` produce?',
        explanationBn: '`1` থেকে শুরু হয়ে `2` করে বেড়ে `7`-এর আগে থামলে `[1, 3, 5]` পাওয়া যায়।',
        explanationEn: 'Starting at `1`, stepping by `2`, and stopping strictly before `7` yields `[1, 3, 5]`.',
        options: [
          { textBn: '`[1, 3, 5]`', textEn: '`[1, 3, 5]`', isCorrect: true },
          { textBn: '`[1, 3, 5, 7]`', textEn: '`[1, 3, 5, 7]`', isCorrect: false },
          { textBn: '`[2, 4, 6]`', textEn: '`[2, 4, 6]`', isCorrect: false },
          { textBn: '`[1, 2, 3, 4, 5, 6]`', textEn: '`[1, 2, 3, 4, 5, 6]`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`for i, item in enumerate(["A", "B"], start=1):` প্রথম ধাপে `i` ও `item`-এর মান কী হবে?',
        questionEn: 'In `for i, item in enumerate(["A", "B"], start=1):`, what are `(i, item)` on the first iteration?',
        explanationBn: '`start=1` দেওয়ায় প্রথম ধাপের ইনডেক্স হবে `1` এবং উপাদান হবে `"A"`।',
        explanationEn: 'Setting `start=1` begins the counter at `1`, yielding `(1, "A")` first.',
        options: [
          { textBn: '`i = 1`, `item = "A"`', textEn: '`i = 1`, `item = "A"`', isCorrect: true },
          { textBn: '`i = 0`, `item = "A"`', textEn: '`i = 0`, `item = "A"`', isCorrect: false },
          { textBn: '`i = "A"`, `item = 1`', textEn: '`i = "A"`, `item = 1`', isCorrect: false },
          { textBn: '`i = 1`, `item = "B"`', textEn: '`i = 1`, `item = "B"`', isCorrect: false },
        ],
      },
    ],
  },
]
