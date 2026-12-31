import type { PyChapterDef } from './types'

export const PYTHON_BATCH_01: PyChapterDef[] = [
  // 01. Python Home (Single-page Overview)
  {
    slug: 'home',
    groupKey: 'py-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'Python ৩ হোম ও সম্পূর্ণ রোডম্যাপ',
    titleEn: 'Python 3 Home & Roadmap',
    shortTitleBn: 'Python হোম',
    shortTitleEn: 'Python Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সহজ পঠনযোগ্যতা, পরিষ্কার সিনট্যাক্স এবং সমৃদ্ধ স্ট্যান্ডার্ড লাইব্রেরির কারণে **Python** আজ পৃথিবীর সবচেয়ে জনপ্রিয় প্রোগ্রামিং ভাষা। ওয়েব ব্যাকএন্ড (FastAPI / Django), ডেটা সায়েন্স, অটোমেশন স্ক্রিপ্ট কিংবা এআই—সব জায়গাতেই Python শীর্ষে।

## এই কোর্সে যা যা শিখবে

- **ফান্ডামেন্টালস**: ইনডেন্টেশন, ভ্যারিয়েবল, \`f-strings\`, \`match / case\` কন্ট্রোল ফ্লো।
- **ডেটা স্ট্রাকচার ও ফাংশন**: লিস্ট, টাপল, সেট, ডিকশনারি, লিস্ট কম্প্রিহেনশন এবং মডার্ন Type Hints।
- **OOP ও প্রোডাকশন টুলস**: ক্লাস, \`@dataclass\`, ফাইল ও \`JSON\`, এরর হ্যান্ডলিং, \`pytest\`, \`sqlite3\`, ও FastAPI।
- **ক্যাপস্টোন প্রজেক্ট**: ধাপে ধাপে বাস্তব **Expense Tracker CLI ও JSON রিপোর্ট জেনারেটর** তৈরি।

\`\`\`python
# প্রথম Python প্রোগ্রাম: পরিষ্কার ও সহজ
language = "Python 3.12"
topics = ["Lists", "Dicts", "OOP", "FastAPI"]

print(f"Welcome to {language}!")
for i, topic in enumerate(topics, start=1):
    print(f"{i}. {topic}")
\`\`\`

[[tip]]
অনেক ভাষায় কোড ব্লক বোঝাতে \`{}\` ব্র্যাকেট ও লাইন শেষে সেমিকোলন (\`;\`) লাগে, কিন্তু Python-এ **সঠিক ইনডেন্টেশন** (৪টি স্পেস) ই যথেষ্ট—তাই কোড থাকে পরিচ্ছন্ন ও ইংরেজির মতো সহজ!
[[/tip]]

## TryIt: লাইভ Python প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runPy()">Run Python Script</button>
<pre id="out">Click to run greeting + loop</pre>

<script>
  function runPy() {
    const topics = ['Lists', 'Dicts', 'OOP', 'FastAPI'];
    const lines = ['Welcome to Python 3.12!'];
    topics.forEach((t, i) => lines.push((i + 1) + '. ' + t));
    document.getElementById('out').textContent = lines.join('\\n');
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Known for clean readability and an immense ecosystem, **Python** powers backend APIs (FastAPI, Django), automation scripts, data pipelines, and modern AI tooling. This track guides you step by step from writing your first \`print()\` call to building structured, type-hinted Python applications.

## What You Will Master

- **Fundamentals**: Significant indentation, variables, \`f-strings\`, and \`match / case\` branching.
- **Core Structures**: Lists, tuples, sets, dictionaries, comprehensions, and modern type hints.
- **OOP & Modules**: Classes, \`@dataclass\`, file I/O with \`pathlib\`, JSON/CSV, and exception handling.
- **Real-World Capstone**: A complete Expense Tracker CLI & JSON Report tool.

\`\`\`python
# First Python program: clean and expressive
language = "Python 3.12"
topics = ["Lists", "Dicts", "OOP", "FastAPI"]

print(f"Welcome to {language}!")
for i, topic in enumerate(topics, start=1):
    print(f"{i}. {topic}")
\`\`\`

[[tip]]
Unlike C, Java, or JavaScript, Python replaces curly braces \`{}\` and trailing semicolons with clean 4-space indentation, making code effortless to read.
[[/tip]]

## Try It: Interactive Python Output

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runPy()">Run Python Script</button>
<pre id="out">Click to run greeting + loop</pre>

<script>
  function runPy() {
    const topics = ['Lists', 'Dicts', 'OOP', 'FastAPI'];
    const lines = ['Welcome to Python 3.12!'];
    topics.forEach((t, i) => lines.push((i + 1) + '. ' + t));
    document.getElementById('out').textContent = lines.join('\\n');
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'C বা JavaScript-এর মতো `{}` কার্লি ব্রেসের বদলে Python-এ কোডের ব্লক (যেমন `if` বা `for`-এর ভেতর) কীভাবে বোঝানো হয়?',
        questionEn: 'Instead of curly braces `{}`, how does Python define blocks inside `if`, `for`, or `def` statements?',
        explanationBn: 'Python-এ কলোন (`:`) এর পরে ৪টি স্পেস ইনডেন্টেশন ব্যবহার করে কোড ব্লক নির্ধারণ করা হয়।',
        explanationEn: 'Python uses a colon followed by consistent indentation (typically 4 spaces) to mark blocks.',
        options: [
          { textBn: 'সঠিক ইনডেন্টেশন (সাধারণত ৪টি স্পেস) দিয়ে', textEn: 'Consistent indentation (typically 4 spaces)', isCorrect: true },
          { textBn: 'লাইন শেষে সেমিকোলন (`;`) দিয়ে', textEn: 'Trailing semicolons (`;`) on each line', isCorrect: false },
          { textBn: 'প্রতিটি লাইনের শুরুতে `BEGIN` লিখে', textEn: 'Prefixing each line with `BEGIN`', isCorrect: false },
          { textBn: 'স্কয়ার ব্র্যাকেট `[]` দিয়ে', textEn: 'Wrapping blocks inside square brackets `[]`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কনসোলে টেক্সট ও ভ্যারিয়েবলের মান প্রিন্ট করার জন্য Python-এর বিল্ট-ইন ফাংশন কোনটি?',
        questionEn: 'Which built-in Python function outputs text and values to the console?',
        explanationBn: 'Python 3-এ যেকোনো আউটপুট দেখাতে `print(...)` ফাংশন ব্যবহার করা হয়।',
        explanationEn: '`print(...)` is Python\'s built-in standard output function.',
        options: [
          { textBn: '`print()`', textEn: '`print()`', isCorrect: true },
          { textBn: '`console.log()`', textEn: '`console.log()`', isCorrect: false },
          { textBn: '`echo()`', textEn: '`echo()`', isCorrect: false },
          { textBn: '`printf()`', textEn: '`printf()`', isCorrect: false },
        ],
      },
    ],
  },

  // 02. Python Introduction & Running Scripts
  {
    slug: 'introduction',
    groupKey: 'py-basics',
    sortOrder: 2,
    titleBn: 'Python পরিচিতি ও কোড চালানো',
    titleEn: 'Python Introduction & Execution',
    shortTitleBn: 'পরিচিতি ও রান করা',
    shortTitleEn: 'Intro & Running',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `**Python** একটি হাই-লেভেল, ইন্টারপ্রেটেড (interpreted) ভাষা—মানে C বা Rust-এর মতো আগে আলাদা করে কম্পাইল না করেই সরাসরি **\`.py\`** ফাইল চালানো যায়! ফলে আইডিয়া টেস্ট করা ও প্রোটোটাইপ বানানো অনেক দ্রুত হয়।

## Python ইনস্টলেশন যাচাই ও ফাইল চালানো

টার্মিনালে নিচের কমান্ড দিয়ে ভার্সন দেখা যায় এবং \`.py\` ফাইল রান করা যায়:

\`\`\`text
-- টার্মিনাল কমান্ড (Bash / PowerShell):
python3 --version        # উদাহরণ: Python 3.12.4
python3 app.py           # app.py স্ক্রিপ্ট রান করবে
python3                  # ইন্টারঅ্যাক্টিভ REPL চালু করবে
\`\`\`

## REPL বনাম \`.py\` স্ক্রিপ্ট ফাইল

- **REPL (Interactive Shell)**: \`>>>\` প্রম্পটে এক লাইন লিখেই তাৎক্ষণিক ফলাফল দেখা যায়—ছোট হিসাব বা পরীক্ষা করার জন্য দারুণ।
- **Script (\`.py\` ফাইল)**: স্থায়ী প্রজেক্ট ও বড় প্রোগ্রাম আমরা সব সময় \`.py\` ফাইলে সেভ করে চালাই।

\`\`\`python
# hello.py
def greet(name):
    return f"Hello, {name}! Ready to learn Python."

print(greet("Nadia"))
\`\`\`

[[note]]
কখনো পুরোনো Python 2 ব্যবহার কোরো না (২০২০ সালেই এটির অফিশিয়াল সাপোর্ট শেষ হয়েছে)। আধুনিক ডেভেলপমেন্টে সব সময় **Python 3.10+** ব্যবহার করো।
[[/note]]

## TryIt: REPL বনাম Script মোড সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="mode('repl')">Interactive REPL (&gt;&gt;&gt;)</button>
<button class="alt" onclick="mode('file')">Script File (hello.py)</button>
<pre id="out"></pre>

<script>
  function mode(m) {
    document.getElementById('out').textContent = m === 'repl'
      ? '>>> 2 + 3 * 4\\n14\\n>>> "Py" * 3\\n"PyPyPy"'
      : '$ python3 hello.py\\nHello, Nadia! Ready to learn Python.';
  }
  mode('file');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**Python** is a high-level, interpreted language—meaning you don't run a separate compiler binary before executing code. Write your instructions in a **\`.py\`** file (or experiment line by line in the interactive REPL) and run them right away.

## Checking Your Version & Running Scripts

From any terminal (macOS, Linux, or Windows):

\`\`\`text
-- Verify Python 3 is installed and execute a script
python3 --version
python3 app.py
python3              # Opens the interactive >>> REPL
\`\`\`

## REPL vs Script Files (\`.py\`)

- **Interactive REPL (\`>>>\`)**: Great for quick math checks, testing built-in functions, and experimenting interactively.
- **Script files (\`.py\`)**: Where real modules, libraries, and production backends live.

\`\`\`python
# hello.py
def greet(name):
    return f"Hello, {name}! Ready to learn Python."

print(greet("Nadia"))
\`\`\`

[[note]]
Always use **Python 3** (ideally 3.10 or newer). Python 2 reached end-of-life years ago and lacks modern features like \`f-strings\`, \`match / case\`, and built-in generic type hints.
[[/note]]

## Try It: REPL vs Running a \`.py\` File

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="mode('repl')">Interactive REPL (&gt;&gt;&gt;)</button>
<button class="alt" onclick="mode('file')">Script File (hello.py)</button>
<pre id="out"></pre>

<script>
  function mode(m) {
    document.getElementById('out').textContent = m === 'repl'
      ? '>>> 2 + 3 * 4\\n14\\n>>> "Py" * 3\\n"PyPyPy"'
      : '$ python3 hello.py\\nHello, Nadia! Ready to learn Python.';
  }
  mode('file');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সাধারণত Python সোর্স কোড ফাইল কোন এক্সটেনশনে সেভ করা হয়?',
        questionEn: 'What standard file extension is used for Python source code files?',
        explanationBn: 'Python স্ক্রিপ্ট ও মডিউল সব সময় `.py` এক্সটেনশনে সেভ করা হয় (যেমন `app.py`)।',
        explanationEn: 'Python source files use the `.py` extension (e.g., `app.py`).',
        options: [
          { textBn: '`.py`', textEn: '`.py`', isCorrect: true },
          { textBn: '`.pt`', textEn: '`.pt`', isCorrect: false },
          { textBn: '`.python3`', textEn: '`.python3`', isCorrect: false },
          { textBn: '`.pyjs`', textEn: '`.pyjs`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'টার্মিনালে কোনো ফাইল ছাড়াই দ্রুত এক লাইন Python কোড চালিয়ে দেখার মোডটিকে কী বলা হয়?',
        questionEn: 'What do you call Python\'s interactive shell (`>>>`) where expressions execute immediately without saving a file?',
        explanationBn: 'Read-Eval-Print Loop বা **REPL** দিয়ে তাৎক্ষণিকভাবে কোড লাইন বাই লাইন চালিয়ে দেখা যায়।',
        explanationEn: 'The interactive shell is called the **REPL** (Read-Eval-Print Loop).',
        options: [
          { textBn: 'REPL (Interactive Shell)', textEn: 'REPL (Interactive Shell)', isCorrect: true },
          { textBn: 'Linker Binary', textEn: 'Linker Binary', isCorrect: false },
          { textBn: 'CSS Parser', textEn: 'CSS Parser', isCorrect: false },
          { textBn: 'Schema DDL', textEn: 'Schema DDL', isCorrect: false },
        ],
      },
    ],
  },

  // 03. Syntax, Indentation & Comments
  {
    slug: 'syntax-indentation',
    groupKey: 'py-basics',
    sortOrder: 3,
    titleBn: 'সিনট্যাক্স, ইনডেন্টেশন ও কমেন্ট',
    titleEn: 'Syntax, Indentation & Comments',
    shortTitleBn: 'Syntax ও Indentation',
    shortTitleEn: 'Syntax & Indentation',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Python-এর সিনট্যাক্সে **Indentation** শুধু দেখার সৌন্দর্যের জন্য নয়—এটি ব্যাকরণগতভাবে বাধ্যতামূলক! ভুল ইনডেন্টেশন দিলে প্রোগ্রাম রান হওয়ার আগেই **\`IndentationError\`** দেখাবে।

## ৪টি স্পেস ও \`IndentationError\`

একটি \`if\`, \`for\`, \`while\` বা \`def\` ব্লকের ভেতরের সব লাইন **একই পরিমাণ স্পেসে** (PEP 8 অনুযায়ী **৪টি স্পেস**) সরে থাকতে হবে:

\`\`\`python
score = 85

if score >= 80:
    print("Excellent!")   # ৪টি স্পেস ভেতরে (সঠিক)
    print("Grade: A+")    # একই ব্লকের অংশ
else:
    print("Keep practicing!")
\`\`\`

## সিঙ্গেল-লাইন কমেন্ট ও Docstring

- **\`#\`**: এক লাইনের কমেন্ট বোঝাতে ব্যবহৃত হয়; Python রান করার সময় \`#\`-এর পরের অংশ বাদ দেয়।
- **\`"""..."""\` (Triple quotes)**: ফাংশন বা মডিউলের ভেতর ডকুমেন্টেশন স্ট্রিং (**docstring**) লিখতে ব্যবহৃত হয়।

\`\`\`python
# ব্যবহারকারীর ছাড় হিসাব করা হচ্ছে
def calc_discount(price):
    """পাইথনে ট্রিপল কোট দিয়ে ফাংশনের বিবরণ লেখা হয়।"""
    return price * 0.9
\`\`\`

[[warn]]
কখনোই একই ফাইলে **Tab** এবং **Space** মিশিয়ে ইনডেন্টেশন কোরো না—অধিকাংশ এডিটর (যেমন VS Code) অটোমেটিক ৪টি স্পেস বসিয়ে দেয়, আর মিশ্রণ ঘটলে Python \`TabError\` বা \`IndentationError\` ছুড়ে দেয়!
[[/warn]]

## TryIt: Indentation চেকার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #dc2626; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="check(true)">4-Space Indent (Valid)</button>
<button class="alt" onclick="check(false)">Missing Indent (Error)</button>
<pre id="out"></pre>

<script>
  function check(ok) {
    document.getElementById('out').textContent = ok
      ? 'if True:\\n    print("Valid!")\\nOutput: Valid!'
      : 'if True:\\nprint("Oops!")\\nIndentationError: expected an indented block';
  }
  check(true);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `In Python, **indentation** is part of the syntax—not just formatting style. Every statement inside a block (following a colon \`:\`) must align at the exact same indentation level, or Python raises an **\`IndentationError\`** before execution starts.

## 4-Space Indentation Rules

According to Python's official **PEP 8** style guide, use **4 spaces** per indentation level:

\`\`\`python
score = 85

if score >= 80:
    print("Excellent!")   # Indented 4 spaces
    print("Grade: A+")    # Same block level
else:
    print("Keep practicing!")
\`\`\`

## Comments & Docstrings

- Start single-line comments with **\`#\`**—Python ignores everything from \`#\` to the end of the line.
- Wrap documentation strings (**docstrings**) directly inside triple double-quotes **\`"""..."""\`** at the top of modules, classes, or functions.

\`\`\`python
# Apply a flat 10% student discount
def calc_discount(price):
    """Return the discounted price for eligible students."""
    return price * 0.9
\`\`\`

[[warn]]
Never mix Tabs and Spaces within the same Python file—even if lines look aligned in one editor, Python raises \`TabError: inconsistent use of tabs and spaces in indentation\`.
[[/warn]]

## Try It: Valid Indent vs IndentationError

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #dc2626; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="check(true)">4-Space Indent (Valid)</button>
<button class="alt" onclick="check(false)">Missing Indent (Error)</button>
<pre id="out"></pre>

<script>
  function check(ok) {
    document.getElementById('out').textContent = ok
      ? 'if True:\\n    print("Valid!")\\nOutput: Valid!'
      : 'if True:\\nprint("Oops!")\\nIndentationError: expected an indented block';
  }
  check(true);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Python-এ সিঙ্গেল-লাইন কমেন্ট লেখার জন্য কোন চিহ্ন ব্যবহার করা হয়?',
        questionEn: 'Which symbol begins a single-line comment in Python?',
        explanationBn: 'Python-এ হ্যাশ (`#`) চিহ্ন দিয়ে সিঙ্গেল-লাইন কমেন্ট লেখা হয় (`//` বা `/* */` নয়)।',
        explanationEn: 'Python uses `#` for single-line comments (unlike `//` in JavaScript or `--` in SQL).',
        options: [
          { textBn: '`#`', textEn: '`#`', isCorrect: true },
          { textBn: '`//`', textEn: '`//`', isCorrect: false },
          { textBn: '`--`', textEn: '`--`', isCorrect: false },
          { textBn: '`<!-- -->`', textEn: '`<!-- -->`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`if True:` লেখার ঠিক পরের লাইনটি কোনো স্পেস ছাড়াই শুরু করলে Python কোন এরর দেবে?',
        questionEn: 'What exception does Python raise if the line right after `if True:` has zero indentation?',
        explanationBn: 'ব্লকের ভেতরে প্রত্যাশিত ইনডেন্টেশন না পেলে Python `IndentationError` ছুড়ে দেয়।',
        explanationEn: 'Python raises `IndentationError` whenever a block header (`:`) lacks an indented body.',
        options: [
          { textBn: '`IndentationError`', textEn: '`IndentationError`', isCorrect: true },
          { textBn: '`KeyError`', textEn: '`KeyError`', isCorrect: false },
          { textBn: '`ZeroDivisionError`', textEn: '`ZeroDivisionError`', isCorrect: false },
          { textBn: 'কোনো এরর ছাড়াই চলবে', textEn: 'Runs normally without errors', isCorrect: false },
        ],
      },
    ],
  },

  // 04. Variables & Dynamic Typing
  {
    slug: 'variables-types',
    groupKey: 'py-basics',
    sortOrder: 4,
    titleBn: 'Variables ও Dynamic Typing',
    titleEn: 'Variables & Dynamic Typing',
    shortTitleBn: 'Variables ও Types',
    shortTitleEn: 'Variables & Types',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Python-এ ভ্যারিয়েবল তৈরি করার জন্য JavaScript-এর \`let\`/\`const\` বা C-এর \`int\` লেখার দরকার নেই! সরাসরি \`=\` চিহ্ন দিয়ে নাম লিখলেই ভ্যারিয়েবল তৈরি হয়ে যায়, এবং মান অনুযায়ী Python নিজে থেকেই তার **ডেটা টাইপ** বুঝে নেয় (**Dynamic Typing**)।

## ভ্যারিয়েবল তৈরি, নামকরণ ও \`type()\`

Python-এ ভ্যারিয়েবলের নাম সব সময় ছোট হাতের অক্ষর ও আন্ডারস্কোর (**\`snake_case\`**) দিয়ে লেখা প্রচলিত নিয়ম, আর ধ্রুবক (constants) বোঝাতে \`UPPER_SNAKE_CASE\` লেখা হয়:

\`\`\`python
student_name = "Rafi"       # str (টেক্সট)
age = 22                    # int (পূর্ণসংখ্যা)
gpa = 3.85                  # float (দশমিক সংখ্যা)
is_enrolled = True          # bool (সত্য বা মিথ্যা — বড় হাতের T/F!)
MAX_ATTEMPTS = 3            # কনভেনশন অনুযায়ী কনস্ট্যান্ট

print(type(student_name))   # <class 'str'>
print(type(gpa))            # <class 'float'>
\`\`\`

## একাধিক ভ্যারিয়েবল এক লাইনে ও সোয়াপিং (Swapping)

\`\`\`python
# আনপ্যাকিং ও মান অদল-বদল (কোনো অস্থায়ী ভ্যারিয়েবল লাগে না!)
x, y = 10, 25
x, y = y, x
print(x, y)  # 25 10
\`\`\`

[[tip]]
Python-এর বুলিয়ান মান **\`True\`** ও **\`False\`**-এর প্রথম অক্ষর অবশ্যই বড় হাতের (capitalized) হতে হবে—ছোট হাতের \`true\` লিখলে \`NameError\` আসবে!
[[/tip]]

## TryIt: \`type()\` ইন্সপেক্টর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="inspect('&quot;Dhaka&quot;', 'str')">"Dhaka"</button>
<button class="alt" onclick="inspect('42', 'int')">42</button>
<button class="alt" onclick="inspect('3.14', 'float')">3.14</button>
<button class="alt" onclick="inspect('True', 'bool')">True</button>
<pre id="out"></pre>

<script>
  function inspect(val, tp) {
    document.getElementById('out').textContent = 'x = ' + val + '\\ntype(x) → <class \'' + tp + '\'>';
  }
  inspect('"Dhaka"', 'str');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Python requires no \`let\`, \`var\`, or explicit type keyword to declare a variable—assign a value with \`=\` and Python binds the name to that object dynamically (**Dynamic Typing**).

## Naming Rules & Checking Types with \`type()\`

PEP 8 recommends **\`snake_case\`** for variable names and **\`UPPER_SNAKE_CASE\`** for constants:

\`\`\`python
student_name = "Rafi"       # str
age = 22                    # int
gpa = 3.85                  # float
is_enrolled = True          # bool (capital T / F!)
MAX_ATTEMPTS = 3            # constant by convention

print(type(student_name))   # <class 'str'>
print(type(gpa))            # <class 'float'>
\`\`\`

## Tuple Unpacking & Clean Variable Swapping

\`\`\`python
# Assign and swap in a single readable line
x, y = 10, 25
x, y = y, x
print(x, y)  # 25 10
\`\`\`

[[tip]]
Boolean literals in Python must be capitalized: **\`True\`** and **\`False\`**. Writing lowercase \`true\` triggers \`NameError: name 'true' is not defined\`.
[[/tip]]

## Try It: Python \`type()\` Inspector

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="inspect('&quot;Dhaka&quot;', 'str')">"Dhaka"</button>
<button class="alt" onclick="inspect('42', 'int')">42</button>
<button class="alt" onclick="inspect('3.14', 'float')">3.14</button>
<button class="alt" onclick="inspect('True', 'bool')">True</button>
<pre id="out"></pre>

<script>
  function inspect(val, tp) {
    document.getElementById('out').textContent = 'x = ' + val + '\\ntype(x) → <class \'' + tp + '\'>';
  }
  inspect('"Dhaka"', 'str');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'PEP 8 গাইডলাইন অনুযায়ী Python-এ সাধারণ ভ্যারিয়েবলের নাম কীভাবে লেখা উচিত?',
        questionEn: 'Which naming style does PEP 8 recommend for regular Python variables?',
        explanationBn: 'Python-এ সাধারণ ভ্যারিয়েবল ও ফাংশনের জন্য `snake_case` (যেমন `total_price`) ব্যবহৃত হয়।',
        explanationEn: 'PEP 8 specifies `snake_case` (e.g., `total_price`) for variables and functions.',
        options: [
          { textBn: '`snake_case` (যেমন `user_age`)', textEn: '`snake_case` (e.g. `user_age`)', isCorrect: true },
          { textBn: '`kebab-case` (যেমন `user-age`)', textEn: '`kebab-case` (e.g. `user-age`)', isCorrect: false },
          { textBn: 'অবশ্যই সংখ্যা দিয়ে শুরু (`1user`)', textEn: 'Must start with a digit (`1user`)', isCorrect: false },
          { textBn: 'সব সময় ডাবল আন্ডারস্কোর (`__age__`)', textEn: 'Always double underscores (`__age__`)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`price = 99.5` লেখার পর `type(price)` কল করলে Python কোন টাইপ দেখাবে?',
        questionEn: 'After `price = 99.5`, what does `type(price)` return in Python?',
        explanationBn: 'দশমিক বিন্দুযুক্ত সংখ্যা Python-এ `float` টাইপ হিসেবে সংরক্ষিত হয়।',
        explanationEn: 'Numbers with a decimal point evaluate to `<class \'float\'>`.',
        options: [
          { textBn: '`<class \'float\'>`', textEn: '`<class \'float\'>`', isCorrect: true },
          { textBn: '`<class \'int\'>`', textEn: '`<class \'int\'>`', isCorrect: false },
          { textBn: '`<class \'decimal\'>`', textEn: '`<class \'decimal\'>`', isCorrect: false },
          { textBn: '`<class \'number\'>`', textEn: '`<class \'number\'>`', isCorrect: false },
        ],
      },
    ],
  },

  // 05. Numbers & Math Operators
  {
    slug: 'numbers-math',
    groupKey: 'py-basics',
    sortOrder: 5,
    titleBn: 'Numbers ও গাণিতিক অপারেটর',
    titleEn: 'Numbers & Arithmetic Operators',
    shortTitleBn: 'Numbers ও Math',
    shortTitleEn: 'Numbers & Math',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Python-এ পূর্ণসংখ্যা (\`int\`) যত খুশি বড় হতে পারে—ওভারফ্লো হয় না! আর ভাগ, ঘাত (exponent) বা ভাগশেষ বের করার জন্য রয়েছে অত্যন্ত কার্যকর কিছু অপারেটর: **\`/\`**, **\`//\`**, **\`**\`** এবং **\`%\`**।

## বিভাজন (\`/\` বনাম \`//\`), ঘাত (\`**\`) ও মডুলাস (\`%\`)

| অপারেটর | কাজ | উদাহরণ ও ফলাফল |
| :--- | :--- | :--- |
| \`+\`, \`-\`, \`*\` | যোগ, বিয়োগ, গুণ | \`5 * 2 -> 10\` |
| \`/\` | সাধারণ ভাগ (সব সময় \`float\` দেয়!) | \`10 / 2 -> 5.0\` |
| \`//\` | Floor Division (দশমিক বাদ দিয়ে পূর্ণভাগ) | \`7 // 2 -> 3\` |
| \`%\` | ভাগশেষ (Modulo) | \`7 % 2 -> 1\` |
| \`**\` | সূচক বা ঘাত (Power) | \`2 ** 3 -> 8\` |

\`\`\`python
# বড় সংখ্যায় পাঠযোগ্যতার জন্য _ (underscore) ব্যবহার করা যায়!
budget = 1_500_000
items = 7

per_item = budget / items
whole_share = budget // items
print(f"Exact: {round(per_item, 2)} | Whole: {whole_share}")
\`\`\`

## বিল্ট-ইন \`round()\`, \`abs()\` এবং \`math\` মডিউল

\`\`\`python
import math

print(abs(-42))          # 42
print(round(3.14159, 2)) # 3.14
print(math.sqrt(81))     # 9.0
print(math.ceil(4.2))    # 5
\`\`\`

[[tip]]
অনেক নবীন ডেভেলপার \`10 / 2\` থেকে \`5\` আশা করে—মনে রেখো, Python 3-এ সিঙ্গেল স্ল্যাশ \`/\` **সব সময় \`float\`** (\`5.0\`) ফেরত দেয়; পূর্ণসংখ্যা চাইলে \`//\` ব্যবহার করবে!
[[/tip]]

## TryIt: Python ক্যালকুলেটর এক্সপ্লোরার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="calc('div')">7 / 2 vs 7 // 2</button>
<button class="alt" onclick="calc('pow')">2 ** 5</button>
<button class="alt" onclick="calc('mod')">17 % 5</button>
<pre id="out"></pre>

<script>
  function calc(op) {
    if (op === 'div') document.getElementById('out').textContent = '7 / 2  → 3.5 (float)\\n7 // 2 → 3 (int floor division)';
    else if (op === 'pow') document.getElementById('out').textContent = '2 ** 5 → 32 (2 raised to power 5)';
    else document.getElementById('out').textContent = '17 % 5 → 2 (remainder after 5 × 3 = 15)';
  }
  calc('div');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Python integers (\`int\`) have **arbitrary precision**—they never overflow 64-bit bounds—and Python separates true float division (**\`/\`**) from integer floor division (**\`//\`**) so division behavior is never ambiguous.

## Core Operators: \`/\`, \`//\`, \`%\`, and \`**\`

| Operator | Meaning | Example |
| :--- | :--- | :--- |
| \`+\`, \`-\`, \`*\` | Addition, subtraction, multiplication | \`5 * 2 -> 10\` |
| \`/\` | True division (always returns \`float\`) | \`10 / 2 -> 5.0\` |
| \`//\` | Floor division (quotient rounded down) | \`7 // 2 -> 3\` |
| \`%\` | Modulo (division remainder) | \`7 % 2 -> 1\` |
| \`**\` | Exponentiation (power) | \`2 ** 3 -> 8\` |

\`\`\`python
# Underscores make large numeric literals easy to read
budget = 1_500_000
items = 7

per_item = budget / items
whole_share = budget // items
print(f"Exact: {round(per_item, 2)} | Whole: {whole_share}")
\`\`\`

## Helpful Built-ins & the \`math\` Module

\`\`\`python
import math

print(abs(-42))          # 42
print(round(3.14159, 2)) # 3.14
print(math.sqrt(81))     # 9.0
print(math.ceil(4.2))    # 5
\`\`\`

[[tip]]
Even when dividing evenly (\`10 / 2\`), single-slash \`/\` always returns a \`float\` (\`5.0\`). Reach for \`//\` whenever you need an integer index or whole-number quotient.
[[/tip]]

## Try It: Compare Python Math Operators

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="calc('div')">7 / 2 vs 7 // 2</button>
<button class="alt" onclick="calc('pow')">2 ** 5</button>
<button class="alt" onclick="calc('mod')">17 % 5</button>
<pre id="out"></pre>

<script>
  function calc(op) {
    if (op === 'div') document.getElementById('out').textContent = '7 / 2  → 3.5 (float)\\n7 // 2 → 3 (int floor division)';
    else if (op === 'pow') document.getElementById('out').textContent = '2 ** 5 → 32 (2 raised to power 5)';
    else document.getElementById('out').textContent = '17 % 5 → 2 (remainder after 5 × 3 = 15)';
  }
  calc('div');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Python 3-এ `15 // 4` এবং `15 / 4`-এর ফলাফল যথাক্রমে কী হবে?',
        questionEn: 'In Python 3, what do `15 // 4` and `15 / 4` evaluate to respectively?',
        explanationBn: '`//` ফ্লোর ডিভিশন হওয়ায় `3` দেয়, আর `/` সব সময় পূর্ণ দশমিক `3.75` দেয়।',
        explanationEn: '`15 // 4` performs floor division (`3`), while `15 / 4` performs true division (`3.75`).',
        options: [
          { textBn: '`3` এবং `3.75`', textEn: '`3` and `3.75`', isCorrect: true },
          { textBn: '`3.75` এবং `3`', textEn: '`3.75` and `3`', isCorrect: false },
          { textBn: 'দুটোই `3`', textEn: 'Both return `3`', isCorrect: false },
          { textBn: '`4` এবং `3.75`', textEn: '`4` and `3.75`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি সংখ্যার ঘাত বা পাওয়ার (যেমন `3` এর পাওয়ার `4`) বের করতে কোন অপারেটর ব্যবহার করা হয়?',
        questionEn: 'Which Python operator computes exponentiation (`3` to the power of `4`)?',
        explanationBn: 'Python-এ `**` অপারেটর দিয়ে ঘাত হিসাব করা হয় (`3 ** 4` = `81`); `^` হলো বিটওয়াইজ XOR।',
        explanationEn: 'Python uses `**` for exponentiation (`3 ** 4 == 81`), whereas `^` is bitwise XOR.',
        options: [
          { textBn: '`**` (`3 ** 4`)', textEn: '`**` (`3 ** 4`)', isCorrect: true },
          { textBn: '`^` (`3 ^ 4`)', textEn: '`^` (`3 ^ 4`)', isCorrect: false },
          { textBn: '`pow*`', textEn: '`pow*`', isCorrect: false },
          { textBn: '`//`', textEn: '`//`', isCorrect: false },
        ],
      },
    ],
  },
]
