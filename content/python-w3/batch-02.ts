import type { PyChapterDef } from './types'

export const PYTHON_BATCH_02: PyChapterDef[] = [
  // 06. Strings, Indexing & Slicing
  {
    slug: 'strings-slicing',
    groupKey: 'py-basics',
    sortOrder: 6,
    titleBn: 'Strings, ইনডেক্সিং ও স্লাইসিং',
    titleEn: 'Strings, Indexing & Slicing',
    shortTitleBn: 'Strings ও Slicing',
    shortTitleEn: 'Strings & Slicing',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Python-এ টেক্সট ডেটাকে **\`str\`** (string) হিসেবে রাখা হয়। সিঙ্গেল কোট (\`'hello'\`), ডাবল কোট (\`"hello"\`) কিংবা মাল্টিলাইন টেক্সটের জন্য ট্রিপল কোট (\`"""..."""\`) ব্যবহার করা যায়। আর প্রতিটি অক্ষরের নিজস্ব অবস্থান নম্বর (**Index**) আছে, যার মাধ্যমে সহজেই স্ট্রিং কেটে নেওয়া (**Slicing**) যায়!

## পজিটিভ ও নেগেটিভ ইনডেক্সিং

- বাম থেকে ইনডেক্স শুরু হয় **\`0\`** থেকে।
- ডান থেকে উল্টো দিকে ইনডেক্স শুরু হয় **\`-1\`** (শেষ অক্ষর) থেকে!

\`\`\`python
lang = "Python"

print(lang[0])    # 'P' (প্রথম অক্ষর)
print(lang[-1])   # 'n' (শেষ অক্ষর)
print(len(lang))  # 6
\`\`\`

## শক্তিশালী Slicing (\`[start:stop:step]\`)

\`start\` ইনডেক্স অন্তর্ভুক্ত হয়, কিন্তু \`stop\` ইনডেক্সের ঠিক **আগের** অক্ষর পর্যন্ত কাটা হয়:

\`\`\`python
text = "DevSchool"

print(text[0:3])    # 'Dev' (০, ১, ২ নম্বর অক্ষর)
print(text[3:])     # 'School' (৩ থেকে শেষ পর্যন্ত)
print(text[::-1])   # 'loohcSveD' (পুরো স্ট্রিং উল্টে দেয়!)
\`\`\`

[[note]]
Python-এ স্ট্রিং হলো **Immutable** (অপরিবর্তনীয়)—অর্থাৎ \`text[0] = "d"\` লিখলে \`TypeError\` দেবে। পরিবর্তন করতে হলে স্লাইসিং বা নতুন স্ট্রিং তৈরি করতে হয়!
[[/note]]

## TryIt: স্ট্রিং স্লাইসিং প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="sl('0:3')">s[0:3]</button>
<button class="alt" onclick="sl('-6:')">s[-6:]</button>
<button class="alt" onclick="sl('::-1')">s[::-1]</button>
<pre id="out"></pre>

<script>
  const s = 'DevSchool';
  function sl(k) {
    if (k === '0:3') document.getElementById('out').textContent = 's = "DevSchool"\\ns[0:3] → "' + s.slice(0, 3) + '"';
    else if (k === '-6:') document.getElementById('out').textContent = 's = "DevSchool"\\ns[-6:] → "' + s.slice(-6) + '"';
    else document.getElementById('out').textContent = 's = "DevSchool"\\ns[::-1] → "' + s.split('').reverse().join('') + '"';
  }
  sl('0:3');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Text in Python is stored as a **\`str\`** sequence—written with single quotes (\`'hello'\`), double quotes (\`"hello"\`), or triple quotes (\`"""..."""\`) for multi-line text. Because strings are ordered character sequences, you can extract any character or substring effortlessly with **indexing** and **slicing**.

## Zero-Based & Negative Indexing

- Positive indexes count forward from **\`0\`**.
- Negative indexes count backward from **\`-1\`** (the last character).

\`\`\`python
lang = "Python"

print(lang[0])    # 'P' (first character)
print(lang[-1])   # 'n' (last character)
print(len(lang))  # 6
\`\`\`

## Slicing with \`[start:stop:step]\`

Slicing includes \`start\` and stops **just before** \`stop\`:

\`\`\`python
text = "DevSchool"

print(text[0:3])    # 'Dev'
print(text[3:])     # 'School'
print(text[::-1])   # 'loohcSveD' (reverses the string)
\`\`\`

[[note]]
Python strings are **immutable**—attempting \`text[0] = "d"\` raises a \`TypeError\`. Build a new string instead when modifying text.
[[/note]]

## Try It: Interactive String Slicing

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="sl('0:3')">s[0:3]</button>
<button class="alt" onclick="sl('-6:')">s[-6:]</button>
<button class="alt" onclick="sl('::-1')">s[::-1]</button>
<pre id="out"></pre>

<script>
  const s = 'DevSchool';
  function sl(k) {
    if (k === '0:3') document.getElementById('out').textContent = 's = "DevSchool"\\ns[0:3] → "' + s.slice(0, 3) + '"';
    else if (k === '-6:') document.getElementById('out').textContent = 's = "DevSchool"\\ns[-6:] → "' + s.slice(-6) + '"';
    else document.getElementById('out').textContent = 's = "DevSchool"\\ns[::-1] → "' + s.split('').reverse().join('') + '"';
  }
  sl('0:3');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`word = "Python"` হলে `word[1:4]` স্লাইসের আউটপুট কী হবে?',
        questionEn: 'Given `word = "Python"`, what does the slice `word[1:4]` return?',
        explanationBn: 'ইনডেক্স ১ (`y`), ২ (`t`), ৩ (`h`) নিয়ে ৪-এর আগেই থেমে যায়—তাই ফলাফল `"yth"`।',
        explanationEn: 'Python slices include index 1 up to (but excluding) index 4, yielding `"yth"`.',
        options: [
          { textBn: '`"yth"`', textEn: '`"yth"`', isCorrect: true },
          { textBn: '`"ytho"`', textEn: '`"ytho"`', isCorrect: false },
          { textBn: '`"Pyt"`', textEn: '`"Pyt"`', isCorrect: false },
          { textBn: '`"tho"`', textEn: '`"tho"`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো স্ট্রিংয়ের দৈর্ঘ্য অজানা থাকলেও সরাসরি **শেষ অক্ষরটি** পাওয়ার সবচেয়ে সহজ উপায় কোনটি?',
        questionEn: 'How do you access the **last character** of any non-empty string `s` concisely in Python?',
        explanationBn: 'নেগেটিভ ইনডেক্স `-1` সব সময় স্ট্রিং বা লিস্টের শেষ উপাদানটি ফেরত দেয়।',
        explanationEn: 'Negative index `s[-1]` directly accesses the final character regardless of string length.',
        options: [
          { textBn: '`s[-1]`', textEn: '`s[-1]`', isCorrect: true },
          { textBn: '`s[0]`', textEn: '`s[0]`', isCorrect: false },
          { textBn: '`s[len(s)]`', textEn: '`s[len(s)]`', isCorrect: false },
          { textBn: '`s.last()`', textEn: '`s.last()`', isCorrect: false },
        ],
      },
    ],
  },

  // 07. String Methods & f-strings
  {
    slug: 'string-methods-fstrings',
    groupKey: 'py-basics',
    sortOrder: 7,
    titleBn: 'String Methods ও f-strings',
    titleEn: 'String Methods & f-strings',
    shortTitleBn: 'String Methods ও f-strings',
    shortTitleEn: 'Methods & f-strings',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ইনপুট পরিষ্কার করা, সার্চ করা, কিংবা সুন্দর আউটপুট ফরম্যাট করার জন্য Python-এর **String Methods** এবং আধুনিক **\`f-strings\`** প্রাত্যহিক কোডিংয়ে সবচেয়ে বেশি ব্যবহৃত হয়।

## দরকারি String Methods

স্ট্রিং immutable বলে নিচের প্রতিটি মেথড আসল স্ট্রিং না বদলে একটি **নতুন স্ট্রিং** (বা লিস্ট) রিটার্ন করে:

\`\`\`python
raw_email = "  Rafi@Example.COM  "
clean_email = raw_email.strip().lower()   # "rafi@example.com"

csv_line = "html,css,python"
tags = csv_line.split(",")                # ['html', 'css', 'python']
joined = " | ".join(tags)                 # "html | css | python"
\`\`\`

## আধুনিক \`f-strings\` (Python 3.6+)

স্ট্রিংয়ের আগে **\`f\`** লিখে ভেতরে \`{}\`-এর মধ্যে সরাসরি ভ্যারিয়েবল, এক্সপ্রেশন বা ফরম্যাটিং স্পেসিফায়ার বসানো যায়:

\`\`\`python
user = "Nadia"
total = 1499.5

# কমা সেপারেটর ও ২ দশমিক ঘর সহ সুন্দর ফরম্যাট
print(f"Hi {user}, total payable: {total:,.2f} BDT")
# আউটপুট: Hi Nadia, total payable: 1,499.50 BDT
\`\`\`

[[tip]]
ডিবাগ করার সময় Python 3.8+ এর একটি চমৎকার শর্টকাট হলো \`print(f"{total=}")\`—এটি ভ্যারিয়েবলের নাম ও মান একসাথে \`total=1499.5\` আকারে প্রিন্ট করে!
[[/tip]]

## TryIt: String Cleaner ও f-string ফরম্যাটার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="demo('clean')">.strip().lower()</button>
<button class="alt" onclick="demo('split')">.split() &amp; .join()</button>
<button class="alt" onclick="demo('fstr')">f-string Format</button>
<pre id="out"></pre>

<script>
  function demo(kind) {
    if (kind === 'clean') document.getElementById('out').textContent = '"  Rafi@Dev.IO  ".strip().lower()\\n→ "rafi@dev.io"';
    else if (kind === 'split') document.getElementById('out').textContent = '"html,css,python".split(",") → ["html", "css", "python"]\\n" | ".join(tags) → "html | css | python"';
    else document.getElementById('out').textContent = 'f"Payable: {1499.5:,.2f} BDT"\\n→ "Payable: 1,499.50 BDT"';
  }
  demo('fstr');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Cleaning user input, parsing text tokens, and formatting output are everyday Python tasks—powered cleanly by built-in **string methods** and modern **\`f-strings\`**.

## Essential String Methods

Because strings are immutable, string methods always return a new transformed string (or list):

\`\`\`python
raw_email = "  Rafi@Example.COM  "
clean_email = raw_email.strip().lower()   # "rafi@example.com"

csv_line = "html,css,python"
tags = csv_line.split(",")                # ['html', 'css', 'python']
joined = " | ".join(tags)                 # "html | css | python"
\`\`\`

## Expressive Formatting with \`f-strings\`

Prefix a string with **\`f\`** to embed variables, expressions, and format specifiers right inside curly braces:

\`\`\`python
user = "Nadia"
total = 1499.5

# Comma grouping + fixed 2 decimal places
print(f"Hi {user}, total payable: {total:,.2f} BDT")
# Output: Hi Nadia, total payable: 1,499.50 BDT
\`\`\`

[[tip]]
When debugging in Python 3.8+, write \`print(f"{total=}")\` to print both the expression name and its current value (\`total=1499.5\`).
[[/tip]]

## Try It: Clean & Format Strings

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="demo('clean')">.strip().lower()</button>
<button class="alt" onclick="demo('split')">.split() &amp; .join()</button>
<button class="alt" onclick="demo('fstr')">f-string Format</button>
<pre id="out"></pre>

<script>
  function demo(kind) {
    if (kind === 'clean') document.getElementById('out').textContent = '"  Rafi@Dev.IO  ".strip().lower()\\n→ "rafi@dev.io"';
    else if (kind === 'split') document.getElementById('out').textContent = '"html,css,python".split(",") → ["html", "css", "python"]\\n" | ".join(tags) → "html | css | python"';
    else document.getElementById('out').textContent = 'f"Payable: {1499.5:,.2f} BDT"\\n→ "Payable: 1,499.50 BDT"';
  }
  demo('fstr');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'স্ট্রিংয়ের দুই পাশের অতিরিক্ত স্পেস ও নিউলাইন মুছে ফেলার জন্য কোন মেথডটি ব্যবহার করা হয়?',
        questionEn: 'Which string method removes leading and trailing whitespace characters?',
        explanationBn: '`.strip()` স্ট্রিংয়ের শুরু ও শেষের স্পেস, ট্যাব ও নিউলাইন সরিয়ে দেয়।',
        explanationEn: '`.strip()` removes whitespace from both ends of a string (without changing internal spaces).',
        options: [
          { textBn: '`.strip()`', textEn: '`.strip()`', isCorrect: true },
          { textBn: '`.trim()`', textEn: '`.trim()`', isCorrect: false },
          { textBn: '`.split()`', textEn: '`.split()`', isCorrect: false },
          { textBn: '`.clean()`', textEn: '`.clean()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফ্লোটিং সংখ্যা `price = 45.2` কে f-string-এর ভেতর `"45.20"` হিসেবে ফরম্যাট করতে কোনটি লিখবে?',
        questionEn: 'How do you format `price = 45.2` to `"45.20"` inside a Python `f-string`?',
        explanationBn: '`:.2f` ফরম্যাট স্পেসিফায়ার সংখ্যাটিকে ফিক্সড ২ দশমিক ঘরে দেখায়।',
        explanationEn: '`{price:.2f}` formats the float with exactly 2 digits after the decimal point.',
        options: [
          { textBn: '`f"{price:.2f}"`', textEn: '`f"{price:.2f}"`', isCorrect: true },
          { textBn: '`f"{price:2int}"`', textEn: '`f"{price:2int}"`', isCorrect: false },
          { textBn: '`"${price:.2f}"`', textEn: '`"${price:.2f}"`', isCorrect: false },
          { textBn: '`f"{price // 2}"`', textEn: '`f"{price // 2}"`', isCorrect: false },
        ],
      },
    ],
  },

  // 08. Booleans, Comparison & Logical Operators
  {
    slug: 'booleans-operators',
    groupKey: 'py-basics',
    sortOrder: 8,
    titleBn: 'Booleans ও লজিক্যাল অপারেটর',
    titleEn: 'Booleans, Comparison & Logical Operators',
    shortTitleBn: 'Booleans ও Operators',
    shortTitleEn: 'Booleans & Operators',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রোগ্রামে সিদ্ধান্ত নেওয়ার ভিত্তি হলো **Boolean** (\`True\` অথবা \`False\`)। তুলনার জন্য \`==\`, \`!=\`, \`<\`, \`>\` এবং একাধিক শর্ত মেলাতে JavaScript-এর \`&&\`/\`||\`-এর বদলে Python-এ সহজ ইংরেজি শব্দ **\`and\`**, **\`or\`**, **\`not\`** ও **\`in\`** ব্যবহৃত হয়।

## তুলনা ও চেইন্ড (Chained) কম্প্যারিসন

গণিতের মতোই Python-এ এক সাথে দুটি সীমা পরীক্ষা করা যায়:

\`\`\`python
score = 78

# গণিতের মতো সুন্দর রেঞ্জ চেক!
is_passing = 60 <= score <= 100   # True
print("py" in "python")           # True (সাবস্ট্রিং মেম্বারশিপ)
\`\`\`

## \`and\`, \`or\`, \`not\` এবং \`==\` বনাম \`is\`

\`\`\`python
age = 22
has_ticket = True

can_enter = age >= 18 and has_ticket
is_blocked = not has_ticket

# মান তুলনায় ==, আর শুধু None চেক করতে "is None" লিখবে!
user = None
if user is None:
    print("Guest session")
\`\`\`

[[warn]]
মান সমান কি না দেখতে সব সময় **\`==\`** ব্যবহার করো, কিন্তু **\`None\`** যাচাই করার সময় সব সময় **\`is None\`** বা **\`is not None\`** ব্যবহার করবে (এটি PEP 8-এর নিয়ম ও দ্রুততর)।
[[/warn]]

## TryIt: বুলিয়ান এক্সপ্রেশন ল্যাব

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="ev('range')">10 &lt;= 15 &lt;= 20</button>
<button class="alt" onclick="ev('logic')">True and not False</button>
<button class="alt" onclick="ev('in')">"dev" in "devschool"</button>
<pre id="out"></pre>

<script>
  function ev(k) {
    if (k === 'range') document.getElementById('out').textContent = '10 <= 15 <= 20 → True';
    else if (k === 'logic') document.getElementById('out').textContent = 'True and not False → True';
    else document.getElementById('out').textContent = '"dev" in "devschool" → True';
  }
  ev('range');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Decisions in Python depend on boolean values (\`True\` or \`False\`). Instead of \`&&\`, \`||\`, and \`!\`, Python uses readable English keywords—**\`and\`**, **\`or\`**, **\`not\`**, and membership **\`in\`**—alongside clean chained comparisons.

## Chained Comparisons & Membership (\`in\`)

Python lets you chain inequality bounds just like mathematical notation:

\`\`\`python
score = 78

# Readable chained range check
is_passing = 60 <= score <= 100   # True
print("py" in "python")           # True
\`\`\`

## Logical Operators & \`==\` vs \`is\`

\`\`\`python
age = 22
has_ticket = True

can_enter = age >= 18 and has_ticket
is_blocked = not has_ticket

# Use == for value equality; use "is" specifically for None checks
user = None
if user is None:
    print("Guest session")
\`\`\`

[[warn]]
Use **\`==\`** to compare values (strings, numbers, lists) and reserve **\`is\`** / **\`is not\`** for identity singletons like **\`None\`** (\`if item is None:\`).
[[/warn]]

## Try It: Evaluate Boolean Logic

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="ev('range')">10 &lt;= 15 &lt;= 20</button>
<button class="alt" onclick="ev('logic')">True and not False</button>
<button class="alt" onclick="ev('in')">"dev" in "devschool"</button>
<pre id="out"></pre>

<script>
  function ev(k) {
    if (k === 'range') document.getElementById('out').textContent = '10 <= 15 <= 20 → True';
    else if (k === 'logic') document.getElementById('out').textContent = 'True and not False → True';
    else document.getElementById('out').textContent = '"dev" in "devschool" → True';
  }
  ev('range');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'দুটি শর্তই সত্য কি না যাচাই করার জন্য Python-এ কোন লজিক্যাল অপারেটর ব্যবহার করা হয়?',
        questionEn: 'Which logical operator checks that BOTH conditions are true in Python?',
        explanationBn: 'Python-এ `&&` নেই—এর বদলে `and` কীওয়ার্ড ব্যবহার করতে হয়।',
        explanationEn: 'Python uses the keyword `and` (rather than `&&`) for logical conjunction.',
        options: [
          { textBn: '`and`', textEn: '`and`', isCorrect: true },
          { textBn: '`&&`', textEn: '`&&`', isCorrect: false },
          { textBn: '`||`', textEn: '`||`', isCorrect: false },
          { textBn: '`===`', textEn: '`===`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি ভ্যারিয়েবল `token` ফাঁকা (`None`) কি না তা যাচাই করার জন্য PEP 8-সম্মত পরিচ্ছন্ন উপায় কোনটি?',
        questionEn: 'What is the idiomatic PEP 8 way to test whether `token` is `None`?',
        explanationBn: '`None` হলো একটি singleton অবজেক্ট, তাই সব সময় `token is None` লিখাই সর্বোত্তম।',
        explanationEn: 'Use identity check `if token is None:` when testing for `None`.',
        options: [
          { textBn: '`if token is None:`', textEn: '`if token is None:`', isCorrect: true },
          { textBn: '`if token === null:`', textEn: '`if token === null:`', isCorrect: false },
          { textBn: '`if not token == true:`', textEn: '`if not token == true:`', isCorrect: false },
          { textBn: '`if token in None:`', textEn: '`if token in None:`', isCorrect: false },
        ],
      },
    ],
  },

  // 09. if / elif / else & match / case
  {
    slug: 'if-else-match',
    groupKey: 'py-basics',
    sortOrder: 9,
    titleBn: 'if / elif / else ও match / case',
    titleEn: 'if / elif / else & match / case',
    shortTitleBn: 'if / elif ও match',
    shortTitleEn: 'if / elif & match',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শর্ত অনুযায়ী কোডের ভিন্ন ভিন্ন পথ বেছে নিতে Python-এ **\`if / elif / else\`** ব্যবহৃত হয়। আর একাধিক নির্দিষ্ট ভ্যালু বা প্যাটার্ন মেলাতে Python 3.10 থেকে যুক্ত হয়েছে আধুনিক **\`match / case\`** (Structural Pattern Matching)।

## \`if / elif / else\` ও এক লাইনের Conditional Expression

\`\`\`python
score = 74

if score >= 80:
    grade = "A+"
elif score >= 60:
    grade = "Pass"
else:
    grade = "Retry"

# এক লাইনের টার্নারি এক্সপ্রেশন:
status = "Active" if score >= 60 else "Locked"
\`\`\`

## আধুনিক \`match / case\` (Python 3.10+)

এখানে C/JS-এর \`switch\`-এর মতো \`break\` লিখতে হয় না—একটি \`case\` মিললেই স্বয়ংক্রিয়ভাবে ব্লক শেষ হয়, আর ডিফল্টের জন্য \`case _:\` লেখা হয়:

\`\`\`python
role = "editor"

match role:
    case "admin":
        print("Full access")
    case "editor" | "author":
        print("Can publish articles")
    case _:
        print("Read-only access")
\`\`\`

[[tip]]
\`match / case\`-এ পাইপ চিহ্ন (\`|\`) দিয়ে একাধিক মান (\`case "editor" | "author":\`) এক সাথে মেলানো যায় এবং অসাবধানতাবশত পরের কেসে fall-through হওয়ার ভয় থাকে না!
[[/tip]]

## TryIt: Grade ও Role Router

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="route('admin')">role = "admin"</button>
<button class="alt" onclick="route('author')">role = "author"</button>
<button class="alt" onclick="route('guest')">role = "guest"</button>
<pre id="out"></pre>

<script>
  function route(r) {
    let msg = 'Read-only access';
    if (r === 'admin') msg = 'Full access';
    else if (r === 'editor' || r === 'author') msg = 'Can publish articles';
    document.getElementById('out').textContent = 'match "' + r + '" → ' + msg;
  }
  route('author');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `To branch execution based on conditions, Python provides **\`if / elif / else\`**, inline conditional expressions, and—since Python 3.10—modern structural pattern matching with **\`match / case\`**.

## \`if / elif / else\` & Conditional Expressions

Notice Python shortens \`else if\` to **\`elif\`**:

\`\`\`python
score = 74

if score >= 80:
    grade = "A+"
elif score >= 60:
    grade = "Pass"
else:
    grade = "Retry"

# Clean single-line conditional expression
status = "Active" if score >= 60 else "Locked"
\`\`\`

## Pattern Matching with \`match / case\` (Python 3.10+)

Unlike \`switch\` in C or JavaScript, \`match / case\` does **not** fall through between cases, and \`case _:\` acts as the wildcard fallback:

\`\`\`python
role = "editor"

match role:
    case "admin":
        print("Full access")
    case "editor" | "author":
        print("Can publish articles")
    case _:
        print("Read-only access")
\`\`\`

[[tip]]
Combine multiple literal patterns in a single branch with the pipe \`|\` operator (\`case 401 | 403:\`) without writing duplicate handlers.
[[/tip]]

## Try It: Interactive Role Matcher

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="route('admin')">role = "admin"</button>
<button class="alt" onclick="route('author')">role = "author"</button>
<button class="alt" onclick="route('guest')">role = "guest"</button>
<pre id="out"></pre>

<script>
  function route(r) {
    let msg = 'Read-only access';
    if (r === 'admin') msg = 'Full access';
    else if (r === 'editor' || r === 'author') msg = 'Can publish articles';
    document.getElementById('out').textContent = 'match "' + r + '" → ' + msg;
  }
  route('author');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Python-এ একাধিক `if` শর্তের পরে বিকল্প শর্ত যোগ করার সঠিক কীওয়ার্ড কোনটি?',
        questionEn: 'What keyword introduces an additional conditional branch after `if` in Python?',
        explanationBn: 'Python-এ `else if`-এর পরিবর্তে সংক্ষিপ্ত `elif` লেখা বাধ্যতামূলক।',
        explanationEn: 'Python uses `elif` rather than `else if` or `elseif`.',
        options: [
          { textBn: '`elif`', textEn: '`elif`', isCorrect: true },
          { textBn: '`else if`', textEn: '`else if`', isCorrect: false },
          { textBn: '`elseif`', textEn: '`elseif`', isCorrect: false },
          { textBn: '`otherwise`', textEn: '`otherwise`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Python 3.10+ এর `match / case` ব্লকে কোনো কেসই না মিললে ডিফল্ট ফলব্যাক হিসেবে কোনটি লেখা হয়?',
        questionEn: 'In a `match / case` statement, how do you write the wildcard fallback branch when no pattern matches?',
        explanationBn: 'আন্ডারস্কোর ওয়াইল্ডকার্ড `case _:` ডিফল্ট ব্রাঞ্চ হিসেবে কাজ করে।',
        explanationEn: '`case _:` serves as the catch-all default branch in Python `match` statements.',
        options: [
          { textBn: '`case _:`', textEn: '`case _:`', isCorrect: true },
          { textBn: '`default:`', textEn: '`default:`', isCorrect: false },
          { textBn: '`else case:`', textEn: '`else case:`', isCorrect: false },
          { textBn: '`catch all:`', textEn: '`catch all:`', isCorrect: false },
        ],
      },
    ],
  },

  // 10. Input, Type Casting & Truthiness
  {
    slug: 'user-input-casting',
    groupKey: 'py-basics',
    sortOrder: 10,
    titleBn: 'Input, Type Casting ও Truthiness',
    titleEn: 'Input, Type Casting & Truthiness',
    shortTitleBn: 'Input ও Type Casting',
    shortTitleEn: 'Input & Casting',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ব্যবহারকারীর কাছ থেকে টার্মিনালে ইনপুট নিতে Python-এ **\`input()\`** ফাংশন ব্যবহৃত হয়। তবে মনে রাখতে হবে—ইউজার সংখ্যা টাইপ করলেও \`input()\` সব সময় সেটিকে **\`str\` (টেক্সট)** হিসেবেই ফেরত দেয়! তাই হিসাব করতে হলে **Type Casting** (\`int()\`, \`float()\`) করা জরুরি।

## \`input()\` এবং \`int()\` / \`float()\` দিয়ে কাস্টিং

\`\`\`python
raw_qty = input("Quantity: ")      # যেমন: "4" (str)
raw_price = input("Unit price: ")  # যেমন: "120.5" (str)

total = int(raw_qty) * float(raw_price)
print(f"Total: {total:.2f}")
\`\`\`

## Python-এ Truthy বনাম Falsy মান

শর্ত যাচাইয়ের সময় (\`if value:\`) নিচের মানগুলো স্বয়ংক্রিয়ভাবে **\`False\` (Falsy)** হিসেবে বিবেচিত হয়; বাকি প্রায় সব মানই **\`True\` (Truthy)**:

- **Falsy**: \`False\`, \`None\`, \`0\`, \`0.0\`, ফাঁকা স্ট্রিং \`""\`, ফাঁকা লিস্ট \`[]\`, ফাঁকা ডিক্ট \`{}\`।

\`\`\`python
username = ""
if not username.strip():
    print("Name cannot be empty!")
\`\`\`

[[warn]]
\`int("abc")\` বা \`int("12.5")\` দিলে Python **\`ValueError\`** ছুড়ে দেয়! দশমিক লেখা সংখ্যার স্ট্রিংকে পূর্ণসংখ্যায় নিতে হলে আগে \`float("12.5")\` তারপর \`int(...)\` করতে হয়।
[[/warn]]

## TryIt: Type Casting ও Truthiness পরীক্ষক

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="testCast('empty')">bool("") vs bool("hi")</button>
<button class="alt" onclick="testCast('zero')">bool(0) vs bool(42)</button>
<button class="alt" onclick="testCast('err')">int("abc")</button>
<pre id="out"></pre>

<script>
  function testCast(k) {
    if (k === 'empty') document.getElementById('out').textContent = 'bool("")   → False (Falsy)\\nbool("hi") → True (Truthy)';
    else if (k === 'zero') document.getElementById('out').textContent = 'bool(0)  → False (Falsy)\\nbool(42) → True (Truthy)';
    else document.getElementById('out').textContent = 'int("abc") → ValueError: invalid literal for int() with base 10';
  }
  testCast('empty');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Python collects terminal text with the built-in **\`input()\`** function. One rule trips up almost every beginner: \`input()\` **always returns a \`str\`**—even if the user types digits—so convert numeric inputs with **\`int()\`** or **\`float()\`** before doing math.

## Safe Conversion with \`int()\` & \`float()\`

\`\`\`python
raw_qty = input("Quantity: ")      # e.g., "4" (str)
raw_price = input("Unit price: ")  # e.g., "120.5" (str)

total = int(raw_qty) * float(raw_price)
print(f"Total: {total:.2f}")
\`\`\`

## Truthiness & Falsy Values in Python

When evaluated in an \`if\` condition, these built-in values count as **falsy** (\`False\`); nearly everything else is **truthy**:

- **Falsy**: \`False\`, \`None\`, \`0\`, \`0.0\`, \`""\` (empty string), \`[]\` (empty list), \`{}\` (empty dict).

\`\`\`python
username = ""
if not username.strip():
    print("Name cannot be empty!")
\`\`\`

[[warn]]
Calling \`int("abc")\` or \`int("12.5")\` raises a **\`ValueError\`**. Wrap untrusted conversions in \`try / except ValueError\` when handling live user input.
[[/warn]]

## Try It: Explore Casting & Truthiness

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="testCast('empty')">bool("") vs bool("hi")</button>
<button class="alt" onclick="testCast('zero')">bool(0) vs bool(42)</button>
<button class="alt" onclick="testCast('err')">int("abc")</button>
<pre id="out"></pre>

<script>
  function testCast(k) {
    if (k === 'empty') document.getElementById('out').textContent = 'bool("")   → False (Falsy)\\nbool("hi") → True (Truthy)';
    else if (k === 'zero') document.getElementById('out').textContent = 'bool(0)  → False (Falsy)\\nbool(42) → True (Truthy)';
    else document.getElementById('out').textContent = 'int("abc") → ValueError: invalid literal for int() with base 10';
  }
  testCast('empty');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্যবহারকারী টার্মিনালে `input("Age: ")`-তে `25` টাইপ করলে Python কোন ডেটা টাইপ ফেরত দেয়?',
        questionEn: 'If a user types `25` into `input("Age: ")`, what type does `input()` return?',
        explanationBn: '`input()` সব সময় স্ট্রিং (`str`) ফেরত দেয়—সংখ্যা বানাতে `int()` বা `float()` দিয়ে কাস্ট করতে হয়।',
        explanationEn: '`input()` always returns a `str` (`"25"`), regardless of whether digits were typed.',
        options: [
          { textBn: '`str` (`"25"`)', textEn: '`str` (`"25"`)', isCorrect: true },
          { textBn: '`int` (`25`)', textEn: '`int` (`25`)', isCorrect: false },
          { textBn: '`float` (`25.0`)', textEn: '`float` (`25.0`)', isCorrect: false },
          { textBn: '`bool` (`True`)', textEn: '`bool` (`True`)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন মানটি Python-এ **Truthy** (অর্থাৎ `bool(...)` করলে `True` হবে)?',
        questionEn: 'Which value evaluates to **Truthy** (`True`) inside an `if` condition in Python?',
        explanationBn: 'যেকোনো নন-এম্পটি স্ট্রিং—এমনকি `"False"` বা `"0"`-ও non-empty string বলে Truthy! অন্যদিকে `""`, `0`, `[]`, `None` সব Falsy।',
        explanationEn: 'Any non-empty string—including `"0"`—is Truthy, while `0`, `""`, `[]`, and `None` are Falsy.',
        options: [
          { textBn: '`"0"` (স্ট্রিংয়ের ভেতর ০)', textEn: '`"0"` (non-empty string)', isCorrect: true },
          { textBn: '`0` (শূন্য সংখ্যা)', textEn: '`0`', isCorrect: false },
          { textBn: '`[]` (ফাঁকা লিস্ট)', textEn: '`[]`', isCorrect: false },
          { textBn: '`None`', textEn: '`None`', isCorrect: false },
        ],
      },
    ],
  },
]
