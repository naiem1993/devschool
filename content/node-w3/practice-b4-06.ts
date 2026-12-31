import type { NodePracticeDef } from './types'

export const NODE_PRACTICE_B4_06: Record<string, NodePracticeDef> = {
  'express-intro': {
    shortTitleBn: 'Express Setup',
    shortTitleEn: 'Express Setup',
    exercise: {
      promptBn:
        'একটি মিনিমাল Express 5 অ্যাপে `express.json()` এবং `/api/ping` রাউটের রেসপন্স পরীক্ষা করো।',
      promptEn:
        'Test a minimal Express 5 setup with `express.json()` and a `GET /api/ping` endpoint.',
      nodeExample: `import express from 'express'
const app = express()
app.use(express.json())
app.get('/api/ping', (req, res) => res.json({ pong: true }))`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 7px 11px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; margin-right: 6px; }
  #out { margin-top: 10px; color: #86efac; font-size: 13px; }
</style>
<button onclick="ping()">GET /api/ping</button>
<button onclick="echo()">POST /api/echo</button>
<div id="out">Click an endpoint</div>
<script>
  function ping() { document.getElementById('out').textContent = '200 OK → {"pong":true}'; }
  function echo() { document.getElementById('out').textContent = '200 OK → {"received":{"msg":"hi"}}'; }
</script>`,
      solutionCode: `import express from 'express'

const app = express()
app.use(express.json())

app.get('/api/ping', (req, res) => {
  res.json({ pong: true })
})

app.post('/api/echo', (req, res) => {
  res.json({ received: req.body })
})`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Express-এ `app.use(express.json())` রাউটগুলোর পরে লিখলে কী সমস্যা হবে?',
          questionEn: 'What breaks if you mount `app.use(express.json())` AFTER your `POST` routes?',
          explanationBn: 'Express middleware উপর থেকে নিচে চলে — তাই রাউটগুলোর পরে বসালে সেই রাউটগুলোতে `req.body` `undefined` হবে।',
          explanationEn: 'Middleware runs in registration order, so routes defined before `express.json()` see `req.body === undefined`.',
          options: [
            { textBn: 'আগের `POST` রাউটগুলোতে `req.body` `undefined` থাকবে', textEn: 'Earlier `POST` routes receive `req.body === undefined`', isCorrect: true },
            { textBn: 'সব `GET` রাউট ৪0৪ দেখাবে', textEn: 'All `GET` routes return 404', isCorrect: false },
            { textBn: 'পোর্ট ৩০০০ বন্ধ হয়ে যাবে', textEn: 'Port 3000 closes automatically', isCorrect: false },
            { textBn: 'কোনো সমস্যাই হবে না', textEn: 'Nothing changes', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি Express অ্যাপ তৈরি করো যেখানে `express.json()`, `GET /api/health`, ও `POST /api/echo` থাকবে (পোর্ট `process.env.PORT ?? 3000`)।',
      briefEn:
        'Bootstrap an Express app with `express.json()`, `GET /api/health`, and `POST /api/echo` listening on `process.env.PORT ?? 3000`.',
      tasksBn: [
        '`app.use(express.json())` যুক্ত করো।',
        '`GET /api/health` রাউটে `{ status: "ok" }` পাঠাও।',
        '`POST /api/echo` রাউটে `req.body` ফেরত পাঠাও।',
      ],
      tasksEn: [
        'Enable JSON parsing with `app.use(express.json())`.',
        'Expose `GET /api/health` returning `{ status: "ok" }`.',
        'Expose `POST /api/echo` returning `req.body`.',
      ],
      starterCode: `import express from 'express'
const app = express()
// add middleware & routes`,
      solutionCode: `import express from 'express'

const app = express()
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/echo', (req, res) => {
  res.json({ received: req.body })
})

const port = Number(process.env.PORT ?? 3000)
app.listen(port, () => console.log(\`API ready on :\${port}\`))`,
      hintBn: 'সবসময় `express.json()` রাউট লেখার আগেই `app.use(...)` দিয়ে চালু রাখবে।',
      hintEn: 'Always register `app.use(express.json())` before mounting routes.',
    },
  },
  'express-routing': {
    shortTitleBn: 'Routing',
    shortTitleEn: 'Routing',
    exercise: {
      promptBn:
        '`express.Router()` দিয়ে `/api/books` এর দুটি রাউট (স্ট্যাটিক `/top` এবং ডাইনামিক `/:id`) সঠিক অর্ডারে সাজিয়ে দেখো।',
      promptEn:
        'Verify ordering of static `/top` vs dynamic `/:id` routes inside an Express Router.',
      nodeExample: `const router = Router()
router.get('/top', (req, res) => res.json({ top: true }))
router.get('/:id', (req, res) => res.json({ id: req.params.id }))`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; font-size: 13px; }
</style>
<button onclick="hit('/api/books/top')">GET /api/books/top</button>
<button onclick="hit('/api/books/99')">GET /api/books/99</button>
<div id="out">Click to test router match order</div>
<script>
  function hit(p) {
    document.getElementById('out').textContent = p.endsWith('/top')
      ? 'Matched /top → { "featured": true }'
      : 'Matched /:id → { "id": "99" }';
  }
</script>`,
      solutionCode: `import { Router } from 'express'

export const booksRouter = Router()
booksRouter.get('/top', (req, res) => res.json({ featured: true }))
booksRouter.get('/:id', (req, res) => res.json({ id: req.params.id }))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফিচারভিত্তিক রাউটগুলো আলাদা ফাইলে ভাগ করতে Express-এ কোন ক্লাস/ফাংশনটি ব্যবহার করবে?',
          questionEn: 'Which Express factory lets you organize endpoints into modular route files?',
          explanationBn: '`express.Router()` দিয়ে ছোট সাব-রাউটার বানিয়ে `app.use("/api/...", router)`-এ যুক্ত করা হয়।',
          explanationEn: '`express.Router()` creates modular mini-routers mounted with `app.use()`.',
          options: [
            { textBn: '`Router()` (`express.Router()`)', textEn: '`Router()` (`express.Router()`)', isCorrect: true },
            { textBn: '`express.Group()`', textEn: '`express.Group()`', isCorrect: false },
            { textBn: '`app.split()`', textEn: '`app.split()`', isCorrect: false },
            { textBn: '`res.route()`', textEn: '`res.route()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `usersRouter` লেখো যাতে `GET /`, `GET /me`, এবং `GET /:id` (সঠিক ক্রমে) থাকবে।',
      briefEn:
        'Create a `usersRouter` exposing `GET /`, `GET /me`, and `GET /:id` in safe matching order.',
      tasksBn: [
        '`Router()` তৈরি করে `export` করো।',
        '`/me` রাউটটি অবশ্যই `/:id`-এর আগে রাখো।',
        '`/:id` রাউটে `{ id: req.params.id }` পাঠাও।',
      ],
      tasksEn: [
        'Export an Express `Router()` instance.',
        'Declare `GET /me` BEFORE `GET /:id`.',
        'Return `{ id: req.params.id }` from `GET /:id`.',
      ],
      starterCode: `import { Router } from 'express'
export const usersRouter = Router()`,
      solutionCode: `import { Router } from 'express'

export const usersRouter = Router()
usersRouter.get('/', (req, res) => res.json([]))
usersRouter.get('/me', (req, res) => res.json({ role: 'current-user' }))
usersRouter.get('/:id', (req, res) => res.json({ id: req.params.id }))`,
      hintBn: 'সবসময় নির্দিষ্ট স্ট্যাটিক পাথ আগে, ডাইনামিক `:param` পাথ পরে!',
      hintEn: 'Static paths always go above dynamic `:param` paths.',
    },
  },
  'express-middleware': {
    shortTitleBn: 'Middleware',
    shortTitleEn: 'Middleware',
    exercise: {
      promptBn:
        'একটি `requireApiKey` middleware কীভাবে সঠিক কী থাকলে `next()` আর ভুল কী থাকলে `401` দেয় তা পরীক্ষা করো।',
      promptEn:
        'Test a guard middleware checking the `x-api-key` header before calling `next()`.',
      nodeExample: `function requireApiKey(req, res, next) {
  if (req.get('x-api-key') !== 'demo-key') {
    return res.status(401).json({ error: 'Invalid API key' })
  }
  next()
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  input { background: #020617; border: 1px solid #334155; color: #fff; padding: 6px 8px; border-radius: 6px; margin-right: 6px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  #out { margin-top: 10px; font-size: 13px; }
</style>
<input id="k" value="demo-key" />
<button onclick="go()">Call Protected Route</button>
<div id="out">Try clearing or keeping "demo-key"</div>
<script>
  function go() {
    const k = document.getElementById('k').value;
    const out = document.getElementById('out');
    if (k !== 'demo-key') {
      out.style.color = '#fb7185';
      out.textContent = '401 Unauthorized — blocked by middleware';
    } else {
      out.style.color = '#86efac';
      out.textContent = 'next() called → 200 OK { data: "Secret" }';
    }
  }
</script>`,
      solutionCode: `export function requireApiKey(req, res, next) {
  if (req.get('x-api-key') !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Invalid API key' })
  }
  next()
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Express-এ কোনো নির্দিষ্ট একটি রাউটে middleware যোগ করতে সেটি কোথায় বসানো হয়?',
          questionEn: 'How do you apply a middleware function to just ONE specific Express route?',
          explanationBn: 'পাথ ও মূল হ্যান্ডলারের মাঝখানে বসিয়ে দিলেই (`app.get("/admin", requireAdmin, handler)`) শুধু ওই রাউটে চলবে।',
          explanationEn: 'Pass the middleware right before the route handler: `app.get("/admin", requireAdmin, handler)`.',
          options: [
            { textBn: '`app.get("/admin", requireAdmin, handler)`', textEn: '`app.get("/admin", requireAdmin, handler)`', isCorrect: true },
            { textBn: '`app.listen("/admin", requireAdmin)`', textEn: '`app.listen("/admin", requireAdmin)`', isCorrect: false },
            { textBn: '`res.middleware(requireAdmin)`', textEn: '`res.middleware(requireAdmin)`', isCorrect: false },
            { textBn: '`next(requireAdmin)`', textEn: '`next(requireAdmin)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `requestTimer` middleware লেখো যা প্রতিটি রিকোয়েস্ট শেষ হতে কত মিলিসেকেন্ড লাগল তা `res.on("finish")` ইভেন্টে লগ করবে।',
      briefEn:
        'Write a `requestTimer(req, res, next)` middleware logging elapsed milliseconds on `res.on("finish")`.',
      tasksBn: [
        '`const start = Date.now()` সংরক্ষণ করো।',
        '`res.on("finish", ...)`-এর ভেতরে `method`, `originalUrl`, `statusCode`, ও সময় লগ করো।',
        'সবশেষে `next()` কল করতে ভুলো না।',
      ],
      tasksEn: [
        'Capture `const start = Date.now()` on entry.',
        'Listen to `res.on("finish")` to log method, URL, status, and duration.',
        'Call `next()` so the request continues.',
      ],
      starterCode: `export function requestTimer(req, res, next) {
  // measure duration
}`,
      solutionCode: `export function requestTimer(req, res, next) {
  const start = Date.now()
  res.on('finish', () => {
    const ms = Date.now() - start
    console.log(\`\${req.method} \${req.originalUrl} \${res.statusCode} - \${ms}ms\`)
  })
  next()
}`,
      hintBn: '`res.on("finish")` ইভেন্ট রেসপন্স পাঠানো শেষ হলেই চলে — তাই সঠিক `statusCode` ও আসল সময় দুটোই পাবে।',
      hintEn: 'The `finish` event fires right after the response flushes, giving accurate timing and status code.',
    },
  },
  'request-response': {
    shortTitleBn: 'Req ও Res',
    shortTitleEn: 'Req & Res',
    exercise: {
      promptBn:
        'একটি `GET` রেসপন্সে কাস্টম হেডার ও `200`/`404` JSON রেসপন্স চেইন করার আচরণ দেখে নাও।',
      promptEn:
        'Practice chaining `res.set()`, `res.status()`, and `res.json()` cleanly.',
      nodeExample: `res.set('Cache-Control', 'no-store')
return res.status(200).json({ user: { id: 1, name: 'Nila' } })`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; margin-right: 6px; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; font-size: 12px; }
</style>
<button onclick="ok()">200 + Header</button>
<button onclick="noContent()">204 No Content</button>
<pre id="out">Click to preview HTTP output</pre>
<script>
  function ok() {
    document.getElementById('out').textContent =
      'HTTP 200 OK\\nCache-Control: no-store\\nContent-Type: application/json\\n\\n{"user":{"id":1}}';
  }
  function noContent() {
    document.getElementById('out').textContent = 'HTTP 204 No Content\\n(empty body)';
  }
</script>`,
      solutionCode: `app.get('/api/profile', (req, res) => {
  res.set('Cache-Control', 'no-store')
  return res.status(200).json({ user: { id: 1, name: 'Nila' } })
})`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ব্যক্তিগত API ডেটা যেন ব্রাউজার বা CDN ক্যাশে জমা না হয়, তার জন্য কোন response হেডার সেট করা হয়?',
          questionEn: 'Which response header prevents private API JSON from being cached?',
          explanationBn: '`Cache-Control: no-store` ব্রাউজার ও প্রক্সিকে রেসপন্স ক্যাশ না করতে নির্দেশ দেয়।',
          explanationEn: '`Cache-Control: no-store` instructs browsers and CDNs not to store the response.',
          options: [
            { textBn: '`Cache-Control: no-store`', textEn: '`Cache-Control: no-store`', isCorrect: true },
            { textBn: '`Content-Type: text/plain`', textEn: '`Content-Type: text/plain`', isCorrect: false },
            { textBn: '`X-Powered-By: Express`', textEn: '`X-Powered-By: Express`', isCorrect: false },
            { textBn: '`Accept: */*`', textEn: '`Accept: */*`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `POST /api/feedback` রাউট লেখো যা `message` ফিল্ড খালি থাকলে `400`, আর থাকলে `201` ও `X-Received: true` হেডার পাঠাবে।',
      briefEn:
        'Write `POST /api/feedback` validating `req.body.message` and replying `400` or `201` with `X-Received: true`.',
      tasksBn: [
        '`req.body?.message` স্ট্রিং কি না ও `.trim()` করে খালি কি না চেক করো।',
        'খালি হলে `400` JSON এরর পাঠাও।',
        'সঠিক হলে `res.set("X-Received", "true")` ও `201` JSON পাঠাও।',
      ],
      tasksEn: [
        'Ensure `req.body?.message` is a non-empty trimmed string.',
        'Return `400` JSON error if invalid.',
        'Set `X-Received: true` and reply `201` with the saved message.',
      ],
      starterCode: `app.post('/api/feedback', (req, res) => {
  // validate message & respond
})`,
      solutionCode: `app.post('/api/feedback', (req, res) => {
  const msg = typeof req.body?.message === 'string' ? req.body.message.trim() : ''
  if (!msg) {
    return res.status(400).json({ error: 'message is required' })
  }
  res.set('X-Received', 'true')
  return res.status(201).json({ ok: true, message: msg })
})`,
      hintBn: 'সবসময় `typeof req.body?.message === "string"` চেক করো — কেউ সংখ্যা বা `null` পাঠালে `.trim()` ক্র্যাশ করবে!',
      hintEn: 'Check `typeof === "string"` before calling `.trim()` to guard against non-string payloads.',
    },
  },
  'express-error-handler': {
    shortTitleBn: 'Error Handler',
    shortTitleEn: 'Error Handler',
    exercise: {
      promptBn:
        'একটি ৪-প্যারামিটারের Error Middleware-এ `4xx` ও `5xx` এরর আলাদাভাবে রেসপন্স দেওয়ার নিয়ম দেখে নাও।',
      promptEn:
        'See how one centralized Express error handler returns `4xx` messages verbatim while masking `5xx` crashes.',
      nodeExample: `app.use((err, req, res, next) => {
  const status = err.statusCode ?? 500
  const msg = status < 500 ? err.message : 'Internal server error'
  res.status(status).json({ error: msg })
})`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; font-size: 13px; }
</style>
<button onclick="e(400, 'Email invalid')">400 Error</button>
<button onclick="e(500, 'pg password leaked')">500 Crash</button>
<div id="out">Click to test error masking</div>
<script>
  function e(status, rawMsg) {
    const safe = status < 500 ? rawMsg : 'Internal server error';
    document.getElementById('out').textContent = 'HTTP ' + status + ' → {"error":"' + safe + '"}';
  }
</script>`,
      solutionCode: `export function errorHandler(err, req, res, next) {
  console.error(err)
  const status = Number.isInteger(err?.statusCode) ? err.statusCode : 500
  const error = status < 500 ? err.message : 'Internal server error'
  res.status(status).json({ error })
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'আধুনিক Express 5-এ একটি `async` রাউট হ্যান্ডলার এরর `throw` করলে কী হয়?',
          questionEn: 'In Express 5, what happens when an `async` route handler throws an error or rejects?',
          explanationBn: 'Express 5 স্বয়ংক্রিয়ভাবে rejected Promise ধরে ৪-প্যারামিটারের Global Error Middleware-এ পাঠিয়ে দেয়।',
          explanationEn: 'Express 5 automatically catches rejected promises from async handlers and forwards them to error middleware.',
          options: [
            { textBn: 'স্বয়ংক্রিয়ভাবে Global Error Middleware-এ চলে যায়', textEn: 'Automatically forwarded to error middleware', isCorrect: true },
            { textBn: 'সবসময় `200 OK` রিটার্ন করে', textEn: 'Always replies with `200 OK`', isCorrect: false },
            { textBn: 'ডাটাবেস ডিলিট হয়ে যায়', textEn: 'Wipes the database', isCorrect: false },
            { textBn: 'কোনো এরর লগ হয় না', textEn: 'Silently ignored forever', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `notFoundHandler` ও ৪-আর্গুমেন্টের `errorHandler` তৈরি করো যা `res.headersSent` চেক করে নিরাপদে JSON এরর পাঠাবে।',
      briefEn:
        'Write `notFoundHandler` and a 4-arg `errorHandler` that respects `res.headersSent` before replying.',
      tasksBn: [
        '`notFoundHandler` এ `404` JSON `{ error: "Route not found" }` পাঠাও।',
        '`errorHandler`-এ ঠিক ৪টি প্যারামিটার `(err, req, res, next)` রাখো।',
        '`if (res.headersSent) return next(err)` চেকটি সবার উপরে রাখো।',
      ],
      tasksEn: [
        'Implement `notFoundHandler` returning `404` JSON.',
        'Declare all 4 parameters `(err, req, res, next)` on `errorHandler`.',
        'Delegate via `if (res.headersSent) return next(err)` at the top.',
      ],
      starterCode: `export function notFoundHandler(req, res) {}
export function errorHandler(err, req, res, next) {}`,
      solutionCode: `export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Route not found' })
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err)
  console.error(err)
  const status = err?.statusCode ?? 500
  const message = status < 500 ? err.message : 'Internal server error'
  res.status(status).json({ error: message })
}`,
      hintBn: 'যদি আংশিক রেসপন্স আগে থেকেই পাঠানো হয়ে থাকে, তবে `res.headersSent` চেক না করলে সার্ভার ডাবল-হেডার এররে ক্র্যাশ করবে।',
      hintEn: 'Guarding `res.headersSent` lets Express’s built-in handler close partially sent streams safely.',
    },
  },
  'rest-crud': {
    shortTitleBn: 'REST CRUD API',
    shortTitleEn: 'REST CRUD API',
    exercise: {
      promptBn:
        'একটি `Map`-ভিত্তিক `/api/tasks` CRUD এন্ডপয়েন্টে `POST`, `PATCH` এবং `DELETE` করলে কোন স্ট্যাটাস কোড আসে পরীক্ষা করো।',
      promptEn:
        'Verify status codes across `POST`, `PATCH`, and `DELETE` against an in-memory `Map` tasks router.',
      nodeExample: `tasksRouter.post('/', (req, res) => {
  const task = { id: randomUUID(), title: req.body.title, done: false }
  tasks.set(task.id, task)
  res.status(201).json(task)
})`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; }
</style>
<button onclick="sim('POST')">POST /tasks</button>
<button onclick="sim('PATCH')">PATCH /tasks/1</button>
<button onclick="sim('DELETE')">DELETE /tasks/1</button>
<div id="out">Click an operation</div>
<script>
  const resMap = {
    POST: '201 Created → {"id":"1","title":"Ship API","done":false}',
    PATCH: '200 OK → {"id":"1","title":"Ship API","done":true}',
    DELETE: '204 No Content (empty body)',
  };
  function sim(m) { document.getElementById('out').textContent = resMap[m]; }
</script>`,
      solutionCode: `import { Router } from 'express'
import { randomUUID } from 'node:crypto'

export const tasksRouter = Router()
const tasks = new Map()

tasksRouter.get('/', (req, res) => res.json([...tasks.values()]))

tasksRouter.post('/', (req, res) => {
  const title = req.body?.title?.trim()
  if (!title) return res.status(400).json({ error: 'Title required' })
  const task = { id: randomUUID(), title, done: false }
  tasks.set(task.id, task)
  res.status(201).json(task)
})

tasksRouter.patch('/:id', (req, res) => {
  const task = tasks.get(req.params.id)
  if (!task) return res.status(404).json({ error: 'Not found' })
  if (typeof req.body?.done === 'boolean') task.done = req.body.done
  res.json(task)
})

tasksRouter.delete('/:id', (req, res) => {
  if (!tasks.delete(req.params.id)) return res.status(404).json({ error: 'Not found' })
  res.status(204).end()
})`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'নতুন রেকর্ড সফলভাবে তৈরি করার পর `POST /api/tasks` থেকে কোন স্ট্যাটাস কোড পাঠানো সবচেয়ে উপযুক্ত?',
          questionEn: 'Which HTTP status code should `POST /api/tasks` return after creating a new task?',
          explanationBn: 'নতুন রিসোর্স তৈরি হলে `201 Created` পাঠানো REST API-এর স্ট্যান্ডার্ড নিয়ম।',
          explanationEn: '`201 Created` communicates that a new resource was successfully persisted.',
          options: [
            { textBn: '`201 Created`', textEn: '`201 Created`', isCorrect: true },
            { textBn: '`204 No Content`', textEn: '`204 No Content`', isCorrect: false },
            { textBn: '`404 Not Found`', textEn: '`404 Not Found`', isCorrect: false },
            { textBn: '`304 Not Modified`', textEn: '`304 Not Modified`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`/api/items` এর জন্য একটি পূর্ণাঙ্গ Express `Router` লেখো যাতে `GET`, `POST`, `PATCH /:id` এবং `DELETE /:id` থাকবে।',
      briefEn:
        'Implement a complete Express `Router` for `/api/items` supporting `GET`, `POST`, `PATCH /:id`, and `DELETE /:id`.',
      tasksBn: [
        '`Map` দিয়ে ইন-মেমোরি স্টোর বানাও।',
        '`POST`-এ `name` ফাঁকা থাকলে `400` দাও, সফল হলে `201`।',
        '`PATCH` ও `DELETE`-এ আইডি না পেলে `404` দাও; ডিলিট সফল হলে `204`।',
      ],
      tasksEn: [
        'Store items inside an in-memory `Map`.',
        'Return `400` on blank `name` in `POST`, else `201` with the created item.',
        'Return `404` when `:id` is missing on `PATCH`/`DELETE`, and `204` on successful deletion.',
      ],
      starterCode: `import { Router } from 'express'
export const itemsRouter = Router()
// implement GET, POST, PATCH /:id, DELETE /:id`,
      solutionCode: `import { Router } from 'express'
import { randomUUID } from 'node:crypto'

export const itemsRouter = Router()
const items = new Map()

itemsRouter.get('/', (req, res) => res.json([...items.values()]))

itemsRouter.post('/', (req, res) => {
  const name = req.body?.name?.trim()
  if (!name) return res.status(400).json({ error: 'Name required' })
  const item = { id: randomUUID(), name, qty: Number(req.body?.qty ?? 1) }
  items.set(item.id, item)
  res.status(201).json(item)
})

itemsRouter.patch('/:id', (req, res) => {
  const item = items.get(req.params.id)
  if (!item) return res.status(404).json({ error: 'Item not found' })
  if (typeof req.body?.name === 'string') item.name = req.body.name.trim()
  if (typeof req.body?.qty === 'number') item.qty = req.body.qty
  res.json(item)
})

itemsRouter.delete('/:id', (req, res) => {
  if (!items.delete(req.params.id)) return res.status(404).json({ error: 'Item not found' })
  res.status(204).end()
})`,
      hintBn: '`res.status(204).end()` ব্যবহার করলে খালি বডিসহ ডিলিট রেসপন্স দ্রুত শেষ হয়।',
      hintEn: 'Use `res.status(204).end()` so Express closes the response cleanly with no body.',
    },
  },
  'input-validation': {
    shortTitleBn: 'Zod Validation',
    shortTitleEn: 'Zod Validation',
    exercise: {
      promptBn:
        'একটি `validateBody(schema)` মিডলওয়্যার সিমুলেট করো যা বৈধ ডেটা `req.body`-তে বসিয়ে দেয় ও অবৈধ ডেটায় `400` পাঠায়।',
      promptEn:
        'Simulate a reusable `validateBody(schema)` middleware that replaces `req.body` with sanitized data or returns `400`.',
      nodeExample: `function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body)
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() })
    req.body = parsed.data
    next()
  }
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; white-space: pre-wrap; }
</style>
<button onclick="run(true)">Valid payload</button>
<button onclick="run(false)">Invalid email</button>
<pre id="out">Choose a payload</pre>
<script>
  function run(ok) {
    const el = document.getElementById('out');
    el.style.color = ok ? '#86efac' : '#fca5a5';
    el.textContent = ok
      ? 'next() called → sanitized req.body: { "email": "dev@site.com" }'
      : '400 Bad Request → { "fieldErrors": { "email": ["Invalid email"] } }';
  }
</script>`,
      solutionCode: `import { z } from 'zod'

export const signupSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
})

export function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten().fieldErrors,
      })
    }
    req.body = parsed.data
    next()
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Zod স্কিমা থেকে ফিল্ড-ভিত্তিক এরর মেসেজ বের করতে কোন মেথডটি সবচেয়ে পরিষ্কার আউটপুট দেয়?',
          questionEn: 'Which Zod error helper produces clean per-field error arrays for JSON API responses?',
          explanationBn: '`result.error.flatten().fieldErrors` প্রতিটি ভুল ফিল্ডের জন্য আলাদা এরর লিস্ট দেয়, যা ফ্রন্টএন্ডে দেখানো খুব সহজ।',
          explanationEn: '`result.error.flatten().fieldErrors` maps each invalid field name to its list of validation messages.',
          options: [
            { textBn: '`result.error.flatten().fieldErrors`', textEn: '`result.error.flatten().fieldErrors`', isCorrect: true },
            { textBn: '`result.error.stringify()`', textEn: '`result.error.stringify()`', isCorrect: false },
            { textBn: '`result.error.status()`', textEn: '`result.error.status()`', isCorrect: false },
            { textBn: '`result.data.errors`', textEn: '`result.data.errors`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`createUserSchema` (Zod) এবং একটি রিইউজেবল `validateBody(schema)` Express মিডলওয়্যার লেখো।',
      briefEn:
        'Write a `createUserSchema` with Zod plus a reusable `validateBody(schema)` Express middleware.',
      tasksBn: [
        '`name` (min 2), `email` (valid email), এবং `role` (`"user" | "editor"`, default `"user"`) রাখো।',
        '`safeParse()` ফেইল করলে `400` JSON পাঠাও।',
        'সফল হলে `req.body = parsed.data` সেট করে `next()` ডাকো।',
      ],
      tasksEn: [
        'Validate `name` (min 2), `email`, and optional `role` (`"user" | "editor"`, default `"user"`).',
        'Return `400` with `flatten().fieldErrors` on failure.',
        'Overwrite `req.body` with `parsed.data` and call `next()` on success.',
      ],
      starterCode: `import { z } from 'zod'
export const createUserSchema = z.object({})
export function validateBody(schema) {}`,
      solutionCode: `import { z } from 'zod'

export const createUserSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  role: z.enum(['user', 'editor']).default('user'),
})

export function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Invalid payload',
        details: parsed.error.flatten().fieldErrors,
      })
    }
    req.body = parsed.data
    next()
  }
}`,
      hintBn: '`.trim()` আগে বসালে শুধু স্পেস পাঠানো স্ট্রিংও `min(2)` চেকটিতে ধরা পড়বে।',
      hintEn: 'Chain `.trim()` before `.min(2)` so whitespace-only strings get rejected.',
    },
  },
  'cors-security': {
    shortTitleBn: 'CORS & Security',
    shortTitleEn: 'CORS & Security',
    exercise: {
      promptBn:
        'একটি Express অ্যাপে `helmet()`, CORS allowlist এবং `express-rate-limit` কোন ক্রমে যুক্ত হবে পরীক্ষা করো।',
      promptEn:
        'Test how `helmet()`, an explicit CORS allowlist, and `rateLimit()` inspect incoming API requests.',
      nodeExample: `app.use(helmet())
app.use(cors({ origin: ['https://myapp.com'] }))
app.use('/api/', rateLimit({ windowMs: 60_000, limit: 60 }))`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; }
</style>
<button onclick="check('headers')">Inspect Helmet Headers</button>
<button onclick="check('limit')">Simulate 429</button>
<div id="out">Click to inspect</div>
<script>
  function check(mode) {
    document.getElementById('out').textContent = mode === 'headers'
      ? 'X-Content-Type-Options: nosniff | X-Powered-By: removed'
      : '429 Too Many Requests → { "error": "Slow down" }';
  }
</script>`,
      solutionCode: `import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'

export function applySecurity(app) {
  app.use(helmet())
  app.use(cors({ origin: (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000').split(',') }))
  app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }))
  app.use(express.json({ limit: '100kb' }))
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Express-এ `helmet()` মিডলওয়্যার মূলত কোন কাজটি করে?',
          questionEn: 'What is the primary job of the `helmet()` middleware in Express?',
          explanationBn: '`helmet()` নিরাপদ HTTP রেসপন্স হেডার সেট করে এবং `X-Powered-By: Express`-এর মতো অপ্রয়োজনীয় তথ্য লুকিয়ে রাখে।',
          explanationEn: '`helmet()` sets defensive HTTP response headers and hides fingerprinting headers like `X-Powered-By`.',
          options: [
            { textBn: 'নিরাপদ HTTP হেডার যোগ করে ও `X-Powered-By` লুকায়', textEn: 'Sets defensive HTTP headers and hides `X-Powered-By`', isCorrect: true },
            { textBn: 'ডাটাবেস ব্যাকআপ নেয়', textEn: 'Runs automated database backups', isCorrect: false },
            { textBn: 'ফাইল আপলোড রিসাইজ করে', textEn: 'Resizes uploaded image files', isCorrect: false },
            { textBn: 'পাসওয়ার্ড হ্যাশ তৈরি করে', textEn: 'Hashes user passwords', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`applySecurity(app)` হেল্পার ফাংশন লেখো যেখানে `helmet`, env-ভিত্তিক CORS allowlist, `/api/` rate limit ও `100kb` JSON limit থাকবে।',
      briefEn:
        'Create an `applySecurity(app)` helper wiring `helmet`, an env-based CORS allowlist, `/api/` rate limiting, and a `100kb` JSON body limit.',
      tasksBn: [
        '`app.use(helmet())` যোগ করো।',
        '`ALLOWED_ORIGINS` env থেকে allowlist পড়ো।',
        '`/api/` রাউটে `rateLimit` ও `express.json({ limit: "100kb" })` বসাও।',
      ],
      tasksEn: [
        'Mount `helmet()` first.',
        'Parse `ALLOWED_ORIGINS` from `process.env` into a CORS allowlist.',
        'Add `/api/` rate limiting and cap JSON payloads at `100kb`.',
      ],
      starterCode: `export function applySecurity(app) {
  // wire helmet, cors, rateLimit, json limit
}`,
      solutionCode: `import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'

export function applySecurity(app) {
  app.use(helmet())

  const origins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean)

  app.use(cors({ origin: origins, credentials: true }))
  app.use(
    '/api/',
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 100,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
    })
  )
  app.use(express.json({ limit: '100kb' }))
}`,
      hintBn: '`.split(",").map(o => o.trim()).filter(Boolean)` করলে env স্ট্রিংয়ে বাড়তি স্পেস বা খালি আইটেম থাকলেও সমস্যা হবে না।',
      hintEn: 'Trim and filter split origin strings so trailing commas in env vars never break CORS.',
    },
  },
  'auth-jwt': {
    shortTitleBn: 'JWT Auth Basics',
    shortTitleEn: 'JWT Auth Basics',
    exercise: {
      promptBn:
        'একটি `Authorization: Bearer <token>` হেডার পার্সিং এবং `401 Unauthorized` রেসপন্স ফ্লো পরীক্ষা করো।',
      promptEn:
        'Test how `requireAuth` checks `Authorization: Bearer <token>` and rejects missing or invalid tokens with `401`.',
      nodeExample: `const header = req.headers.authorization ?? ''
if (!header.startsWith('Bearer ')) {
  return res.status(401).json({ error: 'Missing bearer token' })
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; }
</style>
<button onclick="auth('ok')">Valid Bearer</button>
<button onclick="auth('missing')">No Header</button>
<button onclick="auth('bad')">Expired Token</button>
<div id="out">Test auth header</div>
<script>
  function auth(kind) {
    const el = document.getElementById('out');
    el.style.color = kind === 'ok' ? '#86efac' : '#fca5a5';
    el.textContent = kind === 'ok'
      ? 'next() → req.user = { sub: "u_42", role: "user" }'
      : kind === 'missing'
        ? '401 Unauthorized → Missing bearer token'
        : '401 Unauthorized → Invalid or expired token';
  }
</script>`,
      solutionCode: `import jwt from 'jsonwebtoken'

export function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? ''
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing bearer token' })
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো প্রোটেক্টেড API রাউটে `Authorization` হেডার না থাকলে কোন স্ট্যাটাস কোড পাঠানো উচিত?',
          questionEn: 'Which HTTP status code should a protected endpoint return when the `Authorization` header is missing?',
          explanationBn: 'ইউজার লগইন/অথেনটিকেটেড না থাকলে `401 Unauthorized` পাঠানো হয়।',
          explanationEn: '`401 Unauthorized` indicates missing or invalid authentication credentials.',
          options: [
            { textBn: '`401 Unauthorized`', textEn: '`401 Unauthorized`', isCorrect: true },
            { textBn: '`200 OK`', textEn: '`200 OK`', isCorrect: false },
            { textBn: '`404 Not Found`', textEn: '`404 Not Found`', isCorrect: false },
            { textBn: '`502 Bad Gateway`', textEn: '`502 Bad Gateway`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`node:crypto` দিয়ে `hashPassword` ও `verifyPassword` ফাংশন এবং Express-এর জন্য `requireAuth` মিডলওয়্যার লেখো।',
      briefEn:
        'Implement `hashPassword` / `verifyPassword` using `node:crypto` (`scryptSync` + `timingSafeEqual`) and a `requireAuth` JWT middleware.',
      tasksBn: [
        '১৬ বাইট র‍্যান্ডম salt দিয়ে `scryptSync` হ্যাশ করে `salt:hash` স্ট্রিং রিটার্ন করো।',
        '`verifyPassword`-এ `timingSafeEqual` ব্যবহার করো।',
        '`requireAuth`-এ `Bearer ` টোকেন যাচাই করে `req.user` সেট করো বা `401` দাও।',
      ],
      tasksEn: [
        'Salt passwords with 16 random bytes and return `salt:hash` from `scryptSync`.',
        'Verify hashes using `timingSafeEqual`.',
        'Validate `Bearer ` tokens in `requireAuth`, attaching `req.user` or returning `401`.',
      ],
      starterCode: `import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import jwt from 'jsonwebtoken'

export function hashPassword(password) {}
export function verifyPassword(password, stored) {}
export function requireAuth(req, res, next) {}`,
      solutionCode: `import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import jwt from 'jsonwebtoken'

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(password, salt, 64).toString('hex')
  return \`\${salt}:\${hash}\`
}

export function verifyPassword(password, stored) {
  const [salt, keyHex] = stored.split(':')
  const keyBuf = Buffer.from(keyHex, 'hex')
  const derived = scryptSync(password, salt, 64)
  return keyBuf.length === derived.length && timingSafeEqual(keyBuf, derived)
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? ''
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing bearer token' })
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}`,
      hintBn: '`timingSafeEqual` কল করার আগে দুটি `Buffer`-এর `length` সমান কি না চেক করে নিলে রানটাইম এরর এড়ানো যায়।',
      hintEn: 'Check `keyBuf.length === derived.length` before `timingSafeEqual` to avoid throwing on malformed hashes.',
    },
  },
  'file-uploads': {
    shortTitleBn: 'File Uploads',
    shortTitleEn: 'File Uploads',
    exercise: {
      promptBn:
        'একটি `multer` কনফিগে শুধু ইমেজ MIME টাইপ (`image/png`, `image/jpeg`, `image/webp`) ও `2 MB` সীমা চেক করার ফ্লো দেখো।',
      promptEn:
        'Review how `multer` enforces an image MIME allowlist and a `2 MB` size limit while renaming files with `randomUUID()`.',
      nodeExample: `const upload = multer({
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, ALLOWED.has(file.mimetype)),
})`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; }
</style>
<button onclick="test('photo.webp', 'image/webp', 1)">Valid 1MB WebP</button>
<button onclick="test('virus.exe', 'application/octet-stream', 0.2)">Blocked EXE</button>
<div id="out">Click to test fileFilter</div>
<script>
  function test(name, mime, mb) {
    const ok = ['image/png', 'image/jpeg', 'image/webp'].includes(mime) && mb <= 2;
    const el = document.getElementById('out');
    el.style.color = ok ? '#86efac' : '#fca5a5';
    el.textContent = ok
      ? '201 Accepted → saved as uuid.webp'
      : '400 Rejected → unsupported MIME type (' + mime + ')';
  }
</script>`,
      solutionCode: `import path from 'node:path'
import { randomUUID } from 'node:crypto'
import multer from 'multer'

const ALLOWED = new Set(['image/png', 'image/jpeg', 'image/webp'])

export const avatarUpload = multer({
  storage: multer.diskStorage({
    destination: path.join(import.meta.dirname, '..', 'uploads'),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase()
      cb(null, \`\${randomUUID()}\${ext}\`)
    },
  }),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED.has(file.mimetype)) return cb(new Error('Unsupported file type'))
    cb(null, true)
  },
})`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`multer` কনফিগারেশনে `limits: { fileSize: 2 * 1024 * 1024 }` দিলে কী সুবিধা হয়?',
          questionEn: 'What does `limits: { fileSize: 2 * 1024 * 1024 }` protect your server from in `multer`?',
          explanationBn: '২ MB-এর বড় ফাইল আপলোড আটকে দিয়ে সার্ভারের ডিস্ক ও ব্যান্ডউইথ অতিরিক্ত খরচ হওয়া থেকে রক্ষা করে।',
          explanationEn: 'It caps each uploaded file at 2 MB so oversized uploads cannot exhaust disk or memory.',
          options: [
            { textBn: '২ MB-এর বড় ফাইল আটকে ডিস্ক ও মেমোরি রক্ষা করে', textEn: 'Rejects files larger than 2 MB to protect disk and memory', isCorrect: true },
            { textBn: 'ছবিকে অটো-PNG তে রূপান্তর করে', textEn: 'Auto-converts uploads to PNG format', isCorrect: false },
            { textBn: 'CORS নীতি চালু করে', textEn: 'Enables CORS headers automatically', isCorrect: false },
            { textBn: 'ইউজারের পাসওয়ার্ড চেক করে', textEn: 'Verifies the uploader password', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `upload.single("file")` রাউটসহ নিরাপদ `multer` আপলোডার তৈরি করো যা কেবল PDF ও PNG ফাইল (`3 MB` max) নেবে।',
      briefEn:
        'Configure a hardened `multer` uploader allowing only PDF and PNG files up to `3 MB`, storing them under `randomUUID()` filenames.',
      tasksBn: [
        'শুধু `application/pdf` ও `image/png` অনুমোদন করো।',
        'সর্বোচ্চ ফাইল সাইজ `3 * 1024 * 1024` বাইট নির্ধারণ করো।',
        '`randomUUID()` ও নিরাপদ lowercase এক্সটেনশন দিয়ে ফাইল সেভ করো।',
      ],
      tasksEn: [
        'Allow only `application/pdf` and `image/png` via `fileFilter`.',
        'Cap uploads at `3 * 1024 * 1024` bytes.',
        'Save with `randomUUID()` plus lowercase extension.',
      ],
      starterCode: `import multer from 'multer'
export const docUpload = multer({ /* configure */ })`,
      solutionCode: `import path from 'node:path'
import { randomUUID } from 'node:crypto'
import multer from 'multer'

const ALLOWED = new Set(['application/pdf', 'image/png'])

export const docUpload = multer({
  storage: multer.diskStorage({
    destination: path.join(import.meta.dirname, '..', 'uploads'),
    filename: (req, file, cb) => {
      const ext = file.mimetype === 'application/pdf' ? '.pdf' : '.png'
      cb(null, \`\${randomUUID()}\${ext}\`)
    },
  }),
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED.has(file.mimetype)) return cb(new Error('Only PDF or PNG allowed'))
    cb(null, true)
  },
})`,
      hintBn: 'অবিশ্বস্ত `file.originalname` থেকে এক্সটেনশন না নিয়ে সরাসরি যাচাই করা `file.mimetype` দেখে `.pdf` বা `.png` বসালে আরও নিরাপদ হয়।',
      hintEn: 'Deriving the extension from the validated `file.mimetype` is even safer than trusting `file.originalname`.',
    },
  },
  'logging-debugging': {
    shortTitleBn: 'Logging & Debug',
    shortTitleEn: 'Logging & Debug',
    exercise: {
      promptBn:
        'একটি `requestLogger` মিডলওয়্যার কীভাবে `res.on("finish")` ব্যবহার করে রিকোয়েস্টের সময় (ms) ও স্ট্যাটাস কোড লগ করে দেখো।',
      promptEn:
        'Inspect how a `requestLogger` middleware measures elapsed ms via `res.on("finish")` and logs structured JSON.',
      nodeExample: `export function requestLogger(req, res, next) {
  const start = performance.now()
  res.on('finish', () => {
    logger.info({ method: req.method, path: req.originalUrl, status: res.statusCode, ms: Math.round(performance.now() - start) })
  })
  next()
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; }
</style>
<button onclick="emit(200)">Log 200 GET</button>
<button onclick="emit(500)">Log 500 POST</button>
<div id="out">Click to emit structured log</div>
<script>
  function emit(status) {
    const entry = {
      level: status >= 500 ? 'error' : 'info',
      method: status >= 500 ? 'POST' : 'GET',
      path: '/api/notes',
      status,
      ms: Math.floor(Math.random() * 40 + 5),
      auth: '[Redacted]',
    };
    document.getElementById('out').textContent = JSON.stringify(entry);
  }
</script>`,
      solutionCode: `import pino from 'pino'

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  redact: ['req.headers.authorization', 'password'],
})

export function requestLogger(req, res, next) {
  const start = performance.now()
  res.on('finish', () => {
    logger.info(
      {
        method: req.method,
        path: req.originalUrl,
        status: res.statusCode,
        ms: Math.round(performance.now() - start),
      },
      'request completed'
    )
  })
  next()
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Express লগার মিডলওয়্যারে `res.statusCode` ও মোট সময় মাপতে কোন ইভেন্টটি শোনা হয়?',
          questionEn: 'Which response event lets a request logger capture the final `res.statusCode` and duration?',
          explanationBn: '`res.on("finish")` ট্রিগার হয় রেসপন্স পাঠানো শেষ হলে — তখন সঠিক স্ট্যাটাস কোড ও মোট elapsed সময় পাওয়া যায়।',
          explanationEn: '`res.on("finish")` fires after the response completes, giving you the final status code and total latency.',
          options: [
            { textBn: '`res.on("finish")`', textEn: '`res.on("finish")`', isCorrect: true },
            { textBn: '`req.on("start")`', textEn: '`req.on("start")`', isCorrect: false },
            { textBn: '`app.on("boot")`', textEn: '`app.on("boot")`', isCorrect: false },
            { textBn: '`process.on("click")`', textEn: '`process.on("click")`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`pino` লগার কনফিগার করো (গোপন ফিল্ড `redact` সহ) এবং `requestLogger` Express মিডলওয়্যার লেখো।',
      briefEn:
        'Configure a `pino` logger that redacts secrets and write a `requestLogger` middleware recording method, path, status, and duration.',
      tasksBn: [
        '`redact: ["req.headers.authorization", "password"]` যুক্ত করো।',
        '`performance.now()` দিয়ে রিকোয়েস্টের সময় মাপো।',
        '`res.on("finish")`-এ স্ট্রাকচার্ড JSON লগ করো।',
      ],
      tasksEn: [
        'Redact `req.headers.authorization` and `password` in `pino`.',
        'Measure duration with `performance.now()`.',
        'Log `{ method, path, status, ms }` inside `res.on("finish")`.',
      ],
      starterCode: `import pino from 'pino'
export const logger = pino({})
export function requestLogger(req, res, next) {}`,
      solutionCode: `import pino from 'pino'

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  redact: ['req.headers.authorization', 'password'],
})

export function requestLogger(req, res, next) {
  const start = performance.now()
  res.on('finish', () => {
    logger.info({
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      ms: Math.round(performance.now() - start),
    })
  })
  next()
}`,
      hintBn: 'লগ করার পর `next()` কল করতে ভুলো না — বরং শুরুতেই `res.on("finish")` রেজিস্টার করে সরাসরি `next()` ডেকে দাও।',
      hintEn: 'Attach `res.on("finish")` first and call `next()` immediately so the request is never delayed.',
    },
  },
  'testing-node': {
    shortTitleBn: 'Testing (node:test)',
    shortTitleEn: 'Testing (node:test)',
    exercise: {
      promptBn:
        'একটি `slugify()` হেল্পার ফাংশনের ওপর `node:test` ও `node:assert/strict` অ্যাসার্শন চালিয়ে দেখো।',
      promptEn:
        'Run strict assertions on a `slugify()` helper mimicking `node:test` and `node:assert/strict`.',
      nodeExample: `import test from 'node:test'
import assert from 'node:assert/strict'

test('slugify turns spaces to dashes', () => {
  assert.equal(slugify('Hello Node 22'), 'hello-node-22')
})`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; }
</style>
<button onclick="run()">Run strict assertions</button>
<div id="out">Click to run</div>
<script>
  const slugify = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function run() {
    const ok1 = slugify('Hello Node 22') === 'hello-node-22';
    const ok2 = slugify('  API!!  ') === 'api';
    document.getElementById('out').textContent = (ok1 && ok2)
      ? 'PASS 2/2 — strict assertions succeeded!'
      : 'FAIL — check slugify output';
  }
</script>`,
      solutionCode: `import test from 'node:test'
import assert from 'node:assert/strict'

export function slugify(text) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

test('converts spaces and case', () => {
  assert.equal(slugify('Hello Node 22'), 'hello-node-22')
})

test('strips extra punctuation and whitespace', () => {
  assert.equal(slugify('  API!!  '), 'api')
})`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফাংশন নির্দিষ্ট এরর throw করছে কি না তা যাচাই করতে `node:assert/strict`-এ কোন মেথডটি ব্যবহার করবে?',
          questionEn: 'Which `node:assert/strict` method verifies that a function throws an expected error?',
          explanationBn: '`assert.throws(() => fn(), /pattern/)` কল করলে ফাংশনটি এরর ছুড়ছে কি না তা নিশ্চিতভাবে টেস্ট করা যায়।',
          explanationEn: '`assert.throws(fn, /pattern/)` asserts that calling `fn` throws a matching error.',
          options: [
            { textBn: '`assert.throws()`', textEn: '`assert.throws()`', isCorrect: true },
            { textBn: '`assert.equal()`', textEn: '`assert.equal()`', isCorrect: false },
            { textBn: '`assert.ok()`', textEn: '`assert.ok()`', isCorrect: false },
            { textBn: '`assert.skip()`', textEn: '`assert.skip()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`formatPrice(cents)` ফাংশনের জন্য অন্তত ৩টি `node:test` কেস লেখো (`0`, পজিটিভ সংখ্যা ও নেগেটিভ সংখ্যায় এরর)।',
      briefEn:
        'Write at least 3 `node:test` unit tests for `formatPrice(cents)` covering `0`, normal values, and throwing on negative inputs.',
      tasksBn: [
        '`0` সেন্টে `"$0.00"` রিটার্ন যাচাই করো।',
        '`1299` সেন্টে `"$12.99"` যাচাই করো।',
        'নেগেটিভ মানে `assert.throws()` দিয়ে এরর চেক করো।',
      ],
      tasksEn: [
        'Assert `formatPrice(0) === "$0.00"`.',
        'Assert `formatPrice(1299) === "$12.99"`.',
        'Use `assert.throws()` for negative cents.',
      ],
      starterCode: `import test from 'node:test'
import assert from 'node:assert/strict'

function formatPrice(cents) {
  if (cents < 0) throw new Error('Negative price')
  return \`$\${(cents / 100).toFixed(2)}\`
}
// add 3 tests`,
      solutionCode: `import test from 'node:test'
import assert from 'node:assert/strict'

function formatPrice(cents) {
  if (cents < 0) throw new Error('Negative price')
  return \`$\${(cents / 100).toFixed(2)}\`
}

test('formats zero cents', () => {
  assert.equal(formatPrice(0), '$0.00')
})

test('formats standard cents value', () => {
  assert.equal(formatPrice(1299), '$12.99')
})

test('rejects negative prices', () => {
  assert.throws(() => formatPrice(-10), /Negative price/)
})`,
      hintBn: '`assert.throws(() => formatPrice(-10))` এ ফাংশন কলটি অবশ্যই arrow function-এর ভেতরে র‍্যাপ করবে।',
      hintEn: 'Wrap the throwing call inside `() => formatPrice(-10)` so `assert.throws` catches it.',
    },
  },
  'database-basics': {
    shortTitleBn: 'PostgreSQL / Prisma',
    shortTitleEn: 'PostgreSQL / Prisma',
    exercise: {
      promptBn:
        'Prisma Client ব্যবহার করে `Note` টেবিলে CRUD অপারেশন (`findMany`, `create`, `update`, `delete`) করার প্যাটার্ন দেখো।',
      promptEn:
        'Compare Prisma ORM CRUD methods (`findMany`, `create`, `update`, `delete`) against their SQL equivalents.',
      nodeExample: `const notes = await prisma.note.findMany({ orderBy: { createdAt: 'desc' } })
const created = await prisma.note.create({ data: { title: 'Hello DB' } })`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 5px 9px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 5px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>
<button onclick="show('findMany')">findMany</button>
<button onclick="show('create')">create</button>
<button onclick="show('delete')">delete</button>
<pre id="out">Click a Prisma method</pre>
<script>
  const sql = {
    findMany: 'SELECT * FROM "Note" ORDER BY "createdAt" DESC;',
    create: 'INSERT INTO "Note" ("id", "title") VALUES ($1, $2) RETURNING *;',
    delete: 'DELETE FROM "Note" WHERE "id" = $1;',
  };
  function show(k) { document.getElementById('out').textContent = sql[k]; }
</script>`,
      solutionCode: `import { prisma } from './db.js'

export async function listNotes() {
  return prisma.note.findMany({ orderBy: { createdAt: 'desc' } })
}

export async function createNote(title) {
  return prisma.note.create({ data: { title } })
}

export async function deleteNote(id) {
  return prisma.note.delete({ where: { id } })
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Prisma-তে নতুন রেকর্ড তৈরির পর সেটিকে সাথে সাথে ডেটাবেস থেকে ফিরিয়ে আনতে কোন মেথড ব্যবহার করা হয়?',
          questionEn: 'Which Prisma Client method inserts a new row into the `Note` table?',
          explanationBn: '`prisma.note.create({ data: ... })` নতুন রেকর্ড ইনসার্ট করে এবং তৈরি হওয়া অবজেক্টটি রিটার্ন করে।',
          explanationEn: '`prisma.note.create({ data: ... })` inserts a new row and returns the created record.',
          options: [
            { textBn: '`prisma.note.create({ data })`', textEn: '`prisma.note.create({ data })`', isCorrect: true },
            { textBn: '`prisma.note.push(data)`', textEn: '`prisma.note.push(data)`', isCorrect: false },
            { textBn: '`prisma.note.insertRow(data)`', textEn: '`prisma.note.insertRow(data)`', isCorrect: false },
            { textBn: '`prisma.note.findMany({ data })`', textEn: '`prisma.note.findMany({ data })`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `notes-repo.js` মডিউল লেখো যা শেয়ারড `prisma` ইনস্ট্যান্স ব্যবহার করে `listNotes`, `createNote`, ও `toggleNote` করবে।',
      briefEn:
        'Create a `notes-repo.js` data module using a shared `prisma` client for `listNotes`, `createNote`, and `toggleNote`.',
      tasksBn: [
        '`listNotes()` নতুন নোট আগে (`desc`) দেখাবে।',
        '`createNote(title)` `data: { title }` দিয়ে রেকর্ড তৈরি করবে।',
        '`toggleNote(id, done)` `where: { id }` দিয়ে `done` আপডেট করবে।',
      ],
      tasksEn: [
        'Return newest notes first in `listNotes()`.',
        'Insert `{ title }` in `createNote(title)`.',
        'Update `done` by `id` in `toggleNote(id, done)`.',
      ],
      starterCode: `import { prisma } from './db.js'
export async function listNotes() {}
export async function createNote(title) {}
export async function toggleNote(id, done) {}`,
      solutionCode: `import { prisma } from './db.js'

export async function listNotes() {
  return prisma.note.findMany({ orderBy: { createdAt: 'desc' } })
}

export async function createNote(title) {
  return prisma.note.create({ data: { title } })
}

export async function toggleNote(id, done) {
  return prisma.note.update({
    where: { id },
    data: { done },
  })
}`,
      hintBn: 'সবসময় `./db.js` থেকে শেয়ারড `prisma` ইমপোর্ট করো; ফাংশনের ভেতরে নতুন `PrismaClient` তৈরি করবে না।',
      hintEn: 'Always import the shared `prisma` singleton from `./db.js` rather than instantiating it inside functions.',
    },
  },
  'deploy-best-practices': {
    shortTitleBn: 'Deploy Checklist',
    shortTitleEn: 'Deploy Checklist',
    exercise: {
      promptBn:
        'একটি Express সার্ভারে `SIGTERM` সিগন্যাল এলে কী ক্রমে শাটডাউন সম্পন্ন হয় সিমুলেট করো।',
      promptEn:
        'Step through the shutdown sequence triggered when a cloud host sends `SIGTERM`.',
      nodeExample: `process.on('SIGTERM', () => {
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
})`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>
<button onclick="sigterm()">Send SIGTERM</button>
<pre id="out">Server running cleanly on :3000</pre>
<script>
  function sigterm() {
    document.getElementById('out').textContent =
      '1. SIGTERM received\\n2. server.close() stops new requests\\n3. Active request finishes (200 OK)\\n4. prisma.$disconnect()\\n5. process.exit(0)';
  }
</script>`,
      solutionCode: `import { app } from './app.js'
import { prisma } from './db.js'

const port = Number(process.env.PORT ?? 3000)
const server = app.listen(port, () => console.log(\`Listening on :\${port}\`))

function shutdown(signal) {
  console.log(\`\${signal} received\`)
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ক্লাউড লোড ব্যালেন্সার সার্ভারটি সচল আছে কি না তা যাচাই করতে সাধারণত কোন রাউটে পিং করে?',
          questionEn: 'Which type of lightweight endpoint do cloud load balancers probe to check service health?',
          explanationBn: 'একটি হালকা `GET /api/health` রাউট `200 OK` ফিরিয়ে দেয় যাতে ডিপ্লয়মেন্ট প্ল্যাটফর্ম বুঝতে পারে সার্ভার রেডি।',
          explanationEn: 'A lightweight `GET /api/health` endpoint returns `200 OK` so hosts know the container is ready.',
          options: [
            { textBn: 'হালকা `GET /api/health` এন্ডপয়েন্ট', textEn: 'A lightweight `GET /api/health` endpoint', isCorrect: true },
            { textBn: '`DELETE /api/users`', textEn: '`DELETE /api/users`', isCorrect: false },
            { textBn: '`POST /api/upload`', textEn: '`POST /api/upload`', isCorrect: false },
            { textBn: 'একটি বিশাল PDF ডাউনলোড রাউট', textEn: 'A heavy PDF export route', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `startServer(app, disconnectFn)` হেল্পার লেখো যা `process.env.PORT ?? 3000` পড়বে এবং `SIGTERM`/`SIGINT`-এ graceful shutdown করবে।',
      briefEn:
        'Write a `startServer(app, disconnectFn)` helper reading `process.env.PORT ?? 3000` with graceful `SIGTERM`/`SIGINT` shutdown.',
      tasksBn: [
        '`process.env.PORT` না থাকলে ডিফল্ট `3000` ব্যবহার করো।',
        '`SIGTERM` ও `SIGINT` উভয় ইভেন্ট হ্যান্ডেল করো।',
        '`server.close()` কলব্যাকের ভেতরে `await disconnectFn()` চালিয়ে `process.exit(0)` দাও।',
      ],
      tasksEn: [
        'Default to port `3000` if `process.env.PORT` is unset.',
        'Attach listeners for both `SIGTERM` and `SIGINT`.',
        'Call `await disconnectFn()` inside `server.close(...)`, then exit with `0`.',
      ],
      starterCode: `export function startServer(app, disconnectFn) {
  // listen & wire graceful shutdown
}`,
      solutionCode: `export function startServer(app, disconnectFn = async () => {}) {
  const port = Number(process.env.PORT ?? 3000)
  const server = app.listen(port, () => {
    console.log(\`API listening on :\${port}\`)
  })

  const shutdown = (signal) => {
    console.log(\`\${signal} received, shutting down...\`)
    server.close(async () => {
      await disconnectFn()
      process.exit(0)
    })
  }

  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('SIGINT', () => shutdown('SIGINT'))
  return server
}`,
      hintBn: 'টার্মিনালে `Ctrl+C` চাপলে Node `SIGINT` সিগন্যাল পায়, আর ডিপ্লয় প্ল্যাটফর্ম বন্ধ করার আগে `SIGTERM` পাঠায়।',
      hintEn: '`Ctrl+C` sends `SIGINT` locally, while cloud orchestrators send `SIGTERM` before replacing containers.',
    },
  },
}
