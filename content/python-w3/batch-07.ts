import type { PyChapterDef } from './types'

export const PYTHON_BATCH_07: PyChapterDef[] = [
  {
    slug: 'datetime-timezone',
    groupKey: 'py-real-world',
    sortOrder: 31,
    titleBn: 'সময় ও টাইমজোন: `datetime`, `timedelta` ও `zoneinfo`',
    titleEn: 'Dates & Timezones: `datetime`, `timedelta` & `zoneinfo`',
    shortTitleBn: 'datetime ও zoneinfo',
    shortTitleEn: 'datetime & zoneinfo',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সার্ভার লগ, সাবস্ক্রিপশন মেয়াদ বা বিশ্বজুড়ে ব্যবহারকারীদের সময় হিসাব করার জন্য Python-এ **\`datetime\`** মডিউল এবং Python 3.9+ থেকে যুক্ত বিল্ট-ইন **\`zoneinfo\`** ব্যবহার করা হয়।

## টাইমজোন-সচেতন সময় (Aware Datetime) ও \`timedelta\`

কখনোই টাইমজোনহীন \`datetime.now()\` ডেটাবেজে সেভ করো না—বরং সব সময় \`timezone.utc\` বা \`ZoneInfo("Asia/Dhaka")\` ব্যবহার করে তুলনাযোগ্য **aware datetime** তৈরি করো।

\`\`\`python
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

utc_now = datetime.now(timezone.utc)
dhaka_now = utc_now.astimezone(ZoneInfo("Asia/Dhaka"))

expiry = dhaka_now + timedelta(days=7, hours=3)
print(dhaka_now.strftime("%Y-%m-%d %H:%M %Z"))
print("ISO:", expiry.isoformat())
\`\`\`

## স্ট্রিং পার্সিং: \`fromisoformat\` ও \`strptime\`

API বা ডেটাবেজ থেকে আসা \`"2026-05-15T10:30:00+06:00"\` স্ট্রিং সরাসরি **\`datetime.fromisoformat()\`** দিয়ে অবজেক্টে রূপান্তর করা যায়, আর কাস্টম ফরম্যাটের জন্য আছে \`strptime()\`।

[[important]]
বাস্তব প্রোডাকশন অ্যাপে সব সময় ডেটাবেজে **UTC** সময়ে তারিখ সংরক্ষণ করো এবং শুধু ইউজার ইন্টারফেসে দেখানোর সময় \`astimezone(ZoneInfo(...))\` দিয়ে ব্যবহারকারীর স্থানীয় টাইমজোনে রূপান্তর করো।
[[/important]]

## নিজে চেষ্টা করো: \`timedelta\` ও টাইমজোন কনভার্টার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showTz('utc')">UTC + Asia/Dhaka</button>
<button class="alt" onclick="showTz('delta')">+ timedelta(days=7)</button>
<pre id="out"></pre>

<script>
  function showTz(mode) {
    if (mode === 'utc') document.getElementById('out').textContent = 'UTC:   2026-06-01 06:00 UTC\\nDhaka: 2026-06-01 12:00 +06';
    else document.getElementById('out').textContent = 'start: 2026-06-01\\n+ timedelta(days=7) → 2026-06-08';
  }
  showTz('utc');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Tracking server timestamps, subscription expirations, and global user schedules reliably requires Python's **\`datetime\`**, **\`timedelta\`**, and the standard-library **\`zoneinfo\`** module (added in Python 3.9).

## Timezone-Aware Dates & \`timedelta\` Math

Avoid naive timestamps (\`datetime.now()\`) in backend services. Always anchor times to \`timezone.utc\` or an IANA zone via \`ZoneInfo("Asia/Dhaka")\`:

\`\`\`python
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

utc_now = datetime.now(timezone.utc)
dhaka_now = utc_now.astimezone(ZoneInfo("Asia/Dhaka"))

expiry = dhaka_now + timedelta(days=7, hours=3)
print(dhaka_now.strftime("%Y-%m-%d %H:%M %Z"))
print("ISO:", expiry.isoformat())
\`\`\`

## Parsing Dates: \`fromisoformat\` & \`strptime\`

Standard ISO 8601 strings convert cleanly with **\`datetime.fromisoformat()\`**, while custom date layouts use \`datetime.strptime(text, fmt)\`.

[[important]]
Always store and compare timestamps in **UTC** on the backend, and convert to a user's local \`ZoneInfo\` only when formatting output for display.
[[/important]]

## Try It: Timezones & \`timedelta\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showTz('utc')">UTC + Asia/Dhaka</button>
<button class="alt" onclick="showTz('delta')">+ timedelta(days=7)</button>
<pre id="out"></pre>

<script>
  function showTz(mode) {
    if (mode === 'utc') document.getElementById('out').textContent = 'UTC:   2026-06-01 06:00 UTC\\nDhaka: 2026-06-01 12:00 +06';
    else document.getElementById('out').textContent = 'start: 2026-06-01\\n+ timedelta(days=7) → 2026-06-08';
  }
  showTz('utc');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `datetime` অবজেক্টের সাথে ঠিক ১০ দিন ও ২ ঘণ্টা যোগ করতে কোন ক্লাসটি ব্যবহার করা হয়?',
        questionEn: 'Which `datetime` module class represents a duration you can add to or subtract from a `datetime`?',
        explanationBn: '`timedelta(days=10, hours=2)` দুটি তারিখের মধ্যবর্তী সময়কাল বা যোগ-বিয়োগের জন্য ব্যবহৃত হয়।',
        explanationEn: '`timedelta(days=10, hours=2)` represents a time span for date arithmetic.',
        options: [
          { textBn: '`timedelta`', textEn: '`timedelta`', isCorrect: true },
          { textBn: '`timezone`', textEn: '`timezone`', isCorrect: false },
          { textBn: '`ZoneInfo`', textEn: '`ZoneInfo`', isCorrect: false },
          { textBn: '`strftime`', textEn: '`strftime`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'আধুনিক Python-এ অতিরিক্ত লাইব্রেরি (`pytz`) ছাড়াই স্ট্যান্ডার্ড লাইব্রেরি দিয়ে `"Asia/Dhaka"` টাইমজোন পেতে কোন মডিউল ব্যবহার হয়?',
        questionEn: 'Which standard-library class loads IANA timezones like `"Asia/Dhaka"` without third-party dependencies?',
        explanationBn: 'Python 3.9+ থেকে `from zoneinfo import ZoneInfo` বিল্ট-ইনভাবেই IANA টাইমজোন সাপোর্ট করে।',
        explanationEn: '`zoneinfo.ZoneInfo` (added in Python 3.9) provides built-in IANA timezone support.',
        options: [
          { textBn: '`zoneinfo.ZoneInfo`', textEn: '`zoneinfo.ZoneInfo`', isCorrect: true },
          { textBn: '`time.localtz`', textEn: '`time.localtz`', isCorrect: false },
          { textBn: '`math.timezone`', textEn: '`math.timezone`', isCorrect: false },
          { textBn: '`os.tzinfo`', textEn: '`os.tzinfo`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'regex-re',
    groupKey: 'py-real-world',
    sortOrder: 32,
    titleBn: 'রেগুলার এক্সপ্রেশন (`re` মডিউল)',
    titleEn: 'Regular Expressions (`re` Module)',
    shortTitleBn: 'Regex (re Module)',
    shortTitleEn: 'Regex (re Module)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `টেক্সট থেকে সব ফোন নম্বর বা ইমেইল খুঁজে বের করা, প্যাটার্ন যাচাই করা কিংবা একসাথে একাধিক ফরম্যাট বদলানোর জন্য Python-এ বিল্ট-ইন **\`re\`** মডিউল ব্যবহার করা হয়। সব Regex প্যাটার্নে **raw string (\`r"..."\`)** ব্যবহার করাই নিয়ম।

## \`re.search\`, \`re.findall\` ও \`re.sub\`

- **\`re.search(pat, text)\`**: স্ট্রিংয়ের যেকোনো জায়গায় প্রথম মিল খুঁজে \`Match\` অবজেক্ট দেয়।
- **\`re.findall(pat, text)\`**: সব মিল পাওয়া অংশ একটি **\`list\`** হিসেবে ফেরত দেয়।
- **\`re.sub(pat, repl, text)\`**: ম্যাচ হওয়া অংশ প্রতিস্থাপন করে।

\`\`\`python
import re

log = "Order #1042 paid ৳850 by user@devschool.bd (#2099 pending)"
ids = re.findall(r"#(\\d+)", log)        # ["1042", "2099"]

m = re.search(r"[\\w.-]+@[\\w.-]+\\.\\w+", log)
if m:
    print("Email:", m.group())           # user@devschool.bd

clean = re.sub(r"\\s+", " ", "Py   3   Guide")  # "Py 3 Guide"
\`\`\`

## \`re.compile()\` দিয়ে দ্রুততর ও পরিষ্কার প্যাটার্ন

একই প্যাটার্ন লুপের ভেতর হাজারবার চালাতে হলে \`pattern = re.compile(r"...")\` দিয়ে আগে কম্পাইল করে নেওয়া ভালো।

[[tip]]
ব্যাকস্ল্যাশ ডাবল করার ঝামেলা এড়াতে Regex প্যাটার্নে সব সময় র-স্ট্রিং **\`r"\\d+"\`** ব্যবহার করো, সাধারণ \`"\\d+"\` নয়!
[[/tip]]

## নিজে চেষ্টা করো: Regex প্যাটার্ন ম্যাচিং

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runRe('find')">findall(r"#\\d+")</button>
<button class="alt" onclick="runRe('sub')">re.sub(r"\\d+", "***")</button>
<pre id="out"></pre>

<script>
  var txt = 'Order #1042 confirmed for PIN 4820';
  function runRe(op) {
    if (op === 'find') document.getElementById('out').textContent = 'Text: "' + txt + '"\\nMatches: ' + JSON.stringify(txt.match(/#\\d+/g));
    else document.getElementById('out').textContent = 'Masked: "' + txt.replace(/\\d+/g, '***') + '"';
  }
  runRe('find');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Extracting structured IDs from logs, validating email formats, or normalizing messy whitespace is effortless with Python's built-in **\`re\`** module. Always write regex patterns as **raw strings (\`r"..."\`)** so backslashes reach the regex engine intact.

## Core Functions: \`search\`, \`findall\` & \`sub\`

- **\`re.search(pat, text)\`**: Scans anywhere in \`text\` and returns the first \`Match\` object (or \`None\`).
- **\`re.findall(pat, text)\`**: Returns a **\`list\`** of every non-overlapping match.
- **\`re.sub(pat, repl, text)\`**: Replaces every pattern match with \`repl\`.

\`\`\`python
import re

log = "Order #1042 paid 850 by user@devschool.bd (#2099 pending)"
ids = re.findall(r"#(\\d+)", log)        # ["1042", "2099"]

m = re.search(r"[\\w.-]+@[\\w.-]+\\.\\w+", log)
if m:
    print("Email:", m.group())           # user@devschool.bd

clean = re.sub(r"\\s+", " ", "Py   3   Guide")  # "Py 3 Guide"
\`\`\`

## Pre-Compiling Patterns with \`re.compile()\`

If you apply the same regex inside a loop or hot request path, compile it once up front with \`re.compile()\`.

[[tip]]
Always prefix regex patterns with \`r\` (raw string literal, e.g., \`r"\\d+"\`). Without \`r\`, Python treats \`\\d\` or \`\\b\` as string escape sequences first.
[[/tip]]

## Try It: Live Regex Tester

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runRe('find')">findall(r"#\\d+")</button>
<button class="alt" onclick="runRe('sub')">re.sub(r"\\d+", "***")</button>
<pre id="out"></pre>

<script>
  var txt = 'Order #1042 confirmed for PIN 4820';
  function runRe(op) {
    if (op === 'find') document.getElementById('out').textContent = 'Text: "' + txt + '"\\nMatches: ' + JSON.stringify(txt.match(/#\\d+/g));
    else document.getElementById('out').textContent = 'Masked: "' + txt.replace(/\\d+/g, '***') + '"';
  }
  runRe('find');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ফাংশনটি একটি স্ট্রিংয়ের ভেতর থেকে প্যাটার্নের সাথে মেলা **সবগুলো অংশ** একটি লিস্ট হিসেবে ফেরত দেয়?',
        questionEn: 'Which `re` function returns all non-overlapping matches in a string as a list?',
        explanationBn: '`re.findall(pattern, text)` সব ম্যাচ খুঁজে একটি লিস্ট রিটার্ন করে; আর `re.search()` শুধু প্রথম ম্যাচের `Match` অবজেক্ট দেয়।',
        explanationEn: '`re.findall()` collects every match into a list, whereas `re.search()` stops at the first match.',
        options: [
          { textBn: '`re.findall()`', textEn: '`re.findall()`', isCorrect: true },
          { textBn: '`re.match()`', textEn: '`re.match()`', isCorrect: false },
          { textBn: '`re.sub()`', textEn: '`re.sub()`', isCorrect: false },
          { textBn: '`re.search()`', textEn: '`re.search()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'Regex প্যাটার্ন লেখার সময় `r"\\d+"` এর শুরুতে `r` কেন দেওয়া হয়?',
        questionEn: 'Why should Python regex patterns be written as raw strings like `r"\\d+"`?',
        explanationBn: 'র-স্ট্রিং (`r"..."`) দিলে Python ব্যাকস্ল্যাশকে নিজে এস্কেপ না করে সরাসরি Regex ইঞ্জিনের কাছে পাঠিয়ে দেয়।',
        explanationEn: 'Raw strings prevent Python from interpreting backslashes like `\\b` or `\\n` before the regex compiler sees them.',
        options: [
          { textBn: 'যেন ব্যাকস্ল্যাশ (`\\`) Python স্ট্রিং এস্কেপ না করে সরাসরি Regex-এ যায়', textEn: 'So Python passes backslashes untouched to the regex engine', isCorrect: true },
          { textBn: 'যেন প্যাটার্নটি স্বয়ংক্রিয়ভাবে Case-Insensitive হয়', textEn: 'It makes the match case-insensitive', isCorrect: false },
          { textBn: 'যেন ফলাফল সব সময় পূর্ণসংখ্যায় রূপান্তরিত হয়', textEn: 'It casts matched digits into integers', isCorrect: false },
          { textBn: 'র-স্ট্রিং ছাড়া `re` মডিউল ইমপোর্ট হয় না', textEn: 'The `re` module rejects normal strings', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'http-apis',
    groupKey: 'py-real-world',
    sortOrder: 33,
    titleBn: 'REST API কল করা (`urllib` ও `httpx`)',
    titleEn: 'Calling REST APIs (`urllib` & `httpx`)',
    shortTitleBn: 'HTTP ও REST APIs',
    shortTitleEn: 'HTTP & REST APIs',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আবহাওয়ার ডেটা আনা, পেমেন্ট গেটওয়ে কল করা বা মাইক্রোসার্ভিসের সাথে যোগাযোগ—সব ক্ষেত্রেই Python দিয়ে **HTTP Request** পাঠাতে হয়। অতিরিক্ত প্যাকেজ ছাড়া আছে স্ট্যান্ডার্ড লাইব্রেরির **\`urllib.request\`**, আর আধুনিক প্রজেক্টে জনপ্রিয় **\`httpx\`**।

## স্ট্যান্ডার্ড লাইব্রেরি (\`urllib.request\`) ও \`timeout\`

নেটওয়ার্ক কল কখনো যেন অনন্তকাল ঝুলে না থাকে, তাই সব সময় **\`timeout\`** সেট করা বাধ্যতামূলক:

\`\`\`python
import json
import urllib.request

url = "https://api.example.com/status"
req = urllib.request.Request(url, headers={"Accept": "application/json"})

with urllib.request.urlopen(req, timeout=5) as resp:
    data = json.loads(resp.read().decode("utf-8"))
    print(resp.status, data)
\`\`\`

## আধুনিক ক্লায়েন্ট: \`httpx\` (Sync + Async)

প্রোডাকশনে \`pip install httpx\` ব্যবহার করলে \`.json()\` পার্সিং, \`raise_for_status()\` এবং \`async\` সাপোর্ট অত্যন্ত সহজে মেলে:

\`\`\`python
import httpx

with httpx.Client(timeout=5.0) as client:
    r = client.get("https://api.example.com/users", params={"page": 1})
    r.raise_for_status()         # 4xx বা 5xx হলে সরাসরি Exception ছোড়ে
    users = r.json()
\`\`\`

[[warn]]
কখনোই **\`timeout\` ছাড়া** HTTP রিকোয়েস্ট পাঠিও না! রিমোট সার্ভার সাড়া না দিলে তোমার পুরো প্রোগ্রাম বা সার্ভার ওয়ার্কার আজীবনের জন্য আটকে (hang) যেতে পারে।
[[/warn]]

## নিজে চেষ্টা করো: HTTP স্ট্যাটাস ও \`raise_for_status()\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simHttp(200)">GET /users (200 OK)</button>
<button class="alt" onclick="simHttp(404)">GET /missing (404)</button>
<pre id="out"></pre>

<script>
  function simHttp(code) {
    if (code === 200) document.getElementById('out').textContent = 'HTTP 200 OK\\nr.json() → [{"id": 1, "name": "Nadia"}]';
    else document.getElementById('out').textContent = 'HTTP 404 Not Found\\nr.raise_for_status() → httpx.HTTPStatusError!';
  }
  simHttp(200);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Fetching weather feeds, querying GitHub, or talking to AI backends requires making **HTTP requests**. Python ships with **\`urllib.request\`** out of the box, while modern applications commonly install **\`httpx\`** for ergonomic sync and async APIs.

## Standard Library Requests with \`urllib.request\`

Always set an explicit **\`timeout\`** so a stalled remote server never hangs your worker indefinitely:

\`\`\`python
import json
import urllib.request

url = "https://api.example.com/status"
req = urllib.request.Request(url, headers={"Accept": "application/json"})

with urllib.request.urlopen(req, timeout=5) as resp:
    data = json.loads(resp.read().decode("utf-8"))
    print(resp.status, data)
\`\`\`

## Modern HTTP with \`httpx\`

With \`httpx\`, query params, connection pooling, JSON decoding, and HTTP error checking fit in four readable lines:

\`\`\`python
import httpx

with httpx.Client(timeout=5.0) as client:
    r = client.get("https://api.example.com/users", params={"page": 1})
    r.raise_for_status()         # Raises HTTPStatusError on 4xx/5xx
    users = r.json()
\`\`\`

[[warn]]
Never omit the **\`timeout\`** parameter on outbound network calls. Without a timeout, an unresponsive endpoint can block your process indefinitely.
[[/warn]]

## Try It: HTTP Status & \`raise_for_status()\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simHttp(200)">GET /users (200 OK)</button>
<button class="alt" onclick="simHttp(404)">GET /missing (404)</button>
<pre id="out"></pre>

<script>
  function simHttp(code) {
    if (code === 200) document.getElementById('out').textContent = 'HTTP 200 OK\\nr.json() → [{"id": 1, "name": "Nadia"}]';
    else document.getElementById('out').textContent = 'HTTP 404 Not Found\\nr.raise_for_status() → httpx.HTTPStatusError!';
  }
  simHttp(200);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সার্ভার থেকে `404` বা `500` এরর স্ট্যাটাস এলে সাথে সাথেই Exception ছুড়ে দিতে `httpx` রেসপন্স অবজেক্টে কোন মেথড কল করা হয়?',
        questionEn: 'Which method on an `httpx` (or `requests`) response raises an exception automatically for `4xx` or `5xx` status codes?',
        explanationBn: '`response.raise_for_status()` স্ট্যাটাস কোড সফল (2xx) না হলেই `HTTPStatusError` এক্সসেপশন থ্রো করে।',
        explanationEn: 'Calling `response.raise_for_status()` throws an exception whenever the HTTP status is 4xx or 5xx.',
        options: [
          { textBn: '`r.raise_for_status()`', textEn: '`r.raise_for_status()`', isCorrect: true },
          { textBn: '`r.check_json()`', textEn: '`r.check_json()`', isCorrect: false },
          { textBn: '`r.timeout()`', textEn: '`r.timeout()`', isCorrect: false },
          { textBn: '`r.throw_error()`', textEn: '`r.throw_error()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'বাইরের HTTP API কল করার সময় সব সময় `timeout=5` দেওয়া জরুরি কেন?',
        questionEn: 'Why should every outbound HTTP request specify an explicit `timeout`?',
        explanationBn: 'রিমোট সার্ভার সাড়া না দিলে `timeout` না থাকলে প্রোগ্রাম আজীবনের জন্য আটকে (hang) থাকতে পারে।',
        explanationEn: 'Without a timeout, a hung network connection can stall your thread or worker forever.',
        options: [
          { textBn: 'যেন রিমোট সার্ভার সাড়া না দিলে অ্যাপ অনির্দিষ্টকাল আটকে না থাকে', textEn: 'To prevent unresponsive servers from hanging your app indefinitely', isCorrect: true },
          { textBn: 'যেন ডেটা স্বয়ংক্রিয়ভাবে দ্রুত ডাউনলোড হয়', textEn: 'To increase network bandwidth speed', isCorrect: false },
          { textBn: 'যেন সার্ভার HTTPS ব্যবহার করতে বাধ্য হয়', textEn: 'To upgrade HTTP connections to HTTPS', isCorrect: false },
          { textBn: 'কারণ Python-এ `timeout` না দিলে `SyntaxError` হয়', textEn: 'Because omitting `timeout` is a `SyntaxError`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'async-asyncio',
    groupKey: 'py-real-world',
    sortOrder: 34,
    titleBn: 'Async Python (`async / await` ও `asyncio`)',
    titleEn: 'Async Python (`async / await` & `asyncio`)',
    shortTitleBn: 'async / await ও asyncio',
    shortTitleEn: 'async / await & asyncio',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `যদি তোমার স্ক্রিপ্টকে ১০টি আলাদা API থেকে ডেটা আনতে হয় এবং প্রতিটি কল ১ সেকেন্ড সময় নেয়, তাহলে একটার পর একটা করলে ১০ সেকেন্ড লাগবে। কিন্তু **\`asyncio\`** দিয়ে একসাথে চালালে (Concurrency) মাত্র **১ সেকেন্ডেই** সব কাজ শেষ!

## \`async def\`, \`await\` ও \`asyncio.gather()\`

**\`async def\`** একটি **coroutine** তৈরি করে। \`asyncio.run(main())\` ইভেন্ট লুপ চালু করে, আর **\`asyncio.gather()\`** একাধিক coroutine একসাথে সমান্তরালে চালায়:

\`\`\`python
import asyncio

async def fetch_item(name: str, delay: float) -> str:
    await asyncio.sleep(delay)    # Non-blocking অপেক্ষা
    return f"Fetched {name}"

async def main() -> None:
    results = await asyncio.gather(
        fetch_item("Users", 1.0),
        fetch_item("Orders", 1.0),
    )
    print(results)                # ~১ সেকেন্ডেই দুটি শেষ!

asyncio.run(main())
\`\`\`

## কখন \`asyncio\` আর কখন নয়?

API কল বা ডেটাবেজ কুয়েরির মতো **I/O-bound** কাজে \`asyncio\` দুর্দান্ত। তবে ভারী গাণিতিক হিসাব (**CPU-bound**) বা \`time.sleep()\` ইভেন্ট লুপ ব্লক করে—\`async\` ফাংশনের ভেতর সব সময় \`await asyncio.sleep()\` ব্যবহার করো, \`time.sleep()\` নয়!

[[warn]]
একটি \`async def\` ফাংশনকে \`await\` ছাড়া শুধু \`fetch_item("A", 1)\` হিসেবে কল করলে কোড রান হবে না—বরং এটি শুধু একটি coroutine অবজেক্ট দেবে এবং \`RuntimeWarning: coroutine was never awaited\` দেখাবে!
[[/warn]]

## নিজে চেষ্টা করো: Sequential বনাম \`asyncio.gather()\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simAsync('seq')">Sequential (await 1 by 1)</button>
<button class="alt" onclick="simAsync('gather')">asyncio.gather(task1, task2, task3)</button>
<pre id="out"></pre>

<script>
  function simAsync(mode) {
    if (mode === 'seq') document.getElementById('out').textContent = '1s + 1s + 1s = ~3.0s total (একটার পর একটা)';
    else document.getElementById('out').textContent = 'Running 3 I/O tasks concurrently...\\nAll finished in ~1.0s!';
  }
  simAsync('gather');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If your script fetches data from 10 APIs that each take 1 second, doing them sequentially takes 10 seconds. With **\`asyncio\`** and **\`async / await\`**, Python overlaps the network wait time so all 10 finish in ~1 second.

## Coroutines, \`await\` & \`asyncio.gather()\`

Defining a function with **\`async def\`** creates a coroutine function. Run the top-level entrypoint with \`asyncio.run(main())\` and schedule tasks concurrently with **\`asyncio.gather()\`**:

\`\`\`python
import asyncio

async def fetch_item(name: str, delay: float) -> str:
    await asyncio.sleep(delay)    # Yields control cleanly while waiting
    return f"Fetched {name}"

async def main() -> None:
    results = await asyncio.gather(
        fetch_item("Users", 1.0),
        fetch_item("Orders", 1.0),
    )
    print(results)                # Both finish in ~1.0s total

asyncio.run(main())
\`\`\`

## I/O-Bound Concurrency vs Blocking Calls

\`asyncio\` excels at **I/O-bound** work (HTTP clients, async DB drivers like \`asyncpg\`, WebSockets). Never call blocking \`time.sleep()\` inside an \`async def\`—it freezes the entire event loop. Always use \`await asyncio.sleep()\`.

[[warn]]
Calling an \`async def\` function without \`await\` does not execute its body—it returns a coroutine object and triggers \`RuntimeWarning: coroutine ... was never awaited\`.
[[/warn]]

## Try It: Sequential vs \`asyncio.gather()\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="simAsync('seq')">Sequential (await 1 by 1)</button>
<button class="alt" onclick="simAsync('gather')">asyncio.gather(task1, task2, task3)</button>
<pre id="out"></pre>

<script>
  function simAsync(mode) {
    if (mode === 'seq') document.getElementById('out').textContent = '1s + 1s + 1s = ~3.0s total';
    else document.getElementById('out').textContent = 'Running 3 I/O tasks concurrently...\\nAll finished in ~1.0s!';
  }
  simAsync('gather');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একাধিক coroutine টাস্ক একসাথে সমান্তরালে চালিয়ে সবগুলোর ফলাফল পেতে কোন ফাংশনটি ব্যবহার করা হয়?',
        questionEn: 'Which `asyncio` function runs multiple coroutines concurrently and collects all their results?',
        explanationBn: '`await asyncio.gather(t1, t2)` সব coroutine একসাথে চালায় এবং ফলাফলের একটি তালিকা ফেরত দেয়।',
        explanationEn: '`asyncio.gather(...)` schedules multiple awaitables concurrently and returns a list of results.',
        options: [
          { textBn: '`asyncio.gather()`', textEn: '`asyncio.gather()`', isCorrect: true },
          { textBn: '`asyncio.block()`', textEn: '`asyncio.block()`', isCorrect: false },
          { textBn: '`time.sleep()`', textEn: '`time.sleep()`', isCorrect: false },
          { textBn: '`asyncio.sync()`', textEn: '`asyncio.sync()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একটি `async def` ফাংশনের ভেতর কিছুক্ষণ অপেক্ষা করতে `time.sleep(1)` ব্যবহার করা উচিত নয় কেন?',
        questionEn: 'Why should you avoid calling `time.sleep(1)` inside an `async def` coroutine?',
        explanationBn: '`time.sleep()` পুরো থ্রেড ও ইভেন্ট লুপকে ব্লক করে রাখে—তাই অন্য কোনো async টাস্ক সেই সময় চলতে পারে না; বরং `await asyncio.sleep(1)` দিতে হয়।',
        explanationEn: '`time.sleep()` blocks the entire event loop thread; `await asyncio.sleep()` yields so other tasks keep running.',
        options: [
          { textBn: 'এটি পুরো event loop ব্লক করে ফেলে (পরিবর্তে `await asyncio.sleep()` দিতে হয়)', textEn: 'It blocks the entire event loop (use `await asyncio.sleep()` instead)', isCorrect: true },
          { textBn: 'কারণ `time` মডিউল Python 3-এ বাদ দেওয়া হয়েছে', textEn: 'Because the `time` module was removed in Python 3', isCorrect: false },
          { textBn: 'কারণ `time.sleep(1)` মাত্র ১ মিলিসেকেন্ড অপেক্ষা করে', textEn: 'Because `time.sleep(1)` waits only 1 millisecond', isCorrect: false },
          { textBn: 'এটি কোডকে মাল্টিপ্রসেসিংয়ে পাঠিয়ে দেয়', textEn: 'It spawns heavy OS subprocesses automatically', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'testing-pytest',
    groupKey: 'py-real-world',
    sortOrder: 35,
    titleBn: 'ইউনিট টেস্টিং: `pytest` এবং `assert`',
    titleEn: 'Unit Testing with `pytest` & `assert`',
    shortTitleBn: 'Testing ও pytest',
    shortTitleEn: 'Testing & pytest',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কোড পরিবর্তন করার পর পুরোনো ফিচার ঠিক কাজ করছে কিনা তা যাচাই করার সেরা উপায় হলো স্বয়ংক্রিয় **Unit Testing**। Python জগতে সবচেয়ে জনপ্রিয় ও সহজ টেস্টিং ফ্রেমওয়ার্ক হলো **\`pytest\`**।

## \`test_*.py\` ফাইল, \`assert\` ও \`pytest.raises\`

\`pytest\` স্বয়ংক্রিয়ভাবে \`test_\` দিয়ে শুরু হওয়া ফাইল ও ফাংশন খুঁজে বের করে। কোনো ক্লাস বা জটিল অ্যাসার্শন ছাড়াই সাধারণ **\`assert\`** ব্যবহার করা যায়:

\`\`\`python
# test_pricing.py
import pytest

def apply_discount(price: float, pct: int) -> float:
    if pct < 0 or pct > 100:
        raise ValueError("Invalid percentage")
    return price * (1 - pct / 100)

def test_valid_discount():
    assert apply_discount(1000, 20) == 800.0

def test_invalid_discount_raises():
    with pytest.raises(ValueError):
        apply_discount(1000, 150)
\`\`\`

## \`@pytest.fixture\` ও \`@pytest.mark.parametrize\`

প্রতিটি টেস্টে একই সেটআপ কোড না লিখে \`@pytest.fixture\` দিয়ে পুনঃব্যবহারযোগ্য ডেটা তৈরি করা যায়, এবং \`@pytest.mark.parametrize\` দিয়ে একসাথে অনেকগুলো ইনপুট টেস্ট করা যায়।

[[tip]]
ফ্লোটিং-পয়েন্ট সংখ্যার (\`0.1 + 0.2 == 0.3\`) তুলনায় সরাসরি \`==\` না লিখে **\`assert res == pytest.approx(0.3)\`** ব্যবহার করো।
[[/tip]]

## নিজে চেষ্টা করো: \`pytest\` রান আউটপুট

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runPytest('pass')">pytest -v (All Pass)</button>
<button class="alt" onclick="runPytest('fail')">Assertion Failure Diff</button>
<pre id="out"></pre>

<script>
  function runPytest(s) {
    if (s === 'pass') document.getElementById('out').textContent = 'test_pricing.py::test_valid_discount PASSED\\ntest_pricing.py::test_invalid_discount_raises PASSED\\n====== 2 passed in 0.04s ======';
    else document.getElementById('out').textContent = 'AssertionError: assert 750.0 == 800.0\\n + where 750.0 = apply_discount(1000, 25)';
  }
  runPytest('pass');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Automated tests let you refactor confidently without breaking existing features. Across the Python ecosystem, **\`pytest\`** is the go-to testing framework because it turns plain **\`assert\`** statements into rich failure diffs.

## Naming Tests, \`assert\` & \`pytest.raises\`

\`pytest\` automatically discovers files and functions starting with \`test_\`. Use plain \`assert\` for values and \`with pytest.raises(...):\` to assert expected exceptions:

\`\`\`python
# test_pricing.py
import pytest

def apply_discount(price: float, pct: int) -> float:
    if pct < 0 or pct > 100:
        raise ValueError("Invalid percentage")
    return price * (1 - pct / 100)

def test_valid_discount():
    assert apply_discount(1000, 20) == 800.0

def test_invalid_discount_raises():
    with pytest.raises(ValueError):
        apply_discount(1000, 150)
\`\`\`

## Fixtures & Parametrized Test Cases

Share reusable test setup cleanly with **\`@pytest.fixture\`**, and run one test function against multiple input/output cases with **\`@pytest.mark.parametrize\`**.

[[tip]]
When asserting floating-point arithmetic (such as \`0.1 + 0.2\`), use **\`assert total == pytest.approx(0.3)\`** instead of exact \`==\` equality.
[[/tip]]

## Try It: \`pytest\` Output Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runPytest('pass')">pytest -v (All Pass)</button>
<button class="alt" onclick="runPytest('fail')">Assertion Failure Diff</button>
<pre id="out"></pre>

<script>
  function runPytest(s) {
    if (s === 'pass') document.getElementById('out').textContent = 'test_pricing.py::test_valid_discount PASSED\\ntest_pricing.py::test_invalid_discount_raises PASSED\\n====== 2 passed in 0.04s ======';
    else document.getElementById('out').textContent = 'AssertionError: assert 750.0 == 800.0\\n + where 750.0 = apply_discount(1000, 25)';
  }
  runPytest('pass');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ফাংশন ভুল ইনপুটে প্রত্যাশিত `ValueError` ছুড়ছে কিনা তা `pytest`-এ কীভাবে যাচাই করা হয়?',
        questionEn: 'How do you assert in `pytest` that calling a function raises an expected `ValueError`?',
        explanationBn: '`with pytest.raises(ValueError):` কনটেক্সট ম্যানেজারের ভেতর কল করলে `ValueError` না উঠলে টেস্টটি ফেইল হয়।',
        explanationEn: 'Wrap the call inside `with pytest.raises(ValueError):`; if no `ValueError` is raised, the test fails.',
        options: [
          { textBn: '`with pytest.raises(ValueError):`', textEn: '`with pytest.raises(ValueError):`', isCorrect: true },
          { textBn: '`assert raises ValueError`', textEn: '`assert raises ValueError`', isCorrect: false },
          { textBn: '`pytest.expect_crash(ValueError)`', textEn: '`pytest.expect_crash(ValueError)`', isCorrect: false },
          { textBn: '`try: ... except ValueError: assert True`', textEn: '`try: ... except ValueError: assert True` (ignores missing error)', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`pytest` স্বয়ংক্রিয়ভাবে টেস্ট ফাংশন খুঁজে পেতে হলে ফাংশনটির নাম সাধারণত কী দিয়ে শুরু করতে হয়?',
        questionEn: 'By default, what prefix must Python test functions have for `pytest` to discover and run them?',
        explanationBn: '`pytest` কনভেনশন অনুযায়ী ফাইল (`test_*.py`) এবং ফাংশনের নাম (`def test_...():`) অবশ্যই `test_` দিয়ে শুরু হয়।',
        explanationEn: '`pytest` automatically discovers functions named `test_*` inside `test_*.py` or `*_test.py` files.',
        options: [
          { textBn: '`test_` (যেমন `def test_login():`)', textEn: '`test_` (e.g., `def test_login():`)', isCorrect: true },
          { textBn: '`check_`', textEn: '`check_`', isCorrect: false },
          { textBn: '`spec_`', textEn: '`spec_`', isCorrect: false },
          { textBn: '`unit_`', textEn: '`unit_`', isCorrect: false },
        ],
      },
    ],
  },
]
