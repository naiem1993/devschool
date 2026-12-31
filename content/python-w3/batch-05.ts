import type { PyChapterDef } from './types'

export const PYTHON_BATCH_05: PyChapterDef[] = [
  {
    slug: 'error-handling',
    groupKey: 'py-intermediate',
    sortOrder: 21,
    titleBn: 'এরর হ্যান্ডলিং: `try / except / finally` ও `raise`',
    titleEn: 'Error Handling: `try / except / finally` & `raise`',
    shortTitleBn: 'try / except ও raise',
    shortTitleEn: 'try / except & raise',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `রিয়েল-ওয়ার্ল্ড প্রোগ্রামে ভুল ইনপুট, অনুপস্থিত ফাইল বা শূন্য দিয়ে ভাগ করার মতো পরিস্থিতি আসতেই পারে। পুরো অ্যাপ ক্র্যাশ না করে নিরাপদে সেগুলো সামলাতে Python-এ **\`try / except / else / finally\`** ব্যবহার করা হয়।

## সুনির্দিষ্ট Exception ধরা

কখনোই খালি \`except:\` লেখা উচিত নয়—বরং ঠিক কোন এররটি ঘটতে পারে (যেমন \`ValueError\`, \`ZeroDivisionError\`, \`KeyError\`) তা উল্লেখ করে \`as err\` দিয়ে বার্তা পড়া নিরাপদ।

\`\`\`python
def parse_ratio(raw: str) -> float:
    try:
        num = int(raw)
        result = 100 / num
    except ValueError:
        print("শুধু পূর্ণসংখ্যা দাও!")
        return 0.0
    except ZeroDivisionError as err:
        print("০ দিয়ে ভাগ করা যায় না:", err)
        return 0.0
    else:
        return result          # কোনো এরর না হলেই শুধু চলে
    finally:
        print("Cleanup completed")  # এরর হোক বা না হোক সব সময় চলে
\`\`\`

## নিজে থেকে Exception ছোড়া (\`raise\`)

ভুল ডেটা ঢোকামাত্রই ফাংশনের শুরুতে **\`raise ValueError(...)\`** দিয়ে দ্রুত ব্যর্থতা জানানো ভালো অভ্যাস।

\`\`\`python
def withdraw(balance: int, amount: int) -> int:
    if amount <= 0:
        raise ValueError("উত্তোলনের পরিমাণ অবশ্যই ০-এর বেশি হতে হবে")
    if amount > balance:
        raise ValueError("পর্যাপ্ত ব্যালেন্স নেই")
    return balance - amount
\`\`\`

[[warn]]
অপ্রয়োজনীয় \`except Exception:\` বা খালি \`except:\` লিখলে আসল বাগ (যেমন \`KeyboardInterrupt\` বা টাইপো) লুকিয়ে যায়। সুনির্দিষ্ট এক্সসেপশন নাম লেখাই নিরাপদ।
[[/warn]]

## নিজে চেষ্টা করো: \`try / except / finally\` ফ্লো

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simErr('ok')">parse_ratio("4")</button>
<button class="alt" onclick="simErr('zero')">parse_ratio("0")</button>
<button class="alt" onclick="simErr('val')">parse_ratio("abc")</button>
<pre id="out"></pre>

<script>
  function simErr(kind) {
    if (kind === 'ok') document.getElementById('out').textContent = '[try] num = 4 → 25.0\\n[else] Returning 25.0\\n[finally] Cleanup completed';
    else if (kind === 'zero') document.getElementById('out').textContent = '[except ZeroDivisionError] division by zero → 0.0\\n[finally] Cleanup completed';
    else document.getElementById('out').textContent = '[except ValueError] invalid literal for int() → 0.0\\n[finally] Cleanup completed';
  }
  simErr('ok');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real applications encounter invalid input, missing files, and division by zero. Rather than letting your program crash, Python's **\`try / except / else / finally\`** blocks catch and recover cleanly.

## Catching Specific Exceptions

Always name the exact exceptions you expect—such as \`ValueError\`, \`ZeroDivisionError\`, or \`FileNotFoundError\`—instead of swallowing everything with a bare \`except:\`.

\`\`\`python
def parse_ratio(raw: str) -> float:
    try:
        num = int(raw)
        result = 100 / num
    except ValueError:
        print("Please enter a valid integer")
        return 0.0
    except ZeroDivisionError as err:
        print("Cannot divide by zero:", err)
        return 0.0
    else:
        return result          # Runs only when try succeeds
    finally:
        print("Cleanup completed")  # Runs in every case
\`\`\`

## Raising Your Own Exceptions (\`raise\`)

Fail early with descriptive errors when an invariant breaks using **\`raise\`**:

\`\`\`python
def withdraw(balance: int, amount: int) -> int:
    if amount <= 0:
        raise ValueError("Amount must be positive")
    if amount > balance:
        raise ValueError("Insufficient balance")
    return balance - amount
\`\`\`

[[warn]]
Never write a bare \`except:\` clause—it catches system-exit signals like \`KeyboardInterrupt\` and hides genuine bugs. Always target specific exception classes.
[[/warn]]

## Try It: \`try / except / finally\` Flow

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simErr('ok')">parse_ratio("4")</button>
<button class="alt" onclick="simErr('zero')">parse_ratio("0")</button>
<button class="alt" onclick="simErr('val')">parse_ratio("abc")</button>
<pre id="out"></pre>

<script>
  function simErr(kind) {
    if (kind === 'ok') document.getElementById('out').textContent = '[try] num = 4 → 25.0\\n[else] Returning 25.0\\n[finally] Cleanup completed';
    else if (kind === 'zero') document.getElementById('out').textContent = '[except ZeroDivisionError] division by zero → 0.0\\n[finally] Cleanup completed';
    else document.getElementById('out').textContent = '[except ValueError] invalid literal for int() → 0.0\\n[finally] Cleanup completed';
  }
  simErr('ok');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`try / except / else / finally` কাঠামোতে কোন ব্লকটি `try` ব্লকে এরর হোক বা না হোক—সব সময়ই চলে?',
        questionEn: 'In a `try / except / else / finally` block, which clause always executes whether an exception occurs or not?',
        explanationBn: '`finally:` ব্লক রিসোর্স ক্লিনআপের জন্য তৈরি—এটি সর্বদা চলে, এমনকি `try` বা `except` থেকে `return` করলেও!',
        explanationEn: 'The `finally:` block always runs for cleanup, even when `try` or `except` raises or returns.',
        options: [
          { textBn: '`finally:`', textEn: '`finally:`', isCorrect: true },
          { textBn: '`else:`', textEn: '`else:`', isCorrect: false },
          { textBn: '`except:`', textEn: '`except:`', isCorrect: false },
          { textBn: '`always:`', textEn: '`always:`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ইনপুট ভ্যালিডেশন ব্যর্থ হলে নিজে থেকে এক্সসেপশন ছুড়ে দেওয়ার সঠিক Python কীওয়ার্ড কোনটি?',
        questionEn: 'Which keyword explicitly throws an exception from your own Python code?',
        explanationBn: 'Python-এ `raise ValueError("...")` লিখে ইচ্ছামতো এক্সসেপশন ছোড়া হয় (`throw` নয়)।',
        explanationEn: 'Python uses the `raise` keyword (e.g., `raise ValueError("bad input")`), not `throw`.',
        options: [
          { textBn: '`raise`', textEn: '`raise`', isCorrect: true },
          { textBn: '`throw`', textEn: '`throw`', isCorrect: false },
          { textBn: '`panic`', textEn: '`panic`', isCorrect: false },
          { textBn: '`error`', textEn: '`error`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'modules-packages',
    groupKey: 'py-intermediate',
    sortOrder: 22,
    titleBn: 'মডিউল, `import` ও `__name__ == "__main__"`',
    titleEn: 'Modules, `import` & `__name__ == "__main__"`',
    shortTitleBn: 'Modules ও import',
    shortTitleEn: 'Modules & import',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় প্রজেক্টে সব কোড এক ফাইলে না রেখে আলাদা আলাদা **\`.py\` মডিউল** এবং **প্যাকেজ ফোল্ডারে** ভাগ করা হয়। এতে কোড গোছানো থাকে এবং যেকোনো জায়গা থেকে \`import\` করে ব্যবহার করা যায়।

## স্ট্যান্ডার্ড \`import\` পদ্ধতিগুলো

\`\`\`python
import math
print(math.sqrt(49))          # 7.0

from random import choice
print(choice(["A", "B", "C"]))

import datetime as dt         # Alias সহ import
print(dt.date.today())
\`\`\`

## প্যাকেজ ও \`if __name__ == "__main__":\` গার্ড

একটি ফোল্ডারে **\`__init__.py\`** রাখলে সেটি Python প্যাকেজ হিসেবে কাজ করে (যেমন \`from utils.tax import calc_vat\`)। আর যে ফাইল সরাসরি চালাতে চাও ও পাশাপাশি অন্য ফাইলে ইমপোর্টও করতে চাও, সেখানে **\`__name__\`** গার্ড ব্যবহার করো:

\`\`\`python
# math_utils.py
def add(a: int, b: int) -> int:
    return a + b

if __name__ == "__main__":
    # শুধু python math_utils.py চালালেই চলবে; import করলে নয়!
    print("Self test:", add(2, 3))
\`\`\`

[[important]]
\`from math import *\` (ওয়াইল্ডকার্ড ইমপোর্ট) এড়িয়ে চলো—এটি তোমার কোডের ভেরিয়েবলের সাথে নাম সংঘর্ষ ঘটায় এবং কোন ফাংশন কোথা থেকে এসেছে তা বোঝা কঠিন করে তোলে।
[[/important]]

## নিজে চেষ্টা করো: \`__name__\` কখন কী হয়

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="checkMod('direct')">python math_utils.py</button>
<button class="alt" onclick="checkMod('imp')">import math_utils</button>
<pre id="out"></pre>

<script>
  function checkMod(how) {
    if (how === 'direct') document.getElementById('out').textContent = '__name__ == "__main__" → True\\n→ "Self test: 5" প্রিন্ট হবে';
    else document.getElementById('out').textContent = '__name__ == "math_utils" → False\\n→ শুধু add() ইমপোর্ট হবে, টেস্ট কোড রান হবে না';
  }
  checkMod('direct');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real projects split code across separate **\`.py\` modules** and **package directories** instead of one giant file. Python's \`import\` system lets modules share functions, classes, and constants cleanly.

## Standard \`import\` Styles

\`\`\`python
import math
print(math.sqrt(49))          # 7.0

from random import choice
print(choice(["A", "B", "C"]))

import datetime as dt         # Aliased module import
print(dt.date.today())
\`\`\`

## Packages & the \`if __name__ == "__main__":\` Guard

Placing an \`__init__.py\` file inside a folder turns it into an importable package (e.g., \`from utils.tax import calc_vat\`). Always wrap CLI entrypoints or quick tests inside **\`if __name__ == "__main__":\`**:

\`\`\`python
# math_utils.py
def add(a: int, b: int) -> int:
    return a + b

if __name__ == "__main__":
    # Runs only when executed directly, NOT when imported elsewhere
    print("Self test:", add(2, 3))
\`\`\`

[[important]]
Avoid wildcard imports like \`from module import *\`—they pollute your namespace and hide where symbols originated. Always import explicit names or qualified modules.
[[/important]]

## Try It: What is \`__name__\`?

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="checkMod('direct')">python math_utils.py</button>
<button class="alt" onclick="checkMod('imp')">import math_utils</button>
<pre id="out"></pre>

<script>
  function checkMod(how) {
    if (how === 'direct') document.getElementById('out').textContent = '__name__ == "__main__" → True\\n→ Prints "Self test: 5"';
    else document.getElementById('out').textContent = '__name__ == "math_utils" → False\\n→ Imports add() cleanly without running test code';
  }
  checkMod('direct');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `helper.py` ফাইল অন্য আরেকটি ফাইলে `import helper` করলে `helper.py`-এর ভেতর `__name__`-এর মান কী হয়?',
        questionEn: 'When `helper.py` is imported into another module via `import helper`, what is `__name__` inside `helper.py`?',
        explanationBn: 'সরাসরি রান করলে `__name__` হয় `"__main__"`, আর অন্য ফাইল থেকে ইমপোর্ট করলে হয় মডিউলের নাম (`"helper"`)।',
        explanationEn: 'When imported, `__name__` is the module name (`"helper"`), whereas running it directly sets `__name__` to `"__main__"`.',
        options: [
          { textBn: '`"helper"`', textEn: '`"helper"`', isCorrect: true },
          { textBn: '`"__main__"`', textEn: '`"__main__"`', isCorrect: false },
          { textBn: '`None`', textEn: '`None`', isCorrect: false },
          { textBn: '`"__init__"`', textEn: '`"__init__"`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`datetime` মডিউলটিকে সংক্ষিপ্ত `dt` নামে ব্যবহার করতে চাইলে কোন `import` সিনট্যাক্সটি সঠিক?',
        questionEn: 'Which syntax imports the `datetime` module under the alias `dt`?',
        explanationBn: '`import datetime as dt` লিখলে `dt.date.today()` হিসেবে মডিউল ব্যবহার করা যায়।',
        explanationEn: '`import datetime as dt` binds the `datetime` module to the shorter alias `dt`.',
        options: [
          { textBn: '`import datetime as dt`', textEn: '`import datetime as dt`', isCorrect: true },
          { textBn: '`from datetime alias dt`', textEn: '`from datetime alias dt`', isCorrect: false },
          { textBn: '`use datetime as dt`', textEn: '`use datetime as dt`', isCorrect: false },
          { textBn: '`import dt = datetime`', textEn: '`import dt = datetime`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'venv-pip',
    groupKey: 'py-intermediate',
    sortOrder: 23,
    titleBn: 'ভার্চুয়াল এনভায়রনমেন্ট (`venv`) ও প্যাকেজ (`pip` / `uv`)',
    titleEn: 'Virtual Environments (`venv`) & Packages (`pip` / `uv`)',
    shortTitleBn: 'venv ও pip / uv',
    shortTitleEn: 'venv & pip / uv',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার একটি পুরোনো প্রজেক্টে Django 4 আর নতুন প্রজেক্টে Django 5 দরকার। সব প্যাকেজ সিস্টেম Python-এ গ্লোবালি ইনস্টল করলে ভার্সন কনফ্লিক্ট হবেই। সমাধান হলো প্রতিটি প্রজেক্টের জন্য আলাদা **Virtual Environment (\`venv\`)**!

## \`venv\` তৈরি, অ্যাক্টিভেট ও প্যাকেজ ইনস্টল

\`\`\`bash
# ১. প্রজেক্ট ফোল্ডারে .venv তৈরি
python -m venv .venv

# ২. অ্যাক্টিভেট (Linux/macOS এবং Windows)
source .venv/bin/activate       # Windows PowerShell: .venv\\Scripts\\Activate.ps1

# ৩. প্যাকেজ ইনস্টল ও তালিকা সংরক্ষণ
pip install httpx pytest
pip freeze > requirements.txt
pip install -r requirements.txt
\`\`\`

## আধুনিক \`uv\` ও \`pyproject.toml\`

বর্তমান Python ইকোসিস্টেমে অত্যন্ত দ্রুত প্যাকেজ ম্যানেজার **\`uv\`** (\`uv venv\`, \`uv pip install\`, \`uv add httpx\`) এবং আধুনিক কনফিগ ফাইল **\`pyproject.toml\`** ব্যাপকভাবে ব্যবহৃত হচ্ছে।

[[tip]]
GitHub-এ কোড পুশ করার সময় \`.gitignore\` ফাইলে অবশ্যই \`.venv/\` যোগ করে দাও—যেন ভারী ডিপেন্ডেন্সি ফোল্ডার রিপোজিটরিতে না ঢোকে; শুধু \`requirements.txt\` বা \`pyproject.toml\` কমিট করাই নিয়ম।
[[/tip]]

## নিজে চেষ্টা করো: প্রজেক্ট \`venv\` ওয়ার্কফ্লো

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="step('create')">1. python -m venv .venv</button>
<button class="alt" onclick="step('install')">2. pip install httpx</button>
<button class="alt" onclick="step('freeze')">3. pip freeze</button>
<pre id="out"></pre>

<script>
  function step(s) {
    if (s === 'create') document.getElementById('out').textContent = 'Created isolated Python environment in ./.venv/';
    else if (s === 'install') document.getElementById('out').textContent = '(.venv) Successfully installed httpx-0.28.1 anyio-4.8.0';
    else document.getElementById('out').textContent = 'httpx==0.28.1\\npytest==8.3.4';
  }
  step('create');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If Project A needs library \`v1\` while Project B needs \`v2\`, installing packages globally causes version conflicts. A **virtual environment (\`venv\`)** isolates each project's own Python packages cleanly.

## Creating, Activating & Freezing Dependencies

\`\`\`bash
# 1. Create an isolated .venv directory
python -m venv .venv

# 2. Activate (macOS/Linux vs Windows PowerShell)
source .venv/bin/activate       # Windows: .venv\\Scripts\\Activate.ps1

# 3. Install packages & lock dependencies
pip install httpx pytest
pip freeze > requirements.txt
pip install -r requirements.txt
\`\`\`

## Modern Tooling: \`uv\` & \`pyproject.toml\`

Modern Python projects increasingly rely on **\`pyproject.toml\`** metadata and fast Rust-powered package managers like **\`uv\`** (\`uv venv\`, \`uv pip install\`, \`uv add httpx\`).

[[tip]]
Always add \`.venv/\` to your \`.gitignore\` file. Commit lightweight manifests (\`requirements.txt\` or \`pyproject.toml\`), never the heavy virtual environment directory itself.
[[/tip]]

## Try It: Project \`venv\` Workflow

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="step('create')">1. python -m venv .venv</button>
<button class="alt" onclick="step('install')">2. pip install httpx</button>
<button class="alt" onclick="step('freeze')">3. pip freeze</button>
<pre id="out"></pre>

<script>
  function step(s) {
    if (s === 'create') document.getElementById('out').textContent = 'Created isolated Python environment in ./.venv/';
    else if (s === 'install') document.getElementById('out').textContent = '(.venv) Successfully installed httpx-0.28.1 anyio-4.8.0';
    else document.getElementById('out').textContent = 'httpx==0.28.1\\npytest==8.3.4';
  }
  step('create');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো প্রজেক্টের ব্যবহৃত সব ইনস্টল করা প্যাকেজ ও ভার্সন `requirements.txt` ফাইলে সংরক্ষণ করতে কোন কমান্ডটি চালানো হয়?',
        questionEn: 'Which command writes all installed packages and exact versions in the active environment to `requirements.txt`?',
        explanationBn: '`pip freeze > requirements.txt` বর্তমান এনভায়রনমেন্টের পিন করা ভার্সনসহ তালিকা সংরক্ষণ করে।',
        explanationEn: '`pip freeze > requirements.txt` outputs pinned package versions ready for `pip install -r`.',
        options: [
          { textBn: '`pip freeze > requirements.txt`', textEn: '`pip freeze > requirements.txt`', isCorrect: true },
          { textBn: '`python -m venv requirements.txt`', textEn: '`python -m venv requirements.txt`', isCorrect: false },
          { textBn: '`pip download --all`', textEn: '`pip download --all`', isCorrect: false },
          { textBn: '`pip init requirements.txt`', textEn: '`pip init requirements.txt`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'প্রতিটি Python প্রজেক্টের জন্য আলাদা Virtual Environment (`.venv`) ব্যবহারের মূল সুবিধা কী?',
        questionEn: 'What is the primary reason to create a separate `.venv` per Python project?',
        explanationBn: 'প্রতিটি প্রজেক্টের ডিপেন্ডেন্সি ও ভার্সন আলাদা রাখায় এক প্রজেক্টের প্যাকেজ আপডেট অন্য প্রজেক্ট নষ্ট করে না।',
        explanationEn: 'Isolating packages per project prevents dependency version conflicts across projects.',
        options: [
          { textBn: 'ভিন্ন ভিন্ন প্রজেক্টের প্যাকেজ ভার্সন কনফ্লিক্ট এড়ানো যায়', textEn: 'Prevents dependency version conflicts between projects', isCorrect: true },
          { textBn: 'এতে Python কোড স্বয়ংক্রিয়ভাবে C++ কোডে কম্পাইল হয়', textEn: 'Compiles Python directly to machine code', isCorrect: false },
          { textBn: 'ইন্টারনেট ছাড়াই PyPI থেকে যেকোনো প্যাকেজ নামে', textEn: 'Allows downloading from PyPI offline', isCorrect: false },
          { textBn: 'সিস্টেমে Python ইনস্টল না থাকলেও কোড চলে', textEn: 'Eliminates the need for Python altogether', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'file-io-pathlib',
    groupKey: 'py-intermediate',
    sortOrder: 24,
    titleBn: 'ফাইল পড়া/লেখা (`with open`) ও `pathlib`',
    titleEn: 'Reading & Writing Files (`with open`) & `pathlib`',
    shortTitleBn: 'File I/O ও pathlib',
    shortTitleEn: 'File I/O & pathlib',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `লগ লেখা, রিপোর্ট সেভ করা বা টেক্সট ডেটা পড়ার জন্য Python-এ ফাইল হ্যান্ডলিং অপরিহার্য। আধুনিক Python-এ স্ট্রিং পাথ জোড়া লাগানোর বদলে অবজেক্ট-ওরিয়েন্টেড **\`pathlib.Path\`** এবং **\`with open(...)\`** ব্যবহার করা হয়।

## \`with open()\` কনটেক্সট ম্যানেজার ও ফাইল মোড

\`with\` ব্যবহার করলে ফাইল কাজ শেষে স্বয়ংক্রিয়ভাবে **বন্ধ (close)** হয়ে যায়—এমনকি এরর ঘটলেও। সব সময় \`encoding="utf-8"\` দেওয়া নিরাপদ, বিশেষ করে বাংলা টেক্সটের জন্য।

- **\`"r"\`**: পড়া (Read—ফাইল না থাকলে \`FileNotFoundError\`)
- **\`"w"\`**: নতুন করে লেখা (Write—পুরোনো লেখা মুছে দেয়)
- **\`"a"\`**: আগের লেখার শেষে যোগ করা (Append)

\`\`\`python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("প্রথম লাইন\\n")

with open("notes.txt", "r", encoding="utf-8") as f:
    text = f.read()
\`\`\`

## আধুনিক \`pathlib.Path\`

Windows (\`\\\`) ও Linux/macOS (\`/\`) পাথ বিভ্রাট এড়াতে **\`Path\`** অবজেক্ট \`/\` অপারেটর দিয়ে ক্রস-প্ল্যাটফর্ম পাথ জোড়া দেয়:

\`\`\`python
from pathlib import Path

log_file = Path("data") / "app.log"
log_file.parent.mkdir(parents=True, exist_ok=True)
log_file.write_text("Server started\\n", encoding="utf-8")

if log_file.exists():
    print(log_file.read_text(encoding="utf-8"))
\`\`\`

[[tip]]
ছোট বা মাঝারি টেক্সট ফাইলের ক্ষেত্রে \`path.read_text(encoding="utf-8")\` এবং \`path.write_text(..., encoding="utf-8")\` মাত্র এক লাইনে ফাইল খোলা, পড়া/লেখা ও বন্ধ করার কাজ করে!
[[/tip]]

## নিজে চেষ্টা করো: ফাইল মোড ও \`Path\` প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simFile('w')">Mode "w" (Overwrite)</button>
<button class="alt" onclick="simFile('a')">Mode "a" (Append)</button>
<button class="alt" onclick="simFile('path')">Path("data") / "app.log"</button>
<pre id="out"></pre>

<script>
  var content = 'Line 1\\n';
  function simFile(mode) {
    if (mode === 'w') {
      content = 'Fresh Header\\n';
      document.getElementById('out').textContent = 'File reset & written:\\n' + content;
    } else if (mode === 'a') {
      content += 'New Entry\\n';
      document.getElementById('out').textContent = 'Appended cleanly:\\n' + content;
    } else {
      document.getElementById('out').textContent = 'POSIX: data/app.log\\nWindows: data\\\\app.log (Cross-platform!)';
    }
  }
  simFile('w');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Persisting logs, reading configs, and generating reports require reliable file I/O. Modern Python combines the **\`with open()\`** context manager with **\`pathlib.Path\`** for clean, cross-platform file access.

## Context Manager \`with open()\` & File Modes

Opening files inside a \`with\` block guarantees Python closes the file handle automatically when the block exits—even if an exception is raised. Always specify \`encoding="utf-8"\` for Unicode safety.

- **\`"r"\`**: Read (default; raises \`FileNotFoundError\` if missing)
- **\`"w"\`**: Write (creates file or truncates existing content)
- **\`"a"\`**: Append to end without erasing existing lines

\`\`\`python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("First line\\n")

with open("notes.txt", "r", encoding="utf-8") as f:
    text = f.read()
\`\`\`

## Modern Cross-Platform Paths with \`pathlib.Path\`

Instead of concatenating strings with \`/\` or \`\\\`, join path segments cleanly with \`Path\` and the \`/\` operator:

\`\`\`python
from pathlib import Path

log_file = Path("data") / "app.log"
log_file.parent.mkdir(parents=True, exist_ok=True)
log_file.write_text("Server started\\n", encoding="utf-8")

if log_file.exists():
    print(log_file.read_text(encoding="utf-8"))
\`\`\`

[[tip]]
For small configuration or text files, \`Path.read_text(encoding="utf-8")\` and \`Path.write_text(..., encoding="utf-8")\` handle opening, writing, and closing in a single call.
[[/tip]]

## Try It: File Modes & \`pathlib.Path\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simFile('w')">Mode "w" (Overwrite)</button>
<button class="alt" onclick="simFile('a')">Mode "a" (Append)</button>
<button class="alt" onclick="simFile('path')">Path("data") / "app.log"</button>
<pre id="out"></pre>

<script>
  var content = 'Line 1\\n';
  function simFile(mode) {
    if (mode === 'w') {
      content = 'Fresh Header\\n';
      document.getElementById('out').textContent = 'File reset & written:\\n' + content;
    } else if (mode === 'a') {
      content += 'New Entry\\n';
      document.getElementById('out').textContent = 'Appended cleanly:\\n' + content;
    } else {
      document.getElementById('out').textContent = 'POSIX: data/app.log\\nWindows: data\\\\app.log (Cross-platform!)';
    }
  }
  simFile('w');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আগে থেকে লেখা থাকা ফাইলের শেষে নতুন তথ্য যোগ করতে (পুরোনো ডেটা না মুছে) কোন মোড ব্যবহার করা হয়?',
        questionEn: 'Which file mode adds new text to the end of an existing file without erasing its prior contents?',
        explanationBn: '`"a"` (append) মোড ফাইলের শেষ প্রান্ত থেকে নতুন লেখা যোগ করে, আর `"w"` পুরোনো লেখা মুছে দেয়।',
        explanationEn: '`"a"` (append) preserves existing content and writes at the end, whereas `"w"` truncates the file.',
        options: [
          { textBn: '`"a"` (append mode)', textEn: '`"a"` (append mode)', isCorrect: true },
          { textBn: '`"w"` (write mode)', textEn: '`"w"` (write mode)', isCorrect: false },
          { textBn: '`"r"` (read mode)', textEn: '`"r"` (read mode)', isCorrect: false },
          { textBn: '`"x"` (exclusive create)', textEn: '`"x"` (exclusive create)', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`with open("log.txt", "r", encoding="utf-8") as f:` ব্যবহারের সবচেয়ে বড় সুবিধা কী?',
        questionEn: 'What is the primary benefit of opening files with `with open(...) as f:`?',
        explanationBn: '`with` কনটেক্সট ম্যানেজার ব্লক শেষ হওয়ামাত্র—এমনকি এরর ঘটলেও—স্বয়ংক্রিয়ভাবে ফাইল `close()` করে দেয়।',
        explanationEn: 'The `with` context manager automatically closes the file handle upon exiting the block, even on error.',
        options: [
          { textBn: 'ব্লক শেষে স্বয়ংক্রিয়ভাবে ফাইল বন্ধ (`close`) হয়', textEn: 'Automatically closes the file when leaving the block', isCorrect: true },
          { textBn: 'ফাইলের লেখা এনক্রিপ্ট করে রাখে', textEn: 'Encrypts file bytes automatically', isCorrect: false },
          { textBn: 'অনুপস্থিত ফাইল সব সময় তৈরি করে নেয়', textEn: 'Creates missing files even in `"r"` mode', isCorrect: false },
          { textBn: 'ডিস্ক স্পেস ৫০% কম লাগে', textEn: 'Compresses text by 50%', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'json-csv',
    groupKey: 'py-intermediate',
    sortOrder: 25,
    titleBn: 'JSON ও CSV ফাইল নিয়ে কাজ করা',
    titleEn: 'Working with JSON & CSV Files',
    shortTitleBn: 'JSON ও CSV',
    shortTitleEn: 'JSON & CSV',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ওয়েব API, কনফিগারেশন বা ডেটা এক্সপোর্টে **JSON** এবং স্প্রেডশিট বা ডেটাসেটে **CSV** ফরম্যাট সবচেয়ে বেশি ব্যবহৃত হয়। Python-এর স্ট্যান্ডার্ড লাইব্রেরিতেই \`json\` এবং \`csv\` মডিউল বিল্ট-ইন থাকে।

## JSON: \`dumps / loads\` (স্ট্রিং) বনাম \`dump / load\` (ফাইল)

মনে রাখার সহজ কৌশল—যার শেষে **\`s\`** আছে (\`dumps\`, \`loads\`), তা **String** নিয়ে কাজ করে; আর \`dump\` / \`load\` সরাসরি **File** অবজেক্ট নিয়ে কাজ করে।

\`\`\`python
import json

user = {"name": "সাদমান", "skills": ["Python", "SQL"]}

# Dict → JSON স্ট্রিং (বাংলা টেক্সট ঠিক রাখতে ensure_ascii=False)
raw = json.dumps(user, indent=2, ensure_ascii=False)
parsed = json.loads(raw)

# সরাসরি ফাইলে লেখা ও পড়া
with open("user.json", "w", encoding="utf-8") as f:
    json.dump(user, f, indent=2, ensure_ascii=False)
\`\`\`

## CSV পড়া ও লেখা (\`csv.DictReader\` / \`DictWriter\`)

সাধারণ লিস্ট ইন্ডেক্সের চেয়ে কলামের নাম ধরে পড়তে **\`csv.DictReader\`** ব্যবহার করলে কোড অনেক পরিষ্কার হয়:

\`\`\`python
import csv

with open("students.csv", "r", encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row["name"], row["score"])
\`\`\`

[[note]]
Windows-এ \`csv.writer\` দিয়ে ফাইল লেখার সময় বাড়তি ফাঁকা সারি (blank lines) এড়াতে \`open(..., newline="", encoding="utf-8")\` ব্যবহার করা বাধ্যতামূলক।
[[/note]]

## নিজে চেষ্টা করো: \`json.dumps\` ও \`DictReader\` প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showFmt('json')">json.dumps(..., indent=2)</button>
<button class="alt" onclick="showFmt('csv')">csv.DictReader rows</button>
<pre id="out"></pre>

<script>
  function showFmt(fmt) {
    if (fmt === 'json') {
      document.getElementById('out').textContent = JSON.stringify({ id: 101, name: 'Sadman', active: true }, null, 2);
    } else {
      document.getElementById('out').textContent = 'Row 1: {"name": "Nadia", "score": "95"}\\nRow 2: {"name": "Tariq", "score": "88"}';
    }
  }
  showFmt('json');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Modern applications exchange structured data using **JSON** (APIs, settings) and tabular spreadsheets using **CSV**. Python includes full support for both formats in the built-in \`json\` and \`csv\` modules.

## JSON: \`dumps / loads\` (Strings) vs \`dump / load\` (Files)

Think of the trailing **\`s\`** as standing for **string**: \`dumps\` / \`loads\` convert Python dicts and lists to/from JSON strings, while \`dump\` / \`load\` read and write directly to file objects.

\`\`\`python
import json

user = {"name": "Sadman", "skills": ["Python", "SQL"]}

# Dict -> formatted JSON string (preserve non-ASCII characters cleanly)
raw = json.dumps(user, indent=2, ensure_ascii=False)
parsed = json.loads(raw)

# Write directly to file
with open("user.json", "w", encoding="utf-8") as f:
    json.dump(user, f, indent=2, ensure_ascii=False)
\`\`\`

## Clean CSV Parsing with \`csv.DictReader\`

\`csv.DictReader\` turns each CSV row into a dictionary keyed by the header row—far clearer than tracking numeric column indices:

\`\`\`python
import csv

with open("students.csv", "r", encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row["name"], row["score"])
\`\`\`

[[note]]
When opening files for the \`csv\` module, always pass \`newline=""\` to \`open()\` so Windows line endings don't insert unwanted blank rows.
[[/note]]

## Try It: JSON Formatting & \`DictReader\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showFmt('json')">json.dumps(..., indent=2)</button>
<button class="alt" onclick="showFmt('csv')">csv.DictReader rows</button>
<pre id="out"></pre>

<script>
  function showFmt(fmt) {
    if (fmt === 'json') {
      document.getElementById('out').textContent = JSON.stringify({ id: 101, name: 'Sadman', active: true }, null, 2);
    } else {
      document.getElementById('out').textContent = 'Row 1: {"name": "Nadia", "score": "95"}\\nRow 2: {"name": "Tariq", "score": "88"}';
    }
  }
  showFmt('json');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ফাংশনটি একটি JSON **স্ট্রিংকে** পার্স করে Python ডিকশনারি বা লিস্টে রূপান্তর করে?',
        questionEn: 'Which `json` function parses a JSON **string** into Python objects (`dict` / `list`)?',
        explanationBn: '`loads` (load string) স্ট্রিং ইনপুট নেয়, আর `load` ফাইল অবজেক্ট ইনপুট নেয়।',
        explanationEn: '`json.loads()` parses a JSON string, whereas `json.load()` reads from a file stream.',
        options: [
          { textBn: '`json.loads()`', textEn: '`json.loads()`', isCorrect: true },
          { textBn: '`json.dumps()`', textEn: '`json.dumps()`', isCorrect: false },
          { textBn: '`json.dump()`', textEn: '`json.dump()`', isCorrect: false },
          { textBn: '`json.stringify()`', textEn: '`json.stringify()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'বাংলা বা ইউনিকোড অক্ষর `\u09ac...` হিসেবে এস্কেপ না করে আসল অক্ষরে JSON সেভ করতে কোন আর্গুমেন্ট ব্যবহার করা হয়?',
        questionEn: 'Which parameter keeps Unicode characters readable instead of escaping them as `\\uXXXX` in `json.dumps()`?',
        explanationBn: '`ensure_ascii=False` পাস করলে বাংলা বা অন্যান্য নন-ASCII টেক্সট সরাসরি ইউনিকোড হিসেবে সংরক্ষিত হয়।',
        explanationEn: 'Setting `ensure_ascii=False` preserves UTF-8 characters directly rather than escaping them.',
        options: [
          { textBn: '`ensure_ascii=False`', textEn: '`ensure_ascii=False`', isCorrect: true },
          { textBn: '`utf8=True`', textEn: '`utf8=True`', isCorrect: false },
          { textBn: '`raw_text=True`', textEn: '`raw_text=True`', isCorrect: false },
          { textBn: '`escape=None`', textEn: '`escape=None`', isCorrect: false },
        ],
      },
    ],
  },
]
