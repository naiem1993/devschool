import type { PyPracticeDef } from './types'

export const PYTHON_PRACTICE_B5_08: Record<string, PyPracticeDef> = {
  'error-handling': {
    shortTitleBn: 'try / except ও raise',
    shortTitleEn: 'try / except & raise',
    exercise: {
      promptBn:
        '`try / except ValueError` এবং কাস্টম `raise` ব্যবহার করে নিরাপদ সংখ্যা রূপান্তর অনুশীলন করো।',
      promptEn:
        'Practice safe parsing with `try / except ValueError` and validating boundaries with `raise`.',
      pyExample: `def to_int(raw: str) -> int:
    try:
        return int(raw)
    except ValueError:
        return 0

print(to_int("42"), to_int("bad"))  # 42 0`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Test to_int("42") &amp; to_int("bad")</button>
<pre id="out">Click to preview exception recovery</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '42 0';
  }
</script>`,
      solutionCode: `def to_int(raw: str) -> int:
    try:
        return int(raw)
    except ValueError:
        return 0

print(to_int("42"), to_int("bad"))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফাংশনের প্যারামিটার নেগেটিভ হলে নিজে থেকে `ValueError` ছুড়ে দিতে চাইলে কোন লাইনটি সঠিক?',
          questionEn: 'Which line raises a `ValueError` when a negative amount is passed?',
          explanationBn: 'Python-এ `raise ValueError("...")` লিখে সুনির্দিষ্ট এক্সসেপশন থ্রো করা হয়।',
          explanationEn: '`raise ValueError("Amount must be positive")` is the standard way to signal invalid values.',
          options: [
            { textBn: '`raise ValueError("Amount must be positive")`', textEn: '`raise ValueError("Amount must be positive")`', isCorrect: true },
            { textBn: '`throw ValueError("Amount must be positive")`', textEn: '`throw ValueError("Amount must be positive")`', isCorrect: false },
            { textBn: '`return ValueError("Amount must be positive")`', textEn: '`return ValueError("Amount must be positive")`', isCorrect: false },
            { textBn: '`except ValueError("Amount must be positive")`', textEn: '`except ValueError("Amount must be positive")`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`safe_divide(a: float, b: float) -> float` ফাংশন লেখো যা `b == 0` হলে `ZeroDivisionError` ধরে `0.0` ফেরত দেয়; তারপর `safe_divide(10, 0)` প্রিন্ট করো।',
      briefEn:
        'Write `safe_divide(a: float, b: float) -> float` using `try / except ZeroDivisionError:` to return `0.0` on divide-by-zero, then print `safe_divide(10, 0)`.',
      tasksBn: [
        '`try: return a / b` এবং `except ZeroDivisionError: return 0.0` লেখো।',
        '`print(safe_divide(10, 0))` কল করো।',
      ],
      tasksEn: [
        'Return `a / b` in `try:` and `0.0` in `except ZeroDivisionError:`.',
        'Print `safe_divide(10, 0)`.',
      ],
      starterCode: `# TODO: define safe_divide(a, b) handling ZeroDivisionError and print safe_divide(10, 0)`,
      solutionCode: `def safe_divide(a: float, b: float) -> float:
    try:
        return a / b
    except ZeroDivisionError:
        return 0.0

print(safe_divide(10, 0))`,
      hintBn: '`except ZeroDivisionError:` ব্লকের ভেতর `return 0.0` দাও।',
      hintEn: 'Return `0.0` inside `except ZeroDivisionError:`.',
    },
  },

  'modules-packages': {
    shortTitleBn: 'Modules ও import',
    shortTitleEn: 'Modules & import',
    exercise: {
      promptBn:
        'স্ট্যান্ডার্ড লাইব্রেরি থেকে নির্দিষ্ট ফাংশন ইমপোর্ট (`from math import ...`) এবং `__name__ == "__main__"` গার্ড অনুশীলন করো।',
      promptEn:
        'Practice importing explicit helpers from the standard library and guarding runnable scripts with `__name__ == "__main__"`.',
      pyExample: `from math import ceil, floor

print(floor(4.9), ceil(4.1))  # 4 5`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run floor(4.9) &amp; ceil(4.1)</button>
<pre id="out">Click to preview math imports</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '4 5';
  }
</script>`,
      solutionCode: `from math import ceil, floor

print(floor(4.9), ceil(4.1))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফোল্ডারকে Python-এ বৈধ প্যাকেজ হিসেবে চিহ্নিত করতে সাধারণত ফোল্ডারের ভেতর কোন ফাইলটি রাখা হয়?',
          questionEn: 'Which file is traditionally placed inside a folder to mark it as an importable Python package?',
          explanationBn: 'ফোল্ডারের ভেতর `__init__.py` রাখলে সেটি Python প্যাকেজ হিসেবে কাজ করে এবং প্যাকেজ লেভেল এক্সপোর্ট করা যায়।',
          explanationEn: 'Adding `__init__.py` turns a directory into a regular Python package.',
          options: [
            { textBn: '`__init__.py`', textEn: '`__init__.py`', isCorrect: true },
            { textBn: '`package.json`', textEn: '`package.json`', isCorrect: false },
            { textBn: '`__main__.txt`', textEn: '`__main__.txt`', isCorrect: false },
            { textBn: '`module.cfg`', textEn: '`module.cfg`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`math` মডিউল থেকে `sqrt` ইমপোর্ট করে `if __name__ == "__main__":` গার্ডের ভেতর `int(sqrt(81))` প্রিন্ট করো।',
      briefEn:
        'Import `sqrt` from `math`, then print `int(sqrt(81))` inside an `if __name__ == "__main__":` guard.',
      tasksBn: [
        '`from math import sqrt` লেখো।',
        '`if __name__ == "__main__":` ব্লকের ভেতর `print(int(sqrt(81)))` দাও।',
      ],
      tasksEn: [
        'Use `from math import sqrt`.',
        'Put `print(int(sqrt(81)))` under `if __name__ == "__main__":`.',
      ],
      starterCode: `# TODO: import sqrt from math and print int(sqrt(81)) inside __main__ guard`,
      solutionCode: `from math import sqrt

if __name__ == "__main__":
    print(int(sqrt(81)))`,
      hintBn: 'গার্ড শর্তটি হলো `if __name__ == "__main__":`।',
      hintEn: 'Write `if __name__ == "__main__":` with four-space indentation below it.',
    },
  },

  'venv-pip': {
    shortTitleBn: 'venv ও pip / uv',
    shortTitleEn: 'venv & pip / uv',
    exercise: {
      promptBn:
        'প্রজেক্টের ভার্চুয়াল এনভায়রনমেন্ট তৈরি, `requirements.txt` থেকে ডিপেন্ডেন্সি ইনস্টল এবং `.gitignore` নিয়ম অনুশীলন করো।',
      promptEn:
        'Practice creating a virtual environment, installing from `requirements.txt`, and keeping `.venv` out of git.',
      pyExample: `import sys
print("Executable:", sys.executable)  # Points inside .venv when active`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Check sys.executable</button>
<pre id="out">Click to inspect active venv path</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Executable: /project/.venv/bin/python';
  }
</script>`,
      solutionCode: `import sys
print("Executable:", sys.executable)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`requirements.txt` ফাইল থেকে এক সাথে সব প্রজেক্ট প্যাকেজ ইনস্টল করার কমান্ড কোনটি?',
          questionEn: 'Which command installs every dependency listed inside `requirements.txt`?',
          explanationBn: '`pip install -r requirements.txt` ফাইলে থাকা সব প্যাকেজ ইনস্টল করে (`-r` মানে requirements ফাইল)।',
          explanationEn: 'Pass `-r requirements.txt` to `pip install` (`pip install -r requirements.txt`).',
          options: [
            { textBn: '`pip install -r requirements.txt`', textEn: '`pip install -r requirements.txt`', isCorrect: true },
            { textBn: '`pip install requirements.txt`', textEn: '`pip install requirements.txt`', isCorrect: false },
            { textBn: '`python venv -r requirements.txt`', textEn: '`python venv -r requirements.txt`', isCorrect: false },
            { textBn: '`pip export requirements.txt`', textEn: '`pip export requirements.txt`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`sys` মডিউল ইমপোর্ট করে চেক করো `sys.prefix != sys.base_prefix` (অর্থাৎ কোড কোনো virtual environment-এ চলছে কিনা) এবং ফলাফল (`bool`) প্রিন্ট করো।',
      briefEn:
        'Import `sys` and print the boolean `sys.prefix != sys.base_prefix` to detect whether Python is inside a virtual environment.',
      tasksBn: [
        '`import sys` করো।',
        '`print(sys.prefix != sys.base_prefix)` লেখো।',
      ],
      tasksEn: [
        'Import `sys`.',
        'Print `sys.prefix != sys.base_prefix`.',
      ],
      starterCode: `# TODO: import sys and check if running inside a venv`,
      solutionCode: `import sys

in_venv = sys.prefix != sys.base_prefix
print(in_venv)`,
      hintBn: '`sys.prefix != sys.base_prefix` সত্য হলে `.venv` অ্যাক্টিভ আছে বোঝায়।',
      hintEn: 'Compare `sys.prefix != sys.base_prefix`.',
    },
  },

  'file-io-pathlib': {
    shortTitleBn: 'File I/O ও pathlib',
    shortTitleEn: 'File I/O & pathlib',
    exercise: {
      promptBn:
        '`pathlib.Path` ব্যবহার করে ক্রস-প্ল্যাটফর্ম ফাইল পাথ তৈরি ও `.write_text()` / `.read_text()` অনুশীলন করো।',
      promptEn:
        'Practice building cross-platform file paths with `pathlib.Path` and calling `.write_text()` / `.read_text()`.',
      pyExample: `from pathlib import Path

p = Path("logs") / "app.txt"
print("File name:", p.name, "| Suffix:", p.suffix)`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Inspect Path("logs") / "app.txt"</button>
<pre id="out">Click to preview Path attributes</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'File name: app.txt | Suffix: .txt';
  }
</script>`,
      solutionCode: `from pathlib import Path

p = Path("logs") / "app.txt"
print("File name:", p.name, "| Suffix:", p.suffix)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`p = Path("reports/2025/sales.csv")` হলে `p.suffix` এর মান কী হবে?',
          questionEn: 'For `p = Path("reports/2025/sales.csv")`, what does `p.suffix` return?',
          explanationBn: '`.suffix` ফাইল এক্সটেনশনটি ডটসহ ফেরত দেয়—অর্থাৎ `".csv"`।',
          explanationEn: '`.suffix` returns the file extension including the leading dot: `".csv"`.',
          options: [
            { textBn: '`".csv"`', textEn: '`".csv"`', isCorrect: true },
            { textBn: '`"csv"`', textEn: '`"csv"`', isCorrect: false },
            { textBn: '`"sales.csv"`', textEn: '`"sales.csv"`', isCorrect: false },
            { textBn: '`"reports/2025"`', textEn: '`"reports/2025"`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`pathlib.Path` ব্যবহার করে `Path("data") / "users" / "active.json"` পাথ তৈরি করে শুধু ফাইলের নাম (`.name`) ও প্যারেন্ট ফোল্ডার (`.parent`) প্রিন্ট করো।',
      briefEn:
        'Use `pathlib.Path` to build `target = Path("data") / "users" / "active.json"`, then print `target.name` and `target.parent`.',
      tasksBn: [
        '`from pathlib import Path` ইমপোর্ট করো।',
        '`target = Path("data") / "users" / "active.json"` বানিয়ে `target.name` ও `target.parent` প্রিন্ট করো।',
      ],
      tasksEn: [
        'Import `Path` from `pathlib`.',
        'Construct `target` with `/` and print `target.name` and `target.parent`.',
      ],
      starterCode: `from pathlib import Path
# TODO: construct Path("data") / "users" / "active.json" and print .name & .parent`,
      solutionCode: `from pathlib import Path

target = Path("data") / "users" / "active.json"
print(target.name, target.parent)`,
      hintBn: '`Path` অবজেক্টে `/` অপারেটর ব্যবহার করলে OS অনুযায়ী পাথ ঠিক থাকে।',
      hintEn: 'Join segments using `/` on `Path("data")`.',
    },
  },

  'json-csv': {
    shortTitleBn: 'JSON ও CSV',
    shortTitleEn: 'JSON & CSV',
    exercise: {
      promptBn:
        'Python ডিকশনারি `json.dumps()` দিয়ে রূপান্তর এবং `json.loads()` দিয়ে পুনরুদ্ধার অনুশীলন করো।',
      promptEn:
        'Practice serializing a Python dictionary with `json.dumps()` and parsing it back with `json.loads()`.',
      pyExample: `import json

cfg = {"app": "DevSchool", "port": 3000}
text = json.dumps(cfg)
loaded = json.loads(text)
print(loaded["app"], loaded["port"])`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Round-trip JSON</button>
<pre id="out">Click to preview dumps + loads round-trip</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Serialized: {"app": "DevSchool", "port": 3000}\\nParsed app: DevSchool';
  }
</script>`,
      solutionCode: `import json

cfg = {"app": "DevSchool", "port": 3000}
text = json.dumps(cfg)
loaded = json.loads(text)
print(loaded["app"], loaded["port"])`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফাইলের বদলে কেবল সুন্দর করে ফরম্যাট করা JSON **স্ট্রিং** পেতে কোনটি কল করতে হয়?',
          questionEn: 'Which call returns a pretty-printed JSON **string** rather than writing to a file?',
          explanationBn: '`json.dumps(obj, indent=2)` (শেষে `s` যুক্ত) ইন্ডেন্ট করা JSON স্ট্রিং ফেরত দেয়।',
          explanationEn: '`json.dumps(obj, indent=2)` (with `s` for string) returns a formatted JSON string.',
          options: [
            { textBn: '`json.dumps(obj, indent=2)`', textEn: '`json.dumps(obj, indent=2)`', isCorrect: true },
            { textBn: '`json.dump(obj, indent=2)`', textEn: '`json.dump(obj, indent=2)`', isCorrect: false },
            { textBn: '`json.loads(obj, indent=2)`', textEn: '`json.loads(obj, indent=2)`', isCorrect: false },
            { textBn: '`csv.DictWriter(obj)`', textEn: '`csv.DictWriter(obj)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`payload = \'{"user": "Amina", "points": 90}\'` স্ট্রিংটিকে `json.loads()` দিয়ে পার্স করে `data["points"]` প্রিন্ট করো।',
      briefEn:
        'Parse `payload = \'{"user": "Amina", "points": 90}\'` with `json.loads()` into `data`, then print `data["points"]`.',
      tasksBn: [
        '`import json` করো।',
        '`data = json.loads(payload)` লিখে `print(data["points"])` কল করো।',
      ],
      tasksEn: [
        'Import `json`.',
        'Parse with `data = json.loads(payload)` and print `data["points"]`.',
      ],
      starterCode: `import json
payload = '{"user": "Amina", "points": 90}'
# TODO: parse JSON string and print points`,
      solutionCode: `import json
payload = '{"user": "Amina", "points": 90}'
data = json.loads(payload)
print(data["points"])`,
      hintBn: 'স্ট্রিং পার্স করতে `json.loads(payload)` ব্যবহার করো।',
      hintEn: 'Call `json.loads(payload)` and access `data["points"]`.',
    },
  },

  'classes-objects': {
    shortTitleBn: 'Classes ও __init__',
    shortTitleEn: 'Classes & __init__',
    exercise: {
      promptBn:
        'একটি ক্লাস তৈরি করে `__init__`-এ `self` ব্যবহার করে প্রোপার্টি সেট করা এবং ইনস্ট্যান্স মেথড কল করা অনুশীলন করো।',
      promptEn:
        'Practice defining a Python class with `__init__`, assigning attributes to `self`, and calling an instance method.',
      pyExample: `class Student:
    def __init__(self, name: str, grade: int):
        self.name = name
        self.grade = grade

    def status(self) -> str:
        return f"{self.name}: {self.grade}%"

s = Student("Nadia", 92)
print(s.status())`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Instantiate Student("Nadia", 92)</button>
<pre id="out">Click to preview instance method output</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Nadia: 92%';
  }
</script>`,
      solutionCode: `class Student:
    def __init__(self, name: str, grade: int):
        self.name = name
        self.grade = grade

    def status(self) -> str:
        return f"{self.name}: {self.grade}%"

s = Student("Nadia", 92)
print(s.status())`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনস্ট্যান্স ভেরিয়েবল হিসেবে একটি খালি লিস্ট (`self.tags = []`) ক্লাস বডির বদলে `__init__`-এর ভেতর রাখা উচিত কেন?',
          questionEn: 'Why should mutable defaults like `self.tags = []` live inside `__init__` rather than directly in the class body?',
          explanationBn: 'ক্লাস বডিতে রাখলে সব অবজেক্ট মেমোরির একই লিস্ট শেয়ার করবে; `__init__`-এ রাখলে প্রতিটি অবজেক্টের জন্য আলাদা লিস্ট তৈরি হয়।',
          explanationEn: 'A list defined directly in the class body is shared across every instance, whereas `__init__` creates a fresh list per object.',
          options: [
            { textBn: 'যেন প্রতিটি অবজেক্টের নিজস্ব আলাদা লিস্ট থাকে (একই রেফারেন্স শেয়ার না হয়)', textEn: 'So each object gets its own separate list instead of sharing one', isCorrect: true },
            { textBn: 'কারণ ক্লাস বডিতে লিস্ট লেখা সিনট্যাক্স এরর', textEn: 'Because lists in the class body raise `SyntaxError`', isCorrect: false },
            { textBn: 'যেন লিস্টটি immutable হয়ে যায়', textEn: 'Because it converts the list into a tuple', isCorrect: false },
            { textBn: 'যেন অবজেক্টটি শুধু একবারই ব্যবহার করা যায়', textEn: 'So the class can only instantiate once', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`Book` নামে একটি ক্লাস তৈরি করো যার `__init__(self, title: str, pages: int)` মেথডে `self.title` ও `self.pages` সেট থাকবে। একটি অবজেক্ট বানিয়ে তার `title` প্রিন্ট করো।',
      briefEn:
        'Define a `Book` class with `__init__(self, title: str, pages: int)` storing `self.title` and `self.pages`, instantiate one, and print its `title`.',
      tasksBn: [
        '`class Book:` এবং `def __init__(self, title: str, pages: int):` লেখো।',
        '`b = Book("Clean Python", 240)` বানিয়ে `print(b.title)` দাও।',
      ],
      tasksEn: [
        'Define `class Book:` with `__init__(self, title: str, pages: int)`.',
        'Create an instance and print `.title`.',
      ],
      starterCode: `# TODO: define class Book with __init__ and print title`,
      solutionCode: `class Book:
    def __init__(self, title: str, pages: int):
        self.title = title
        self.pages = pages

b = Book("Clean Python", 240)
print(b.title)`,
      hintBn: '`__init__`-এর ভেতরে `self.title = title` অ্যাসাইন করো।',
      hintEn: 'Assign `self.title = title` and `self.pages = pages` inside `__init__`.',
    },
  },

  'inheritance-dunder': {
    shortTitleBn: 'Inheritance ও Dunder',
    shortTitleEn: 'Inheritance & Dunder',
    exercise: {
      promptBn:
        '`super().__init__()` দিয়ে প্যারেন্ট ক্লাসের ফিল্ড ইনহেরিট করা এবং `__str__` ডান্ডার মেথড লেখা অনুশীলন করো।',
      promptEn:
        'Practice calling `super().__init__()` in a subclass and customizing `print(obj)` output with `__str__`.',
      pyExample: `class Animal:
    def __init__(self, name: str):
        self.name = name

class Dog(Animal):
    def __str__(self) -> str:
        return f"Dog({self.name})"

print(Dog("Rex"))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Print Dog("Rex")</button>
<pre id="out">Click to preview __str__ output</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Dog(Rex)';
  }
</script>`,
      solutionCode: `class Animal:
    def __init__(self, name: str):
        self.name = name

class Dog(Animal):
    def __str__(self) -> str:
        return f"Dog({self.name})"

print(Dog("Rex"))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ক্লাসে `__str__` না থাকলে `print(obj)` বা `str(obj)` fallback হিসেবে কোন ডান্ডার মেথড খোঁজে?',
          questionEn: 'If a class omits `__str__`, which dunder method does `print(obj)` fall back to?',
          explanationBn: '`__str__` অনুপস্থিত থাকলে Python `print(obj)` চালানোর সময় `__repr__` মেথডের আউটপুট ব্যবহার করে।',
          explanationEn: 'When `__str__` is not defined, Python falls back to calling `__repr__`.',
          options: [
            { textBn: '`__repr__`', textEn: '`__repr__`', isCorrect: true },
            { textBn: '`__init__`', textEn: '`__init__`', isCorrect: false },
            { textBn: '`__len__`', textEn: '`__len__`', isCorrect: false },
            { textBn: '`__eq__`', textEn: '`__eq__`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`Wallet` ক্লাসে `__init__(self, balance: int)` এবং `__str__(self) -> str` মেথড লিখে `f"Balance: {self.balance}"` ফেরত দাও, তারপর `print(Wallet(500))` চালাও।',
      briefEn:
        'Implement `Wallet` with `__init__(self, balance: int)` and `__str__(self) -> str` returning `f"Balance: {self.balance}"`, then print `Wallet(500)`.',
      tasksBn: [
        '`def __str__(self) -> str:` মেথড যোগ করো।',
        '`print(Wallet(500))` কল করো।',
      ],
      tasksEn: [
        'Define `def __str__(self) -> str:` returning `f"Balance: {self.balance}"`.',
        'Print `Wallet(500)`.',
      ],
      starterCode: `class Wallet:
    def __init__(self, balance: int):
        self.balance = balance
    # TODO: implement __str__ and print Wallet(500)`,
      solutionCode: `class Wallet:
    def __init__(self, balance: int):
        self.balance = balance

    def __str__(self) -> str:
        return f"Balance: {self.balance}"

print(Wallet(500))`,
      hintBn: '`__str__`-এর ভেতর `return f"Balance: {self.balance}"` লেখো।',
      hintEn: 'Return `f"Balance: {self.balance}"` from `__str__`.',
    },
  },

  'dataclasses-enums': {
    shortTitleBn: '@dataclass ও Enum',
    shortTitleEn: '@dataclass & Enum',
    exercise: {
      promptBn:
        '`@dataclass` ব্যবহার করে দ্রুত ডেটা ক্লাস তৈরি ও `Enum` দিয়ে নিরাপদ স্টেট মান সংজ্ঞায়িত করা অনুশীলন করো।',
      promptEn:
        'Practice defining compact models with `@dataclass` and finite state options with `Enum`.',
      pyExample: `from dataclasses import dataclass
from enum import Enum

class Priority(Enum):
    LOW = 1
    HIGH = 2

@dataclass
class Ticket:
    title: str
    prio: Priority

t = Ticket("Fix bug", Priority.HIGH)
print(t.title, t.prio.value)`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Create Ticket Dataclass</button>
<pre id="out">Click to preview Ticket(title, prio)</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Fix bug 2';
  }
</script>`,
      solutionCode: `from dataclasses import dataclass
from enum import Enum

class Priority(Enum):
    LOW = 1
    HIGH = 2

@dataclass
class Ticket:
    title: str
    prio: Priority

t = Ticket("Fix bug", Priority.HIGH)
print(t.title, t.prio.value)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`@dataclass` ডেকোরেটর স্বয়ংক্রিয়ভাবে নিচের কোন মেথডটি ক্লাসে যুক্ত করে দেয় না?',
          questionEn: 'Which method does `@dataclass` NOT generate automatically by default?',
          explanationBn: '`@dataclass` স্বয়ংক্রিয়ভাবে `__init__`, `__repr__` ও `__eq__` বানিয়ে দেয়; কিন্তু `__len__` বানায় না।',
          explanationEn: '`@dataclass` generates `__init__`, `__repr__`, and `__eq__` by default, not `__len__`.',
          options: [
            { textBn: '`__len__`', textEn: '`__len__`', isCorrect: true },
            { textBn: '`__init__`', textEn: '`__init__`', isCorrect: false },
            { textBn: '`__repr__`', textEn: '`__repr__`', isCorrect: false },
            { textBn: '`__eq__`', textEn: '`__eq__`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`@dataclass(frozen=True)` দিয়ে `Point` ক্লাস বানাও যার দুটি ফিল্ড `x: int` ও `y: int` থাকবে। দুটি সমান `Point(3, 4)` তুলনা (`==`) করে প্রিন্ট করো।',
      briefEn:
        'Use `@dataclass(frozen=True)` to define `Point` with `x: int` and `y: int`, then print `Point(3, 4) == Point(3, 4)`.',
      tasksBn: [
        '`from dataclasses import dataclass` ইমপোর্ট করো।',
        '`@dataclass(frozen=True)` যুক্ত করে দুটি `Point(3, 4)` তুলনা করো।',
      ],
      tasksEn: [
        'Import `dataclass` from `dataclasses`.',
        'Annotate `Point` with `@dataclass(frozen=True)` and print `Point(3, 4) == Point(3, 4)`.',
      ],
      starterCode: `from dataclasses import dataclass
# TODO: define frozen Point(x: int, y: int) and print Point(3, 4) == Point(3, 4)`,
      solutionCode: `from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: int
    y: int

print(Point(3, 4) == Point(3, 4))`,
      hintBn: 'ফিল্ডগুলো টাইপ হিন্টসহ লিখলেই (`x: int`, `y: int`) `@dataclass` বাকি সব বানাবে।',
      hintEn: 'Declare `x: int` and `y: int` as typed class fields under `@dataclass(frozen=True)`.',
    },
  },

  'iterators-generators': {
    shortTitleBn: 'Generators ও yield',
    shortTitleEn: 'Generators & yield',
    exercise: {
      promptBn:
        '`yield` ব্যবহার করে নিজস্ব জেনারেটর ফাংশন এবং জেনারেটর এক্সপ্রেশন `(...)` তৈরি অনুশীলন করো।',
      promptEn:
        'Practice building a custom generator function with `yield` and summing a lazy generator expression.',
      pyExample: `def squares_up_to(n: int):
    for i in range(1, n + 1):
        yield i * i

print(list(squares_up_to(4)))  # [1, 4, 9, 16]`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Consume squares_up_to(4)</button>
<pre id="out">Click to evaluate yielded squares</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '[1, 4, 9, 16]';
  }
</script>`,
      solutionCode: `def squares_up_to(n: int):
    for i in range(1, n + 1):
        yield i * i

print(list(squares_up_to(4)))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন কীওয়ার্ডের কারণে একটি সাধারণ ফাংশন জেনারেটর ফাংশনে পরিণত হয়?',
          questionEn: 'Which keyword inside a function body turns it into a generator function?',
          explanationBn: 'ফাংশনের ভেতরে `yield` ব্যবহার করলে সেটি কল করার সাথে সাথে সরাসরি মান না দিয়ে একটি জেনারেটর অবজেক্ট ফেরত দেয়।',
          explanationEn: 'Using `yield` inside a function makes calling it return a lazy generator iterator.',
          options: [
            { textBn: '`yield`', textEn: '`yield`', isCorrect: true },
            { textBn: '`return`', textEn: '`return`', isCorrect: false },
            { textBn: '`lazy`', textEn: '`lazy`', isCorrect: false },
            { textBn: '`next`', textEn: '`next`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`even_gen(limit: int)` জেনারেটর ফাংশন লেখো যা `0` থেকে `limit` পর্যন্ত (limit সহ) জোড় সংখ্যাগুলো `yield` করে। `list(even_gen(6))` প্রিন্ট করো।',
      briefEn:
        'Write a generator `even_gen(limit: int)` that yields even numbers from `0` up to `limit` (inclusive), and print `list(even_gen(6))`.',
      tasksBn: [
        '`for n in range(0, limit + 1, 2): yield n` লেখো।',
        '`print(list(even_gen(6)))` কল করো (`[0, 2, 4, 6]`)।',
      ],
      tasksEn: [
        'Loop `range(0, limit + 1, 2)` and `yield n`.',
        'Print `list(even_gen(6))`.',
      ],
      starterCode: `# TODO: define even_gen(limit) using yield and print list(even_gen(6))`,
      solutionCode: `def even_gen(limit: int):
    for n in range(0, limit + 1, 2):
        yield n

print(list(even_gen(6)))`,
      hintBn: '`range(0, limit + 1, 2)` ব্যবহার করে ভেতরে `yield n` দাও।',
      hintEn: 'Use `range(0, limit + 1, 2)` with `yield n`.',
    },
  },

  'decorators-closures': {
    shortTitleBn: 'Closures ও Decorators',
    shortTitleEn: 'Closures & Decorators',
    exercise: {
      promptBn:
        'ক্লোজার ফাংশন এবং `@functools.wraps` ব্যবহার করে নিরাপদ ডেকোরেটর লেখা অনুশীলন করো।',
      promptEn:
        'Practice building a closure factory and wrapping a function cleanly using `@functools.wraps`.',
      pyExample: `from functools import wraps

def shout(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs).upper()
    return wrapper

@shout
def hello(name: str) -> str:
    return f"hello {name}"

print(hello("rafi"))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Call @shout hello("rafi")</button>
<pre id="out">Click to preview decorated return value</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'HELLO RAFI';
  }
</script>`,
      solutionCode: `from functools import wraps

def shout(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs).upper()
    return wrapper

@shout
def hello(name: str) -> str:
    return f"hello {name}"

print(hello("rafi"))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ক্লোজার (Closure) বলতে কী বোঝায়?',
          questionEn: 'What defines a closure in Python?',
          explanationBn: 'বাইরের ফাংশন রিটার্ন হয়ে যাওয়ার পরও ভেতরের ফাংশন যখন বাইরের ফাংশনের লোকাল ভেরিয়েবল মনে রাখে ও ব্যবহার করে, তাকে Closure বলে।',
          explanationEn: 'A nested function that captures and remembers variables from its enclosing function scope even after the outer call returns.',
          options: [
            { textBn: 'বাইরের ফাংশনের ভেরিয়েবল মনে রাখা একটি নেস্টেড ফাংশন', textEn: 'A nested function that remembers variables from its enclosing scope', isCorrect: true },
            { textBn: 'একটি ক্লাস যেখানে কোনো মেথড নেই', textEn: 'A class with no methods', isCorrect: false },
            { textBn: '`with open()` ব্লকে ফাইল বন্ধ হওয়া', textEn: 'Closing a file handle in `with open()`', isCorrect: false },
            { textBn: 'একটি অসীম `while` লুপ থামানো', textEn: 'Breaking out of an infinite `while` loop', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`add_prefix(prefix: str)` ক্লোজার ফ্যাক্টরি লেখো যা একটি `str` নিয়ে `f"{prefix}{text}"` ফেরত দেওয়া ভেতরের ফাংশন রিটার্ন করে। `mr = add_prefix("Mr. ")` বানিয়ে `mr("Kamal")` প্রিন্ট করো।',
      briefEn:
        'Write a closure `add_prefix(prefix: str)` returning an inner function that prepends `prefix` to `text`. Create `mr = add_prefix("Mr. ")` and print `mr("Kamal")`.',
      tasksBn: [
        '`def add_prefix(prefix: str):` এর ভেতর `def apply(text: str) -> str:` লেখো।',
        '`return apply` দাও এবং `mr("Kamal")` প্রিন্ট করো।',
      ],
      tasksEn: [
        'Define `apply(text: str) -> str` inside `add_prefix(prefix: str)`.',
        'Return `apply`, then print `mr("Kamal")`.',
      ],
      starterCode: `# TODO: define add_prefix closure and print mr("Kamal")`,
      solutionCode: `def add_prefix(prefix: str):
    def apply(text: str) -> str:
        return f"{prefix}{text}"
    return apply

mr = add_prefix("Mr. ")
print(mr("Kamal"))`,
      hintBn: 'বাইরের ফাংশন থেকে শুধু `return apply` করবে—`apply()` কল করে দেবে না।',
      hintEn: 'Return the inner function reference (`return apply`), without parentheses.',
    },
  },

  'datetime-timezone': {
    shortTitleBn: 'datetime ও zoneinfo',
    shortTitleEn: 'datetime & zoneinfo',
    exercise: {
      promptBn:
        '`timezone.utc`, `ZoneInfo("Asia/Dhaka")` এবং `timedelta` ব্যবহার করে টাইমজোন রূপান্তর ও তারিখ হিসাব অনুশীলন করো।',
      promptEn:
        'Practice converting UTC timestamps into `"Asia/Dhaka"` with `ZoneInfo` and adding offsets via `timedelta`.',
      pyExample: `from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

now_utc = datetime(2026, 6, 1, 6, 0, tzinfo=timezone.utc)
dhaka = now_utc.astimezone(ZoneInfo("Asia/Dhaka"))
print(dhaka.strftime("%Y-%m-%d %H:%M"), (dhaka + timedelta(days=3)).day)`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Convert UTC to Asia/Dhaka</button>
<pre id="out">Click to preview astimezone(ZoneInfo("Asia/Dhaka"))</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '2026-06-01 12:00 4';
  }
</script>`,
      solutionCode: `from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

now_utc = datetime(2026, 6, 1, 6, 0, tzinfo=timezone.utc)
dhaka = now_utc.astimezone(ZoneInfo("Asia/Dhaka"))
print(dhaka.strftime("%Y-%m-%d %H:%M"), (dhaka + timedelta(days=3)).day)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'স্ট্যান্ডার্ড ISO তারিখ স্ট্রিং `"2026-08-15T14:30:00+00:00"` সরাসরি `datetime` অবজেক্টে রূপান্তর করার মেথড কোনটি?',
          questionEn: 'Which `datetime` classmethod parses standard ISO 8601 strings directly into a `datetime` object?',
          explanationBn: '`datetime.fromisoformat(...)` কোনো কাস্টম ফরম্যাট স্ট্রিং ছাড়াই ISO 8601 তারিখ পার্স করে।',
          explanationEn: '`datetime.fromisoformat()` parses ISO 8601 timestamp strings without needing a manual format code.',
          options: [
            { textBn: '`datetime.fromisoformat()`', textEn: '`datetime.fromisoformat()`', isCorrect: true },
            { textBn: '`datetime.strftime()`', textEn: '`datetime.strftime()`', isCorrect: false },
            { textBn: '`datetime.timedelta()`', textEn: '`datetime.timedelta()`', isCorrect: false },
            { textBn: '`datetime.ZoneInfo()`', textEn: '`datetime.ZoneInfo()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`start = date(2026, 1, 10)`-এর সাথে `timedelta(days=5)` যোগ করে `due` বের করো এবং `due.isoformat()` প্রিন্ট করো।',
      briefEn:
        'Add `timedelta(days=5)` to `start = date(2026, 1, 10)` into `due`, then print `due.isoformat()`.',
      tasksBn: [
        '`from datetime import date, timedelta` ইমপোর্ট করো।',
        '`due = start + timedelta(days=5)` লিখে `print(due.isoformat())` দাও (`2026-01-15`)।',
      ],
      tasksEn: [
        'Import `date, timedelta` from `datetime`.',
        'Compute `due = start + timedelta(days=5)` and print `due.isoformat()`.',
      ],
      starterCode: `from datetime import date, timedelta
start = date(2026, 1, 10)
# TODO: add 5 days and print due.isoformat()`,
      solutionCode: `from datetime import date, timedelta

start = date(2026, 1, 10)
due = start + timedelta(days=5)
print(due.isoformat())`,
      hintBn: '`date` অবজেক্টের সাথে `timedelta(days=5)` সরাসরি `+` করা যায়।',
      hintEn: 'Add `timedelta(days=5)` directly to `start`.',
    },
  },

  'regex-re': {
    shortTitleBn: 'Regex (re Module)',
    shortTitleEn: 'Regex (re Module)',
    exercise: {
      promptBn:
        '`re.findall` দিয়ে টেক্সট থেকে সংখ্যা বের করা এবং `re.sub` দিয়ে অবাঞ্ছিত স্পেস পরিষ্কার করা অনুশীলন করো।',
      promptEn:
        'Practice extracting numeric tokens with `re.findall` and collapsing whitespace with `re.sub`.',
      pyExample: `import re

msg = "Items: 12, Price: 450"
nums = re.findall(r"\\d+", msg)
print(nums)  # ["12", "450"]`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Extract Digits with re.findall</button>
<pre id="out">Click to preview regex match list</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '["12", "450"]';
  }
</script>`,
      solutionCode: `import re

msg = "Items: 12, Price: 450"
nums = re.findall(r"\\d+", msg)
print(nums)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`re.sub(r"\\s+", " ", "a   b\\tc")` কল করলে আউটপুট কী হবে?',
          questionEn: 'What does `re.sub(r"\\s+", " ", "a   b\\tc")` return?',
          explanationBn: '`\\s+` যেকোনো এক বা একাধিক স্পেস/ট্যাবকে একটি মাত্র সিঙ্গেল স্পেস `" "` দিয়ে প্রতিস্থাপন করে—ফলে `"a b c"` পাওয়া যায়।',
          explanationEn: '`\\s+` matches runs of spaces or tabs and collapses each run into a single `" "`, returning `"a b c"`.',
          options: [
            { textBn: '`"a b c"`', textEn: '`"a b c"`', isCorrect: true },
            { textBn: '`"abc"`', textEn: '`"abc"`', isCorrect: false },
            { textBn: '`["a", "b", "c"]`', textEn: '`["a", "b", "c"]`', isCorrect: false },
            { textBn: '`"a   b c"`', textEn: '`"a   b c"`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`text = "Room 101 and Room 204"` স্ট্রিং থেকে `re.findall(r"\\d+", text)` দিয়ে সব কক্ষ নম্বর বের করে প্রিন্ট করো।',
      briefEn:
        'Use `re.findall(r"\\d+", text)` to extract all room numbers from `text = "Room 101 and Room 204"` and print the list.',
      tasksBn: [
        '`import re` করো।',
        '`print(re.findall(r"\\d+", text))` কল করো।',
      ],
      tasksEn: [
        'Import `re`.',
        'Print `re.findall(r"\\d+", text)`.',
      ],
      starterCode: `import re
text = "Room 101 and Room 204"
# TODO: find all numeric substrings and print`,
      solutionCode: `import re
text = "Room 101 and Room 204"
rooms = re.findall(r"\\d+", text)
print(rooms)`,
      hintBn: 'প্যাটার্নে র-স্ট্রিং `r"\\d+"` ব্যবহার করো।',
      hintEn: 'Pass raw pattern `r"\\d+"` to `re.findall()`.',
    },
  },

  'http-apis': {
    shortTitleBn: 'HTTP ও REST APIs',
    shortTitleEn: 'HTTP & REST APIs',
    exercise: {
      promptBn:
        '`urllib.request` বা `httpx` ব্যবহার করে JSON রেসপন্স পার্স ও নিরাপদ `timeout` সেট করা অনুশীলন করো।',
      promptEn:
        'Practice building an HTTP JSON request with an explicit `timeout` and handling status checks cleanly.',
      pyExample: `import urllib.request

req = urllib.request.Request(
    "https://api.example.com/health",
    headers={"Accept": "application/json"},
)
print(req.full_url, req.get_header("Accept"))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Inspect Request Headers</button>
<pre id="out">Click to preview Request object URL &amp; header</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'https://api.example.com/health application/json';
  }
</script>`,
      solutionCode: `import urllib.request

req = urllib.request.Request(
    "https://api.example.com/health",
    headers={"Accept": "application/json"},
)
print(req.full_url, req.get_header("Accept"))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাইরের কোনো প্যাকেজ (`httpx` বা `requests`) ইনস্টল না করে Python-এর বিল্ট-ইন কোন মডিউল দিয়ে HTTP রিকোয়েস্ট পাঠানো যায়?',
          questionEn: 'Which standard-library module lets you send HTTP requests without installing third-party packages?',
          explanationBn: '`urllib.request` Python স্ট্যান্ডার্ড লাইব্রেরির অংশ—কোনো অতিরিক্ত `pip install` ছাড়াই ব্যবহার করা যায়।',
          explanationEn: '`urllib.request` is built into Python\'s standard library with zero external dependencies.',
          options: [
            { textBn: '`urllib.request`', textEn: '`urllib.request`', isCorrect: true },
            { textBn: '`httpx`', textEn: '`httpx`', isCorrect: false },
            { textBn: '`fastapi.client`', textEn: '`fastapi.client`', isCorrect: false },
            { textBn: '`json.http`', textEn: '`json.http`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`urllib.parse.urlencode` ব্যবহার করে `params = {"q": "python 3", "page": 2}` থেকে কুয়েরি স্ট্রিং তৈরি করে প্রিন্ট করো।',
      briefEn:
        'Use `urllib.parse.urlencode` to encode `params = {"q": "python 3", "page": 2}` into a URL query string and print it.',
      tasksBn: [
        '`from urllib.parse import urlencode` ইমপোর্ট করো।',
        '`print(urlencode(params))` কল করো।',
      ],
      tasksEn: [
        'Import `urlencode` from `urllib.parse`.',
        'Print `urlencode(params)`.',
      ],
      starterCode: `from urllib.parse import urlencode
params = {"q": "python 3", "page": 2}
# TODO: encode params into a query string and print`,
      solutionCode: `from urllib.parse import urlencode

params = {"q": "python 3", "page": 2}
print(urlencode(params))`,
      hintBn: 'সরাসরি `urlencode(params)` কল করলেই নিরাপদ কুয়েরি স্ট্রিং তৈরি হয়।',
      hintEn: 'Call `urlencode(params)`.',
    },
  },

  'async-asyncio': {
    shortTitleBn: 'async / await ও asyncio',
    shortTitleEn: 'async / await & asyncio',
    exercise: {
      promptBn:
        '`async def`, `await` এবং `asyncio.gather()` ব্যবহার করে সমান্তরালে দুটি অ্যাসিঙ্ক টাস্ক চালানো অনুশীলন করো।',
      promptEn:
        'Practice defining `async def` coroutines and executing two of them concurrently with `asyncio.gather()`.',
      pyExample: `import asyncio

async def job(name: str) -> str:
    await asyncio.sleep(0.1)
    return f"Done:{name}"

async def main():
    out = await asyncio.gather(job("A"), job("B"))
    print(out)

asyncio.run(main())`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run asyncio.gather(job("A"), job("B"))</button>
<pre id="out">Click to preview concurrent gather result</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '["Done:A", "Done:B"]';
  }
</script>`,
      solutionCode: `import asyncio

async def job(name: str) -> str:
    await asyncio.sleep(0.1)
    return f"Done:{name}"

async def main():
    out = await asyncio.gather(job("A"), job("B"))
    print(out)

asyncio.run(main())`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'সাধারণ সিঙ্ক্রোনাস কোড থেকে টপ-লেভেল `async def main():` ফাংশন চালু করার স্ট্যান্ডার্ড উপায় কোনটি?',
          questionEn: 'What is the standard function for launching a top-level `async def main():` entrypoint from synchronous code?',
          explanationBn: 'Python 3.7+ থেকে `asyncio.run(main())` ইভেন্ট লুপ তৈরি করে `main()` চালায় এবং শেষে পরিচ্ছন্নভাবে লুপ বন্ধ করে।',
          explanationEn: '`asyncio.run(main())` creates the event loop, runs the coroutine to completion, and closes the loop.',
          options: [
            { textBn: '`asyncio.run(main())`', textEn: '`asyncio.run(main())`', isCorrect: true },
            { textBn: '`await main()` (টপ-লেভেল `.py` ফাইলে)', textEn: '`await main()` directly at module top level', isCorrect: false },
            { textBn: '`asyncio.start(main)`', textEn: '`asyncio.start(main)`', isCorrect: false },
            { textBn: '`main().execute()`', textEn: '`main().execute()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`async def double(x: int) -> int:` ফাংশন লেখো যা `x * 2` রিটার্ন করে, এরপর `main()`-এ `asyncio.gather(double(3), double(5))` চালিয়ে ফলাফল প্রিন্ট করো।',
      briefEn:
        'Write `async def double(x: int) -> int:` returning `x * 2`, await `asyncio.gather(double(3), double(5))` inside `main()`, and run it with `asyncio.run(main())`.',
      tasksBn: [
        '`async def double(x: int) -> int: return x * 2` লেখো।',
        '`res = await asyncio.gather(double(3), double(5))` প্রিন্ট করে `asyncio.run(main())` দাও।',
      ],
      tasksEn: [
        'Define `async def double(x: int) -> int:`.',
        'Await `asyncio.gather(double(3), double(5))` in `main()`, print it, and call `asyncio.run(main())`.',
      ],
      starterCode: `import asyncio
# TODO: define async double(x), gather(double(3), double(5)) in main(), and run`,
      solutionCode: `import asyncio

async def double(x: int) -> int:
    return x * 2

async def main() -> None:
    res = await asyncio.gather(double(3), double(5))
    print(res)

asyncio.run(main())`,
      hintBn: '`asyncio.gather(...)`-এর আগে অবশ্যই `await` বসাতে হবে।',
      hintEn: 'Place `await` before `asyncio.gather(double(3), double(5))`.',
    },
  },

  'testing-pytest': {
    shortTitleBn: 'Testing ও pytest',
    shortTitleEn: 'Testing & pytest',
    exercise: {
      promptBn:
        'সাধারণ `assert` এবং ফাংশনের এজ-কেস যাচাই করে ছোট ইউনিট টেস্ট লেখা অনুশীলন করো।',
      promptEn:
        'Practice writing clean `assert`-based unit tests covering normal and edge inputs.',
      pyExample: `def is_even(n: int) -> bool:
    return n % 2 == 0

def test_is_even():
    assert is_even(4) is True
    assert is_even(7) is False

test_is_even()
print("All assertions passed!")`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run test_is_even()</button>
<pre id="out">Click to run assertion checks</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'All assertions passed!';
  }
</script>`,
      solutionCode: `def is_even(n: int) -> bool:
    return n % 2 == 0

def test_is_even():
    assert is_even(4) is True
    assert is_even(7) is False

test_is_even()
print("All assertions passed!")`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফ্লোটিং-পয়েন্ট গণনার ফলাফল (`0.1 + 0.2`) নিরাপদে যাচাই করতে `pytest`-এ কোন হেল্পারটি ব্যবহার করা হয়?',
          questionEn: 'Which `pytest` helper handles floating-point tolerance cleanly when asserting `0.1 + 0.2`?',
          explanationBn: 'বাইনারি ফ্লোটিং-পয়েন্ট প্রিসিশনের কারণে `0.1 + 0.2 == 0.3` সরাসরি মিথ্যা হতে পারে—তাই `pytest.approx(0.3)` ব্যবহার হয়।',
          explanationEn: 'Because IEEE-754 floats can differ by tiny epsilons, `assert x == pytest.approx(0.3)` checks within safe tolerance.',
          options: [
            { textBn: '`pytest.approx(0.3)`', textEn: '`pytest.approx(0.3)`', isCorrect: true },
            { textBn: '`pytest.exact(0.3)`', textEn: '`pytest.exact(0.3)`', isCorrect: false },
            { textBn: '`pytest.raises(0.3)`', textEn: '`pytest.raises(0.3)`', isCorrect: false },
            { textBn: '`pytest.fixture(0.3)`', textEn: '`pytest.fixture(0.3)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`clamp(x: int, lo: int, hi: int) -> int` ফাংশন এবং তার জন্য দুটি `assert` টেস্ট (`clamp(15, 0, 10) == 10`, `clamp(-3, 0, 10) == 0`) লিখে `"OK"` প্রিন্ট করো।',
      briefEn:
        'Define `clamp(x: int, lo: int, hi: int) -> int`, verify it with `assert` calls for `(15, 0, 10) == 10` and `(-3, 0, 10) == 0`, then print `"OK"`.',
      tasksBn: [
        '`max(lo, min(x, hi))` দিয়ে `clamp` ইমপ্লিমেন্ট করো।',
        'দুটি `assert` লিখে শেষে `print("OK")` দাও।',
      ],
      tasksEn: [
        'Return `max(lo, min(x, hi))` from `clamp`.',
        'Run both `assert` statements and print `"OK"`.',
      ],
      starterCode: `def clamp(x: int, lo: int, hi: int) -> int:
    return max(lo, min(x, hi))

# TODO: write two assert checks and print "OK"`,
      solutionCode: `def clamp(x: int, lo: int, hi: int) -> int:
    return max(lo, min(x, hi))

assert clamp(15, 0, 10) == 10
assert clamp(-3, 0, 10) == 0
print("OK")`,
      hintBn: '`assert clamp(15, 0, 10) == 10` এভাবে দুটি শর্ত লিখে তারপর `print("OK")` করো।',
      hintEn: 'Write `assert clamp(15, 0, 10) == 10` and `assert clamp(-3, 0, 10) == 0`, followed by `print("OK")`.',
    },
  },

  'sqlite-python': {
    shortTitleBn: 'sqlite3 ও Queries',
    shortTitleEn: 'sqlite3 & Queries',
    exercise: {
      promptBn:
        'ইন-মেমরি `:memory:` SQLite ডেটাবেজে টেবিল তৈরি ও `?` প্লেসহোল্ডার দিয়ে নিরাপদ ডেটা ইনসার্ট অনুশীলন করো।',
      promptEn:
        'Practice creating a table in an in-memory `:memory:` SQLite database and inserting rows safely with `?` placeholders.',
      pyExample: `import sqlite3

with sqlite3.connect(":memory:") as conn:
    conn.execute("CREATE TABLE users (name TEXT)")
    conn.execute("INSERT INTO users (name) VALUES (?)", ("Nadia",))
    print(conn.execute("SELECT name FROM users").fetchall())`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run In-Memory sqlite3 Query</button>
<pre id="out">Click to preview fetched SQLite rows</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '[("Nadia",)]';
  }
</script>`,
      solutionCode: `import sqlite3

with sqlite3.connect(":memory:") as conn:
    conn.execute("CREATE TABLE users (name TEXT)")
    conn.execute("INSERT INTO users (name) VALUES (?)", ("Nadia",))
    print(conn.execute("SELECT name FROM users").fetchall())`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাইরের কোনো টেম্প ফাইল তৈরি না করে টেস্টিংয়ের জন্য অস্থায়ী RAM-ভিত্তিক SQLite ডেটাবেজ খুলতে `sqlite3.connect(...)`-এ কী পাস করা হয়?',
          questionEn: 'What special argument to `sqlite3.connect(...)` opens a temporary RAM-only database for fast tests?',
          explanationBn: '`sqlite3.connect(":memory:")` দিলে কোনো ডিস্ক ফাইল ছাড়াই দ্রুত RAM-এ ডেটাবেজ তৈরি হয়।',
          explanationEn: 'Passing `":memory:"` creates an isolated in-memory SQLite database with zero disk files.',
          options: [
            { textBn: '`":memory:"`', textEn: '`":memory:"`', isCorrect: true },
            { textBn: '`"temp.null"`', textEn: '`"temp.null"`', isCorrect: false },
            { textBn: '`":ram:"`', textEn: '`":ram:"`', isCorrect: false },
            { textBn: '`None`', textEn: '`None`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'ইন-মেমরি `sqlite3.connect(":memory:")` কানেকশনে `notes(title TEXT)` টেবিল বানিয়ে `?` প্লেসহোল্ডার দিয়ে `"Learn SQL"` ইনসার্ট করো এবং সব সারি প্রিন্ট করো।',
      briefEn:
        'Using `sqlite3.connect(":memory:")`, create `notes (title TEXT)`, insert `"Learn SQL"` via `?` placeholder, and print `fetchall()`.',
      tasksBn: [
        '`sqlite3.connect(":memory:")` ব্যবহার করো।',
        'প্যারামিটার টাপলে অবশ্যই কমা (`("Learn SQL",)`) দাও।',
      ],
      tasksEn: [
        'Connect to `":memory:"`.',
        'Insert `("Learn SQL",)` with a `?` placeholder and print `.fetchall()`.',
      ],
      starterCode: `import sqlite3
# TODO: create table notes(title TEXT), insert "Learn SQL" safely, and print fetchall()`,
      solutionCode: `import sqlite3

with sqlite3.connect(":memory:") as conn:
    conn.execute("CREATE TABLE notes (title TEXT)")
    conn.execute("INSERT INTO notes (title) VALUES (?)", ("Learn SQL",))
    print(conn.execute("SELECT title FROM notes").fetchall())`,
      hintBn: 'একটি মাত্র প্যারামিটার হলে টাপল লিখতে ভুলো না: `("Learn SQL",)`।',
      hintEn: 'Include the trailing comma on single-element tuple `("Learn SQL",)`.',
    },
  },

  'fastapi-intro': {
    shortTitleBn: 'FastAPI ও Pydantic',
    shortTitleEn: 'FastAPI & Pydantic',
    exercise: {
      promptBn:
        'FastAPI রুট ডেকোরেটর ও Pydantic `BaseModel` দিয়ে টাইপ-সেফ API এন্ডপয়েন্ট ডিজাইন অনুশীলন করো।',
      promptEn:
        'Practice defining Pydantic schemas and FastAPI route handlers with HTTP status codes.',
      pyExample: `from dataclasses import dataclass

@dataclass
class PingOut:
    ok: bool
    service: str

print(PingOut(ok=True, service="api"))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Test GET /ping Response</button>
<pre id="out">Click to preview API JSON payload</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '200 OK → {"ok": true, "service": "api"}';
  }
</script>`,
      solutionCode: `from dataclasses import dataclass

@dataclass
class PingOut:
    ok: bool
    service: str

print(PingOut(ok=True, service="api"))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'FastAPI রুটের ভেতর ইনপুট ভ্যালিডেশন ছাড়াও ব্যবসা-ভিত্তিক কোনো ত্রুটি (যেমন `404 Not Found`) ক্লায়েন্টকে জানাতে কোন এক্সসেপশন ছুড়ে দেওয়া হয়?',
          questionEn: 'Inside a FastAPI endpoint, which exception should you raise to return a specific HTTP error status like `404`?',
          explanationBn: 'FastAPI-এর `raise HTTPException(status_code=404, detail="Not found")` সরাসরি সঠিক স্ট্যাটাস কোড ও JSON রেসপন্স পাঠায়।',
          explanationEn: 'Raising `HTTPException(status_code=404, detail="...")` immediately produces the HTTP error response.',
          options: [
            { textBn: '`HTTPException(status_code=404, detail="...")`', textEn: '`HTTPException(status_code=404, detail="...")`', isCorrect: true },
            { textBn: '`ValueError(404)`', textEn: '`ValueError(404)`', isCorrect: false },
            { textBn: '`StopIteration(404)`', textEn: '`StopIteration(404)`', isCorrect: false },
            { textBn: '`KeyError(404)`', textEn: '`KeyError(404)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `@app.get("/items/{item_id}")` হ্যান্ডলারের মতো কাজ করা `get_item(item_id: int) -> dict[str, int]` ফাংশন লিখে `get_item(7)` প্রিন্ট করো।',
      briefEn:
        'Write a typed handler function `get_item(item_id: int) -> dict[str, int]` returning `{"item_id": item_id}`, then print `get_item(7)`.',
      tasksBn: [
        '`def get_item(item_id: int) -> dict[str, int]:` লেখো।',
        '`{"item_id": item_id}` রিটার্ন করে `print(get_item(7))` কল করো।',
      ],
      tasksEn: [
        'Define `def get_item(item_id: int) -> dict[str, int]:`.',
        'Return `{"item_id": item_id}` and print `get_item(7)`.',
      ],
      starterCode: `# TODO: define typed handler get_item(item_id: int) -> dict[str, int] and print get_item(7)`,
      solutionCode: `def get_item(item_id: int) -> dict[str, int]:
    return {"item_id": item_id}

print(get_item(7))`,
      hintBn: 'ফাংশনে `item_id: int` টাইপ হিন্ট ও `-> dict[str, int]` রিটার্ন টাইপ যুক্ত করো।',
      hintEn: 'Annotate both `item_id: int` and return type `-> dict[str, int]`.',
    },
  },

  'cli-env-secrets': {
    shortTitleBn: 'CLI (argparse) ও Env',
    shortTitleEn: 'CLI (argparse) & Env',
    exercise: {
      promptBn:
        '`argparse.ArgumentParser` এবং `os.getenv(..., default)` ব্যবহার করে ক্লিন CLI অপশন ও এনভায়রনমেন্ট কনফিগ পড়া অনুশীলন করো।',
      promptEn:
        'Practice parsing CLI arguments with `argparse` and loading fallback defaults from `os.getenv()`.',
      pyExample: `import os

port = int(os.getenv("PORT", "8000"))
print("Configured port:", port)`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Read PORT with Fallback</button>
<pre id="out">Click to read PORT env var safely</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Configured port: 8000';
  }
</script>`,
      solutionCode: `import os

port = int(os.getenv("PORT", "8000"))
print("Configured port:", port)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো `.env` ফাইলে ডেটাবেজ পাসওয়ার্ড বা API Key রাখলে Git রিপোজিটরিতে কী করা উচিত?',
          questionEn: 'When your project uses a `.env` file for secrets, what should you commit to Git?',
          explanationBn: 'আসল `.env` অবশ্যই `.gitignore`-এ রাখতে হবে এবং শুধু ফাঁকা মানের টেমপ্লেট `.env.example` কমিট করতে হবে।',
          explanationEn: 'Ignore `.env` in `.gitignore` and commit only a secret-free `.env.example` template.',
          options: [
            { textBn: '`.env` ফাইল `.gitignore`-এ রেখে শুধু `.env.example` কমিট করা', textEn: 'Keep `.env` in `.gitignore` and commit only `.env.example`', isCorrect: true },
            { textBn: 'সব ডেভেলপারের সুবিধার জন্য `.env` সরাসরি `main` ব্রাঞ্চে পুশ করা', textEn: 'Commit `.env` directly to `main` for convenience', isCorrect: false },
            { textBn: 'সিক্রেটগুলো `main.py`-এর কমেন্টে লিখে রাখা', textEn: 'Paste secrets inside Python comments', isCorrect: false },
            { textBn: 'সব `.gitignore` ফাইল মুছে ফেলা', textEn: 'Delete `.gitignore`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`os.getenv("APP_ENV", "development")` পড়ে `env_name` ভেরিয়েবলে রাখো এবং `f"Env: {env_name}"` প্রিন্ট করো।',
      briefEn:
        'Read `APP_ENV` from the environment with default `"development"` via `os.getenv`, then print `f"Env: {env_name}"`.',
      tasksBn: [
        '`import os` করো।',
        '`env_name = os.getenv("APP_ENV", "development")` লিখে প্রিন্ট করো।',
      ],
      tasksEn: [
        'Import `os`.',
        'Assign `env_name = os.getenv("APP_ENV", "development")` and print `f"Env: {env_name}"`.',
      ],
      starterCode: `import os
# TODO: read APP_ENV with default "development" and print formatted line`,
      solutionCode: `import os

env_name = os.getenv("APP_ENV", "development")
print(f"Env: {env_name}")`,
      hintBn: '`os.getenv("APP_ENV", "development")` দ্বিতীয় আর্গুমেন্ট হিসেবে ডিফল্ট নেয়।',
      hintEn: 'Pass `"development"` as the second argument to `os.getenv()`.',
    },
  },

  'best-practices-lint': {
    shortTitleBn: 'PEP 8, ruff ও mypy',
    shortTitleEn: 'PEP 8, ruff & mypy',
    exercise: {
      promptBn:
        'PEP 8 আইডিওম (`is None`, direct iteration, truthiness) ব্যবহার করে অপ্রয়োজনীয় জটিল কোড রিফ্যাক্টর করা অনুশীলন করো।',
      promptEn:
        'Practice refactoring verbose, non-Pythonic checks into clean PEP 8 idioms (`is None`, direct truthiness).',
      pyExample: `def first_or_default(items: list[str], default: str = "empty") -> str:
    return items[0] if items else default

print(first_or_default([]), first_or_default(["py"]))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Test Pythonic Guard</button>
<pre id="out">Click to preview refactored helper</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'empty py';
  }
</script>`,
      solutionCode: `def first_or_default(items: list[str], default: str = "empty") -> str:
    return items[0] if items else default

print(first_or_default([]), first_or_default(["py"]))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন আধুনিক টুলটি প্রজেক্টে একই সাথে ফাস্ট লিন্টার এবং কোড ফরম্যাটার (`ruff check` + `ruff format`) হিসেবে কাজ করে?',
          questionEn: 'Which single modern Python tool serves as both an ultra-fast linter and formatter?',
          explanationBn: 'Rust-এ তৈরি `ruff` অত্যন্ত দ্রুতগতির লিন্টিং (`ruff check`) ও ফরম্যাটিং (`ruff format`) একসাথে করে।',
          explanationEn: '`ruff` provides both fast linting (`ruff check`) and PEP 8 formatting (`ruff format`).',
          options: [
            { textBn: '`ruff`', textEn: '`ruff`', isCorrect: true },
            { textBn: '`sqlite3`', textEn: '`sqlite3`', isCorrect: false },
            { textBn: '`argparse`', textEn: '`argparse`', isCorrect: false },
            { textBn: '`pip freeze`', textEn: '`pip freeze`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`if user != None: if len(tags) > 0: ...` কোডটিকে PEP 8 অনুযায়ী `is not None` ও `if tags:` ব্যবহার করে রিফ্যাক্টর করে `"clean"` প্রিন্ট করো।',
      briefEn:
        'Refactor `user != None` and `len(tags) > 0` into Pythonic `is not None` and truthiness checks inside `can_publish(user, tags)` and print `can_publish("Ali", ["py"])`.',
      tasksBn: [
        '`user is not None and bool(tags)` অথবা `if user is not None and tags:` ব্যবহার করো।',
        '`print(can_publish("Ali", ["py"]))` (`True`) প্রিন্ট করো।',
      ],
      tasksEn: [
        'Use `user is not None and bool(tags)` (PEP 8 style).',
        'Print `can_publish("Ali", ["py"])`.',
      ],
      starterCode: `def can_publish(user: str | None, tags: list[str]) -> bool:
    # TODO: check user is not None and tags non-empty Pythonically
    return False

print(can_publish("Ali", ["py"]))`,
      solutionCode: `def can_publish(user: str | None, tags: list[str]) -> bool:
    return user is not None and bool(tags)

print(can_publish("Ali", ["py"]))`,
      hintBn: '`None` তুলনায় সব সময় `is not None` এবং খালি লিস্ট চেক করতে সরাসরি `bool(tags)` দাও।',
      hintEn: 'Return `user is not None and bool(tags)`.',
    },
  },
}



