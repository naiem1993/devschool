import type { SqlChapterDef } from './types'

export const SQL_BATCH_04: SqlChapterDef[] = [
  // 16. Self Joins & CROSS JOIN
  {
    slug: 'self-cross-joins',
    groupKey: 'sql-joins',
    sortOrder: 16,
    titleBn: 'Self Join ও CROSS JOIN',
    titleEn: 'Self Joins & CROSS JOIN',
    shortTitleBn: 'Self ও CROSS Join',
    shortTitleEn: 'Self & CROSS Join',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সব সময় দুটি আলাদা টেবিলই জয়েন করতে হয় না—মাঝেমধ্যে **একই টেবিলকে নিজের সাথেই** জয়েন করতে হয় (**Self Join**), যেমন কর্মচারীর টেবিল থেকে কার ম্যানেজার কে তা বের করা। আবার **\`CROSS JOIN\`** দুটি টেবিলের প্রতিটি সারির সাথে অপর টেবিলের প্রতিটি সারির সব সম্ভাব্য জোড়া (Cartesian product) তৈরি করে।

## Self Join কখন লাগে?

যখন কোনো টেবিলের একটি কলাম একই টেবিলের \`id\`-কে নির্দেশ করে (যেমন \`employees.manager_id -> employees.id\`), তখন আলাদা অ্যালিয়াস (\`e\` এবং \`m\`) দিয়ে একই টেবিলকে দুইবার যোগ করতে হয়:

\`\`\`text
-- কর্মচারীর নাম ও তার ম্যানেজারের নাম একসাথে দেখাও
SELECT
  e.id,
  e.full_name AS employee,
  COALESCE(m.full_name, 'Top Level') AS manager
FROM employees e
LEFT JOIN employees m
  ON e.manager_id = m.id
ORDER BY e.id;
\`\`\`

## \`CROSS JOIN\` দিয়ে সব কম্বিনেশন তৈরি

ধরো একটি ই-কমার্স অ্যাপে ৩টি সাইজ (\`S\`, \`M\`, \`L\`) আর ২টি রঙ (\`Black\`, \`Navy\`) আছে। প্রতিটি সম্ভাব্য SKU ভ্যারিয়েন্ট বানাতে \`CROSS JOIN\` কোনো \`ON\` শর্ত ছাড়াই সব জোড়া তৈরি করে:

\`\`\`text
-- সব সাইজ × রঙের কম্বিনেশন তৈরি
SELECT
  s.size_code,
  c.color_name,
  s.size_code || '-' || UPPER(c.color_name) AS sku_variant
FROM sizes s
CROSS JOIN colors c;
\`\`\`

[[tip]]
বড় দুটি টেবিলে ভুলে \`CROSS JOIN\` চালালে সারির সংখ্যা গুণ হয়ে যায় (যেমন ১০,০০০ × ১০,০০০ = ১০ কোটি সারি!)—তাই \`CROSS JOIN\` কেবল সাইজ, তারিখ রেঞ্জ বা ছোট lookup টেবিলের ক্ষেত্রেই ব্যবহার করো।
[[/tip]]

## TryIt: Self Join ও CROSS JOIN সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="showSelf()">Self Join (Org Tree)</button>
<button class="alt" onclick="showCross()">CROSS JOIN (SKU Grid)</button>
<pre id="out"></pre>

<script>
  const staff = [
    { id: 1, name: 'Tariq', mgr: null },
    { id: 2, name: 'Nadia', mgr: 1 },
    { id: 3, name: 'Rafi', mgr: 2 }
  ];
  function showSelf() {
    document.getElementById('out').textContent = staff
      .map(e => {
        const m = staff.find(x => x.id === e.mgr);
        return e.name + ' → Manager: ' + (m ? m.name : 'Top Level');
      })
      .join('\\n');
  }
  function showCross() {
    const sizes = ['S', 'M', 'L'];
    const colors = ['Black', 'Navy'];
    const rows = [];
    for (const s of sizes) for (const c of colors) rows.push(s + ' × ' + c + ' → ' + s + '-' + c.toUpperCase());
    document.getElementById('out').textContent = rows.join('\\n');
  }
  showSelf();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Not every join connects two separate tables. A **Self Join** joins a table back to itself—ideal for hierarchies like employees and managers or referral trees—while a **\`CROSS JOIN\`** pairs every row of table A with every row of table B.

## Hierarchy Queries with Self Join

When a table references its own primary key (such as \`employees.manager_id -> employees.id\`), give the table two distinct aliases (\`e\` and \`m\`) so SQL treats them as two logical sides:

\`\`\`text
-- List every employee alongside their manager's name
SELECT
  e.id,
  e.full_name AS employee,
  COALESCE(m.full_name, 'Top Level') AS manager
FROM employees e
LEFT JOIN employees m
  ON e.manager_id = m.id
ORDER BY e.id;
\`\`\`

## Generating Combinations with \`CROSS JOIN\`

Need all combinations of product sizes and colors for an inventory matrix? \`CROSS JOIN\` takes no \`ON\` condition and returns the Cartesian product:

\`\`\`text
-- Pair every size with every color (3 × 2 = 6 variants)
SELECT
  s.size_code,
  c.color_name,
  s.size_code || '-' || UPPER(c.color_name) AS sku_variant
FROM sizes s
CROSS JOIN colors c;
\`\`\`

[[tip]]
Be careful with \`CROSS JOIN\` on large tables—10,000 rows crossed with 10,000 rows explodes to 100 million output rows. Reserve it for small lookup sets or date-series generation.
[[/tip]]

## Try It: Self Join vs CROSS JOIN

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="showSelf()">Self Join (Org Tree)</button>
<button class="alt" onclick="showCross()">CROSS JOIN (SKU Grid)</button>
<pre id="out"></pre>

<script>
  const staff = [
    { id: 1, name: 'Tariq', mgr: null },
    { id: 2, name: 'Nadia', mgr: 1 },
    { id: 3, name: 'Rafi', mgr: 2 }
  ];
  function showSelf() {
    document.getElementById('out').textContent = staff
      .map(e => {
        const m = staff.find(x => x.id === e.mgr);
        return e.name + ' → Manager: ' + (m ? m.name : 'Top Level');
      })
      .join('\\n');
  }
  function showCross() {
    const sizes = ['S', 'M', 'L'];
    const colors = ['Black', 'Navy'];
    const rows = [];
    for (const s of sizes) for (const c of colors) rows.push(s + ' × ' + c + ' → ' + s + '-' + c.toUpperCase());
    document.getElementById('out').textContent = rows.join('\\n');
  }
  showSelf();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একই `employees` টেবিলকে নিজেদের সাথে Self Join করার সময় কেন দুটি আলাদা টেবিল অ্যালিয়াস (যেমন `e` ও `m`) দিতে হয়?',
        questionEn: 'Why must you assign two different aliases (such as `e` and `m`) when performing a self join on `employees`?',
        explanationBn: 'একই টেবিলের নাম দুবার থাকলে অ্যাম্বিগিউটি (ambiguity) তৈরি হয়—আলাদা অ্যালিয়াস `e.manager_id = m.id` এভাবে কর্মচারী ও ম্যানেজার পক্ষ আলাদা করে চেনায়।',
        explanationEn: 'Aliases distinguish the two logical instances of the same table so columns like `e.manager_id` and `m.id` are unambiguous.',
        options: [
          { textBn: 'কর্মচারী ও ম্যানেজার পক্ষের কলাম আলাদা করে চিনতে অ্যালিয়াস অপরিহার্য', textEn: 'To distinguish the two logical instances of the same table without ambiguity', isCorrect: true },
          { textBn: 'SQL স্বয়ংক্রিয়ভাবে ডেটা ডুপ্লিকেট মুছে ফেলার জন্য', textEn: 'Aliases automatically deduplicate identical rows', isCorrect: false },
          { textBn: 'Self Join কেবল `RIGHT JOIN` ছাড়া কাজ করে না', textEn: 'Self joins only parse with `RIGHT JOIN`', isCorrect: false },
          { textBn: 'অ্যালিয়াস না দিলে কোয়েরি রান হয়, কিন্তু সব মান `0` আসে', textEn: 'Without aliases all columns return `0`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`4` সারির একটি টেবিল এবং `5` সারির আরেকটি টেবিলের মধ্যে `CROSS JOIN` চালালে মোট কতটি সারি তৈরি হবে?',
        questionEn: 'How many rows are returned when a 4-row table is `CROSS JOIN`ed with a 5-row table?',
        explanationBn: '`CROSS JOIN` কার্তেসীয় গুণফল (`4 × 5 = 20`) তৈরি করে।',
        explanationEn: '`CROSS JOIN` returns the Cartesian product: `4 × 5 = 20` rows.',
        options: [
          { textBn: '`20`টি সারি', textEn: '`20` rows', isCorrect: true },
          { textBn: '`9`টি সারি', textEn: '`9` rows', isCorrect: false },
          { textBn: '`4`টি সারি', textEn: '`4` rows', isCorrect: false },
          { textBn: '`5`টি সারি', textEn: '`5` rows', isCorrect: false },
        ],
      },
    ],
  },

  // 17. UNION, INTERSECT & EXCEPT
  {
    slug: 'union-set-ops',
    groupKey: 'sql-joins',
    sortOrder: 17,
    titleBn: 'UNION, INTERSECT ও EXCEPT',
    titleEn: 'UNION, INTERSECT & EXCEPT',
    shortTitleBn: 'UNION ও Set Ops',
    shortTitleEn: 'UNION & Set Ops',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `\`JOIN\` যেখানে দুটি টেবিলের কলামগুলোকে পাশাপাশি (horizontally) জুড়ে দেয়, সেখানে **Set Operations** দুটি আলাদা \`SELECT\` কোয়েরির ফলাফলকে **উপর-নিচে (vertically)** একত্র বা তুলনা করে। PostgreSQL-এ মূলত তিনটি সেট অপারেটর রয়েছে: **\`UNION\`**, **\`INTERSECT\`** এবং **\`EXCEPT\`**।

## \`UNION\` বনাম \`UNION ALL\`

- **\`UNION\`**: দুটি ফলাফল এক করে এবং ডুপ্লিকেট সারিগুলো বাদ দেয় (অতিরিক্ত sort/hash খরচ হয়)।
- **\`UNION ALL\`**: ডুপ্লিকেট না সরিয়ে সরাসরি সব সারি জুড়ে দেয়—তাই পারফরম্যান্স অনেক দ্রুত!

\`\`\`text
-- অ্যাক্টিভ ও আর্কাইভড ক্রেতাদের ইমেইল এক তালিকায় আনা
SELECT email, 'active' AS source FROM active_users
UNION ALL
SELECT email, 'archived' AS source FROM archived_users
ORDER BY email;
\`\`\`

## \`INTERSECT\` ও \`EXCEPT\` দিয়ে তুলনা

\`\`\`text
-- যে ইমেইলগুলো ওয়েব এবং মোবাইল উভয় অ্যাপেই আছে (কমন)
SELECT email FROM web_signups
INTERSECT
SELECT email FROM mobile_signups;

-- যারা নিউজলেটারে আছে, কিন্তু কখনো অর্ডার করেনি (পার্থক্য)
SELECT email FROM newsletter_subscribers
EXCEPT
SELECT email FROM paid_customers;
\`\`\`

[[warning]]
সেট অপারেটর চালাতে হলে প্রতিটি \`SELECT\` স্টেটমেন্টে **সমান সংখ্যক কলাম** এবং একই অবস্থানে **সামঞ্জস্যপূর্ণ ডেটা টাইপ** থাকা বাধ্যতামূলক; প্রয়োজনে প্রথম কোয়েরিতে কলামের অ্যালিয়াস দেবে (চূড়ান্ত হেডার প্রথম কোয়েরি থেকেই আসে)।
[[/warning]]

## TryIt: Set Operations এক্সপ্লোরার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="op('UNION')">UNION</button>
<button class="alt" onclick="op('UNION ALL')">UNION ALL</button>
<button class="alt" onclick="op('INTERSECT')">INTERSECT</button>
<button class="alt" onclick="op('EXCEPT')">EXCEPT</button>
<pre id="out"></pre>

<script>
  const web = ['a@x.com', 'b@x.com', 'c@x.com'];
  const app = ['b@x.com', 'd@x.com'];
  function op(kind) {
    let res = [];
    if (kind === 'UNION') res = Array.from(new Set([...web, ...app]));
    else if (kind === 'UNION ALL') res = [...web, ...app];
    else if (kind === 'INTERSECT') res = web.filter(x => app.includes(x));
    else res = web.filter(x => !app.includes(x));
    document.getElementById('out').textContent = kind + ' → [' + res.join(', ') + ']';
  }
  op('UNION');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `While joins merge columns horizontally across tables, **set operators** stack or compare entire \`SELECT\` result sets vertically. PostgreSQL supports three main operators: **\`UNION\`**, **\`INTERSECT\`**, and **\`EXCEPT\`**.

## \`UNION\` vs \`UNION ALL\`

- **\`UNION\`** combines both query outputs and deduplicates matching rows (requiring an extra distinct pass).
- **\`UNION ALL\`** appends rows directly without deduplicating, making it significantly faster whenever duplicates are impossible or acceptable.

\`\`\`text
-- Combine active and archived customer emails vertically
SELECT email, 'active' AS source FROM active_users
UNION ALL
SELECT email, 'archived' AS source FROM archived_users
ORDER BY email;
\`\`\`

## Comparing Sets with \`INTERSECT\` & \`EXCEPT\`

\`\`\`text
-- Emails present in BOTH lists
SELECT email FROM web_signups
INTERSECT
SELECT email FROM mobile_signups;

-- Emails in newsletter_subscribers that are NOT in paid_customers
SELECT email FROM newsletter_subscribers
EXCEPT
SELECT email FROM paid_customers;
\`\`\`

[[warning]]
Every query participating in a set operation must return the **exact same number of columns** with compatible data types in matching positions. Output column names always come from the first \`SELECT\`.
[[/warning]]

## Try It: Compare Set Operators

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="op('UNION')">UNION</button>
<button class="alt" onclick="op('UNION ALL')">UNION ALL</button>
<button class="alt" onclick="op('INTERSECT')">INTERSECT</button>
<button class="alt" onclick="op('EXCEPT')">EXCEPT</button>
<pre id="out"></pre>

<script>
  const web = ['a@x.com', 'b@x.com', 'c@x.com'];
  const app = ['b@x.com', 'd@x.com'];
  function op(kind) {
    let res = [];
    if (kind === 'UNION') res = Array.from(new Set([...web, ...app]));
    else if (kind === 'UNION ALL') res = [...web, ...app];
    else if (kind === 'INTERSECT') res = web.filter(x => app.includes(x));
    else res = web.filter(x => !app.includes(x));
    document.getElementById('out').textContent = kind + ' → [' + res.join(', ') + ']';
  }
  op('UNION');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'দুটি `SELECT` তালিকায় কোনো ডুপ্লিকেট থাকার সম্ভাবনা নেই বা ডুপ্লিকেট রাখা সমস্যা নয়—তাহলে `UNION` নাকি `UNION ALL` ব্যবহার করা উচিত?',
        questionEn: 'When duplicates are impossible or acceptable between two stacked queries, why prefer `UNION ALL` over `UNION`?',
        explanationBn: '`UNION ALL` ডুপ্লিকেট খোঁজার জন্য সর্টিং বা হ্যাশিং করে না, তাই এটি দ্রুত চলে এবং কম মেমরি ব্যবহার করে।',
        explanationEn: '`UNION ALL` skips the expensive deduplication pass (`Sort`/`HashAggregate`), running much faster.',
        options: [
          { textBn: '`UNION ALL`, কারণ এটি ডুপ্লিকেট খোঁজার অতিরিক্ত খরচ এড়িয়ে দ্রুত কাজ করে', textEn: '`UNION ALL`, because skipping deduplication makes it faster', isCorrect: true },
          { textBn: '`UNION`, কারণ `UNION ALL` কলামের নাম বদলে দেয়', textEn: '`UNION`, because `UNION ALL` renames columns', isCorrect: false },
          { textBn: 'দুটোর পারফরম্যান্স সব সময় হুবহু সমান', textEn: 'Both always have identical execution cost', isCorrect: false },
          { textBn: '`UNION ALL` কেবল সংখ্যার কলামে কাজ করে', textEn: '`UNION ALL` only supports numeric columns', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রথম `SELECT`-এ ৩টি কলাম আর দ্বিতীয় `SELECT`-এ ২টি কলাম রেখে `UNION` চালালে কী হবে?',
        questionEn: 'What happens if you combine a 3-column `SELECT` and a 2-column `SELECT` using `UNION`?',
        explanationBn: 'সব `SELECT` অংশে কলাম সংখ্যা ও ডেটা টাইপ সামঞ্জস্যপূর্ণ না হলে PostgreSQL সিনট্যাক্স/কোয়েরি এরর দেয়।',
        explanationEn: 'PostgreSQL rejects the query with an error because both queries must return the same column count and compatible types.',
        options: [
          { textBn: 'কলাম সংখ্যা অমিল হওয়ায় PostgreSQL এরর দেবে', textEn: 'PostgreSQL raises an error due to mismatched column counts', isCorrect: true },
          { textBn: 'তৃতীয় কলামে স্বয়ংক্রিয়ভাবে `NULL` বসিয়ে নেবে', textEn: 'It pads the missing third column with `NULL` automatically', isCorrect: false },
          { textBn: 'অতিরিক্ত কলামটি চুপচাপ বাদ দিয়ে দেবে', textEn: 'It silently drops the extra column', isCorrect: false },
          { textBn: 'ফলাফল উল্টে যাবে', textEn: 'Rows are returned in reverse order', isCorrect: false },
        ],
      },
    ],
  },

  // 18. Conditional Logic (CASE WHEN)
  {
    slug: 'case-when',
    groupKey: 'sql-joins',
    sortOrder: 18,
    titleBn: 'শর্তসাপেক্ষ লজিক (CASE WHEN)',
    titleEn: 'Conditional Logic (CASE WHEN)',
    shortTitleBn: 'CASE WHEN',
    shortTitleEn: 'CASE WHEN',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রোগ্রামিং ভাষার \`if / else\`-এর মতো SQL-এ শর্ত যাচাই করে মান নির্ধারণ করার উপায় হলো **\`CASE WHEN ... THEN ... ELSE ... END\`**। রিপোর্টের ডেটাকে ক্যাটাগরিতে ভাগ করা, কাস্টম সর্টিং করা কিংবা শর্তসাপেক্ষ অ্যাগ্রিগেশনে এর জুড়ি নেই।

## \`SELECT\`-এ \`CASE WHEN\` দিয়ে লেবেল তৈরি

\`CASE\` প্রথম যে \`WHEN\` শর্তটি সত্য হয় তার \`THEN\` মানটি রিটার্ন করে; কোনোটিই না মিললে \`ELSE\` (না দিলে \`NULL\`) রিটার্ন করে:

\`\`\`text
-- কোর্সের দাম অনুযায়ী বাজেট লেবেল নির্ধারণ
SELECT
  title,
  price,
  CASE
    WHEN price = 0 THEN 'Free'
    WHEN price < 1000 THEN 'Budget'
    WHEN price < 2500 THEN 'Standard'
    ELSE 'Premium'
  END AS tier
FROM courses
ORDER BY price;
\`\`\`

## কন্ডিশনাল অ্যাগ্রিগেশন ও PostgreSQL \`FILTER\`

একই কোয়েরিতে একাধিক স্ট্যাটাস আলাদা কলামে গুনতে চাইলে:

\`\`\`text
-- স্ট্যান্ডার্ড SQL CASE বনাম PostgreSQL-এর পরিচ্ছন্ন FILTER সিনট্যাক্স
SELECT
  COUNT(*) AS total_orders,
  SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid_case,
  COUNT(*) FILTER (WHERE status = 'paid') AS paid_filter,
  COUNT(*) FILTER (WHERE status = 'refunded') AS refunded_count
FROM orders;
\`\`\`

[[tip]]
PostgreSQL-এ **\`COUNT(*) FILTER (WHERE ...)\`** সাধারণ \`SUM(CASE WHEN ...)\`-এর তুলনায় অনেক পরিষ্কার এবং পড়তে সহজ—রিপোর্টিং কোয়েরিতে এটি নিয়মিত ব্যবহার করতে পারো!
[[/tip]]

## TryIt: অর্ডার টিয়ার ও স্ট্যাটাস কাউন্টার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="classify()">Evaluate CASE Tiers</button>
<pre id="out"></pre>

<script>
  const items = [
    { name: 'HTML Intro', price: 0 },
    { name: 'SQL Basics', price: 790 },
    { name: 'Full-Stack Pro', price: 3200 }
  ];
  function tier(p) {
    if (p === 0) return 'Free';
    if (p < 1000) return 'Budget';
    return 'Premium';
  }
  function classify() {
    document.getElementById('out').textContent = items
      .map(x => x.name + ' (' + x.price + ') → ' + tier(x.price))
      .join('\\n');
  }
  classify();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `SQL's equivalent of \`if / else\` expressions is **\`CASE WHEN ... THEN ... ELSE ... END\`**. You can place \`CASE\` expressions inside \`SELECT\`, \`ORDER BY\`, or \`GROUP BY\` to categorize values, compute conditional totals, and build pivot-style summaries.

## Categorizing Rows with \`CASE WHEN\`

PostgreSQL evaluates \`WHEN\` branches top to bottom and stops at the first match. If nothing matches and no \`ELSE\` is supplied, the expression returns \`NULL\`:

\`\`\`text
-- Bucket courses into pricing tiers
SELECT
  title,
  price,
  CASE
    WHEN price = 0 THEN 'Free'
    WHEN price < 1000 THEN 'Budget'
    WHEN price < 2500 THEN 'Standard'
    ELSE 'Premium'
  END AS tier
FROM courses
ORDER BY price;
\`\`\`

## Conditional Aggregation & PostgreSQL \`FILTER\`

Need paid and refunded counts side by side in a single scan?

\`\`\`text
-- Portable CASE aggregation vs PostgreSQL's FILTER clause
SELECT
  COUNT(*) AS total_orders,
  SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid_case,
  COUNT(*) FILTER (WHERE status = 'paid') AS paid_filter,
  COUNT(*) FILTER (WHERE status = 'refunded') AS refunded_count
FROM orders;
\`\`\`

[[tip]]
PostgreSQL supports the standard SQL **\`FILTER (WHERE ...)\`** aggregate clause—it communicates conditional counting cleanly without verbose \`CASE WHEN ... THEN 1 ELSE 0 END\` boilerplate.
[[/tip]]

## Try It: Tier Classifier

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="classify()">Evaluate CASE Tiers</button>
<pre id="out"></pre>

<script>
  const items = [
    { name: 'HTML Intro', price: 0 },
    { name: 'SQL Basics', price: 790 },
    { name: 'Full-Stack Pro', price: 3200 }
  ];
  function tier(p) {
    if (p === 0) return 'Free';
    if (p < 1000) return 'Budget';
    return 'Premium';
  }
  function classify() {
    document.getElementById('out').textContent = items
      .map(x => x.name + ' (' + x.price + ') → ' + tier(x.price))
      .join('\\n');
  }
  classify();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `CASE WHEN ... THEN ... END` ব্লকে `ELSE` না লিখলে এবং কোনো `WHEN` শর্তই সত্য না হলে কী রিটার্ন হয়?',
        questionEn: 'If a `CASE WHEN ... END` expression omits `ELSE` and none of the conditions match, what does it return?',
        explanationBn: '`ELSE` অনুপস্থিত থাকলে ম্যাচ না হওয়া সারির জন্য `CASE` এক্সপ্রেশন `NULL` রিটার্ন করে।',
        explanationEn: 'Without an `ELSE` branch, unmatched rows evaluate to `NULL`.',
        options: [
          { textBn: '`NULL`', textEn: '`NULL`', isCorrect: true },
          { textBn: 'ফাঁকা স্ট্রিং `""`', textEn: 'An empty string `""`', isCorrect: false },
          { textBn: '`0`', textEn: '`0`', isCorrect: false },
          { textBn: 'কুইরি সিনট্যাক্স এরর দেয়', textEn: 'A syntax error is thrown', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `CASE` এক্সপ্রেশন শেষ করতে কোন কীওয়ার্ড লেখা বাধ্যতামূলক?',
        questionEn: 'Which keyword is required to close a SQL `CASE` expression?',
        explanationBn: 'প্রতিটি `CASE` এক্সপ্রেশন `END` দিয়ে শেষ হয়।',
        explanationEn: 'Every `CASE` block closes with `END`.',
        options: [
          { textBn: '`END`', textEn: '`END`', isCorrect: true },
          { textBn: '`DONE`', textEn: '`DONE`', isCorrect: false },
          { textBn: '`STOP`', textEn: '`STOP`', isCorrect: false },
          { textBn: '`ENDIF`', textEn: '`ENDIF`', isCorrect: false },
        ],
      },
    ],
  },

  // 19. PostgreSQL Data Types
  {
    slug: 'data-types',
    groupKey: 'sql-postgres',
    sortOrder: 19,
    titleBn: 'PostgreSQL ডেটা টাইপসমূহ',
    titleEn: 'PostgreSQL Data Types',
    shortTitleBn: 'Data Types',
    shortTitleEn: 'Data Types',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সঠিক **Data Type** নির্বাচন করা ভালো ডেটাবেস ডিজাইনের ভিত্তি—এটি স্টোরেজ বাঁচায়, বাগ কমায় এবং ইনডেক্সকে দ্রুত রাখে। PostgreSQL-এ প্রতিটি কলামের টাইপ খুব সমৃদ্ধ ও কঠোর।

## প্রোডাকশনে সবচেয়ে দরকারি PostgreSQL টাইপগুলো

| কাজের ধরন | প্রস্তাবিত টাইপ | কেন ব্যবহার করবে |
| :--- | :--- | :--- |
| আইডি (সংখ্যা / UUID) | \`BIGINT\` বা \`UUID\` | \`UUID\` (\`gen_random_uuid()\`) ডিস্ট্রিবিউটেড ও URL-নিরাপদ |
| লেখা (টেক্সট) | \`TEXT\` বা \`VARCHAR(n)\` | PostgreSQL-এ \`TEXT\` এবং \`VARCHAR\` সমান দ্রুত |
| টাকা / নির্ভুল হিসাব | \`NUMERIC(10, 2)\` | ফ্লোটিং-পয়েন্ট (\`FLOAT\`) এরর ছাড়া নিখুঁত দশমিক |
| সময় ও তারিখ | \`TIMESTAMPTZ\` | UTC-ভিত্তিক টাইমজোন-সচেতন টাইমস্ট্যাম্প |
| সত্য/মিথ্যা ও JSON | \`BOOLEAN\`, \`JSONB\` | \`JSONB\` বাইনারি ফরম্যাটে সেভ হয় ও ইনডেক্সযোগ্য |

\`\`\`text
-- টাইপ কাস্টিং উদাহরণ (PostgreSQL :: শর্টহ্যান্ড)
SELECT
  gen_random_uuid() AS public_id,
  '1499.50'::NUMERIC(10, 2) AS exact_amount,
  NOW()::TIMESTAMPTZ AS recorded_at,
  '{"plan":"pro","seats":5}'::JSONB AS metadata;
\`\`\`

[[warning]]
কখনোই দাম, বেতন বা ব্যাংক ব্যালেন্সের জন্য \`FLOAT\` বা \`REAL\` ব্যবহার কোরো না—বাইনারি ফ্লোটিং-পয়েন্টে \`0.1 + 0.2\` নিখুঁত \`0.3\` হয় না! সব সময় **\`NUMERIC(precision, scale)\`** বা সবচেয়ে ক্ষুদ্র একক (যেমন পয়সা/সেন্ট \`INTEGER\`/\`BIGINT\`) ব্যবহার করো।
[[/warning]]

## TryIt: সঠিক PostgreSQL টাইপ বাছাই

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="pick('money')">Money Amount</button>
<button class="alt" onclick="pick('time')">Created At</button>
<button class="alt" onclick="pick('meta')">Flexible Settings</button>
<pre id="out"></pre>

<script>
  const map = {
    money: 'Type: NUMERIC(12, 2)\\nWhy: Exact decimal arithmetic with zero float rounding drift.',
    time: 'Type: TIMESTAMPTZ\\nWhy: Stores UTC instant safely and converts cleanly across client timezones.',
    meta: 'Type: JSONB\\nWhy: Parsed binary JSON supporting GIN indexes and fast key lookups.'
  };
  function pick(k) { document.getElementById('out').textContent = map[k]; }
  pick('money');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Choosing the right **data type** is the foundation of clean schema design—it prevents subtle rounding bugs, saves disk space, and keeps indexes fast. PostgreSQL offers rich, strict types for identifiers, text, money, timestamps, and semi-structured JSON.

## Core PostgreSQL Types You Will Use Daily

| Use Case | Recommended Type | Why |
| :--- | :--- | :--- |
| Identifiers | \`BIGINT\` or \`UUID\` | \`UUID\` (\`gen_random_uuid()\`) avoids sequential enumeration |
| Strings | \`TEXT\` (or \`VARCHAR(n)\`) | Identical storage & speed in PostgreSQL |
| Money / Exact Math | \`NUMERIC(10, 2)\` | Exact base-10 arithmetic (no float rounding drift) |
| Timestamps | \`TIMESTAMPTZ\` | Stores exact UTC instant, renders per session timezone |
| Flags & JSON | \`BOOLEAN\`, \`JSONB\` | \`JSONB\` stores decomposed binary JSON and supports indexing |

\`\`\`text
-- Inspect types and cast values with PostgreSQL's :: shorthand
SELECT
  gen_random_uuid() AS public_id,
  '1499.50'::NUMERIC(10, 2) AS exact_amount,
  NOW()::TIMESTAMPTZ AS recorded_at,
  '{"plan":"pro","seats":5}'::JSONB AS metadata;
\`\`\`

[[warning]]
Never store prices or account balances as \`FLOAT\` or \`DOUBLE PRECISION\`—binary floating-point arithmetic introduces rounding drift. Use **\`NUMERIC(p, s)\`** or store integer minor units (like cents).
[[/warning]]

## Try It: Pick the Right Column Type

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="pick('money')">Money Amount</button>
<button class="alt" onclick="pick('time')">Created At</button>
<button class="alt" onclick="pick('meta')">Flexible Settings</button>
<pre id="out"></pre>

<script>
  const map = {
    money: 'Type: NUMERIC(12, 2)\\nWhy: Exact decimal arithmetic with zero float rounding drift.',
    time: 'Type: TIMESTAMPTZ\\nWhy: Stores UTC instant safely and converts cleanly across client timezones.',
    meta: 'Type: JSONB\\nWhy: Parsed binary JSON supporting GIN indexes and fast key lookups.'
  };
  function pick(k) { document.getElementById('out').textContent = map[k]; }
  pick('money');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্যাংক ব্যালেন্স বা পণ্যের দাম সংরক্ষণের জন্য নিচের কোন PostgreSQL টাইপটি সবচেয়ে নিরাপদ?',
        questionEn: 'Which PostgreSQL type is safest for storing currency prices or financial balances?',
        explanationBn: '`NUMERIC(precision, scale)` নির্ভুল দশমিক হিসাব রাখে এবং ফ্লোটিং-পয়েন্ট রাউন্ডিং এরর হতে দেয় না।',
        explanationEn: '`NUMERIC(p, s)` performs exact base-10 arithmetic without floating-point drift.',
        options: [
          { textBn: '`NUMERIC(10, 2)`', textEn: '`NUMERIC(10, 2)`', isCorrect: true },
          { textBn: '`REAL`', textEn: '`REAL`', isCorrect: false },
          { textBn: '`DOUBLE PRECISION`', textEn: '`DOUBLE PRECISION`', isCorrect: false },
          { textBn: '`BOOLEAN`', textEn: '`BOOLEAN`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'গ্লোবাল অ্যাপে ইভেন্টের সময় সংরক্ষণ করতে `TIMESTAMP`-এর বদলে কেন `TIMESTAMPTZ` ব্যবহার করা উচিত?',
        questionEn: 'Why prefer `TIMESTAMPTZ` over `TIMESTAMP` when storing timestamps in web apps?',
        explanationBn: '`TIMESTAMPTZ` সময়কে UTC তাৎক্ষণিক বিন্দু (instant) হিসেবে ধরে রাখে, ফলে বিভিন্ন টাইমজোনে অ্যাম্বিগিউটি হয় না।',
        explanationEn: '`TIMESTAMPTZ` records an unambiguous UTC instant that converts cleanly across client timezones.',
        options: [
          { textBn: '`TIMESTAMPTZ` টাইমজোন-সচেতন UTC মুহূর্ত সংরক্ষণ করে', textEn: '`TIMESTAMPTZ` tracks an unambiguous timezone-aware UTC instant', isCorrect: true },
          { textBn: '`TIMESTAMP` কেবল বছর সংরক্ষণ করে, সময় নয়', textEn: '`TIMESTAMP` only stores the calendar year', isCorrect: false },
          { textBn: '`TIMESTAMPTZ` ডিস্কে কম জায়গা নেয় বলে সব সময় অটো-ইনক্রিমেন্ট হয়', textEn: '`TIMESTAMPTZ` auto-increments like a sequence', isCorrect: false },
          { textBn: '`TIMESTAMP` ইনডেক্স করা যায় না', textEn: '`TIMESTAMP` cannot be indexed', isCorrect: false },
        ],
      },
    ],
  },

  // 20. CREATE TABLE, ALTER TABLE & DROP
  {
    slug: 'create-alter-table',
    groupKey: 'sql-postgres',
    sortOrder: 20,
    titleBn: 'CREATE, ALTER ও DROP TABLE',
    titleEn: 'CREATE, ALTER & DROP TABLE',
    shortTitleBn: 'CREATE & ALTER',
    shortTitleEn: 'CREATE & ALTER',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `টেবিলের গঠন তৈরি বা পরিবর্তন করার কমান্ডগুলোকে বলে **DDL (Data Definition Language)**—যেমন **\`CREATE TABLE\`**, **\`ALTER TABLE\`** এবং **\`DROP TABLE\`**। এগুলোতে সাবধান থাকতে হয় কারণ ভুল করলে স্ট্রাকচার বা ডেটা মুছে যেতে পারে।

## \`CREATE TABLE IF NOT EXISTS\` দিয়ে নতুন টেবিল তৈরি

আধুনিক PostgreSQL-এ অটো-ইনক্রিমেন্ট প্রাইমারি কী-র জন্য পুরোনো \`SERIAL\`-এর বদলে স্ট্যান্ডার্ড **\`GENERATED ALWAYS AS IDENTITY\`** ব্যবহার করা উত্তম:

\`\`\`text
CREATE TABLE IF NOT EXISTS lessons (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  duration_min INTEGER NOT NULL DEFAULT 10,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
\`\`\`

## চলমান টেবিলে \`ALTER TABLE\` ও নিরাপদ \`DROP\`

\`\`\`text
-- নতুন কলাম যোগ, নাম বদল বা মুছে ফেলা
ALTER TABLE lessons
  ADD COLUMN IF NOT EXISTS is_published BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE lessons
  RENAME COLUMN duration_min TO minutes;

-- সব ডেটা খালি করতে চাইলে কিন্তু কাঠামো রাখতে (খুব দ্রুত):
TRUNCATE TABLE temp_logs;

-- পুরো টেবিলই মুছে ফেলতে (সতর্কতা!):
DROP TABLE IF EXISTS temp_logs;
\`\`\`

[[warning]]
\`DROP TABLE\` দিলে টেবিলের **সব ডেটা ও কাঠামো স্থায়ীভাবে মুছে যায়**! আর \`DELETE FROM ...\`-এর তুলনায় \`TRUNCATE TABLE\` দ্রুত সব সারি খালি করে দেয়, তবে কাঠামো রেখে দেয়।
[[/warning]]

## TryIt: Schema DDL প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="ddl('create')">CREATE TABLE</button>
<button class="alt" onclick="ddl('alter')">ALTER TABLE</button>
<button class="alt" onclick="ddl('drop')">TRUNCATE vs DROP</button>
<pre id="out"></pre>

<script>
  let cols = ['id BIGINT PK', 'slug TEXT UNIQUE', 'title TEXT'];
  function ddl(kind) {
    if (kind === 'create') {
      cols = ['id BIGINT PK', 'slug TEXT UNIQUE', 'title TEXT'];
      document.getElementById('out').textContent = 'Created table lessons:\\n- ' + cols.join('\\n- ');
    } else if (kind === 'alter') {
      if (!cols.includes('is_published BOOLEAN')) cols.push('is_published BOOLEAN');
      document.getElementById('out').textContent = 'Altered table lessons (+ column):\\n- ' + cols.join('\\n- ');
    } else {
      document.getElementById('out').textContent = 'TRUNCATE → clears all rows, keeps columns.\\nDROP TABLE IF EXISTS → removes rows AND table schema!';
    }
  }
  ddl('create');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Commands that define or evolve table schemas belong to **DDL (Data Definition Language)**—primarily **\`CREATE TABLE\`**, **\`ALTER TABLE\`**, and **\`DROP TABLE\`**. Always pair migrations with \`IF EXISTS\` / \`IF NOT EXISTS\` guards so scripts stay safe and repeatable.

## Creating a Table in Modern PostgreSQL

For auto-incrementing integer keys, modern PostgreSQL recommends SQL-standard **\`GENERATED ALWAYS AS IDENTITY\`** over legacy \`SERIAL\`:

\`\`\`text
CREATE TABLE IF NOT EXISTS lessons (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  duration_min INTEGER NOT NULL DEFAULT 10,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
\`\`\`

## Evolving & Removing Tables Safely

\`\`\`text
-- Add a new column and rename an existing one
ALTER TABLE lessons
  ADD COLUMN IF NOT EXISTS is_published BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE lessons
  RENAME COLUMN duration_min TO minutes;

-- Fast clear of all rows while keeping the table definition:
TRUNCATE TABLE temp_logs;

-- Remove the entire table definition and data permanently:
DROP TABLE IF EXISTS temp_logs;
\`\`\`

[[warning]]
\`TRUNCATE TABLE\` empties every row rapidly while preserving columns and indexes, whereas \`DROP TABLE\` permanently removes the entire table and all its data.
[[/warning]]

## Try It: Schema Migration Lifecycle

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="ddl('create')">CREATE TABLE</button>
<button class="alt" onclick="ddl('alter')">ALTER TABLE</button>
<button class="alt" onclick="ddl('drop')">TRUNCATE vs DROP</button>
<pre id="out"></pre>

<script>
  let cols = ['id BIGINT PK', 'slug TEXT UNIQUE', 'title TEXT'];
  function ddl(kind) {
    if (kind === 'create') {
      cols = ['id BIGINT PK', 'slug TEXT UNIQUE', 'title TEXT'];
      document.getElementById('out').textContent = 'Created table lessons:\\n- ' + cols.join('\\n- ');
    } else if (kind === 'alter') {
      if (!cols.includes('is_published BOOLEAN')) cols.push('is_published BOOLEAN');
      document.getElementById('out').textContent = 'Altered table lessons (+ column):\\n- ' + cols.join('\\n- ');
    } else {
      document.getElementById('out').textContent = 'TRUNCATE → clears all rows, keeps columns.\\nDROP TABLE IF EXISTS → removes rows AND table schema!';
    }
  }
  ddl('create');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`TRUNCATE TABLE logs` এবং `DROP TABLE logs`-এর মধ্যে মূল পার্থক্য কী?',
        questionEn: 'What is the main difference between `TRUNCATE TABLE logs` and `DROP TABLE logs`?',
        explanationBn: '`TRUNCATE TABLE` শুধু সব সারি খালি করে (কাঠামো থাকে), কিন্তু `DROP TABLE` পুরো টেবিলের কাঠামো ও ডেটা উভয়ই মুছে ফেলে।',
        explanationEn: '`TRUNCATE TABLE` removes all rows while preserving the table schema, whereas `DROP TABLE` deletes the table definition itself.',
        options: [
          { textBn: '`TRUNCATE` শুধু সব সারি মুছে টেবিলের কাঠামো রাখে, কিন্তু `DROP` পুরো টেবিলই মুছে ফেলে', textEn: '`TRUNCATE` clears all rows and keeps the schema; `DROP` deletes the entire table', isCorrect: true },
          { textBn: '`DROP TABLE` কখনোই ডেটা মোছে না', textEn: '`DROP TABLE` leaves existing rows intact', isCorrect: false },
          { textBn: '`TRUNCATE` শুধু ১টি সারি মুছতে পারে', textEn: '`TRUNCATE` only deletes a single row', isCorrect: false },
          { textBn: 'দুটো একদমই সমার্থক', textEn: 'They are completely identical aliases', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নতুন কলাম যোগ করতে চাওয়া টেবিলটিতে যেন আগেই কলামটি থাকলে এরর না আসে—সেজন্য কোন ক্লজ ব্যবহার করবে?',
        questionEn: 'Which guard prevents an error when running `ALTER TABLE ... ADD COLUMN` if the column might already exist?',
        explanationBn: '`ADD COLUMN IF NOT EXISTS` কলামটি না থাকলেই কেবল যোগ করে, নইলে নিরাপদে স্কিপ করে।',
        explanationEn: '`ADD COLUMN IF NOT EXISTS` safely skips adding the column if it is already present.',
        options: [
          { textBn: '`ADD COLUMN IF NOT EXISTS`', textEn: '`ADD COLUMN IF NOT EXISTS`', isCorrect: true },
          { textBn: '`ADD COLUMN UNIQUE`', textEn: '`ADD COLUMN UNIQUE`', isCorrect: false },
          { textBn: '`INSERT COLUMN`', textEn: '`INSERT COLUMN`', isCorrect: false },
          { textBn: '`TRY ADD COLUMN`', textEn: '`TRY ADD COLUMN`', isCorrect: false },
        ],
      },
    ],
  },
]
