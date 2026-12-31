import type { PyChapterDef } from './types'

export const PYTHON_BATCH_08: PyChapterDef[] = [
  {
    slug: 'sqlite-python',
    groupKey: 'py-real-world',
    sortOrder: 36,
    titleBn: 'এমবেডেড ডেটাবেজ: `sqlite3` মডিউল',
    titleEn: 'Embedded Databases with `sqlite3`',
    shortTitleBn: 'sqlite3 ও Queries',
    shortTitleEn: 'sqlite3 & Queries',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ছোট বা মাঝারি CLI টুল, ডেস্কটপ অ্যাপ বা প্রোটোটাইপ সার্ভিসের জন্য আলাদা PostgreSQL সার্ভার না বসিয়েও Python-এর বিল্ট-ইন **\`sqlite3\`** মডিউল দিয়ে এক ফাইলেই পূর্ণাঙ্গ রিলেশনাল SQL ডেটাবেজ চালানো যায়।

## কানেকশন, টেবিল তৈরি ও নিরাপদ Parameterized Query

কখনোই SQL কুয়েরির ভেতর \`f"SELECT ... {user_input}"\` ব্যবহার করবে না—এতে **SQL Injection** ঝুঁকি তৈরি হয়! সব সময় প্লেসহোল্ডার **\`?\`** ব্যবহার করে প্যারামিটার পাঠাও।

\`\`\`python
import sqlite3

with sqlite3.connect("expenses.db") as conn:
    conn.execute(
        "CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, name TEXT, cost REAL)"
    )
    # প্যারামিটারাইজড ইনসার্ট — SQL Injection থেকে সম্পূর্ণ নিরাপদ
    conn.execute("INSERT INTO items (name, cost) VALUES (?, ?)", ("Book", 450.0))

    rows = conn.execute("SELECT name, cost FROM items WHERE cost > ?", (100,)).fetchall()
    print(rows)
\`\`\`

## \`sqlite3.Row\` দিয়ে কলাম-নাম অ্যাক্সেস

\`conn.row_factory = sqlite3.Row\` সেট করলে \`row[0]\`-এর বদলে সরাসরি ডিকশনারির মতো \`row["name"]\` লেখা যায়।

[[warn]]
একটি সিঙ্গেল-আইটেম প্যারামিটার টাপলে কমা ভুলো না—যেমন \`(100,)\`! কমা না দিয়ে \`(100)\` লিখলে Python সেটিকে শুধু সংখ্যা ভেবে \`ProgrammingError\` দেয়।
[[/warn]]

## নিজে চেষ্টা করো: \`sqlite3\` Parameterized Query

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simDb('ins')">Safe INSERT (?, ?)</button>
<button class="alt" onclick="simDb('row')">sqlite3.Row Fetch</button>
<pre id="out"></pre>

<script>
  function simDb(mode) {
    if (mode === 'ins') document.getElementById('out').textContent = 'SQL: INSERT INTO items (name, cost) VALUES (?, ?)\\nParams: ("Notebook", 180.0)\\n→ Safely committed 1 row (no injection!)';
    else document.getElementById('out').textContent = 'conn.row_factory = sqlite3.Row\\nrow["name"] → "Notebook" | row["cost"] → 180.0';
  }
  simDb('ins');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `For CLI tools, local caches, or single-server backends, Python ships with **\`sqlite3\`** built directly into the standard library—giving you full ACID SQL storage inside a single file with zero external server setup.

## Parameterized Queries with \`?\` Placeholders

Never interpolate variables into SQL using f-strings—it invites **SQL injection** vulnerabilities. Always pass user values via **\`?\`** placeholders:

\`\`\`python
import sqlite3

with sqlite3.connect("expenses.db") as conn:
    conn.execute(
        "CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, name TEXT, cost REAL)"
    )
    # Parameterized insert — safe against SQL injection
    conn.execute("INSERT INTO items (name, cost) VALUES (?, ?)", ("Book", 450.0))

    rows = conn.execute("SELECT name, cost FROM items WHERE cost > ?", (100,)).fetchall()
    print(rows)
\`\`\`

## Accessing Columns by Name via \`sqlite3.Row\`

Setting \`conn.row_factory = sqlite3.Row\` lets you index columns clearly by name (\`row["name"]\`) rather than fragile numeric positions (\`row[0]\`).

[[warn]]
Remember the trailing comma when passing a single parameter tuple: write \`("Book",)\`, not \`("Book")\`. Without the comma, Python evaluates it as a plain string and raises an error.
[[/warn]]

## Try It: Safe \`sqlite3\` Queries

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simDb('ins')">Safe INSERT (?, ?)</button>
<button class="alt" onclick="simDb('row')">sqlite3.Row Fetch</button>
<pre id="out"></pre>

<script>
  function simDb(mode) {
    if (mode === 'ins') document.getElementById('out').textContent = 'SQL: INSERT INTO items (name, cost) VALUES (?, ?)\\nParams: ("Notebook", 180.0)\\n→ Safely committed 1 row (no injection!)';
    else document.getElementById('out').textContent = 'conn.row_factory = sqlite3.Row\\nrow["name"] → "Notebook" | row["cost"] → 180.0';
  }
  simDb('ins');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'SQLite-এ কুয়েরি লেখার সময় ব্যবহারকারীর ইনপুট পাঠানোর সবচেয়ে নিরাপদ উপায় কোনটি?',
        questionEn: 'What is the safe way to pass variable input into a `sqlite3` SQL query?',
        explanationBn: 'প্লেসহোল্ডার `?` এবং প্যারামিটার টাপল ব্যবহার করলে SQLite মানটিকে ডেটা হিসেবে ট্রিট করে, ফলে SQL Injection অসম্ভব হয়।',
        explanationEn: 'Using `?` placeholders with a parameter tuple prevents SQL injection completely.',
        options: [
          { textBn: '`?` প্লেসহোল্ডার ও প্যারামিটার টাপল (`execute(sql, (val,))`)', textEn: '`?` placeholders with a parameter tuple (`execute(sql, (val,))`)', isCorrect: true },
          { textBn: 'স্ট্রিং কনক্যাটেনেশন (`"WHERE id = " + val`)', textEn: 'String concatenation (`"WHERE id = " + val`)', isCorrect: false },
          { textBn: '`f"WHERE id = {val}"` ফরম্যাট স্ট্রিং', textEn: 'An `f"WHERE id = {val}"` template', isCorrect: false },
          { textBn: '`%` ফরম্যাটিং অপারেটর', textEn: 'Python `%` string formatting', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`conn.row_factory = sqlite3.Row` সেট করলে কোয়েরি ফলাফলের একটি সারিতে কলামের মান কীভাবে পড়া যায়?',
        questionEn: 'After setting `conn.row_factory = sqlite3.Row`, how can you access columns cleanly on each returned row?',
        explanationBn: '`sqlite3.Row` অবজেক্টে `row["column_name"]` এভাবে কলামের নাম ধরেও মান পড়া যায়।',
        explanationEn: '`sqlite3.Row` supports dict-style column lookup such as `row["column_name"]`.',
        options: [
          { textBn: 'কলামের নাম ধরে (`row["name"]`)', textEn: 'By column name (`row["name"]`)', isCorrect: true },
          { textBn: 'শুধু CSV স্ট্রিং পার্স করে', textEn: 'Only by parsing CSV strings', isCorrect: false },
          { textBn: 'ইনডেক্স অ্যাক্সেস পুরোপুরি বন্ধ হয়ে যায়', textEn: 'Numeric indexing becomes illegal', isCorrect: false },
          { textBn: 'ফলাফল JSON ফাইলে সেভ হয়ে যায়', textEn: 'Rows write straight to JSON files', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'fastapi-intro',
    groupKey: 'py-real-world',
    sortOrder: 37,
    titleBn: 'FastAPI দিয়ে আধুনিক Python REST API তৈরি',
    titleEn: 'Building Modern APIs with FastAPI',
    shortTitleBn: 'FastAPI ও Pydantic',
    shortTitleEn: 'FastAPI & Pydantic',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আধুনিক Python ব্যাকএন্ড তৈরিতে **FastAPI** সবচেয়ে দ্রুতগতির ও জনপ্রিয় ফ্রেমওয়ার্কগুলোর একটি। Python Type Hints এবং **Pydantic** ব্যবহার করে এটি স্বয়ংক্রিয়ভাবে ডেটা ভ্যালিডেশন ও ইন্টারঅ্যাক্টিভ \`/docs\` (Swagger UI) তৈরি করে দেয়!

## রুট ডিফাইন, Pydantic স্কিমা ও ভ্যালিডেশন

\`\`\`python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class ItemCreate(BaseModel):
    title: str
    price: float

@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}

@app.post("/items", status_code=201)
def create_item(item: ItemCreate):
    if item.price <= 0:
        raise HTTPException(status_code=400, detail="Price must be positive")
    return {"saved": item.title, "price": item.price}
\`\`\`

## FastAPI রান ও স্বয়ংক্রিয় ডকুমেন্টেশন

টার্মিনালে \`fastapi dev main.py\` (অথবা \`uvicorn main:app --reload\`) চালালেই ব্রাউজারে \`/docs\` ঠিকানায় লাইভ API টেস্টার খুলে যায়।

[[tip]]
FastAPI-তে **\`def\`** ফাংশন লিখলে তা স্বয়ংক্রিয়ভাবে থ্রেডপুলে চলে, আর **\`async def\`** সরাসরি নন-ব্লকিং ইভেন্ট লুপে চলে। তাই \`async def\`-এর ভেতর কখনোই ব্লকিং \`time.sleep()\` বা \`requests.get()\` রাখবে না!
[[/tip]]

## নিজে চেষ্টা করো: FastAPI রিকোয়েস্ট ভ্যালিডেশন

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simApi('valid')">POST /items (Valid JSON)</button>
<button class="alt" onclick="simApi('bad')">POST /items (price: "abc")</button>
<pre id="out"></pre>

<script>
  function simApi(kind) {
    if (kind === 'valid') document.getElementById('out').textContent = '201 Created\\n{"saved": "Mouse", "price": 750.0}';
    else document.getElementById('out').textContent = '422 Unprocessable Entity (Auto Pydantic Validation)\\n{"detail": [{"loc": ["body", "price"], "msg": "Input should be a valid number"}]}';
  }
  simApi('valid');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**FastAPI** is one of the fastest, cleanest frameworks for building modern Python APIs. By leveraging standard Python type hints and **Pydantic**, it validates incoming JSON bodies automatically and generates interactive OpenAPI docs at \`/docs\`.

## Routes, Pydantic Models & Error Responses

\`\`\`python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class ItemCreate(BaseModel):
    title: str
    price: float

@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}

@app.post("/items", status_code=201)
def create_item(item: ItemCreate):
    if item.price <= 0:
        raise HTTPException(status_code=400, detail="Price must be positive")
    return {"saved": item.title, "price": item.price}
\`\`\`

## Automatic Validation & \`/docs\`

Run \`fastapi dev main.py\` (or \`uvicorn main:app --reload\`) and open \`/docs\` in your browser for instant interactive testing.

[[tip]]
FastAPI runs plain \`def\` routes safely in a threadpool, while \`async def\` routes run directly on the async event loop. Never call blocking I/O like \`requests.get()\` inside an \`async def\` handler.
[[/tip]]

## Try It: Pydantic Validation in FastAPI

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simApi('valid')">POST /items (Valid JSON)</button>
<button class="alt" onclick="simApi('bad')">POST /items (price: "abc")</button>
<pre id="out"></pre>

<script>
  function simApi(kind) {
    if (kind === 'valid') document.getElementById('out').textContent = '201 Created\\n{"saved": "Mouse", "price": 750.0}';
    else document.getElementById('out').textContent = '422 Unprocessable Entity (Auto Pydantic Validation)\\n{"detail": [{"loc": ["body", "price"], "msg": "Input should be a valid number"}]}';
  }
  simApi('valid');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'FastAPI-তে ক্লায়েন্টের পাঠানো JSON রিকোয়েস্ট বডির টাইপ ও স্কিমা স্বয়ংক্রিয়ভাবে ভ্যালিডেট করতে কোন লাইব্রেরির `BaseModel` ব্যবহৃত হয়?',
        questionEn: 'Which library provides the `BaseModel` class that FastAPI uses for automatic request body validation?',
        explanationBn: 'FastAPI ডেটা পার্স ও ভ্যালিডেশনের জন্য Pydantic (`pydantic.BaseModel`) ব্যবহার করে এবং ভুল ইনপুটে ৪২২ এরর দেয়।',
        explanationEn: 'FastAPI integrates `pydantic.BaseModel` to validate JSON payloads and return structured 422 errors.',
        options: [
          { textBn: '`pydantic`', textEn: '`pydantic`', isCorrect: true },
          { textBn: '`sqlite3`', textEn: '`sqlite3`', isCorrect: false },
          { textBn: '`argparse`', textEn: '`argparse`', isCorrect: false },
          { textBn: '`zoneinfo`', textEn: '`zoneinfo`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'FastAPI অ্যাপ চালানোর পর কোন URL পাথে গেলে স্বয়ংক্রিয় তৈরি হওয়া ইন্টারঅ্যাক্টিভ Swagger UI ডকুমেন্টেশন দেখা যায়?',
        questionEn: 'Which built-in endpoint serves interactive Swagger API documentation out of the box in FastAPI?',
        explanationBn: 'ডিফল্টভাবে `/docs` পাথে Swagger UI এবং `/redoc` পাথে ReDoc ডকুমেন্টেশন পাওয়া যায়।',
        explanationEn: 'FastAPI automatically mounts interactive Swagger documentation at `/docs`.',
        options: [
          { textBn: '`/docs`', textEn: '`/docs`', isCorrect: true },
          { textBn: '`/admin-sql`', textEn: '`/admin-sql`', isCorrect: false },
          { textBn: '`/__init__`', textEn: '`/__init__`', isCorrect: false },
          { textBn: '`/venv`', textEn: '`/venv`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'cli-env-secrets',
    groupKey: 'py-real-world',
    sortOrder: 38,
    titleBn: 'CLI টুল (`argparse`) ও Environment Variables',
    titleEn: 'CLI Tools (`argparse`) & Environment Variables',
    shortTitleBn: 'CLI (argparse) ও Env',
    shortTitleEn: 'CLI (argparse) & Env',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `টার্মিনাল থেকে কমান্ড-লাইন আর্গুমেন্ট গ্রহণ করা অটোমেশন স্ক্রিপ্ট বানাতে Python-এর বিল্ট-ইন **\`argparse\`** মডিউল ব্যবহৃত হয়। আর API কী বা ডেটাবেজ পাসওয়ার্ড কখনোই কোডে না লিখে **Environment Variable** থেকে পড়া নিরাপদ।

## \`argparse\` দিয়ে প্রফেশনাল CLI তৈরি

\`argparse\` স্বয়ংক্রিয়ভাবে \`--help\` ডকুমেন্টেশন, টাইপ রূপান্তর এবং অজানা ফ্ল্যাগের জন্য এরর মেসেজ তৈরি করে দেয়:

\`\`\`python
import argparse

parser = argparse.ArgumentParser(description="Greet a learner")
parser.add_argument("name", help="User name")
parser.add_argument("--repeat", type=int, default=1, help="Times to print")

args = parser.parse_args()
for _ in range(args.repeat):
    print(f"Welcome, {args.name}!")
\`\`\`

## \`os.getenv()\` দিয়ে সিক্রেট পড়া

\`\`\`python
import os

api_key = os.getenv("API_KEY")
if not api_key:
    raise RuntimeError("Missing API_KEY environment variable")
\`\`\`

[[important]]
কখনোই **API Key**, পাসওয়ার্ড বা \`.env\` ফাইল সরাসরি সোর্স কোডে হার্ডকোড বা Git-এ কমিট কোরো না! সব সময় \`.env.example\` কমিট করে আসল \`.env\` \`.gitignore\`-এ রাখো।
[[/important]]

## নিজে চেষ্টা করো: \`argparse\` CLI প্যার্সিং

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simCli('run')">python app.py Nadia --repeat 2</button>
<button class="alt" onclick="simCli('help')">python app.py --help</button>
<pre id="out"></pre>

<script>
  function simCli(mode) {
    if (mode === 'run') document.getElementById('out').textContent = 'Welcome, Nadia!\\nWelcome, Nadia!';
    else document.getElementById('out').textContent = 'usage: app.py [-h] [--repeat REPEAT] name\\n\\nGreet a learner';
  }
  simCli('run');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Command-line automation scripts accept flags cleanly using Python's built-in **\`argparse\`** module, while secrets and configuration stay out of source files by reading **environment variables**.

## Building CLI Flags with \`argparse\`

\`argparse\` automatically parses positional inputs, enforces option types, and generates formatted \`--help\` output:

\`\`\`python
import argparse

parser = argparse.ArgumentParser(description="Greet a learner")
parser.add_argument("name", help="User name")
parser.add_argument("--repeat", type=int, default=1, help="Times to print")

args = parser.parse_args()
for _ in range(args.repeat):
    print(f"Welcome, {args.name}!")
\`\`\`

## Reading Secrets Safely with \`os.getenv()\`

\`\`\`python
import os

api_key = os.getenv("API_KEY")
if not api_key:
    raise RuntimeError("Missing API_KEY environment variable")
\`\`\`

[[important]]
Never hardcode API keys, database URLs, or passwords in \`.py\` files—and never commit \`.env\` to version control. Commit a placeholder \`.env.example\` and inject secrets via the environment.
[[/important]]

## Try It: \`argparse\` CLI Parser

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simCli('run')">python app.py Nadia --repeat 2</button>
<button class="alt" onclick="simCli('help')">python app.py --help</button>
<pre id="out"></pre>

<script>
  function simCli(mode) {
    if (mode === 'run') document.getElementById('out').textContent = 'Welcome, Nadia!\\nWelcome, Nadia!';
    else document.getElementById('out').textContent = 'usage: app.py [-h] [--repeat REPEAT] name\\n\\nGreet a learner';
  }
  simCli('run');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইন্টারনেট বা প্রজেক্টের কোড থেকে হার্ডকোড না করে নিরাপদে `API_KEY` পড়ার সঠিক উপায় কোনটি?',
        questionEn: 'What is the safest way to read an `API_KEY` inside a Python service without hardcoding credentials?',
        explanationBn: '`os.getenv("API_KEY")` (বা `os.environ.get("API_KEY")`) সিস্টেম এনভায়রনমেন্ট ভেরিয়েবল থেকে নিরাপদে মান পড়ে।',
        explanationEn: '`os.getenv("API_KEY")` reads secrets from the runtime environment without exposing them in git.',
        options: [
          { textBn: '`os.getenv("API_KEY")`', textEn: '`os.getenv("API_KEY")`', isCorrect: true },
          { textBn: 'সরাসরি কোডে `API_KEY = "sk-123"` লেখা', textEn: 'Hardcoding `API_KEY = "sk-123"` in `main.py`', isCorrect: false },
          { textBn: '`argparse` ফ্ল্যাগে পাসওয়ার্ড সেভ করে রাখা', textEn: 'Checking passwords into `README.md`', isCorrect: false },
          { textBn: '`json.loads("API_KEY")` কল করা', textEn: 'Calling `json.loads("API_KEY")`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`argparse` মডিউলে কোনো ফ্ল্যাগ (`--port`) পূর্ণসংখ্যা হিসেবে পার্স করতে কোন আর্গুমেন্ট যোগ করা হয়?',
        questionEn: 'In `argparse`, which argument converts a CLI flag like `--port` automatically into an integer?',
        explanationBn: '`parser.add_argument("--port", type=int)` দিলে ব্যবহারকারীর দেওয়া স্ট্রিং স্বয়ংক্রিয়ভাবে `int` হয়ে যায়।',
        explanationEn: 'Passing `type=int` instructs `argparse` to convert and validate the value as an integer.',
        options: [
          { textBn: '`type=int`', textEn: '`type=int`', isCorrect: true },
          { textBn: '`cast="int"`', textEn: '`cast="int"`', isCorrect: false },
          { textBn: '`format=int`', textEn: '`format=int`', isCorrect: false },
          { textBn: '`schema=number`', textEn: '`schema=number`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'best-practices-lint',
    groupKey: 'py-real-world',
    sortOrder: 39,
    titleBn: 'পাইথনিক কোড, PEP 8 ও `ruff` / `mypy`',
    titleEn: 'Pythonic Code, PEP 8 & `ruff` / `mypy`',
    shortTitleBn: 'PEP 8, ruff ও mypy',
    shortTitleEn: 'PEP 8, ruff & mypy',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শুধু কোড কাজ করলেই হয় না—সহকর্মীরা যেন সহজে পড়তে পারে, বাগ কম থাকে এবং স্টাইল একই রকম থাকে, সেজন্য প্রতিটি আধুনিক Python টিম **PEP 8** এবং অটোমেটেড টুল **\`ruff\`** ও **\`mypy\`** ব্যবহার করে।

## পরিচ্ছন্ন পাইথনিক (Pythonic) অভ্যাস

\`\`\`python
# অপ্রয়োজনীয় তুলনা এড়াও
if is_active:                 # ভালো (if is_active == True নয়)
    pass

if user is None:              # ভালো (is None ব্যবহার করো, == None নয়)
    pass

# ইনডেক্স ট্র্যাক করার বদলে সরাসরি ইটারেট করো
total = sum(item.price for item in cart)
\`\`\`

## \`ruff\` (লিন্টার + ফরম্যাটার) ও \`mypy\` (টাইপ চেকার)

আধুনিক Python প্রজেক্টে **\`ruff\`** মাত্র কয়েক মিলিসেকেন্ডেই অপ্রয়োজনীয় ইমপোর্ট, স্টাইল ভুল ও পটেনশিয়াল বাগ ধরে ফেলে এবং কোড ফরম্যাট করে দেয়:

\`\`\`bash
ruff check .      # লিন্টিং সমস্যা খোঁজা
ruff format .     # PEP 8 অনুযায়ী অটো-ফরম্যাট
mypy src/         # টাইপ হিন্টস যাচাই
\`\`\`

[[tip]]
গ্লোবাল নিয়ম হিসেবে ৪-স্পেস ইন্ডেন্টেশন, ভেরিয়েবল/ফাংশনে \`snake_case\`, ক্লাসে \`PascalCase\`, এবং কনস্ট্যান্টে \`UPPER_SNAKE_CASE\` মেনে চললে যেকোনো Python কোডবেসে সহজে মানিয়ে নেওয়া যায়।
[[/tip]]

## নিজে চেষ্টা করো: Pythonic বনাম Non-Pythonic

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showStyle('bad')">Non-Pythonic (Avoid)</button>
<button class="alt" onclick="showStyle('good')">Pythonic (PEP 8 + ruff)</button>
<pre id="out"></pre>

<script>
  function showStyle(s) {
    if (s === 'bad') document.getElementById('out').textContent = 'if x == None: ...\\nif flag == True: ...\\nfor i in range(len(arr)): print(arr[i])';
    else document.getElementById('out').textContent = 'if x is None: ...\\nif flag: ...\\nfor item in arr: print(item)';
  }
  showStyle('good');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Readable, consistent Python follows the **PEP 8** style guide and enforces quality automatically using fast tooling like **\`ruff\`** (linting + formatting) and **\`mypy\`** (static type checking).

## Everyday Pythonic Idioms

\`\`\`python
# Check identity against None, and rely on direct truthiness
if is_active:                 # Clean (avoid == True)
    pass

if user is None:              # Clean (always use 'is None', not '== None')
    pass

# Iterate directly or use built-ins instead of manual index counters
total = sum(item.price for item in cart)
\`\`\`

## Automated Checks with \`ruff\` & \`mypy\`

\`\`\`bash
ruff check .      # Catch unused imports, mutable defaults, style rules
ruff format .     # Auto-format files in milliseconds
mypy src/         # Verify type annotations statically
\`\`\`

[[tip]]
Follow standard PEP 8 naming conventions consistently: \`snake_case\` for variables/functions, \`PascalCase\` for classes, and \`UPPER_SNAKE_CASE\` for constants.
[[/tip]]

## Try It: Non-Pythonic vs Pythonic

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showStyle('bad')">Non-Pythonic (Avoid)</button>
<button class="alt" onclick="showStyle('good')">Pythonic (PEP 8 + ruff)</button>
<pre id="out"></pre>

<script>
  function showStyle(s) {
    if (s === 'bad') document.getElementById('out').textContent = 'if x == None: ...\\nif flag == True: ...\\nfor i in range(len(arr)): print(arr[i])';
    else document.getElementById('out').textContent = 'if x is None: ...\\nif flag: ...\\nfor item in arr: print(item)';
  }
  showStyle('good');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ভেরিয়েবল `None` কিনা তা যাচাই করার PEP 8 অনুমোদিত সঠিক উপায় কোনটি?',
        questionEn: 'What is the PEP 8 recommended way to check whether a variable equals `None`?',
        explanationBn: '`None` একটি singleton অবজেক্ট—তাই সব সময় আইডেন্টিটি চেক `if val is None:` (বা `is not None`) ব্যবহার করা হয়।',
        explanationEn: 'Because `None` is a singleton, always check identity using `if val is None:` or `is not None`.',
        options: [
          { textBn: '`if val is None:`', textEn: '`if val is None:`', isCorrect: true },
          { textBn: '`if val == None:`', textEn: '`if val == None:`', isCorrect: false },
          { textBn: '`if val.is_null():`', textEn: '`if val.is_null():`', isCorrect: false },
          { textBn: '`if typeof(val) == None:`', textEn: '`if typeof(val) == None:`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'PEP 8 অনুযায়ী Python-এ ক্লাসের নাম (Class Name) কোন কেসে লেখা হয়?',
        questionEn: 'Which naming style does PEP 8 specify for Python class names?',
        explanationBn: 'ক্লাসের নামে `PascalCase` (যেমন `OrderManager`) এবং ফাংশন ও ভেরিয়েবলে `snake_case` ব্যবহার করা হয়।',
        explanationEn: 'PEP 8 specifies `PascalCase` (`CapWords`) for classes and `snake_case` for functions/variables.',
        options: [
          { textBn: '`PascalCase` (যেমন `ExpenseReport`)', textEn: '`PascalCase` (e.g., `ExpenseReport`)', isCorrect: true },
          { textBn: '`snake_case`', textEn: '`snake_case`', isCorrect: false },
          { textBn: '`UPPER_SNAKE_CASE`', textEn: '`UPPER_SNAKE_CASE`', isCorrect: false },
          { textBn: '`kebab-case`', textEn: '`kebab-case`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'expense-cli-project',
    groupKey: 'py-real-world',
    sortOrder: 40,
    titleBn: 'ক্যাপস্টোন প্রজেক্ট: Expense Tracker CLI ও JSON রিপোর্ট',
    titleEn: 'Capstone Project: Expense Tracker CLI & JSON Report',
    shortTitleBn: 'Capstone: Expense CLI',
    shortTitleEn: 'Capstone: Expense CLI',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুরো Python 3 কোর্সে শেখা \`dataclass\`, \`pathlib\`, \`json\`, \`argparse\`, টাইপ হিন্টস ও এরর হ্যান্ডলিং একত্র করে এখন তৈরি করো একটি বাস্তবসম্মত **Expense Tracker CLI** প্রজেক্ট!

## ধাপ ১: ডেটা মডেল ও স্টোরেজ (\`tracker.py\`)

\`\`\`python
import argparse
import json
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path

DB_PATH = Path("expenses.json")

@dataclass(frozen=True)
class Expense:
    title: str
    category: str
    amount: float
    created_at: str

def load_expenses(path: Path = DB_PATH) -> list[dict]:
    if not path.exists():
        return []
    return json.loads(path.read_text(encoding="utf-8"))

def add_expense(title: str, category: str, amount: float, path: Path = DB_PATH) -> Expense:
    if amount <= 0:
        raise ValueError("Amount must be greater than 0")
    entry = Expense(
        title=title.strip(),
        category=category.strip().lower(),
        amount=round(amount, 2),
        created_at=datetime.now(timezone.utc).isoformat(),
    )
    items = load_expenses(path)
    items.append(asdict(entry))
    path.write_text(json.dumps(items, indent=2, ensure_ascii=False), encoding="utf-8")
    return entry
\`\`\`

## ধাপ ২: সামারি রিপোর্ট ও CLI ইন্টারফেস

\`\`\`python
def summarize(items: list[dict]) -> dict[str, float]:
    totals: dict[str, float] = {}
    for row in items:
        cat = row["category"]
        totals[cat] = round(totals.get(cat, 0.0) + row["amount"], 2)
    return totals

def main() -> None:
    parser = argparse.ArgumentParser(description="Expense Tracker CLI")
    sub = parser.add_subparsers(dest="cmd", required=True)

    add_p = sub.add_parser("add", help="Add a new expense")
    add_p.add_argument("title")
    add_p.add_argument("--category", default="general")
    add_p.add_argument("--amount", type=float, required=True)

    sub.add_parser("report", help="Print JSON summary")
    args = parser.parse_args()

    if args.cmd == "add":
        saved = add_expense(args.title, args.category, args.amount)
        print("Saved:", saved)
    elif args.cmd == "report":
        print(json.dumps(summarize(load_expenses()), indent=2))

if __name__ == "__main__":
    main()
\`\`\`

[[tip]]
পরবর্তী ধাপ হিসেবে \`test_tracker.py\` ফাইলে \`pytest\`-এর \`tmp_path\` ফিক্সচার ব্যবহার করে \`add_expense()\` ও \`summarize()\`-এর জন্য অটোমেটেড টেস্ট যোগ করো!
[[/tip]]

## নিজে চেষ্টা করো: Expense CLI ও JSON রিপোর্ট সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="addMock('Lunch', 'food', 180)">+ Add Lunch (৳180)</button>
<button class="alt" onclick="addMock('Python Book', 'study', 450)">+ Add Book (৳450)</button>
<button class="alt" onclick="showReport()">Run report</button>
<pre id="out"></pre>

<script>
  var rows = [{ title: 'Tea', category: 'food', amount: 40 }];
  function addMock(t, c, a) {
    rows.push({ title: t, category: c, amount: a });
    showReport();
  }
  function showReport() {
    var summary = {};
    rows.forEach(function(r) { summary[r.category] = (summary[r.category] || 0) + r.amount; });
    document.getElementById('out').textContent = 'Entries: ' + rows.length + '\\nSummary JSON: ' + JSON.stringify(summary, null, 2);
  }
  showReport();
</script>
\`\`\`

## চূড়ান্ত যাচাই কুইজ

[[quiz]]`,
    contentEn: `Put everything from this course together—\`@dataclass\`, \`pathlib\`, \`json\`, \`datetime\`, \`argparse\`, and type hints—into a complete **Expense Tracker CLI & JSON Summary Tool**.

## Step 1: Data Model & JSON Persistence (\`tracker.py\`)

\`\`\`python
import argparse
import json
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path

DB_PATH = Path("expenses.json")

@dataclass(frozen=True)
class Expense:
    title: str
    category: str
    amount: float
    created_at: str

def load_expenses(path: Path = DB_PATH) -> list[dict]:
    if not path.exists():
        return []
    return json.loads(path.read_text(encoding="utf-8"))

def add_expense(title: str, category: str, amount: float, path: Path = DB_PATH) -> Expense:
    if amount <= 0:
        raise ValueError("Amount must be greater than 0")
    entry = Expense(
        title=title.strip(),
        category=category.strip().lower(),
        amount=round(amount, 2),
        created_at=datetime.now(timezone.utc).isoformat(),
    )
    items = load_expenses(path)
    items.append(asdict(entry))
    path.write_text(json.dumps(items, indent=2, ensure_ascii=False), encoding="utf-8")
    return entry
\`\`\`

## Step 2: Category Aggregation & CLI Subcommands

\`\`\`python
def summarize(items: list[dict]) -> dict[str, float]:
    totals: dict[str, float] = {}
    for row in items:
        cat = row["category"]
        totals[cat] = round(totals.get(cat, 0.0) + row["amount"], 2)
    return totals

def main() -> None:
    parser = argparse.ArgumentParser(description="Expense Tracker CLI")
    sub = parser.add_subparsers(dest="cmd", required=True)

    add_p = sub.add_parser("add", help="Add a new expense")
    add_p.add_argument("title")
    add_p.add_argument("--category", default="general")
    add_p.add_argument("--amount", type=float, required=True)

    sub.add_parser("report", help="Print JSON summary")
    args = parser.parse_args()

    if args.cmd == "add":
        saved = add_expense(args.title, args.category, args.amount)
        print("Saved:", saved)
    elif args.cmd == "report":
        print(json.dumps(summarize(load_expenses()), indent=2))

if __name__ == "__main__":
    main()
\`\`\`

[[tip]]
Next step: add a \`test_tracker.py\` file using \`pytest\`'s built-in \`tmp_path\` fixture to test \`add_expense()\` and \`summarize()\` without touching your real \`expenses.json\`.
[[/tip]]

## Try It: Expense CLI & JSON Report Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="addMock('Lunch', 'food', 180)">+ Add Lunch (৳180)</button>
<button class="alt" onclick="addMock('Python Book', 'study', 450)">+ Add Book (৳450)</button>
<button class="alt" onclick="showReport()">Run report</button>
<pre id="out"></pre>

<script>
  var rows = [{ title: 'Tea', category: 'food', amount: 40 }];
  function addMock(t, c, a) {
    rows.push({ title: t, category: c, amount: a });
    showReport();
  }
  function showReport() {
    var summary = {};
    rows.forEach(function(r) { summary[r.category] = (summary[r.category] || 0) + r.amount; });
    document.getElementById('out').textContent = 'Entries: ' + rows.length + '\\nSummary JSON: ' + JSON.stringify(summary, null, 2);
  }
  showReport();
</script>
\`\`\`

## Final Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ক্যাপস্টোন প্রজেক্টে `Expense` ডেটাক্লাস ইনস্ট্যান্সকে JSON-এ রূপান্তরের আগে সাধারণ Python ডিকশনারিতে পরিণত করতে `dataclasses` মডিউলের কোন ফাংশন ব্যবহার করা হয়েছে?',
        questionEn: 'Which `dataclasses` helper converts an `Expense` dataclass instance into a JSON-serializable `dict`?',
        explanationBn: '`dataclasses.asdict(instance)` একটি ডেটাক্লাস অবজেক্টকে সাধারণ ডিকশনারিতে রূপান্তর করে, যাতে `json.dumps()` সরাসরি কাজ করতে পারে।',
        explanationEn: '`asdict(entry)` recursively converts a dataclass instance into a plain `dict` ready for `json.dumps()`.',
        options: [
          { textBn: '`asdict()`', textEn: '`asdict()`', isCorrect: true },
          { textBn: '`astuple()`', textEn: '`astuple()`', isCorrect: false },
          { textBn: '`to_json()`', textEn: '`to_json()`', isCorrect: false },
          { textBn: '`dict_dump()`', textEn: '`dict_dump()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`pytest` দিয়ে ফাইল-সেভ করা ফাংশন (`add_expense`) টেস্ট করার সময় আসল `expenses.json` ফাইল নষ্ট না করে অস্থায়ী ফোল্ডার পেতে কোন বিল্ট-ইন ফিক্সচার ব্যবহার করা হয়?',
        questionEn: 'Which built-in `pytest` fixture gives tests a temporary directory so testing `add_expense()` never overwrites real files?',
        explanationBn: '`tmp_path` ফিক্সচার প্রতিটি টেস্টের জন্য একটি স্বতন্ত্র অস্থায়ী `pathlib.Path` ফোল্ডার প্রদান করে।',
        explanationEn: '`tmp_path` provides an isolated temporary `pathlib.Path` directory automatically cleaned up by `pytest`.',
        options: [
          { textBn: '`tmp_path`', textEn: '`tmp_path`', isCorrect: true },
          { textBn: '`mock_disk`', textEn: '`mock_disk`', isCorrect: false },
          { textBn: '`os.sandbox`', textEn: '`os.sandbox`', isCorrect: false },
          { textBn: '`temp_json`', textEn: '`temp_json`', isCorrect: false },
        ],
      },
    ],
  },
]
