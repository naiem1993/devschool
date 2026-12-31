import type { PyPracticeDef } from './types'

export const PYTHON_PRACTICE_B1_04: Record<string, PyPracticeDef> = {
  'introduction': {
    shortTitleBn: 'পরিচিতি ও রান করা',
    shortTitleEn: 'Intro & Running',
    exercise: {
      promptBn:
        'একটি সরল `.py` স্ক্রিপ্টে দুটি `print()` কল সাজিয়ে নাম ও লক্ষ্য প্রিন্ট করার অনুশীলন করো।',
      promptEn:
        'Practice printing a friendly startup greeting and language goal in a `.py` script.',
      pyExample: `print("Starting Python 3!")
print("Goal: Build backend APIs & scripts")`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run hello.py</button>
<pre id="out">Click to run script output</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Starting Python 3!\\nGoal: Build backend APIs & scripts';
  }
</script>`,
      solutionCode: `print("Starting Python 3!")
print("Goal: Build backend APIs & scripts")`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'আপনার কম্পিউটারে থাকা `main.py` ফাইলটি টার্মিনাল থেকে চালানোর সঠিক কমান্ড কোনটি?',
          questionEn: 'Which terminal command executes `main.py` with Python 3?',
          explanationBn: 'টার্মিনালে `python3 main.py` (বা Windows-এ `python main.py`) লিখলে ফাইলটি ইন্টারপ্রেট হয়ে রান হয়।',
          explanationEn: 'Running `python3 main.py` invokes the Python 3 interpreter on `main.py`.',
          options: [
            { textBn: '`python3 main.py`', textEn: '`python3 main.py`', isCorrect: true },
            { textBn: '`compile main.py`', textEn: '`compile main.py`', isCorrect: false },
            { textBn: '`node main.py`', textEn: '`node main.py`', isCorrect: false },
            { textBn: '`open main.py`', textEn: '`open main.py`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'তিন লাইনের একটি Python স্ক্রিপ্ট লেখো যা প্রথমে তোমার নাম, তারপর শহরের নাম এবং শেষে `"Learning Python 3"` প্রিন্ট করবে।',
      briefEn:
        'Write a 3-line Python script printing your name, city, and `"Learning Python 3"`.',
      tasksBn: [
        'তিনটি আলাদা `print(...)` স্টেটমেন্ট ব্যবহার করো।',
      ],
      tasksEn: [
        'Use three separate `print(...)` calls.',
      ],
      starterCode: `# TODO: print name, city, and learning goal`,
      solutionCode: `print("Tariq")
print("Dhaka")
print("Learning Python 3")`,
      hintBn: 'প্রতিটি টেক্সট ডাবল বা সিঙ্গেল কোটেশনের (`"..."`) ভেতর রাখো।',
      hintEn: 'Wrap each string in `"..."` inside `print(...)`.',
    },
  },

  'syntax-indentation': {
    shortTitleBn: 'Syntax ও Indentation',
    shortTitleEn: 'Syntax & Indentation',
    exercise: {
      promptBn:
        'সঠিক ৪টি স্পেস ইনডেন্টেশন ও কমেন্টসহ একটি `if / else` ব্লক লেখার অনুশীলন করো।',
      promptEn:
        'Practice formatting an `if / else` block cleanly with 4-space indentation and a `#` comment.',
      pyExample: `# Check minimum attendance
attendance = 90
if attendance >= 75:
    print("Eligible for exam")
else:
    print("Attendance too low")`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run Indented Block</button>
<pre id="out">Click to evaluate attendance = 90</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Eligible for exam';
  }
</script>`,
      solutionCode: `# Check minimum attendance
attendance = 90
if attendance >= 75:
    print("Eligible for exam")
else:
    print("Attendance too low")`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফাংশনের প্রথম লাইনে ট্রিপল কোট (`"""..."""`) দিয়ে লেখা বিবরণটিকে Python-এ কী বলা হয়?',
          questionEn: 'What is a triple-quoted string placed as the first statement inside a function or module called?',
          explanationBn: 'ফাংশন বা মডিউলের ভেতর প্রথম লাইনের ডকুমেন্টেশন স্ট্রিংকে **Docstring** বলে।',
          explanationEn: 'A triple-quoted documentation literal at the top of a function/module is a **docstring**.',
          options: [
            { textBn: 'Docstring', textEn: 'Docstring', isCorrect: true },
            { textBn: 'Decorator', textEn: 'Decorator', isCorrect: false },
            { textBn: 'Breakpoint', textEn: 'Breakpoint', isCorrect: false },
            { textBn: 'Tuple', textEn: 'Tuple', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'নিচের ভাঙা ইনডেন্টেশনওয়ালা কোডটি ঠিক করো যেন `age >= 18` হলে দুটি লাইনই প্রিন্ট হয় এবং উপরে একটি `#` কমেন্ট থাকে।',
      briefEn:
        'Fix the indentation of both `print` calls inside `if age >= 18:` and add a descriptive `#` comment above.',
      tasksBn: [
        '`if age >= 18:` ব্লকের ভেতর উভয় `print(...)` লাইন ৪ স্পেস ইনডেন্ট করো।',
        'উপরে একটি `#` কমেন্ট যোগ করো।',
      ],
      tasksEn: [
        'Indent both `print(...)` lines cleanly by 4 spaces inside `if age >= 18:`.',
        'Add a `#` comment explaining the check.',
      ],
      starterCode: `age = 20
if age >= 18:
print("Adult")
  print("Can register")`,
      solutionCode: `# Verify registration age
age = 20
if age >= 18:
    print("Adult")
    print("Can register")`,
      hintBn: 'একই ব্লকের সব লাইন হুবহু সমান স্পেস (৪ স্পেস) সরে থাকতে হবে।',
      hintEn: 'Every line inside the same `if` block must share the exact same 4-space indent.',
    },
  },

  'variables-types': {
    shortTitleBn: 'Variables ও Types',
    shortTitleEn: 'Variables & Types',
    exercise: {
      promptBn:
        '`snake_case` ভ্যারিয়েবল তৈরি এবং অস্থায়ী তৃতীয় ভ্যারিয়েবল ছাড়াই দুটি মান সোয়াপ করা পরীক্ষা করো।',
      promptEn:
        'Declare `snake_case` variables of four core types and swap two values cleanly in one line.',
      pyExample: `course_title = "Python"
lessons_count = 40
rating = 4.9
is_live = True

a, b = 5, 12
a, b = b, a
print(a, b, type(is_live))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run Swap &amp; type()</button>
<pre id="out">Click to inspect swapped values</pre>
<script>
  function run() {
    document.getElementById('out').textContent = "12 5 <class 'bool'>";
  }
</script>`,
      solutionCode: `course_title = "Python"
lessons_count = 40
rating = 4.9
is_live = True

a, b = 5, 12
a, b = b, a
print(a, b, type(is_live))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Python-এ কোন ভ্যারিয়েবলের নামটি **অবৈধ** (সিনট্যাক্স এরর দেবে)?',
          questionEn: 'Which variable name is **invalid** and causes a SyntaxError in Python?',
          explanationBn: 'Python ভ্যারিয়েবলের নাম কখনোই সংখ্যা দিয়ে শুরু হতে পারে না (`2nd_user`), আর হাইফেনও ব্যবহার করা যায় না।',
          explanationEn: 'Python identifiers cannot start with a digit (like `2nd_user`).',
          options: [
            { textBn: '`2nd_user`', textEn: '`2nd_user`', isCorrect: true },
            { textBn: '`user_2`', textEn: '`user_2`', isCorrect: false },
            { textBn: '`_internal_id`', textEn: '`_internal_id`', isCorrect: false },
            { textBn: '`MAX_LIMIT`', textEn: '`MAX_LIMIT`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`product_name`, `unit_price` (float), ও `in_stock` (bool) ভ্যারিয়েবল ডিক্লেয়ার করে তাদের টাইপ `print()` করো।',
      briefEn:
        'Create `product_name`, `unit_price`, and `in_stock` variables and print the type of each.',
      tasksBn: [
        '`snake_case`-এ তিনটি ভ্যারিয়েবল বানাও (`str`, `float`, `bool`)।',
        '`type(...)` কল করে প্রিন্ট করো।',
      ],
      tasksEn: [
        'Assign a `str`, `float`, and `bool` to the three `snake_case` variables.',
        'Print their types using `type(...)`.',
      ],
      starterCode: `# TODO: define product_name, unit_price, in_stock`,
      solutionCode: `product_name = "Keyboard"
unit_price = 2499.50
in_stock = True

print(type(product_name))
print(type(unit_price))
print(type(in_stock))`,
      hintBn: 'বুলিয়ান লেখার সময় `True` বড় হাতের `T` দিয়ে লিখতে ভুলো না।',
      hintEn: 'Capitalize `True` when assigning `in_stock`.',
    },
  },

  'numbers-math': {
    shortTitleBn: 'Numbers ও Math',
    shortTitleEn: 'Numbers & Math',
    exercise: {
      promptBn:
        '`//` দিয়ে পুরো বাক্সের সংখ্যা এবং `%` দিয়ে অবশিষ্ট আইটেম বের করার বাস্তব উদাহরণ দেখো।',
      promptEn:
        'Compute full boxes (`//`) and leftover items (`%`) when packing 29 items in boxes of 6.',
      pyExample: `total_items = 29
box_size = 6

full_boxes = total_items // box_size
leftover = total_items % box_size
print(f"Boxes: {full_boxes}, Leftover: {leftover}")`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Pack 29 Items (6/box)</button>
<pre id="out">Click to compute // and %</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '29 // 6 = 4 boxes\\n29 % 6  = 5 leftover items';
  }
</script>`,
      solutionCode: `total_items = 29
box_size = 6

full_boxes = total_items // box_size
leftover = total_items % box_size
print(f"Boxes: {full_boxes}, Leftover: {leftover}")`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`price = 199.987` সংখ্যাটিকে দশমিকের পর ২ ঘর পর্যন্ত রাউন্ড করতে কোন কলটি সঠিক?',
          questionEn: 'Which call rounds `price = 199.987` to 2 decimal places in Python?',
          explanationBn: 'বিল্ট-ইন `round(number, ndigits)` ফাংশনে দ্বিতীয় আর্গুমেন্ট `2` দিলে দশমিকের পর ২ ঘর পর্যন্ত রাউন্ড হয়।',
          explanationEn: '`round(price, 2)` rounds `199.987` cleanly to `199.99`.',
          options: [
            { textBn: '`round(price, 2)`', textEn: '`round(price, 2)`', isCorrect: true },
            { textBn: '`math.cut(price, 2)`', textEn: '`math.cut(price, 2)`', isCorrect: false },
            { textBn: '`price // 2`', textEn: '`price // 2`', isCorrect: false },
            { textBn: '`int(price, 2)`', textEn: '`int(price, 2)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`minutes = 135` মোট মিনিটকে `hours` (`// 60`) ও `remaining_mins` (`% 60`)-এ রূপান্তর করে প্রিন্ট করো।',
      briefEn:
        'Convert `minutes = 135` into `hours` (`// 60`) and `remaining_mins` (`% 60`), then print both.',
      tasksBn: [
        '`hours = minutes // 60` এবং `remaining_mins = minutes % 60` হিসাব করো।',
        'ফলাফল প্রিন্ট করো (`2 hours 15 mins`)।',
      ],
      tasksEn: [
        'Compute `hours = minutes // 60` and `remaining_mins = minutes % 60`.',
        'Print the formatted duration (`2 hours 15 mins`).',
      ],
      starterCode: `minutes = 135
# TODO: calculate hours and remaining_mins`,
      solutionCode: `minutes = 135
hours = minutes // 60
remaining_mins = minutes % 60
print(f"{hours} hours {remaining_mins} mins")`,
      hintBn: 'পূর্ণ ঘণ্টা পেতে `// 60` এবং বাড়তি মিনিট পেতে `% 60` ব্যবহার করো।',
      hintEn: 'Use `// 60` for full hours and `% 60` for the remaining minutes.',
    },
  },

  'strings-slicing': {
    shortTitleBn: 'Strings ও Slicing',
    shortTitleEn: 'Strings & Slicing',
    exercise: {
      promptBn:
        'একটি কোড-স্ট্রিং থেকে প্রথম ৩ অক্ষর, শেষ ৪ অক্ষর এবং সম্পূর্ণ উল্টানো রূপ (`[::-1]`) স্লাইসিং করে দেখাও।',
      promptEn:
        'Slice the first 3 chars, last 4 chars, and reversed version (`[::-1]`) of a string.',
      pyExample: `code = "PYTHON-2026"
print(code[:6])     # PYTHON
print(code[-4:])    # 2026
print(code[::-1])   # 6202-NOHTYP`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run String Slices</button>
<pre id="out">Click to slice "PYTHON-2026"</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'code[:6]  → PYTHON\\ncode[-4:] → 2026\\ncode[::-1] → 6202-NOHTYP';
  }
</script>`,
      solutionCode: `code = "PYTHON-2026"
print(code[:6])
print(code[-4:])
print(code[::-1])`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`s = "abcdef"` হলে `s[::2]` স্লাইসের ফলাফল কী হবে?',
          questionEn: 'For `s = "abcdef"`, what does `s[::2]` produce?',
          explanationBn: 'স্টেপ `2` হওয়ায় প্রতি ২য় অক্ষর (`0, 2, 4` ইনডেক্স) নিয়ে `"ace"` তৈরি হয়।',
          explanationEn: 'A step of `2` picks every second character (`a`, `c`, `e`), returning `"ace"`.',
          options: [
            { textBn: '`"ace"`', textEn: '`"ace"`', isCorrect: true },
            { textBn: '`"bdf"`', textEn: '`"bdf"`', isCorrect: false },
            { textBn: '`"ab"`', textEn: '`"ab"`', isCorrect: false },
            { textBn: '`"fedcba"`', textEn: '`"fedcba"`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`slug = "devschool-python"` স্ট্রিং থেকে স্লাইসিং ব্যবহার করে প্রথম অংশ `"devschool"` এবং শেষ অংশ `"python"` আলাদা করে প্রিন্ট করো।',
      briefEn:
        'Use Python slicing on `slug = "devschool-python"` to extract and print `"devschool"` and `"python"`.',
      tasksBn: [
        '`slug[:9]` দিয়ে `"devschool"` বের করো।',
        '`slug[10:]` বা `slug[-6:]` দিয়ে `"python"` বের করো।',
      ],
      tasksEn: [
        'Slice the first 9 characters (`slug[:9]`).',
        'Slice the suffix using `slug[-6:]` or `slug[10:]`.',
      ],
      starterCode: `slug = "devschool-python"
# TODO: print "devschool" and "python" with slicing`,
      solutionCode: `slug = "devschool-python"
print(slug[:9])
print(slug[-6:])`,
      hintBn: '`-` চিহ্নটির অবস্থান ইনডেক্স `9`-এ, তাই `[:9]` ও `[10:]` নিখুঁত কাজ করবে।',
      hintEn: 'Index `9` is the hyphen, so `slug[:9]` and `slug[-6:]` split cleanly.',
    },
  },

  'string-methods-fstrings': {
    shortTitleBn: 'String Methods ও f-strings',
    shortTitleEn: 'Methods & f-strings',
    exercise: {
      promptBn:
        'অগোছালো নাম ও দামের মান পরিষ্কার করে (`strip()`, `title()`) একটি `f-string` রসিদ লাইন প্রিন্ট করো।',
      promptEn:
        'Clean messy whitespace with `.strip()` and `.title()`, then format a receipt line using an `f-string`.',
      pyExample: `raw_name = "  tariq hasan  "
item_price = 799.5

clean_name = raw_name.strip().title()
print(f"Customer: {clean_name} | Total: {item_price:.2f}")`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Format Receipt Line</button>
<pre id="out">Click to clean &amp; format text</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Customer: Tariq Hasan | Total: 799.50';
  }
</script>`,
      solutionCode: `raw_name = "  tariq hasan  "
item_price = 799.5

clean_name = raw_name.strip().title()
print(f"Customer: {clean_name} | Total: {item_price:.2f}")`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`words = ["Learn", "Python", "Fast"]` লিস্টের শব্দগুলোকে `" "` দিয়ে জোড়া লাগিয়ে `"Learn Python Fast"` বানাতে কোনটি সঠিক?',
          questionEn: 'Which expression joins `words = ["Learn", "Python", "Fast"]` into `"Learn Python Fast"`?',
          explanationBn: 'Python-এ `.join()` মেথড সেপারেটর স্ট্রিংয়ের ওপর কল করে লিস্টটিকে আর্গুমেন্ট হিসেবে দিতে হয় (`" ".join(words)`)।',
          explanationEn: 'In Python, call `.join(iterable)` on the separator string: `" ".join(words)`.',
          options: [
            { textBn: '`" ".join(words)`', textEn: '`" ".join(words)`', isCorrect: true },
            { textBn: '`words.join(" ")`', textEn: '`words.join(" ")`', isCorrect: false },
            { textBn: '`words.split(" ")`', textEn: '`words.split(" ")`', isCorrect: false },
            { textBn: '`join(words, " ")`', textEn: '`join(words, " ")`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`csv_row = "  Rafi , Dhaka , 95.5 "` থেকে স্পেস সরাও, কমা দিয়ে ভাগ করো এবং `f-string` ব্যবহার করে `"Rafi (Dhaka): 95.50"` প্রিন্ট করো।',
      briefEn:
        'Split `csv_row = "  Rafi , Dhaka , 95.5 "` on commas, strip whitespace from each part, and print `"Rafi (Dhaka): 95.50"`.',
      tasksBn: [
        '`parts = csv_row.split(",")` করে প্রতিটি অংশে `.strip()` চালাও।',
        'শেষে `f"{name} ({city}): {float(score):.2f}"` প্রিন্ট করো।',
      ],
      tasksEn: [
        'Split `csv_row` by `","` and strip surrounding spaces.',
        'Format `"Rafi (Dhaka): 95.50"` using an `f-string`.',
      ],
      starterCode: `csv_row = "  Rafi , Dhaka , 95.5 "
# TODO: parse and format as "Rafi (Dhaka): 95.50"`,
      solutionCode: `csv_row = "  Rafi , Dhaka , 95.5 "
parts = csv_row.split(",")
name = parts[0].strip()
city = parts[1].strip()
score = float(parts[2].strip())
print(f"{name} ({city}): {score:.2f}")`,
      hintBn: 'আগে `split(",")` করে লিস্টে নাও, এরপর প্রতিটিতে `.strip()` দাও।',
      hintEn: 'Call `.split(",")`, `.strip()` each field, and cast score with `float(...)`.',
    },
  },

  'booleans-operators': {
    shortTitleBn: 'Booleans ও Operators',
    shortTitleEn: 'Booleans & Operators',
    exercise: {
      promptBn:
        'চেইন্ড কম্প্যারিসন (`18 <= age <= 60`) এবং `and` / `in` ব্যবহার করে প্রবেশাধিকার যাচাই করো।',
      promptEn:
        'Combine a chained age check (`18 <= age <= 60`) with membership (`in`) to verify access.',
      pyExample: `age = 24
role = "member"
allowed_roles = ["member", "admin"]

has_access = (18 <= age <= 60) and (role in allowed_roles)
print(has_access)`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Evaluate Access Rule</button>
<pre id="out">Click to test age=24, role="member"</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '(18 <= 24 <= 60) and ("member" in allowed) → True';
  }
</script>`,
      solutionCode: `age = 24
role = "member"
allowed_roles = ["member", "admin"]

has_access = (18 <= age <= 60) and (role in allowed_roles)
print(has_access)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো লজিক্যাল এক্সপ্রেশনের ফলাফলকে উল্টে দিতে (যেমন `True` কে `False` বানাতে) কোন কীওয়ার্ড ব্যবহৃত হয়?',
          questionEn: 'Which Python keyword negates a boolean expression (turning `True` into `False`)?',
          explanationBn: 'Python-এ `not` কীওয়ার্ডটি বুলিয়ান মান উল্টে দেয় (`not True` -> `False`)।',
          explanationEn: 'The `not` operator inverts boolean values in Python (`not True` evaluates to `False`).',
          options: [
            { textBn: '`not`', textEn: '`not`', isCorrect: true },
            { textBn: '`!`', textEn: '`!`', isCorrect: false },
            { textBn: '`invert`', textEn: '`invert`', isCorrect: false },
            { textBn: '`<>`', textEn: '`<>`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`score = 72` এবং `submitted = True` দেওয়া আছে। চেইন্ড কম্প্যারিসন ও `and` ব্যবহার করে `is_valid` নির্ণয় করো (`50 <= score <= 100` এবং `submitted` সত্য)।',
      briefEn:
        'Given `score = 72` and `submitted = True`, compute `is_valid` using a chained comparison (`50 <= score <= 100`) and `and`.',
      tasksBn: [
        '`50 <= score <= 100 and submitted` এক্সপ্রেশন লেখো।',
        'ফলাফল `print(is_valid)` করো।',
      ],
      tasksEn: [
        'Use chained comparison `50 <= score <= 100` combined with `and submitted`.',
        'Print `is_valid`.',
      ],
      starterCode: `score = 72
submitted = True
# TODO: assign is_valid and print it`,
      solutionCode: `score = 72
submitted = True
is_valid = 50 <= score <= 100 and submitted
print(is_valid)`,
      hintBn: '`50 <= score <= 100 and submitted` এক লাইনেই লেখা যায়।',
      hintEn: 'Write `is_valid = 50 <= score <= 100 and submitted`.',
    },
  },

  'if-else-match': {
    shortTitleBn: 'if / elif ও match',
    shortTitleEn: 'if / elif & match',
    exercise: {
      promptBn:
        '`match / case` ব্যবহার করে HTTP স্ট্যাটাস কোড (`200`, `404`, `500`, ইত্যাদি) অনুযায়ী বার্তা প্রিন্ট করো।',
      promptEn:
        'Map HTTP status codes (`200`, `401 | 403`, `404`, default) cleanly using `match / case`.',
      pyExample: `status = 404

match status:
    case 200:
        print("OK")
    case 401 | 403:
        print("Auth Required")
    case 404:
        print("Not Found")
    case _:
        print("Other Status")`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin-right: 4px; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="st(200)">200</button>
<button class="alt" onclick="st(403)">403</button>
<button class="alt" onclick="st(404)">404</button>
<pre id="out">Click a status code</pre>
<script>
  function st(code) {
    const msg = code === 200 ? 'OK' : (code === 401 || code === 403) ? 'Auth Required' : code === 404 ? 'Not Found' : 'Other';
    document.getElementById('out').textContent = 'status = ' + code + ' → ' + msg;
  }
</script>`,
      solutionCode: `status = 404

match status:
    case 200:
        print("OK")
    case 401 | 403:
        print("Auth Required")
    case 404:
        print("Not Found")
    case _:
        print("Other Status")`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Python-এ `status = "OK" if code == 200 else "Fail"` লাইনটি কী ধরনের এক্সপ্রেশন?',
          questionEn: 'What does `status = "OK" if code == 200 else "Fail"` demonstrate in Python?',
          explanationBn: 'এটি Python-এর এক-লাইনের **Conditional Expression** (টার্নারি অপারেটর), যেখানে সত্য মান `if`-এর আগে এবং মিথ্যা মান `else`-এর পরে বসে।',
          explanationEn: 'It is Python\'s inline conditional (ternary) expression (`true_val if cond else false_val`).',
          options: [
            { textBn: 'এক লাইনের Conditional (Ternary) Expression', textEn: 'An inline conditional (ternary) expression', isCorrect: true },
            { textBn: 'একটি `for` কম্প্রিহেনশন', textEn: 'A `for` comprehension', isCorrect: false },
            { textBn: 'সিনট্যাক্স এরর (`if` পরে লেখা যায় না)', textEn: 'Invalid syntax (`if` cannot follow an expression)', isCorrect: false },
            { textBn: 'ডিকশনারি লুকআপ', textEn: 'A dictionary lookup', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`temp = 28` তাপমাত্রার জন্য `if / elif / else` লেখো: `>= 35` হলে `"Hot"`, `>= 20` হলে `"Warm"`, নইলে `"Cool"` প্রিন্ট করো।',
      briefEn:
        'Write an `if / elif / else` check for `temp = 28`: print `"Hot"` if `>= 35`, `"Warm"` if `>= 20`, otherwise `"Cool"`.',
      tasksBn: [
        '`if temp >= 35:`, `elif temp >= 20:`, `else:` ব্লক সাজাও।',
      ],
      tasksEn: [
        'Use `if temp >= 35:`, `elif temp >= 20:`, and `else:`.',
      ],
      starterCode: `temp = 28
# TODO: print Hot, Warm, or Cool`,
      solutionCode: `temp = 28
if temp >= 35:
    print("Hot")
elif temp >= 20:
    print("Warm")
else:
    print("Cool")`,
      hintBn: 'সবচেয়ে বড় সীমা (`>= 35`) আগে চেক করো।',
      hintEn: 'Check the highest threshold (`temp >= 35`) first before `elif temp >= 20:`.',
    },
  },

  'user-input-casting': {
    shortTitleBn: 'Input ও Type Casting',
    shortTitleEn: 'Input & Casting',
    exercise: {
      promptBn:
        '`input()` থেকে পাওয়া স্ট্রিংকে `int()` ও `float()` দিয়ে রূপান্তর করে নিরাপদ হিসাব ও truthiness পরীক্ষা করো।',
      promptEn:
        'Cast string inputs cleanly with `int()` and `float()`, and check non-empty strings via truthiness.',
      pyExample: `raw_price = "450.5"
raw_qty = "2"

total = float(raw_price) * int(raw_qty)
print(f"Total: {total:.2f}")`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Cast Inputs &amp; Multiply</button>
<pre id="out">Click to run float("450.5") * int("2")</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Total: 901.00';
  }
</script>`,
      solutionCode: `raw_price = "450.5"
raw_qty = "2"

total = float(raw_price) * int(raw_qty)
print(f"Total: {total:.2f}")`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`"3.9"` স্ট্রিংটিতে সরাসরি `int("3.9")` কল করলে কী ঘটবে?',
          questionEn: 'What happens if you call `int("3.9")` directly on a float string?',
          explanationBn: '`"3.9"` পূর্ণসংখ্যা ফরম্যাটে নেই বলে `ValueError` দেখাবে—প্রথমে `float("3.9")` তারপর `int(...)` করতে হয়।',
          explanationEn: '`int("3.9")` raises `ValueError` because of the decimal point; pass it through `float("3.9")` first.',
          options: [
            { textBn: '`ValueError` ছুড়ে দেবে (আগে `float("3.9")` করতে হবে)', textEn: 'Raises `ValueError` (convert with `float("3.9")` first)', isCorrect: true },
            { textBn: 'স্বয়ংক্রিয়ভাবে `3` ফেরত দেবে', textEn: 'Truncates directly to `3`', isCorrect: false },
            { textBn: 'স্বয়ংক্রিয়ভাবে `4` রাউন্ড করে দেবে', textEn: 'Rounds up to `4`', isCorrect: false },
            { textBn: '`None` ফেরত দেবে', textEn: 'Returns `None`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`raw_score = "89.7"` স্ট্রিংকে প্রথমে `float`-এ এবং তারপর `int`-এ কাস্ট করে পূর্ণসংখ্যা `whole_score` (`89`) বের করে প্রিন্ট করো।',
      briefEn:
        'Convert `raw_score = "89.7"` to a `float` first, then cast to an `int` named `whole_score` and print it.',
      tasksBn: [
        '`whole_score = int(float(raw_score))` ব্যবহার করো।',
        '`whole_score` প্রিন্ট করো।',
      ],
      tasksEn: [
        'Use `whole_score = int(float(raw_score))`.',
        'Print `whole_score`.',
      ],
      starterCode: `raw_score = "89.7"
# TODO: cast to int safely and print`,
      solutionCode: `raw_score = "89.7"
whole_score = int(float(raw_score))
print(whole_score)`,
      hintBn: 'ভিতরে `float(raw_score)` এবং তার বাইরে `int(...)` বসাও।',
      hintEn: 'Wrap `float(raw_score)` inside `int(...)`.',
    },
  },

  'lists-basics': {
    shortTitleBn: 'Lists ও Indexing',
    shortTitleEn: 'Lists & Indexing',
    exercise: {
      promptBn:
        'একটি লিস্ট তৈরি করে প্রথম ও শেষ উপাদান পড়া এবং ইনডেক্স ধরে মান আপডেট করা অনুশীলন করো।',
      promptEn:
        'Practice creating a list, reading first/last elements with positive and negative indices, and mutating a slot.',
      pyExample: `cities = ["Dhaka", "Sylhet", "Rajshahi"]
cities[1] = "Chattogram"
print(cities[0], cities[-1], len(cities))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Update &amp; Read List</button>
<pre id="out">Click to run list indexing check</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Dhaka Rajshahi 3\\nUpdated: ["Dhaka", "Chattogram", "Rajshahi"]';
  }
</script>`,
      solutionCode: `cities = ["Dhaka", "Sylhet", "Rajshahi"]
cities[1] = "Chattogram"
print(cities[0], cities[-1], len(cities))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`nums = [10, 20, 30, 40]` হলে `nums[0] + nums[-1]` এর মান কত?',
          questionEn: 'For `nums = [10, 20, 30, 40]`, what does `nums[0] + nums[-1]` evaluate to?',
          explanationBn: '`nums[0]` হলো `10` এবং `nums[-1]` হলো শেষ উপাদান `40`, তাই যোগফল `50`।',
          explanationEn: '`nums[0]` is `10` and `nums[-1]` is the last element `40`, giving `50`.',
          options: [
            { textBn: '`50`', textEn: '`50`', isCorrect: true },
            { textBn: '`30`', textEn: '`30`', isCorrect: false },
            { textBn: '`40`', textEn: '`40`', isCorrect: false },
            { textBn: '`IndexError`', textEn: '`IndexError`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`colors = ["red", "green", "blue"]` লিস্টের মাঝের রঙটি `"gold"`-এ পরিবর্তন করো এবং আপডেট হওয়া লিস্ট প্রিন্ট করো।',
      briefEn:
        'Given `colors = ["red", "green", "blue"]`, replace the middle element with `"gold"` and print the updated list.',
      tasksBn: [
        'ইনডেক্স `1` ব্যবহার করে `"green"` বদলাও।',
        '`print(colors)` কল করো।',
      ],
      tasksEn: [
        'Assign `"gold"` to index `1`.',
        'Print `colors`.',
      ],
      starterCode: `colors = ["red", "green", "blue"]
# TODO: change middle item to "gold" and print`,
      solutionCode: `colors = ["red", "green", "blue"]
colors[1] = "gold"
print(colors)`,
      hintBn: 'লিস্টের দ্বিতীয় উপাদানের ইনডেক্স হলো `1` (`colors[1] = "gold"`)।',
      hintEn: 'Index `1` targets the second item (`colors[1] = "gold"`).',
    },
  },

  'list-methods-slicing': {
    shortTitleBn: 'List Methods ও Sorting',
    shortTitleEn: 'List Methods & Sorting',
    exercise: {
      promptBn:
        '`.append()`, `.pop()` এবং `sorted()` ব্যবহার করে মূল লিস্ট না বদলিয়ে সর্টেড তালিকা তৈরি অনুশীলন করো।',
      promptEn:
        'Practice appending, popping, and creating a new sorted list with `sorted()` without mutating the original.',
      pyExample: `nums = [15, 3, 22, 8]
nums.append(12)
ordered = sorted(nums)
print("Original:", nums)
print("Sorted:", ordered)`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Append &amp; sorted()</button>
<pre id="out">Click to preview sorted(nums)</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Original: [15, 3, 22, 8, 12]\\nSorted: [3, 8, 12, 15, 22]';
  }
</script>`,
      solutionCode: `nums = [15, 3, 22, 8]
nums.append(12)
ordered = sorted(nums)
print("Original:", nums)
print("Sorted:", ordered)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`a = [1, 2]; b = a; b.append(3)` চালালে `a`-এর মান কী হবে?',
          questionEn: 'After running `a = [1, 2]; b = a; b.append(3)`, what is `a`?',
          explanationBn: '`b = a` শুধু রেফারেন্স শেয়ার করে, কপি তৈরি করে না—তাই `b` বদলালে `a`-ও `[1, 2, 3]` হয়ে যায়।',
          explanationEn: '`b = a` creates an alias to the same list in memory, so `a` also becomes `[1, 2, 3]`.',
          options: [
            { textBn: '`[1, 2, 3]`', textEn: '`[1, 2, 3]`', isCorrect: true },
            { textBn: '`[1, 2]`', textEn: '`[1, 2]`', isCorrect: false },
            { textBn: '`[3]`', textEn: '`[3]`', isCorrect: false },
            { textBn: '`TypeError`', textEn: '`TypeError`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`scores = [45, 92, 68]` লিস্টে `80` যোগ করো (`append`), তারপর নতুন সর্টেড তালিকা `top_scores` তৈরি করে বড় থেকে ছোট (descending) সাজিয়ে প্রিন্ট করো।',
      briefEn:
        'Append `80` to `scores = [45, 92, 68]`, then build a descending `top_scores` list using `sorted(..., reverse=True)` and print it.',
      tasksBn: [
        '`scores.append(80)` কল করো।',
        '`top_scores = sorted(scores, reverse=True)` লিখে প্রিন্ট করো।',
      ],
      tasksEn: [
        'Call `scores.append(80)`.',
        'Create `top_scores = sorted(scores, reverse=True)` and print it.',
      ],
      starterCode: `scores = [45, 92, 68]
# TODO: append 80 and sort descending without mutating scores`,
      solutionCode: `scores = [45, 92, 68]
scores.append(80)
top_scores = sorted(scores, reverse=True)
print(top_scores)`,
      hintBn: '`sorted(scores, reverse=True)` দিয়ে উল্টো ক্রমে সাজানো যায়।',
      hintEn: 'Pass `reverse=True` to `sorted(scores, reverse=True)`.',
    },
  },

  'tuples-sets': {
    shortTitleBn: 'Tuples ও Sets',
    shortTitleEn: 'Tuples & Sets',
    exercise: {
      promptBn:
        'টাপল আনপ্যাকিং এবং সেটের মাধ্যমে ডুপ্লিকেট বাদ দেওয়া ও কমন উপাদান খোঁজা অনুশীলন করো।',
      promptEn:
        'Practice tuple unpacking and using sets to deduplicate values and compute intersections.',
      pyExample: `emails = ["a@x.com", "b@x.com", "a@x.com"]
unique_emails = set(emails)
host, port = ("localhost", 5432)
print(len(unique_emails), host, port)`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run Set &amp; Tuple Check</button>
<pre id="out">Click to inspect set size and unpacked tuple</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '2 localhost 5432';
  }
</script>`,
      solutionCode: `emails = ["a@x.com", "b@x.com", "a@x.com"]
unique_emails = set(emails)
host, port = ("localhost", 5432)
print(len(unique_emails), host, port)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`{1, 2, 3} & {2, 3, 4}` এক্সপ্রেশনটির ফলাফল কী?',
          questionEn: 'What is the result of `{1, 2, 3} & {2, 3, 4}` in Python?',
          explanationBn: 'সেটের `&` অপারেটর Intersection বের করে—অর্থাৎ দুটি সেটেই আছে এমন কমন উপাদান `{2, 3}`।',
          explanationEn: 'The `&` operator computes set intersection, yielding `{2, 3}`.',
          options: [
            { textBn: '`{2, 3}`', textEn: '`{2, 3}`', isCorrect: true },
            { textBn: '`{1, 2, 3, 4}`', textEn: '`{1, 2, 3, 4}`', isCorrect: false },
            { textBn: '`{1}`', textEn: '`{1}`', isCorrect: false },
            { textBn: '`True`', textEn: '`True`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`raw = [10, 20, 10, 30, 20]` থেকে ডুপ্লিকেট বাদ দিয়ে একটি `set` বানাও এবং তার উপাদান সংখ্যা প্রিন্ট করো।',
      briefEn:
        'Remove duplicates from `raw = [10, 20, 10, 30, 20]` by converting it to a `set`, then print its length.',
      tasksBn: [
        '`unique = set(raw)` তৈরি করো।',
        '`print(len(unique))` কল করো (`3`)।',
      ],
      tasksEn: [
        'Convert `raw` using `unique = set(raw)`.',
        'Print `len(unique)`.',
      ],
      starterCode: `raw = [10, 20, 10, 30, 20]
# TODO: deduplicate with set() and print count`,
      solutionCode: `raw = [10, 20, 10, 30, 20]
unique = set(raw)
print(len(unique))`,
      hintBn: '`set(raw)` লিখলে ডুপ্লিকেট স্বয়ংক্রিয়ভাবে বাদ পড়বে।',
      hintEn: 'Pass the list to `set(raw)` then call `len(...)`.',
    },
  },

  'dictionaries': {
    shortTitleBn: 'Dictionaries ও .get()',
    shortTitleEn: 'Dictionaries & .get()',
    exercise: {
      promptBn:
        'একটি ডিকশনারিতে নতুন কী যোগ করা এবং অনুপস্থিত কীতে `.get()` দিয়ে ডিফল্ট মান পাওয়া অনুশীলন করো।',
      promptEn:
        'Practice adding keys to a dictionary and safely reading missing keys using `.get()`.',
      pyExample: `book = {"title": "Fluent Python", "pages": 792}
book["rating"] = 4.9
print(book.get("author", "Unknown"))
print(book["title"], book["rating"])`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Lookup Dict Keys</button>
<pre id="out">Click to preview .get() lookup</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Unknown\\nFluent Python 4.9';
  }
</script>`,
      solutionCode: `book = {"title": "Fluent Python", "pages": 792}
book["rating"] = 4.9
print(book.get("author", "Unknown"))
print(book["title"], book["rating"])`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অনুপস্থিত কী খোঁজার সময় `d["missing"]` ব্যবহার করলে Python কী করে?',
          questionEn: 'What does `d["missing"]` do if `"missing"` is not a key in `d`?',
          explanationBn: 'সরাসরি `[]` দিয়ে অনুপস্থিত কী খুঁজলে Python `KeyError` এক্সসেপশন ছুড়ে দেয়।',
          explanationEn: 'Bracket access raises a `KeyError` whenever the key does not exist in the dict.',
          options: [
            { textBn: '`KeyError` দেয়', textEn: 'Raises `KeyError`', isCorrect: true },
            { textBn: '`None` ফেরত দেয়', textEn: 'Returns `None`', isCorrect: false },
            { textBn: 'খালি স্ট্রিং `""` ফেরত দেয়', textEn: 'Returns `""`', isCorrect: false },
            { textBn: 'নতুন কী তৈরি করে ফেলে', textEn: 'Creates the key automatically', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`stock = {"apple": 5, "banana": 2}` ডিকশনারি থেকে `"mango"`-এর স্টক নিরাপদে পড়ে (`0` ডিফল্ট) `mango_qty` ভেরিয়েবলে রাখো এবং প্রিন্ট করো।',
      briefEn:
        'Safely read `"mango"` from `stock = {"apple": 5, "banana": 2}` with default `0` into `mango_qty` and print it.',
      tasksBn: [
        '`mango_qty = stock.get("mango", 0)` ব্যবহার করো।',
        '`print(mango_qty)` কল করো।',
      ],
      tasksEn: [
        'Use `mango_qty = stock.get("mango", 0)`.',
        'Print `mango_qty`.',
      ],
      starterCode: `stock = {"apple": 5, "banana": 2}
# TODO: safely look up "mango" with default 0 and print`,
      solutionCode: `stock = {"apple": 5, "banana": 2}
mango_qty = stock.get("mango", 0)
print(mango_qty)`,
      hintBn: '`.get("mango", 0)` ব্যবহার করলে `"mango"` না থাকলেও এরর আসবে না।',
      hintEn: 'Call `stock.get("mango", 0)`.',
    },
  },

  'for-loops-range': {
    shortTitleBn: 'for Loop ও range()',
    shortTitleEn: 'for Loops & range()',
    exercise: {
      promptBn:
        '`for` লুপ, `range()` এবং `enumerate()` ব্যবহার করে তালিকা থেকে যোগফল ও ক্রমিক আউটপুট তৈরি করো।',
      promptEn:
        'Practice summing a range with `for` and printing numbered items with `enumerate()`.',
      pyExample: `total = 0
for n in range(1, 6):
    total += n
print("Sum 1..5 =", total)`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Sum range(1, 6)</button>
<pre id="out">Click to run for-loop sum</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Sum 1..5 = 15';
  }
</script>`,
      solutionCode: `total = 0
for n in range(1, 6):
    total += n
print("Sum 1..5 =", total)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'দুটি সমান দৈর্ঘ্যের লিস্ট `names` এবং `ages`-এর ওপর একসাথে লুপ চালানোর সবচেয়ে Pythonic ফাংশন কোনটি?',
          questionEn: 'Which built-in pairs items from two lists `names` and `ages` cleanly in a single `for` loop?',
          explanationBn: '`zip(names, ages)` দুটি লিস্টের সম-ইনডেক্স উপাদানগুলোকে জোড়ায় জোড়ায় (`(name, age)`) ফেরত দেয়।',
          explanationEn: '`zip(names, ages)` yields matching `(name, age)` tuples on each iteration.',
          options: [
            { textBn: '`zip(names, ages)`', textEn: '`zip(names, ages)`', isCorrect: true },
            { textBn: '`enumerate(names, ages)`', textEn: '`enumerate(names, ages)`', isCorrect: false },
            { textBn: '`range(names, ages)`', textEn: '`range(names, ages)`', isCorrect: false },
            { textBn: '`join(names, ages)`', textEn: '`join(names, ages)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`for` লুপ ও `range(2, 11, 2)` ব্যবহার করে ২ থেকে ১০ পর্যন্ত জোড় সংখ্যাগুলোর যোগফল `even_sum` বের করে প্রিন্ট করো।',
      briefEn:
        'Use a `for` loop with `range(2, 11, 2)` to compute the sum of even numbers from `2` to `10` into `even_sum` and print it.',
      tasksBn: [
        '`even_sum = 0` দিয়ে শুরু করো।',
        '`for n in range(2, 11, 2): even_sum += n` লেখো এবং শেষে প্রিন্ট করো।',
      ],
      tasksEn: [
        'Initialize `even_sum = 0`.',
        'Loop over `range(2, 11, 2)`, add each number, and print `even_sum`.',
      ],
      starterCode: `even_sum = 0
# TODO: loop over range(2, 11, 2) and print even_sum`,
      solutionCode: `even_sum = 0
for n in range(2, 11, 2):
    even_sum += n
print(even_sum)`,
      hintBn: '`even_sum += n` লুপের ভেতর রাখো এবং `print(even_sum)` লুপের বাইরে দাও।',
      hintEn: 'Indent `even_sum += n` inside the loop and call `print(even_sum)` outside.',
    },
  },

  'while-break-continue': {
    shortTitleBn: 'while, break ও continue',
    shortTitleEn: 'while, break & continue',
    exercise: {
      promptBn:
        '`while` লুপে `continue` দিয়ে অপ্রয়োজনীয় মান বাদ দেওয়া এবং নির্দিষ্ট শর্তে `break` দিয়ে লুপ থামানো অনুশীলন করো।',
      promptEn:
        'Practice skipping elements with `continue` and halting early with `break` inside a `while` loop.',
      pyExample: `n = 0
while n < 5:
    n += 1
    if n == 3:
        continue
    print(n, end=" ")  # 1 2 4 5`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run while with continue</button>
<pre id="out">Click to preview loop output skipping 3</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '1 2 4 5';
  }
</script>`,
      solutionCode: `n = 0
while n < 5:
    n += 1
    if n == 3:
        continue
    print(n, end=" ")`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`while n < 3:` লুপের ভেতর `n = 1` অবস্থায় `n += 1` লিখতে ভুলে গেলে কী হবে?',
          questionEn: 'What happens if you forget to increment `n` inside a `while n < 3:` loop when `n = 1`?',
          explanationBn: 'শর্ত সব সময় `True` থেকে যাওয়ায় লুপটি কখনোই থামবে না—এটি একটি Infinite Loop তৈরি করবে।',
          explanationEn: 'Since `n < 3` stays `True` forever, the program gets stuck in an infinite loop.',
          options: [
            { textBn: 'অসীম লুপ (Infinite Loop) চলতে থাকবে', textEn: 'An infinite loop occurs', isCorrect: true },
            { textBn: 'Python ৩ ধাপ পর স্বয়ংক্রিয়ভাবে থেমে যাবে', textEn: 'Python stops automatically after 3 steps', isCorrect: false },
            { textBn: '`LoopError` দেখাবে', textEn: 'Raises `LoopError`', isCorrect: false },
            { textBn: 'লুপটি একবারও চলবে না', textEn: 'The loop never executes', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`nums = [3, 7, 0, 9]` লিস্টে `while` লুপ চালিয়ে `0` না পাওয়া পর্যন্ত সংখ্যা যোগ করো (`total`), `0` পেলেই `break` করে `total` প্রিন্ট করো।',
      briefEn:
        'Use a `while` loop over `nums = [3, 7, 0, 9]` to accumulate values into `total`, `break` as soon as `0` appears, and print `total`.',
      tasksBn: [
        '`i = 0`, `total = 0` দিয়ে শুরু করো।',
        '`nums[i] == 0` হলে `break` দাও এবং শেষে `print(total)` (`10`) করো।',
      ],
      tasksEn: [
        'Initialize `i = 0` and `total = 0`.',
        'Break when `nums[i] == 0`, otherwise add to `total`, increment `i`, and print `total`.',
      ],
      starterCode: `nums = [3, 7, 0, 9]
i = 0
total = 0
# TODO: while loop until 0, break, and print total`,
      solutionCode: `nums = [3, 7, 0, 9]
i = 0
total = 0
while i < len(nums):
    if nums[i] == 0:
        break
    total += nums[i]
    i += 1
print(total)`,
      hintBn: '`if nums[i] == 0: break` আগে চেক করে নাও, তারপর `total += nums[i]` ও `i += 1` করো।',
      hintEn: 'Check `if nums[i] == 0: break` before updating `total` and `i`.',
    },
  },

  'comprehensions': {
    shortTitleBn: 'Comprehensions',
    shortTitleEn: 'Comprehensions',
    exercise: {
      promptBn:
        'এক লাইনের লিস্ট কম্প্রিহেনশন এবং ডিকশনারি কম্প্রিহেনশন ব্যবহার করে ডেটা ফিল্টার ও রূপান্তর করো।',
      promptEn:
        'Practice filtering and transforming collections concisely with list and dict comprehensions.',
      pyExample: `prices = [100, 250, 80, 400]
discounted = [int(p * 0.9) for p in prices if p >= 100]
print(discounted)  # [90, 225, 360]`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Apply 10% Discount (&gt;= 100)</button>
<pre id="out">Click to preview comprehension filter + map</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '[90, 225, 360]';
  }
</script>`,
      solutionCode: `prices = [100, 250, 80, 400]
discounted = [int(p * 0.9) for p in prices if p >= 100]
print(discounted)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`{x % 3 for x in [1, 2, 4, 5]}` সেট কম্প্রিহেনশনের আউটপুট কী হবে?',
          questionEn: 'What does the set comprehension `{x % 3 for x in [1, 2, 4, 5]}` produce?',
          explanationBn: '১%৩=১, ২%৩=২, ৪%৩=১, ৫%৩=২—সেটে ডুপ্লিকেট বাদ যায় বলে উত্তর `{1, 2}`।',
          explanationEn: 'Remainders mod 3 are `1, 2, 1, 2`, and sets deduplicate automatically to `{1, 2}`.',
          options: [
            { textBn: '`{1, 2}`', textEn: '`{1, 2}`', isCorrect: true },
            { textBn: '`[1, 2, 1, 2]`', textEn: '`[1, 2, 1, 2]`', isCorrect: false },
            { textBn: '`{1, 2, 4, 5}`', textEn: '`{1, 2, 4, 5}`', isCorrect: false },
            { textBn: '`{0, 1, 2}`', textEn: '`{0, 1, 2}`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`words = ["hi", "python", "go", "code"]` থেকে ৩ অক্ষরের চেয়ে বড় শব্দগুলো নিয়ে সব বড় হাতের অক্ষরে রূপান্তরিত নতুন লিস্ট `big_words` তৈরি করে প্রিন্ট করো।',
      briefEn:
        'Use a list comprehension on `words = ["hi", "python", "go", "code"]` to uppercase every word longer than 3 chars into `big_words` and print it.',
      tasksBn: [
        '`[w.upper() for w in words if len(w) > 3]` ব্যবহার করো।',
        '`print(big_words)` কল করো (`["PYTHON", "CODE"]`)।',
      ],
      tasksEn: [
        'Use `[w.upper() for w in words if len(w) > 3]`.',
        'Print `big_words`.',
      ],
      starterCode: `words = ["hi", "python", "go", "code"]
# TODO: list comprehension filtering len(w) > 3 and uppercasing`,
      solutionCode: `words = ["hi", "python", "go", "code"]
big_words = [w.upper() for w in words if len(w) > 3]
print(big_words)`,
      hintBn: 'শুরুতে রূপান্তর `w.upper()` এবং শেষে `if len(w) > 3` রাখো।',
      hintEn: 'Put `w.upper()` first and `if len(w) > 3` at the end.',
    },
  },

  'functions-params': {
    shortTitleBn: 'Functions ও *args',
    shortTitleEn: 'Functions & *args',
    exercise: {
      promptBn:
        '`def`, ডিফল্ট প্যারামিটার এবং `*args` ব্যবহার করে নমনীয় ফাংশন লেখা অনুশীলন করো।',
      promptEn:
        'Practice writing `def` functions with default arguments and `*args` variable-length parameters.',
      pyExample: `def avg_score(*scores):
    return round(sum(scores) / len(scores), 1)

print(avg_score(80, 90, 95))  # 88.3`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Call avg_score(80, 90, 95)</button>
<pre id="out">Click to compute average via *scores</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'avg_score(80, 90, 95) → 88.3';
  }
</script>`,
      solutionCode: `def avg_score(*scores):
    return round(sum(scores) / len(scores), 1)

print(avg_score(80, 90, 95))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন প্যারামিটার সিনট্যাক্স ফাংশনে পাঠানো অজানা সংখ্যক Keyword Argument (`a=1, b=2`)-কে একটি `dict` হিসেবে ধরে রাখে?',
          questionEn: 'Which parameter syntax captures arbitrary keyword arguments (`a=1, b=2`) into a `dict`?',
          explanationBn: 'ডাবল অ্যাস্টেরিস্ক (`**kwargs`) সব অতিরিক্ত keyword আর্গুমেন্টকে ডিকশনারিতে সংগ্রহ করে।',
          explanationEn: 'Double asterisk (`**kwargs`) collects extra keyword arguments into a dictionary.',
          options: [
            { textBn: '`**kwargs`', textEn: '`**kwargs`', isCorrect: true },
            { textBn: '`*args`', textEn: '`*args`', isCorrect: false },
            { textBn: '`&kwargs`', textEn: '`&kwargs`', isCorrect: false },
            { textBn: '`kwargs=[]`', textEn: '`kwargs=[]`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`power(base, exp=2)` নামে একটি ফাংশন লেখো যা ডিফল্টভাবে `base ** exp` ফেরত দেয়। এরপর `power(5)` এবং `power(2, 4)` প্রিন্ট করো।',
      briefEn:
        'Define `power(base, exp=2)` returning `base ** exp`, then print `power(5)` and `power(2, 4)`.',
      tasksBn: [
        '`def power(base, exp=2):` সংজ্ঞায়িত করে `return base ** exp` লেখো।',
        '`print(power(5), power(2, 4))` কল করো (`25 16`)।',
      ],
      tasksEn: [
        'Define `def power(base, exp=2):` returning `base ** exp`.',
        'Print `power(5)` and `power(2, 4)`.',
      ],
      starterCode: `# TODO: define power(base, exp=2) and print power(5), power(2, 4)`,
      solutionCode: `def power(base, exp=2):
    return base ** exp

print(power(5), power(2, 4))`,
      hintBn: 'ডিফল্ট মান `exp=2` প্যারামিটার লিস্টেই লিখে দাও।',
      hintEn: 'Give `exp` a default value of `2` in the function signature.',
    },
  },

  'scope-lambda': {
    shortTitleBn: 'Scope ও Lambda',
    shortTitleEn: 'Scope & Lambda',
    exercise: {
      promptBn:
        'ডিকশনারির তালিকা নির্দিষ্ট ফিল্ড অনুযায়ী `sorted(..., key=lambda ...)` দিয়ে সাজানো অনুশীলন করো।',
      promptEn:
        'Practice sorting dictionaries by a specific field using `sorted(..., key=lambda ...)`.',
      pyExample: `tasks = [{"name": "Test", "prio": 2}, {"name": "Deploy", "prio": 1}]
ordered = sorted(tasks, key=lambda t: t["prio"])
print(ordered[0]["name"])  # Deploy`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Sort Tasks by prio</button>
<pre id="out">Click to sort by t["prio"]</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'First task: Deploy (prio 1)';
  }
</script>`,
      solutionCode: `tasks = [{"name": "Test", "prio": 2}, {"name": "Deploy", "prio": 1}]
ordered = sorted(tasks, key=lambda t: t["prio"])
print(ordered[0]["name"])`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`sorted(["banana", "fig", "apple"], key=lambda s: len(s))` এর ফলাফল কী?',
          questionEn: 'What does `sorted(["banana", "fig", "apple"], key=lambda s: len(s))` return?',
          explanationBn: '`len(s)` ধরে ছোট থেকে বড় (৩, ৫, ৬ অক্ষর) সাজালে `["fig", "apple", "banana"]` পাওয়া যায়।',
          explanationEn: 'Sorting by word length (`3, 5, 6`) yields `["fig", "apple", "banana"]`.',
          options: [
            { textBn: '`["fig", "apple", "banana"]`', textEn: '`["fig", "apple", "banana"]`', isCorrect: true },
            { textBn: '`["apple", "banana", "fig"]`', textEn: '`["apple", "banana", "fig"]`', isCorrect: false },
            { textBn: '`["banana", "apple", "fig"]`', textEn: '`["banana", "apple", "fig"]`', isCorrect: false },
            { textBn: '`[3, 5, 6]`', textEn: '`[3, 5, 6]`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`pairs = [(1, 30), (2, 10), (3, 20)]` লিস্টটিকে প্রতিটি টাপলের দ্বিতীয় মান অনুসারে `sorted(..., key=lambda ...)` ব্যবহার করে সাজিয়ে `res` প্রিন্ট করো।',
      briefEn:
        'Sort `pairs = [(1, 30), (2, 10), (3, 20)]` by the second element of each tuple using `sorted(..., key=lambda ...)` and print `res`.',
      tasksBn: [
        '`key=lambda p: p[1]` ব্যবহার করো।',
        '`print(res)` কল করো (`[(2, 10), (3, 20), (1, 30)]`)।',
      ],
      tasksEn: [
        'Use `key=lambda p: p[1]`.',
        'Print `res`.',
      ],
      starterCode: `pairs = [(1, 30), (2, 10), (3, 20)]
# TODO: sort by tuple second element using lambda and print`,
      solutionCode: `pairs = [(1, 30), (2, 10), (3, 20)]
res = sorted(pairs, key=lambda p: p[1])
print(res)`,
      hintBn: 'টাপলের দ্বিতীয় উপাদান হলো `p[1]`।',
      hintEn: 'Return `p[1]` from the lambda passed to `key=`.',
    },
  },

  'type-hints': {
    shortTitleBn: 'Type Hints ও Annotations',
    shortTitleEn: 'Type Hints & Annotations',
    exercise: {
      promptBn:
        'ফাংশনের প্যারামিটার, রিটার্ন টাইপ (`->`) ও আধুনিক `list[str]` অ্যানোটেশন লেখা অনুশীলন করো।',
      promptEn:
        'Practice writing function annotations with parameter types, return types (`->`), and `list[str]`.',
      pyExample: `def greet_all(names: list[str]) -> str:
    return ", ".join(names)

print(greet_all(["Rafi", "Mina"]))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #0284c7; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; }
</style>
<button onclick="run()">Run Typed greet_all()</button>
<pre id="out">Click to preview output of typed function</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'Rafi, Mina';
  }
</script>`,
      solutionCode: `def greet_all(names: list[str]) -> str:
    return ", ".join(names)

print(greet_all(["Rafi", "Mina"]))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'স্ট্রিং কী এবং ফ্লোট ভ্যালু রাখা ডিকশনারির জন্য Python 3.10+ এর সঠিক টাইপ হিন্ট কোনটি?',
          questionEn: 'Which type hint correctly annotates a dictionary with `str` keys and `float` values in Python 3.10+?',
          explanationBn: 'আধুনিক Python-এ `dict[str, float]` সরাসরি বিল্ট-ইন জেনেরিক হিসেবে লেখা যায়।',
          explanationEn: 'In Python 3.9+, built-in containers support direct generics: `dict[str, float]`.',
          options: [
            { textBn: '`dict[str, float]`', textEn: '`dict[str, float]`', isCorrect: true },
            { textBn: '`dict<str, float>`', textEn: '`dict<str, float>`', isCorrect: false },
            { textBn: '`list[str, float]`', textEn: '`list[str, float]`', isCorrect: false },
            { textBn: '`map(str, float)`', textEn: '`map(str, float)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'পূর্ণসংখ্যা `a: int` ও `b: int` নিয়ে `int` ফেরত দেয় এমন `multiply(a: int, b: int) -> int:` ফাংশন লিখে `multiply(6, 7)` প্রিন্ট করো।',
      briefEn:
        'Write a type-annotated function `multiply(a: int, b: int) -> int:` returning `a * b`, then print `multiply(6, 7)`.',
      tasksBn: [
        'সকল প্যারামিটার ও রিটার্ন টাইপ (`-> int`) যুক্ত করো।',
        '`print(multiply(6, 7))` কল করো (`42`)।',
      ],
      tasksEn: [
        'Include `: int` on both parameters and `-> int` return annotation.',
        'Print `multiply(6, 7)`.',
      ],
      starterCode: `# TODO: define multiply(a: int, b: int) -> int and print multiply(6, 7)`,
      solutionCode: `def multiply(a: int, b: int) -> int:
    return a * b

print(multiply(6, 7))`,
      hintBn: '`def multiply(a: int, b: int) -> int:` দিয়ে ফাংশনের হেডার লেখো।',
      hintEn: 'Use `def multiply(a: int, b: int) -> int:` as the signature.',
    },
  },
}


