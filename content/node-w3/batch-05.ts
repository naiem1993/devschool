import type { NodeChapterDef } from './types'

export const NODE_BATCH_05: NodeChapterDef[] = [
  {
    slug: 'rest-crud',
    groupKey: 'node-express',
    sortOrder: 21,
    titleBn: 'Building a REST CRUD API',
    titleEn: 'Building a REST CRUD API',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Express রাউটিং আর মিডলওয়্যার জানা হলেই তুমি পুরো একটা **REST CRUD API** বানাতে পারো। এখানে রিসোর্স হিসেবে \`/api/notes\` ব্যবহার করব — যেখানে Create, Read, Update ও Delete চারটি অপারেশনই সঠিক HTTP মেথড ও স্ট্যাটাস কোড দিয়ে কাজ করবে।

## CRUD এন্ডপয়েন্ট ও স্ট্যাটাস কোডের ম্যাপ

| কাজ | মেথড ও পাথ | সফল স্ট্যাটাস |
| :--- | :--- | :--- |
| সব নোট দেখা | \`GET /api/notes\` | \`200 OK\` |
| একটি নোট দেখা | \`GET /api/notes/:id\` | \`200 OK\` / \`404\` |
| নতুন নোট তৈরি | \`POST /api/notes\` | \`201 Created\` |
| আংশিক আপডেট | \`PATCH /api/notes/:id\` | \`200 OK\` / \`404\` |
| মুছে ফেলা | \`DELETE /api/notes/:id\` | \`204 No Content\` / \`404\` |

## পরিষ্কার Express CRUD রাউটার

\`\`\`text
// src/routes/notes.js
import { Router } from 'express'
import { randomUUID } from 'node:crypto'

export const notesRouter = Router()
const notes = new Map()

notesRouter.get('/', (req, res) => {
  res.json([...notes.values()])
})

notesRouter.get('/:id', (req, res) => {
  const note = notes.get(req.params.id)
  if (!note) return res.status(404).json({ error: 'Note not found' })
  res.json(note)
})

notesRouter.post('/', (req, res) => {
  const title = req.body?.title?.trim()
  if (!title) return res.status(400).json({ error: 'Title is required' })

  const note = { id: randomUUID(), title, done: false }
  notes.set(note.id, note)
  res.status(201).json(note)
})

notesRouter.patch('/:id', (req, res) => {
  const note = notes.get(req.params.id)
  if (!note) return res.status(404).json({ error: 'Note not found' })

  if (typeof req.body?.title === 'string') note.title = req.body.title.trim()
  if (typeof req.body?.done === 'boolean') note.done = req.body.done
  res.json(note)
})

notesRouter.delete('/:id', (req, res) => {
  if (!notes.delete(req.params.id)) {
    return res.status(404).json({ error: 'Note not found' })
  }
  res.status(204).end()
})
\`\`\`

[[tip]]
নতুন রিসোর্স তৈরি হলে \`200\` না দিয়ে \`201 Created\` আর ডিলিট সফল হলে \`204 No Content\` (\`res.status(204).end()\`) পাঠাও — এতে ফ্রন্টএন্ড খুব পরিষ্কারভাবে প্রতিটি রেসপন্স বুঝতে পারে।
[[/tip]]

## TryIt: লাইভ Notes CRUD সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 10px; }
  input { flex: 1; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  button.del { background: #ef4444; color: #fff; padding: 3px 7px; }
  button.tog { background: #334155; color: #e2e8f0; padding: 3px 7px; }
  ul { list-style: none; padding: 0; margin: 0 0 10px; }
  li { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 6px 8px; background: #1e293b; border-radius: 6px; margin-bottom: 5px; }
  .done { text-decoration: line-through; color: #94a3b8; }
  pre { margin: 0; padding: 8px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>

<div class="row">
  <input id="title" placeholder="New note title..." />
  <button onclick="addNote()">POST</button>
</div>
<ul id="list"></ul>
<pre id="log">GET /api/notes → 200 OK</pre>

<script>
  let nextId = 2;
  let db = [{ id: 'n1', title: 'Buy milk', done: false }];
  const listEl = document.getElementById('list');
  const logEl = document.getElementById('log');

  function render(statusLine) {
    listEl.innerHTML = db.map((n) =>
      '<li><span class="' + (n.done ? 'done' : '') + '">' + n.id + ': ' + n.title + '</span>' +
      '<span><button class="tog" onclick="toggleNote(\\'' + n.id + '\\')">PATCH</button> ' +
      '<button class="del" onclick="delNote(\\'' + n.id + '\\')">DELETE</button></span></li>'
    ).join('');
    logEl.textContent = statusLine + '\\n' + JSON.stringify(db);
  }

  function addNote() {
    const inp = document.getElementById('title');
    const title = inp.value.trim();
    if (!title) { logEl.textContent = 'POST /api/notes → 400 Bad Request { "error": "Title is required" }'; return; }
    db.push({ id: 'n' + nextId++, title, done: false });
    inp.value = '';
    render('POST /api/notes → 201 Created');
  }

  function toggleNote(id) {
    const n = db.find((x) => x.id === id);
    if (!n) return;
    n.done = !n.done;
    render('PATCH /api/notes/' + id + ' → 200 OK');
  }

  function delNote(id) {
    db = db.filter((x) => x.id !== id);
    render('DELETE /api/notes/' + id + ' → 204 No Content');
  }

  render('GET /api/notes → 200 OK');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Once routing and middleware click, putting them together into a full **REST CRUD API** is straightforward. Below we model \`/api/notes\` with predictable HTTP verbs, clean status codes, and an in-memory \`Map\` store before connecting a database later.

## CRUD Endpoint & Status Code Contract

| Action | Method & Path | Success Status |
| :--- | :--- | :--- |
| List notes | \`GET /api/notes\` | \`200 OK\` |
| Read one note | \`GET /api/notes/:id\` | \`200 OK\` / \`404\` |
| Create a note | \`POST /api/notes\` | \`201 Created\` |
| Partial update | \`PATCH /api/notes/:id\` | \`200 OK\` / \`404\` |
| Remove a note | \`DELETE /api/notes/:id\` | \`204 No Content\` / \`404\` |

## Clean Express CRUD Router

\`\`\`text
// src/routes/notes.js
import { Router } from 'express'
import { randomUUID } from 'node:crypto'

export const notesRouter = Router()
const notes = new Map()

notesRouter.get('/', (req, res) => {
  res.json([...notes.values()])
})

notesRouter.get('/:id', (req, res) => {
  const note = notes.get(req.params.id)
  if (!note) return res.status(404).json({ error: 'Note not found' })
  res.json(note)
})

notesRouter.post('/', (req, res) => {
  const title = req.body?.title?.trim()
  if (!title) return res.status(400).json({ error: 'Title is required' })

  const note = { id: randomUUID(), title, done: false }
  notes.set(note.id, note)
  res.status(201).json(note)
})

notesRouter.patch('/:id', (req, res) => {
  const note = notes.get(req.params.id)
  if (!note) return res.status(404).json({ error: 'Note not found' })

  if (typeof req.body?.title === 'string') note.title = req.body.title.trim()
  if (typeof req.body?.done === 'boolean') note.done = req.body.done
  res.json(note)
})

notesRouter.delete('/:id', (req, res) => {
  if (!notes.delete(req.params.id)) {
    return res.status(404).json({ error: 'Note not found' })
  }
  res.status(204).end()
})
\`\`\`

[[tip]]
Returning \`201 Created\` on \`POST\` and \`204 No Content\` (\`res.status(204).end()\`) on \`DELETE\` signals exact intent to API clients without redundant response payloads.
[[/tip]]

## Try It: Live Notes CRUD Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 10px; }
  input { flex: 1; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  button.del { background: #ef4444; color: #fff; padding: 3px 7px; }
  button.tog { background: #334155; color: #e2e8f0; padding: 3px 7px; }
  ul { list-style: none; padding: 0; margin: 0 0 10px; }
  li { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 6px 8px; background: #1e293b; border-radius: 6px; margin-bottom: 5px; }
  .done { text-decoration: line-through; color: #94a3b8; }
  pre { margin: 0; padding: 8px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>

<div class="row">
  <input id="title" placeholder="New note title..." />
  <button onclick="addNote()">POST</button>
</div>
<ul id="list"></ul>
<pre id="log">GET /api/notes → 200 OK</pre>

<script>
  let nextId = 2;
  let db = [{ id: 'n1', title: 'Buy milk', done: false }];
  const listEl = document.getElementById('list');
  const logEl = document.getElementById('log');

  function render(statusLine) {
    listEl.innerHTML = db.map((n) =>
      '<li><span class="' + (n.done ? 'done' : '') + '">' + n.id + ': ' + n.title + '</span>' +
      '<span><button class="tog" onclick="toggleNote(\\'' + n.id + '\\')">PATCH</button> ' +
      '<button class="del" onclick="delNote(\\'' + n.id + '\\')">DELETE</button></span></li>'
    ).join('');
    logEl.textContent = statusLine + '\\n' + JSON.stringify(db);
  }

  function addNote() {
    const inp = document.getElementById('title');
    const title = inp.value.trim();
    if (!title) { logEl.textContent = 'POST /api/notes → 400 Bad Request { "error": "Title is required" }'; return; }
    db.push({ id: 'n' + nextId++, title, done: false });
    inp.value = '';
    render('POST /api/notes → 201 Created');
  }

  function toggleNote(id) {
    const n = db.find((x) => x.id === id);
    if (!n) return;
    n.done = !n.done;
    render('PATCH /api/notes/' + id + ' → 200 OK');
  }

  function delNote(id) {
    db = db.filter((x) => x.id !== id);
    render('DELETE /api/notes/' + id + ' → 204 No Content');
  }

  render('GET /api/notes → 200 OK');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো REST API-তে `PATCH /api/notes/:id` আর `PUT /api/notes/:id`-এর মূল পার্থক্য কী?',
        questionEn: 'What is the core difference between `PATCH` and `PUT` on `/api/notes/:id`?',
        explanationBn: '`PATCH` শুধু পাঠানো ফিল্ডগুলো আংশিক আপডেট করে, আর `PUT` সাধারণত পুরো রিসোর্সটিকে নতুন করে প্রতিস্থাপন করে।',
        explanationEn: '`PATCH` applies partial updates to specific fields, whereas `PUT` typically replaces the entire resource.',
        options: [
          { textBn: '`PATCH` আংশিক ফিল্ড আপডেট করে; `PUT` পুরো অবজেক্ট বদলে দেয়', textEn: '`PATCH` updates specific fields; `PUT` replaces the full resource', isCorrect: true },
          { textBn: '`PATCH` শুধু ডেটা মুছে ফেলে', textEn: '`PATCH` only deletes records', isCorrect: false },
          { textBn: '`PUT` সবসময় `204` ফেরত দেয়', textEn: '`PUT` must always return `204`', isCorrect: false },
          { textBn: 'দুটিই কেবল `GET` রিকোয়েস্টের বিকল্প', textEn: 'Both are aliases for `GET`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`DELETE /api/notes/:id` সফল হলে কোনো বডি না পাঠিয়ে কোন স্ট্যাটাস কোড দেওয়া সবচেয়ে প্রচলিত?',
        questionEn: 'Which HTTP status code best fits a successful `DELETE` with no response body?',
        explanationBn: 'কাজ সফল হয়েছে কিন্তু ফিরিয়ে দেওয়ার মতো কোনো বডি নেই — এর জন্য `204 No Content` (`res.status(204).end()`) আদর্শ।',
        explanationEn: '`204 No Content` tells clients the deletion succeeded and no payload follows.',
        options: [
          { textBn: '`204 No Content`', textEn: '`204 No Content`', isCorrect: true },
          { textBn: '`201 Created`', textEn: '`201 Created`', isCorrect: false },
          { textBn: '`400 Bad Request`', textEn: '`400 Bad Request`', isCorrect: false },
          { textBn: '`302 Found`', textEn: '`302 Found`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'input-validation',
    groupKey: 'node-express',
    sortOrder: 22,
    titleBn: 'Request Validation with Zod',
    titleEn: 'Request Validation with Zod',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ক্লায়েন্ট থেকে যা আসে — তা কখনোই অন্ধভাবে বিশ্বাস করা যাবে না! \`title\` ফাঁকা আসতে পারে, \`age\` স্ট্রিং হয়ে যেতে পারে, অথবা অপ্রত্যাশিত \`role: "admin"\` ফিল্ড ঢুকে পড়তে পারে। **Zod** দিয়ে স্কিমা লিখে নিলে ইনপুট যাচাই করা একদম পরিষ্কার ও নিরাপদ হয়।

## Zod ইনস্টল ও স্কিমা তৈরি

\`\`\`text
npm install zod
\`\`\`

\`\`\`text
// src/schemas/note.schema.js
import { z } from 'zod'

export const createNoteSchema = z.object({
  title: z.string().trim().min(2, 'Title too short').max(120),
  content: z.string().trim().max(2000).optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
})
\`\`\`

## \`safeParse()\` দিয়ে Express রাউটে ভ্যালিডেশন

\`\`\`text
notesRouter.post('/', (req, res) => {
  const result = createNoteSchema.safeParse(req.body)
  if (!result.success) {
    return res.status(400).json({
      error: 'Validation failed',
      details: result.error.flatten().fieldErrors,
    })
  }

  // result.data এখন পরিষ্কার ও অজানা ফিল্ডমুক্ত!
  const note = { id: randomUUID(), ...result.data }
  res.status(201).json(note)
})
\`\`\`

[[important]]
কখনোই সরাসরি \`req.body\` ডাটাবেসে সেভ করবে না! **\`result.data\`** ব্যবহার করলে Zod ডিফল্টভাবে \`createNoteSchema\`-এর বাইরের অজানা ফিল্ড (যেমন \`isAdmin: true\`) বাদ দিয়ে দেয়।
[[/important]]

## TryIt: Zod-স্টাইল ইনপুট ভ্যালিডেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  label { display: block; margin: 6px 0 3px; color: #94a3b8; }
  input, select { width: 100%; box-sizing: border-box; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { margin-top: 10px; border: none; border-radius: 6px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; border-radius: 6px; background: #020617; border: 1px solid #1e293b; color: #86efac; white-space: pre-wrap; }
</style>

<label>title (min 2 chars)</label>
<input id="title" value="A" />
<label>priority (low | medium | high)</label>
<select id="priority">
  <option value="low">low</option>
  <option value="medium" selected>medium</option>
  <option value="high">high</option>
  <option value="urgent">urgent (invalid)</option>
</select>
<label>extra hidden field (e.g. role)</label>
<input id="role" value="admin" />
<button onclick="validate()">Run safeParse()</button>
<pre id="out">Click Run safeParse()</pre>

<script>
  function validate() {
    const raw = {
      title: document.getElementById('title').value.trim(),
      priority: document.getElementById('priority').value,
      role: document.getElementById('role').value,
    };
    const errs = {};
    if (raw.title.length < 2) errs.title = ['Title too short'];
    if (!['low', 'medium', 'high'].includes(raw.priority)) errs.priority = ['Invalid enum value'];
    const out = document.getElementById('out');
    if (Object.keys(errs).length) {
      out.style.color = '#fca5a5';
      out.textContent = '400 Bad Request\\n' + JSON.stringify({ error: 'Validation failed', details: errs }, null, 2);
    } else {
      out.style.color = '#86efac';
      out.textContent = '201 Created (role stripped!)\\n' + JSON.stringify({ title: raw.title, priority: raw.priority }, null, 2);
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Never trust incoming request payloads directly. Clients can send missing fields, wrong types, or unexpected keys like \`role: "admin"\`. **Zod** lets you declare a strict contract once and parse untrusted JSON safely before it touches business logic or a database.

## Installing Zod & Defining a Schema

\`\`\`text
npm install zod
\`\`\`

\`\`\`text
// src/schemas/note.schema.js
import { z } from 'zod'

export const createNoteSchema = z.object({
  title: z.string().trim().min(2, 'Title too short').max(120),
  content: z.string().trim().max(2000).optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
})
\`\`\`

## Validating Inside Express with \`safeParse()\`

\`\`\`text
notesRouter.post('/', (req, res) => {
  const result = createNoteSchema.safeParse(req.body)
  if (!result.success) {
    return res.status(400).json({
      error: 'Validation failed',
      details: result.error.flatten().fieldErrors,
    })
  }

  // result.data contains only allowed, trimmed fields
  const note = { id: randomUUID(), ...result.data }
  res.status(201).json(note)
})
\`\`\`

[[important]]
Always persist **\`result.data\`**, never raw \`req.body\`. Zod strips unknown keys by default, preventing mass-assignment bugs like injected \`isAdmin: true\` properties.
[[/important]]

## Try It: Zod-Style Payload Validator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  label { display: block; margin: 6px 0 3px; color: #94a3b8; }
  input, select { width: 100%; box-sizing: border-box; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { margin-top: 10px; border: none; border-radius: 6px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; border-radius: 6px; background: #020617; border: 1px solid #1e293b; color: #86efac; white-space: pre-wrap; }
</style>

<label>title (min 2 chars)</label>
<input id="title" value="A" />
<label>priority (low | medium | high)</label>
<select id="priority">
  <option value="low">low</option>
  <option value="medium" selected>medium</option>
  <option value="high">high</option>
  <option value="urgent">urgent (invalid)</option>
</select>
<label>extra hidden field (e.g. role)</label>
<input id="role" value="admin" />
<button onclick="validate()">Run safeParse()</button>
<pre id="out">Click Run safeParse()</pre>

<script>
  function validate() {
    const raw = {
      title: document.getElementById('title').value.trim(),
      priority: document.getElementById('priority').value,
      role: document.getElementById('role').value,
    };
    const errs = {};
    if (raw.title.length < 2) errs.title = ['Title too short'];
    if (!['low', 'medium', 'high'].includes(raw.priority)) errs.priority = ['Invalid enum value'];
    const out = document.getElementById('out');
    if (Object.keys(errs).length) {
      out.style.color = '#fca5a5';
      out.textContent = '400 Bad Request\\n' + JSON.stringify({ error: 'Validation failed', details: errs }, null, 2);
    } else {
      out.style.color = '#86efac';
      out.textContent = '201 Created (role stripped!)\\n' + JSON.stringify({ title: raw.title, priority: raw.priority }, null, 2);
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Express রাউটে `schema.parse()`-এর বদলে `schema.safeParse()` ব্যবহার করা কেন সুবিধাজনক?',
        questionEn: 'Why is `schema.safeParse()` often preferred over `schema.parse()` in route handlers?',
        explanationBn: '`safeParse()` এরর throw করে না; এটি `{ success, data, error }` অবজেক্ট দেয় যাতে সহজেই `400` JSON রেসপন্স পাঠানো যায়।',
        explanationEn: '`safeParse()` returns `{ success, data, error }` without throwing, making explicit `400` responses straightforward.',
        options: [
          { textBn: 'এটি throw না করে `{ success, data, error }` অবজেক্ট রিটার্ন করে', textEn: 'It returns `{ success, data, error }` instead of throwing', isCorrect: true },
          { textBn: 'এটি ডাটাবেস টেবিল অটো-ক্রিয়েট করে', textEn: 'It auto-creates database tables', isCorrect: false },
          { textBn: 'এটি JWT টোকেন সাইন করে', textEn: 'It signs JWT tokens', isCorrect: false },
          { textBn: 'এটি ভ্যালিডেশন সম্পূর্ণ বন্ধ করে দেয়', textEn: 'It skips all validation checks', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ভ্যালিডেশনের পর `req.body`-এর বদলে `result.data` ব্যবহারের বড় নিরাপত্তা সুবিধা কী?',
        questionEn: 'What security benefit comes from saving `result.data` instead of raw `req.body`?',
        explanationBn: 'Zod স্কিমার বাইরের অপ্রত্যাশিত ফিল্ডগুলো (যেমন `isAdmin`) `result.data` থেকে বাদ দেয়, তাই mass-assignment ঝুঁকি কমে।',
        explanationEn: 'Zod strips undeclared keys from `result.data`, blocking mass-assignment payloads like injected `isAdmin` flags.',
        options: [
          { textBn: 'স্কিমার বাইরের অজানা ফিল্ডগুলো অটোমেটিক বাদ পড়ে', textEn: 'Undeclared fields are automatically stripped', isCorrect: true },
          { textBn: 'সার্ভারের RAM ব্যবহার দ্বিগুণ হয়', textEn: 'It doubles server memory usage', isCorrect: false },
          { textBn: 'CORS হেডার নিজে থেকেই যোগ হয়', textEn: 'It automatically adds CORS headers', isCorrect: false },
          { textBn: 'পাসওয়ার্ড হ্যাশ হয়ে যায়', textEn: 'It hashes passwords automatically', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'cors-security',
    groupKey: 'node-express',
    sortOrder: 23,
    titleBn: 'CORS, Helmet & Rate Limiting',
    titleEn: 'CORS, Helmet & Rate Limiting',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি API প্রোডাকশনে যাওয়ার আগে তিনটি বেসিক নিরাপত্তা স্তর অবশ্যই বসাবে: **Helmet** (নিরাপদ HTTP হেডার), **CORS** (কোন ডোমেইন থেকে ব্রাউজার API ডাকতে পারবে), এবং **Rate Limiting** (একই IP থেকে অতিরিক্ত রিকোয়েস্ট আটকানো)।

## প্রয়োজনীয় প্যাকেজ ইনস্টল ও সেটআপ

\`\`\`text
npm install helmet cors express-rate-limit
\`\`\`

\`\`\`text
// src/app.js
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'

const app = express()

// ১. সিকিউরিটি হেডার (X-Powered-By লুকানো, ইত্যাদি)
app.use(helmet())

// ২. CORS allowlist (প্রোডাকশনে '*' দিও না!)
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000').split(',')
app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
    cb(new Error('Blocked by CORS policy'))
  },
  credentials: true,
}))

// ৩. প্রতি ১৫ মিনিটে সর্বোচ্চ ১০০ রিকোয়েস্ট
app.use('/api/', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
}))

app.use(express.json({ limit: '100kb' }))
\`\`\`

[[tip]]
\`express.json({ limit: '100kb' })\` দিলে কেউ বিশাল JSON পে-লোড পাঠিয়ে সার্ভারের মেমোরি ভরে দিতে পারবে না।
[[/tip]]

## TryIt: CORS ও Rate Limiter সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; white-space: pre-wrap; }
</style>

<div class="row">
  <button onclick="sendReq('https://myapp.com')">Allowlist Origin</button>
  <button class="alt" onclick="sendReq('https://evil.example')">Unknown Origin</button>
  <button class="alt" onclick="resetCount()">Reset Window (limit: 4)</button>
</div>
<pre id="out">Requests used: 0 / 4</pre>

<script>
  const allow = ['https://myapp.com'];
  let used = 0;
  const max = 4;
  function sendReq(origin) {
    const out = document.getElementById('out');
    if (!allow.includes(origin)) {
      out.style.color = '#fca5a5';
      out.textContent = 'Origin: ' + origin + '\\nBlocked by CORS policy';
      return;
    }
    if (used >= max) {
      out.style.color = '#fcd34d';
      out.textContent = '429 Too Many Requests (' + used + '/' + max + ')\\nRetry after window resets.';
      return;
    }
    used++;
    out.style.color = '#86efac';
    out.textContent = '200 OK from ' + origin + '\\nRateLimit-Remaining: ' + (max - used) + ' (' + used + '/' + max + ')';
  }
  function resetCount() {
    used = 0;
    const out = document.getElementById('out');
    out.style.color = '#86efac';
    out.textContent = 'Window reset! Requests used: 0 / ' + max;
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Before deploying an Express API, add three baseline defenses: **Helmet** for hardened HTTP headers, **CORS** to restrict which browser origins may read responses, and **rate limiting** to curb abusive traffic spikes.

## Installing & Wiring the Security Stack

\`\`\`text
npm install helmet cors express-rate-limit
\`\`\`

\`\`\`text
// src/app.js
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'

const app = express()

// 1. Harden default response headers
app.use(helmet())

// 2. Explicit CORS allowlist (avoid '*' with credentials)
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000').split(',')
app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
    cb(new Error('Blocked by CORS policy'))
  },
  credentials: true,
}))

// 3. Throttle each IP to 100 requests per 15 minutes
app.use('/api/', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
}))

app.use(express.json({ limit: '100kb' }))
\`\`\`

[[tip]]
Passing \`limit: '100kb'\` to \`express.json()\` prevents oversized payloads from chewing up server memory.
[[/tip]]

## Try It: CORS & Rate-Limit Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; white-space: pre-wrap; }
</style>

<div class="row">
  <button onclick="sendReq('https://myapp.com')">Allowlist Origin</button>
  <button class="alt" onclick="sendReq('https://evil.example')">Unknown Origin</button>
  <button class="alt" onclick="resetCount()">Reset Window (limit: 4)</button>
</div>
<pre id="out">Requests used: 0 / 4</pre>

<script>
  const allow = ['https://myapp.com'];
  let used = 0;
  const max = 4;
  function sendReq(origin) {
    const out = document.getElementById('out');
    if (!allow.includes(origin)) {
      out.style.color = '#fca5a5';
      out.textContent = 'Origin: ' + origin + '\\nBlocked by CORS policy';
      return;
    }
    if (used >= max) {
      out.style.color = '#fcd34d';
      out.textContent = '429 Too Many Requests (' + used + '/' + max + ')\\nRetry after window resets.';
      return;
    }
    used++;
    out.style.color = '#86efac';
    out.textContent = '200 OK from ' + origin + '\\nRateLimit-Remaining: ' + (max - used) + ' (' + used + '/' + max + ')';
  }
  function resetCount() {
    used = 0;
    const out = document.getElementById('out');
    out.style.color = '#86efac';
    out.textContent = 'Window reset! Requests used: 0 / ' + max;
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ক্লায়েন্ট নির্ধারিত সময়ের মধ্যে Rate Limit ছাড়িয়ে গেলে API-এর কোন স্ট্যাটাস কোড পাঠানো উচিত?',
        questionEn: 'Which HTTP status code should an API return when a client exceeds its rate limit?',
        explanationBn: 'অতিরিক্ত রিকোয়েস্ট আটকানোর জন্য স্ট্যান্ডার্ড স্ট্যাটাস কোড হলো `429 Too Many Requests`।',
        explanationEn: '`429 Too Many Requests` is the standard status code for throttled clients.',
        options: [
          { textBn: '`429 Too Many Requests`', textEn: '`429 Too Many Requests`', isCorrect: true },
          { textBn: '`401 Unauthorized`', textEn: '`401 Unauthorized`', isCorrect: false },
          { textBn: '`404 Not Found`', textEn: '`404 Not Found`', isCorrect: false },
          { textBn: '`200 OK`', textEn: '`200 OK`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কুকি বা `credentials: true` সহ CORS চালু থাকলে `origin: "*"` ব্যবহার করা যায় না কেন?',
        questionEn: 'Why must you avoid `origin: "*"` when enabling CORS with `credentials: true`?',
        explanationBn: 'ব্রাউজার নিরাপত্তা নিয়মে credentialed রিকোয়েস্টের সাথে wildcard `*` অনুমোদিত নয়; নির্দিষ্ট অনুমোদিত ডোমেইন লিস্ট দিতে হয়।',
        explanationEn: 'Browsers reject wildcard `*` responses on credentialed requests, requiring an explicit origin allowlist.',
        options: [
          { textBn: 'ব্রাউজার credentialed রিকোয়েস্টে wildcard `*` রিজেক্ট করে', textEn: 'Browsers reject wildcard `*` when credentials are enabled', isCorrect: true },
          { textBn: 'Express 5 স্ট্রিং হেডার সমর্থন করে না', textEn: 'Express 5 forbids string headers', isCorrect: false },
          { textBn: 'এটি HTTPS বন্ধ করে দেয়', textEn: 'It disables HTTPS certificates', isCorrect: false },
          { textBn: 'JSON বডি ফাঁকা হয়ে যায়', textEn: 'It empties the JSON body', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'auth-jwt',
    groupKey: 'node-express',
    sortOrder: 24,
    titleBn: 'Password Hashing & JWT Auth Basics',
    titleEn: 'Password Hashing & JWT Auth Basics',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ডাটাবেসে কখনোই সাধারণ টেক্সট হিসেবে পাসওয়ার্ড রাখবে না! Node.js-এর বিল্ট-ইন **\`node:crypto\`** (\`scrypt\`) দিয়ে নিরাপদে পাসওয়ার্ড হ্যাশ করা যায়, আর লগইনের পর ইউজারকে চিনতে ব্যবহার করা হয় সাইন করা **JWT** (\`Bearer <token>\`)।

## \`node:crypto\` দিয়ে পাসওয়ার্ড হ্যাশ ও ভেরিফাই

\`\`\`text
// src/lib/password.js
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(password, salt, 64).toString('hex')
  return \`\${salt}:\${hash}\`
}

export function verifyPassword(password, stored) {
  const [salt, keyHex] = stored.split(':')
  const keyBuf = Buffer.from(keyHex, 'hex')
  const derived = scryptSync(password, salt, 64)
  return timingSafeEqual(keyBuf, derived)
}
\`\`\`

## \`requireAuth\` মিডলওয়্যার ও JWT যাচাই

\`\`\`text
// npm install jsonwebtoken
import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET // কখনো কোডে হার্ডকোড করবে না!

export function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, SECRET, { expiresIn: '1h' })
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? ''
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing bearer token' })
  }
  try {
    req.user = jwt.verify(header.slice(7), SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}
\`\`\`

[[important]]
JWT-এর payload শুধু Base64URL এনকোডেড — **এনক্রিপ্টেড নয়**! তাই টোকেনের ভেতরে কখনোই পাসওয়ার্ড বা গোপন কার্ড নম্বর রাখবে না; শুধু \`sub\` (user id) বা \`role\` এর মতো সাধারণ পরিচয় রাখো।
[[/important]]

## TryIt: JWT স্ট্রাকচার ডিকোডার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; margin-bottom: 10px; }
  .box { background: #020617; border: 1px solid #1e293b; border-radius: 6px; padding: 8px; margin-bottom: 8px; }
  .h { color: #f87171; } .p { color: #c084fc; } .s { color: #38bdf8; }
</style>

<button onclick="decodeSample()">Decode Sample JWT</button>
<div class="box" style="word-break: break-all;">
  <span class="h">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9</span>.<span class="p">eyJzdWIiOiJ1XzEyMyIsImVtYWlsIjoiZGV2QGV4YW1wbGUuY29tIn0</span>.<span class="s">signature_hmac_sha256</span>
</div>
<pre id="out" class="box" style="margin:0; color:#86efac;">Click Decode Sample JWT to inspect Header &amp; Payload</pre>

<script>
  function b64urlDecode(str) {
    const pad = str.replace(/-/g, '+').replace(/_/g, '/');
    return atob(pad + '='.repeat((4 - (pad.length % 4)) % 4));
  }
  function decodeSample() {
    const parts = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1XzEyMyIsImVtYWlsIjoiZGV2QGV4YW1wbGUuY29tIn0.sig'.split('.');
    document.getElementById('out').textContent =
      'HEADER:\\n' + JSON.stringify(JSON.parse(b64urlDecode(parts[0])), null, 2) +
      '\\n\\nPAYLOAD (readable by anyone!):\\n' + JSON.stringify(JSON.parse(b64urlDecode(parts[1])), null, 2);
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Never store plaintext passwords. Node’s built-in **\`node:crypto\`** module gives you salted \`scrypt\` hashing and timing-safe comparisons with zero extra dependencies, while **JWT** bearer tokens let protected endpoints identify signed-in users across stateless requests.

## Hashing & Verifying Passwords with \`node:crypto\`

\`\`\`text
// src/lib/password.js
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(password, salt, 64).toString('hex')
  return \`\${salt}:\${hash}\`
}

export function verifyPassword(password, stored) {
  const [salt, keyHex] = stored.split(':')
  const keyBuf = Buffer.from(keyHex, 'hex')
  const derived = scryptSync(password, salt, 64)
  return timingSafeEqual(keyBuf, derived)
}
\`\`\`

## Protecting Routes with \`requireAuth\`

\`\`\`text
// npm install jsonwebtoken
import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET // store in env vars, never in source

export function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, SECRET, { expiresIn: '1h' })
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? ''
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing bearer token' })
  }
  try {
    req.user = jwt.verify(header.slice(7), SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}
\`\`\`

[[important]]
A JWT payload is only Base64URL-encoded—**not encrypted**. Anyone holding the token can decode and read it, so keep secrets and passwords out of the payload and put only minimal identifiers like \`sub\`.
[[/important]]

## Try It: JWT Payload Inspector

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; margin-bottom: 10px; }
  .box { background: #020617; border: 1px solid #1e293b; border-radius: 6px; padding: 8px; margin-bottom: 8px; }
  .h { color: #f87171; } .p { color: #c084fc; } .s { color: #38bdf8; }
</style>

<button onclick="decodeSample()">Decode Sample JWT</button>
<div class="box" style="word-break: break-all;">
  <span class="h">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9</span>.<span class="p">eyJzdWIiOiJ1XzEyMyIsImVtYWlsIjoiZGV2QGV4YW1wbGUuY29tIn0</span>.<span class="s">signature_hmac_sha256</span>
</div>
<pre id="out" class="box" style="margin:0; color:#86efac;">Click Decode Sample JWT to inspect Header &amp; Payload</pre>

<script>
  function b64urlDecode(str) {
    const pad = str.replace(/-/g, '+').replace(/_/g, '/');
    return atob(pad + '='.repeat((4 - (pad.length % 4)) % 4));
  }
  function decodeSample() {
    const parts = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1XzEyMyIsImVtYWlsIjoiZGV2QGV4YW1wbGUuY29tIn0.sig'.split('.');
    document.getElementById('out').textContent =
      'HEADER:\\n' + JSON.stringify(JSON.parse(b64urlDecode(parts[0])), null, 2) +
      '\\n\\nPAYLOAD (readable by anyone!):\\n' + JSON.stringify(JSON.parse(b64urlDecode(parts[1])), null, 2);
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JWT-এর payload অংশে পাসওয়ার্ড বা গোপন ডেটা রাখা নিরাপদ নয় কেন?',
        questionEn: 'Why should passwords or private secrets never be stored inside a JWT payload?',
        explanationBn: 'JWT-এর payload এনক্রিপ্টেড নয়, কেবল Base64URL এনকোডেড — যে কেউ টোকেনটি পেলেই এটি পড়তে পারে।',
        explanationEn: 'JWT payloads are Base64URL-encoded rather than encrypted, so anyone with the token can read them.',
        options: [
          { textBn: 'এটি এনক্রিপ্টেড নয়, শুধু Base64URL এনকোডেড — যে কেউ পড়তে পারে', textEn: 'It is only Base64URL-encoded, so anyone can decode and read it', isCorrect: true },
          { textBn: 'JWT কেবল ইমেজ ফাইল ধরে রাখতে পারে', textEn: 'JWTs can only hold image binary data', isCorrect: false },
          { textBn: 'Node.js JWT ডিকোড করতে পারে না', textEn: 'Node.js cannot decode JWT strings', isCorrect: false },
          { textBn: 'এটি সবসময়ের জন্য ব্রাউজারে সেভ থাকে', textEn: 'It stays in browser memory permanently', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'পাসওয়ার্ড হ্যাশ মেলানোর সময় সাধারণ `===`-এর বদলে `timingSafeEqual()` কেন ব্যবহার করা হয়?',
        questionEn: 'Why use `timingSafeEqual()` instead of `===` when comparing password hashes?',
        explanationBn: '`timingSafeEqual()` সবসময় সমান সময়ে তুলনা করে, ফলে timing attack এর ঝুঁকি কমে।',
        explanationEn: '`timingSafeEqual()` runs in constant time, closing side-channel timing leaks during hash comparison.',
        options: [
          { textBn: 'Timing attack ঠেকাতে এটি সমান সময়ে বাইট তুলনা করে', textEn: 'It compares bytes in constant time to prevent timing attacks', isCorrect: true },
          { textBn: 'এটি স্বয়ংক্রিয়ভাবে salt তৈরি করে', textEn: 'It generates a random salt automatically', isCorrect: false },
          { textBn: 'এটি `Buffer` কে JSON স্ট্রিং বানায়', textEn: 'It converts a `Buffer` to JSON', isCorrect: false },
          { textBn: 'এটি bcrypt ইনস্টল করে', textEn: 'It installs bcrypt automatically', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'file-uploads',
    groupKey: 'node-express',
    sortOrder: 25,
    titleBn: 'Static Files & File Uploads',
    titleEn: 'Static Files & File Uploads',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ছবি, PDF বা প্রোফাইল অ্যাভাটার সার্ভ করতে Express-এ বিল্ট-ইন **\`express.static()\`** আছে, আর \`multipart/form-data\` ফাইল আপলোড হ্যান্ডেল করার জন্য সবচেয়ে জনপ্রিয় মিডলওয়্যার হলো **\`multer\`**।

## স্ট্যাটিক ফাইল সার্ভ করা

\`\`\`text
import path from 'node:path'
import express from 'express'

const app = express()
const publicDir = path.join(import.meta.dirname, '..', 'public')

app.use('/assets', express.static(publicDir, { maxAge: '7d' }))
\`\`\`

## \`multer\` দিয়ে নিরাপদ আপলোড (সাইজ ও MIME লিমিট)

\`\`\`text
npm install multer
\`\`\`

\`\`\`text
// src/routes/upload.js
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { Router } from 'express'
import multer from 'multer'

const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp'])

const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(import.meta.dirname, '..', 'uploads'),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase()
      cb(null, \`\${randomUUID()}\${ext}\`) // ইউজারের পাঠানো নামে সেভ করবে না!
    },
  }),
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB max
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      return cb(new Error('Only PNG, JPEG, and WebP images are allowed'))
    }
    cb(null, true)
  },
})

export const uploadRouter = Router()

uploadRouter.post('/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' })
  res.status(201).json({
    file: req.file.filename,
    size: req.file.size,
    type: req.file.mimetype,
  })
})
\`\`\`

[[tip]]
ইউজারের পাঠানো আসল ফাইলনাম (\`file.originalname\`) সরাসরি ডিস্কে সেভ করবে না — এতে path traversal বা একই নামের ফাইল ওভাররাইটের ঝুঁকি থাকে। সবসময় \`randomUUID()\` দিয়ে নতুন নাম বানাও।
[[/tip]]

## TryIt: আপলোড ভ্যালিডেটর সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  label { display: block; margin: 6px 0 3px; color: #94a3b8; }
  input, select { width: 100%; box-sizing: border-box; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { margin-top: 10px; border: none; border-radius: 6px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; border-radius: 6px; background: #020617; border: 1px solid #1e293b; color: #86efac; white-space: pre-wrap; }
</style>

<label>Original filename</label>
<input id="fname" value="../secret.png" />
<label>MIME type</label>
<select id="mime">
  <option value="image/png">image/png</option>
  <option value="image/webp">image/webp</option>
  <option value="application/x-sh">application/x-sh (blocked)</option>
</select>
<label>File size (MB, max 2)</label>
<input id="size" type="number" step="0.5" value="1.5" />
<button onclick="checkUpload()">Simulate upload.single()</button>
<pre id="out">Click Simulate upload.single()</pre>

<script>
  const allowed = ['image/png', 'image/jpeg', 'image/webp'];
  function checkUpload() {
    const fname = document.getElementById('fname').value;
    const mime = document.getElementById('mime').value;
    const size = parseFloat(document.getElementById('size').value || '0');
    const out = document.getElementById('out');
    if (!allowed.includes(mime)) {
      out.style.color = '#fca5a5';
      out.textContent = '400 Rejected: Only PNG, JPEG, and WebP images are allowed';
      return;
    }
    if (size > 2 || size <= 0) {
      out.style.color = '#fcd34d';
      out.textContent = '413 Rejected: File exceeds 2 MB limit';
      return;
    }
    const ext = fname.includes('.') ? fname.slice(fname.lastIndexOf('.')).toLowerCase() : '.png';
    const safe = '9f3c2a10-' + Math.floor(Math.random() * 9000 + 1000) + ext;
    out.style.color = '#86efac';
    out.textContent = '201 Uploaded safely!\\nSaved as: ' + safe + ' (sanitized from "' + fname + '")';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Express includes **\`express.static()\`** for serving public assets like images and stylesheets. For incoming \`multipart/form-data\` file uploads, pair it with **\`multer\`**, strict size limits, MIME checks, and generated filenames.

## Serving Static Files

\`\`\`text
import path from 'node:path'
import express from 'express'

const app = express()
const publicDir = path.join(import.meta.dirname, '..', 'public')

app.use('/assets', express.static(publicDir, { maxAge: '7d' }))
\`\`\`

## Safe Uploads with \`multer\`

\`\`\`text
npm install multer
\`\`\`

\`\`\`text
// src/routes/upload.js
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { Router } from 'express'
import multer from 'multer'

const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp'])

const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(import.meta.dirname, '..', 'uploads'),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase()
      cb(null, \`\${randomUUID()}\${ext}\`) // never trust client filenames
    },
  }),
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB max
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      return cb(new Error('Only PNG, JPEG, and WebP images are allowed'))
    }
    cb(null, true)
  },
})

export const uploadRouter = Router()

uploadRouter.post('/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' })
  res.status(201).json({
    file: req.file.filename,
    size: req.file.size,
    type: req.file.mimetype,
  })
})
\`\`\`

[[tip]]
Saving directly under \`file.originalname\` invites filename collisions and path-traversal bugs. Always replace it with a generated ID like \`randomUUID()\`.
[[/tip]]

## Try It: Upload Guard Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  label { display: block; margin: 6px 0 3px; color: #94a3b8; }
  input, select { width: 100%; box-sizing: border-box; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { margin-top: 10px; border: none; border-radius: 6px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; border-radius: 6px; background: #020617; border: 1px solid #1e293b; color: #86efac; white-space: pre-wrap; }
</style>

<label>Original filename</label>
<input id="fname" value="../secret.png" />
<label>MIME type</label>
<select id="mime">
  <option value="image/png">image/png</option>
  <option value="image/webp">image/webp</option>
  <option value="application/x-sh">application/x-sh (blocked)</option>
</select>
<label>File size (MB, max 2)</label>
<input id="size" type="number" step="0.5" value="1.5" />
<button onclick="checkUpload()">Simulate upload.single()</button>
<pre id="out">Click Simulate upload.single()</pre>

<script>
  const allowed = ['image/png', 'image/jpeg', 'image/webp'];
  function checkUpload() {
    const fname = document.getElementById('fname').value;
    const mime = document.getElementById('mime').value;
    const size = parseFloat(document.getElementById('size').value || '0');
    const out = document.getElementById('out');
    if (!allowed.includes(mime)) {
      out.style.color = '#fca5a5';
      out.textContent = '400 Rejected: Only PNG, JPEG, and WebP images are allowed';
      return;
    }
    if (size > 2 || size <= 0) {
      out.style.color = '#fcd34d';
      out.textContent = '413 Rejected: File exceeds 2 MB limit';
      return;
    }
    const ext = fname.includes('.') ? fname.slice(fname.lastIndexOf('.')).toLowerCase() : '.png';
    const safe = '9f3c2a10-' + Math.floor(Math.random() * 9000 + 1000) + ext;
    out.style.color = '#86efac';
    out.textContent = '201 Uploaded safely!\\nSaved as: ' + safe + ' (sanitized from "' + fname + '")';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ফাইল আপলোড করার সময় ইউজারের পাঠানো `file.originalname` সরাসরি সেভ না করে `randomUUID()` ব্যবহার করা উচিত কেন?',
        questionEn: 'Why replace `file.originalname` with `randomUUID()` when storing uploaded files?',
        explanationBn: 'এতে একই নামের ফাইল ওভাররাইট হওয়া এবং `../` জাতীয় path-traversal নিরাপত্তা ঝুঁকি এড়ানো যায়।',
        explanationEn: 'Generated filenames eliminate collisions and reduce path-traversal risks from untrusted input.',
        options: [
          { textBn: 'ওভাররাইট এবং path-traversal ঝুঁকি এড়াতে', textEn: 'To avoid filename collisions and path-traversal risks', isCorrect: true },
          { textBn: 'ফাইলের সাইজ অর্ধেক করতে', textEn: 'To compress the uploaded file size in half', isCorrect: false },
          { textBn: '`express.static()` চালু করতে', textEn: 'To enable `express.static()` middleware', isCorrect: false },
          { textBn: 'JSON পার্স দ্রুত করতে', textEn: 'To speed up JSON parsing', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Express-এ `public/` ফোল্ডারের ছবি ও CSS ব্রাউজারে সরাসরি দেখানোর জন্য কোন বিল্ট-ইন middleware ব্যবহার করা হয়?',
        questionEn: 'Which built-in Express middleware serves static assets like images and CSS from a `public/` folder?',
        explanationBn: '`express.static(publicDir)` নির্দিষ্ট ডিরেক্টরির ফাইলগুলো HTTP-তে সরাসরি সার্ভ করে।',
        explanationEn: '`express.static(publicDir)` exposes files inside a directory directly over HTTP.',
        options: [
          { textBn: '`express.static()`', textEn: '`express.static()`', isCorrect: true },
          { textBn: '`express.json()`', textEn: '`express.json()`', isCorrect: false },
          { textBn: '`express.urlencoded()`', textEn: '`express.urlencoded()`', isCorrect: false },
          { textBn: '`express.Router()`', textEn: '`express.Router()`', isCorrect: false },
        ],
      },
    ],
  },
]
