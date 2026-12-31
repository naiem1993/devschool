import type { ReactChapterDef } from './types'

export const REACT_BATCH_06: ReactChapterDef[] = [
  {
    slug: 'react-router-basics',
    groupKey: 'react-advanced',
    sortOrder: 26,
    titleBn: 'React Router Basics',
    titleEn: 'React Router Basics',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সাধারণ HTML সাইটে লিংকে ক্লিক করলে পুরো পেজ সাদা হয়ে আবার রিলোড হয়। React হলো Single-Page App (SPA) — এখানে **React Router** ব্যবহার করলে ব্রাউজারের URL বদলাবে, কিন্তু পুরো পেজ রিলোড না হয়ে শুধু ভেতরের কম্পোনেন্টটাই স্মুথলি বদলে যাবে।

ধরো একটা কোচিং সেন্টারের রিসেপশন — বিল্ডিং একটাই, কিন্তু ইউজার কোন দরজায় যাচ্ছেন (হোম, কোর্স, যোগাযোগ) সেটা দেখে সঠিক রুমটা দেখিয়ে দেয়।

## প্রথম রাউটার সেটআপ (\`BrowserRouter\`, \`Routes\`, \`Route\`)

আগে প্যাকেজ ইনস্টল করে নাও:

\`\`\`bash
npm install react-router
\`\`\`

এরপর অ্যাপের একদম বাইরে \`<BrowserRouter>\` বসিয়ে ভেতরে পেজগুলোর ম্যাপ লিখে দাও:

\`\`\`tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router'

function Home() {
  return <h2>হোম পেজ</h2>
}

function Courses() {
  return <h2>সব কোর্স</h2>
}

function NotFound() {
  return <h2>৪০৪ — পেজ পাওয়া যায়নি</h2>
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">হোম</Link>
        <Link to="/courses">কোর্স</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
\`\`\`

## \`<Link>\`, \`<NavLink>\` ও \`useNavigate\`-এর পার্থক্য

| টুল | কখন ব্যবহার করবে |
|---|---|
| \`<Link to="/about">\` | সাধারণ ইন্টারনাল লিংক (রিলোড ছাড়া) |
| \`<NavLink to="/courses">\` | নেভবারে active লিংক হাইলাইট করতে |
| \`useNavigate()\` | ফর্ম সাবমিট বা বাটন ক্লিকের পর কোড থেকে পেজ বদলাতে |

[[warn]]
অ্যাপের ভেতরের পেজে যাওয়ার জন্য সাধারণ \`<a href="/courses">\` ব্যবহার কোরো না। ওটা পুরো পেজ রিলোড করে দেয় এবং তোমার সব React \`useState\` ডেটা মুছে ফেলে!
[[/warn]]

## TryIt: মিনি SPA রাউটার সিমুলেশন

নিচের JS উদাহরণটা চালিয়ে দেখো — URL পথ বদলালে কীভাবে রিলোড ছাড়াই সঠিক ভিউ রেন্ডার হয়:

\`\`\`js
const routes = {
  '/': 'হোম পেজ — স্বাগতম!',
  '/courses': 'কোর্স তালিকা: HTML, CSS, React',
  '/contact': 'যোগাযোগ: hello@devschool.example',
};

function renderRoute(path) {
  const view = routes[path] || '৪০৪ — পেজ পাওয়া যায়নি';
  console.log(\`URL: \${path}  =>  \${view}\`);
}

renderRoute('/');
renderRoute('/courses');
renderRoute('/unknown-page');
\`\`\`

[[tip]]
সবচেয়ে নিচে \`path="*"\` দিয়ে একটি **404 fallback route** সবসময় রাখবে — ভুল URL-এ গেলে ফাঁকা সাদা স্ক্রিন দেখাবে না।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Clicking a regular \`<a>\` tag forces the browser to discard the current page, hit the server, and reboot your React state from zero. **React Router** intercepts internal clicks, updates the address bar, and swaps only the matching component in place.

Think of it like switching TV channels instead of unplugging the TV and buying a new one for every show.

## Minimal Setup with \`BrowserRouter\`, \`Routes\`, and \`Route\`

Install the package first:

\`\`\`bash
npm install react-router
\`\`\`

Wrap your root tree in \`<BrowserRouter>\` and declare URL-to-component mappings:

\`\`\`tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router'

function Home() {
  return <h2>Home Page</h2>
}

function Courses() {
  return <h2>All Courses</h2>
}

function NotFound() {
  return <h2>404 — Page not found</h2>
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
\`\`\`

## Choosing Between \`Link\`, \`NavLink\`, and \`useNavigate\`

| API | Best Use Case |
|---|---|
| \`<Link to="/about">\` | Standard client-side navigation |
| \`<NavLink to="/courses">\` | Navbar items needing an active class |
| \`useNavigate()\` | Redirecting in code after form submit or logout |

[[warn]]
Skip plain \`<a href="/courses">\` for internal routes. A full document reload wipes every in-memory \`useState\` value and forces the app bundle to boot again.
[[/warn]]

## Try Client-Side Route Matching Live

Run this tiny route table simulation in TryIt:

\`\`\`js
const routes = {
  '/': 'Home Page — Welcome!',
  '/courses': 'Courses: HTML, CSS, React',
  '/contact': 'Contact: hello@devschool.example',
};

function renderRoute(path) {
  const view = routes[path] || '404 — Page not found';
  console.log(\`URL: \${path}  =>  \${view}\`);
}

renderRoute('/');
renderRoute('/courses');
renderRoute('/does-not-exist');
\`\`\`

[[tip]]
Always end your \`<Routes>\` list with \`path="*"\` so typos in the address bar land on a friendly 404 screen instead of a blank void.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React Router ব্যবহার করার সময় ইন্টারনাল পেজে যেতে `<a href>`-এর বদলে `<Link to>` ব্যবহার করা হয় কেন?',
        questionEn: 'Why should you use `<Link to>` instead of `<a href>` for internal navigation in React Router?',
        explanationBn: '`<Link>` পুরো পেজ রিলোড না করেই URL বদলায় এবং React state অক্ষত রেখে শুধু নতুন কম্পোনেন্ট দেখায়।',
        explanationEn: '`<Link>` updates the URL without triggering a full browser reload, keeping React state intact.',
        options: [
          { textBn: 'পুরো পেজ রিলোড বন্ধ করে এবং অ্যাপের state অক্ষত রাখে', textEn: 'It prevents a full page reload and preserves React state', isCorrect: true },
          { textBn: '`<a href>` ট্যাগ ব্রাউজারে সম্পূর্ণ নিষিদ্ধ', textEn: '`<a>` tags are invalid inside JSX', isCorrect: false },
          { textBn: '`<Link>` নিজে থেকে CSS অ্যানিমেশন যোগ করে', textEn: '`<Link>` automatically adds page transition CSS', isCorrect: false },
          { textBn: '`<Link>` শুধু বাইরের ওয়েবসাইটের জন্য কাজ করে', textEn: '`<Link>` only works for external websites', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো URL যদি আগের কোনো `<Route>`-এর সাথে না মেলে, তাহলে 404 পেজ দেখানোর জন্য `path`-এ কী লিখতে হয়?',
        questionEn: 'Which `path` value matches unknown URLs to show a 404 fallback route?',
        explanationBn: '`path="*"` একটি catch-all ওয়াইল্ডকার্ড — অন্য কোনো রাউট না মিললে এটি রান হয়।',
        explanationEn: 'The wildcard `path="*"` acts as a catch-all fallback when no earlier route matches.',
        options: [
          { textBn: '`path="*"`', textEn: '`path="*"`', isCorrect: true },
          { textBn: '`path="/404-only"`', textEn: '`path="/404-only"`', isCorrect: false },
          { textBn: '`path="default"`', textEn: '`path="default"`', isCorrect: false },
          { textBn: '`path="?"`', textEn: '`path="?"`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'dynamic-routes',
    groupKey: 'react-advanced',
    sortOrder: 27,
    titleBn: 'Dynamic Routes ও useParams',
    titleEn: 'Dynamic Routes & useParams',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার ব্লগে ৫০০টি পোস্ট অথবা দোকানে ১,০০০টি প্রোডাক্ট আছে। নিশ্চয়ই প্রতিটি পোস্টের জন্য আলাদা \`<Route path="/posts/1">\`, \`<Route path="/posts/2">\` লিখবে না! এখানেই কাজে আসে **Dynamic Route** — URL-এর পরিবর্তনশীল অংশটাকে \`:slug\` বা \`:id\` দিয়ে ধরে ফেলা যায়।

## \`:id\` প্যারামিটার এবং \`useParams()\`

রাউটে কোলন (\`:\`) দিয়ে ভ্যারিয়েবল অংশটা বসাও, তারপর কম্পোনেন্টের ভেতরে \`useParams()\` দিয়ে সেটা পড়ে নাও:

\`\`\`tsx
import { Routes, Route, useParams } from 'react-router'

function ProductPage() {
  const { productId } = useParams()
  return <h2>প্রোডাক্ট আইডি: {productId}</h2>
}

export default function App() {
  return (
    <Routes>
      <Route path="/products/:productId" element={<ProductPage />} />
    </Routes>
  )
}
\`\`\`

ইউজার যদি \`/products/tea-cup\`-এ যায়, তবে \`productId\`-এর মান হবে \`"tea-cup"\`।

## Query String পড়ার জন্য \`useSearchParams()\`

সার্চ বা ফিল্টারের জন্য \`/courses?level=beginner&sort=new\` ধরনের URL ব্যবহার করলে \`useSearchParams()\` নাও:

\`\`\`tsx
import { useSearchParams } from 'react-router'

function CourseFilter() {
  const [searchParams, setSearchParams] = useSearchParams()
  const level = searchParams.get('level') ?? 'all'

  return (
    <div>
      <p>বর্তমান লেভেল: {level}</p>
      <button
        type="button"
        onClick={() => setSearchParams({ level: 'beginner' })}
      >
        শুধু বিগিনার
      </button>
    </div>
  )
}
\`\`\`

[[important]]
\`useParams()\` থেকে পাওয়া সব মানই সবসময় **\`string\`** (বা \`undefined\`) হয়। \`/users/42\` থেকে \`42\` পেলেও সেটা \`"42"\` — হিসাব বা কঠোর \`===\` তুলনার আগে \`Number(id)\` দিয়ে বদলে নেবে।
[[/important]]

## TryIt: ডাইনামিক URL ম্যাচিং সিমুলেশন

নিচের কোড চালিয়ে দেখো কীভাবে \`/courses/:slug\` প্যাটার্ন থেকে মান বের করা হয়:

\`\`\`js
function matchCourse(path) {
  const match = path.match(/^\\/courses\\/([^/]+)$/);
  if (!match) return { matched: false, params: {} };
  return { matched: true, params: { slug: match[1] } };
}

console.log(matchCourse('/courses/react-hooks'));
console.log(matchCourse('/courses/typescript-basics'));
console.log(matchCourse('/about'));
\`\`\`

[[tip]]
\`useEffect\` দিয়ে \`productId\` অনুযায়ী ডেটা ফেচ করলে dependency array-তে অবশ্যই \`[productId]\` রাখবে — নইলে এক প্রোডাক্ট থেকে অন্য প্রোডাক্টে গেলে পুরনো ডেটাই স্ক্রিনে আটকে থাকবে।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If a store has 800 products, you obviously cannot write 800 separate \`<Route>\` tags. A **dynamic segment** such as \`:productId\` lets one route template handle every item URL and passes the matched value into your component via **\`useParams()\`**.

## Reading URL Segments with \`useParams()\`

Prefix the dynamic piece with a colon (\`:\`), then destructure the exact same name from \`useParams()\`:

\`\`\`tsx
import { Routes, Route, useParams } from 'react-router'

function ProductPage() {
  const { productId } = useParams()
  return <h2>Viewing product: {productId}</h2>
}

export default function App() {
  return (
    <Routes>
      <Route path="/products/:productId" element={<ProductPage />} />
    </Routes>
  )
}
\`\`\`

Visiting \`/products/mechanical-keyboard\` sets \`productId\` to \`"mechanical-keyboard"\`.

## Filtering with Query Strings (\`useSearchParams\`)

Use \`useParams\` for *which* resource to load, and \`useSearchParams\` for optional filters like \`?level=beginner\`:

\`\`\`tsx
import { useSearchParams } from 'react-router'

function CourseFilter() {
  const [searchParams, setSearchParams] = useSearchParams()
  const level = searchParams.get('level') ?? 'all'

  return (
    <div>
      <p>Active level: {level}</p>
      <button
        type="button"
        onClick={() => setSearchParams({ level: 'beginner' })}
      >
        Show Beginner Only
      </button>
    </div>
  )
}
\`\`\`

[[important]]
Every value returned by \`useParams()\` is a **\`string\`** (or \`undefined\`). Even on \`/orders/42\`, \`orderId\` is \`"42"\` — convert it with \`Number(orderId)\` before math or strict numeric checks.
[[/important]]

## Try Dynamic Segment Extraction Live

Test how a route pattern pulls \`:slug\` out of arbitrary paths:

\`\`\`js
function matchCourse(path) {
  const match = path.match(/^\\/courses\\/([^/]+)$/);
  if (!match) return { matched: false, params: {} };
  return { matched: true, params: { slug: match[1] } };
}

console.log(matchCourse('/courses/react-hooks'));
console.log(matchCourse('/courses/typescript-basics'));
console.log(matchCourse('/pricing'));
\`\`\`

[[tip]]
When fetching data inside \`useEffect\` using a route param, always put \`[productId]\` in the dependency array so jumping from product A to product B refreshes the screen.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`<Route path="/users/:userId" element={<Profile />} />`-এ ইউজার `/users/99` ওপেন করলে `useParams().userId`-এর ডেটা টাইপ কী হবে?',
        questionEn: 'For `<Route path="/users/:userId" />`, what JavaScript type is `useParams().userId` when visiting `/users/99`?',
        explanationBn: 'URL-এর সব অংশই টেক্সট হিসেবে আসে, তাই `useParams()` থেকে `userId` সবসময় `"99"` (string) আকারে পাওয়া যায়।',
        explanationEn: 'URL segments are always text, so `useParams().userId` returns `"99"` as a string.',
        options: [
          { textBn: '`string` (`"99"`)', textEn: '`string` (`"99"`)', isCorrect: true },
          { textBn: '`number` (`99`)', textEn: '`number` (`99`)', isCorrect: false },
          { textBn: '`boolean`', textEn: '`boolean`', isCorrect: false },
          { textBn: 'অ্যারে `["99"]`', textEn: 'An array `["99"]`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`/courses?category=react&sort=popular`-এর মতো query parameter পড়ার জন্য React Router-এর কোন হুক ব্যবহার করা হয়?',
        questionEn: 'Which React Router Hook reads and updates query parameters like `?category=react&sort=popular`?',
        explanationBn: '`useSearchParams()` URL-এর `?` পরের key-value জোড়া পড়া ও বদলানোর কাজ করে।',
        explanationEn: '`useSearchParams()` reads and updates query string key-value pairs cleanly.',
        options: [
          { textBn: '`useSearchParams()`', textEn: '`useSearchParams()`', isCorrect: true },
          { textBn: '`useParams()`', textEn: '`useParams()`', isCorrect: false },
          { textBn: '`useRef()`', textEn: '`useRef()`', isCorrect: false },
          { textBn: '`useMemo()`', textEn: '`useMemo()`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'navigation-layouts',
    groupKey: 'react-advanced',
    sortOrder: 28,
    titleBn: 'Nested Layouts ও Outlet',
    titleEn: 'Nested Layouts & Outlet',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি ড্যাশবোর্ডের কথা ভাবো — প্রতিটি পেজেই উপরে একই Navbar আর বাম পাশে একই Sidebar থাকে; বদলায় শুধু মাঝখানের মূল অংশটুকু। প্রতিটি পেজে বারবার \`<Navbar />\` আর \`<Sidebar />\` কপি-পেস্ট না করে **Nested Route** এবং **\`<Outlet />\`** দিয়ে একবারেই শেয়ার করা যায়।

## লেআউট কম্পোনেন্টে \`<Outlet />\` বসানো

\`<Outlet />\` মানে হলো: *"এই খালি জায়গায় বর্তমান চাইল্ড রাউটের কম্পোনেন্টটা বসাও।"*

\`\`\`tsx
import { Outlet, NavLink } from 'react-router'

export function DashboardLayout() {
  return (
    <div className="dashboard">
      <aside>
        <NavLink to="/dashboard" end>ওভারভিউ</NavLink>
        <NavLink to="/dashboard/orders">অর্ডার</NavLink>
        <NavLink to="/dashboard/settings">সেটিংস</NavLink>
      </aside>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
\`\`\`

## \`<Routes>\`-এর ভেতরে চাইল্ড রাউট সাজানো

\`\`\`tsx
<Routes>
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<Overview />} />
    <Route path="orders" element={<Orders />} />
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>
\`\`\`

লক্ষ্য করো: চাইল্ড \`path="orders"\`-এর শুরুতে \`/\` দেওয়া হয়নি! এটা আপনা-আপনি প্যারেন্টের সাথে যুক্ত হয়ে \`/dashboard/orders\` তৈরি করবে। আর \`index\` রাউটটি চলবে ঠিক \`/dashboard\`-এ।

[[warn]]
\`DashboardLayout\`-এ \`<Outlet />\` বসাতে ভুলে গেলে প্যারেন্ট সাইডবার দেখাবে, কিন্তু কোনো চাইল্ড পেজ (\`Orders\`, \`Settings\`) স্ক্রিনে কখনোই দেখাবে না — এমনকি কোনো এররও দেবে না!
[[/warn]]

## TryIt: লেআউট + Outlet স্লট সিমুলেশন

\`\`\`js
function renderDashboard(childPage) {
  return [
    '[Sidebar: Overview | Orders | Settings]',
    \`[Outlet => \${childPage}]\`,
  ].join('\\n');
}

console.log(renderDashboard('ওভারভিউ চার্ট'));
console.log('---');
console.log(renderDashboard('মোট অর্ডার: ১২টি'));
\`\`\`

[[tip]]
\`<NavLink to="/dashboard" end>\`-এ \`end\` প্রপ দিতে ভুলো না। নইলে \`/dashboard/orders\`-এ থাকলেও *"ওভারভিউ"* লিংকটি active দেখাবে।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real apps rarely change the entire screen on navigation. Usually the header, sidebar, and footer stay put while only the main panel swaps. **Nested routes** plus **\`<Outlet />\`** let you define that shared chrome once and slot each child page inside it.

## Defining a Shared Shell with \`<Outlet />\`

Drop \`<Outlet />\` wherever the active child route should render:

\`\`\`tsx
import { Outlet, NavLink } from 'react-router'

export function DashboardLayout() {
  return (
    <div className="dashboard">
      <aside>
        <NavLink to="/dashboard" end>Overview</NavLink>
        <NavLink to="/dashboard/orders">Orders</NavLink>
        <NavLink to="/dashboard/settings">Settings</NavLink>
      </aside>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
\`\`\`

## Nesting Child Routes

\`\`\`tsx
<Routes>
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<Overview />} />
    <Route path="orders" element={<Orders />} />
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>
\`\`\`

Child paths are relative (no leading slash), so \`orders\` resolves to \`/dashboard/orders\`. The \`index\` route renders when the URL matches \`/dashboard\` exactly.

[[warn]]
Forgetting \`<Outlet />\` inside a layout component silently hides every nested child page — you get the sidebar, zero content, and no runtime error.
[[/warn]]

## Try Layout Composition Live

See how the layout frame stays fixed while the Outlet content changes:

\`\`\`js
function renderDashboard(childPage) {
  return [
    '[Sidebar: Overview | Orders | Settings]',
    \`[Outlet => \${childPage}]\`,
  ].join('\\n');
}

console.log(renderDashboard('Overview metrics'));
console.log('---');
console.log(renderDashboard('Orders: 12 pending'));
\`\`\`

[[tip]]
Add the \`end\` prop to the index \`<NavLink to="/dashboard" end>\` so it stops staying highlighted when you visit \`/dashboard/orders\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি Nested Layout কম্পোনেন্টে চাইল্ড রাউটের পেজটি ঠিক কোন জায়গায় রেন্ডার হবে তা কী দিয়ে বোঝানো হয়?',
        questionEn: 'Which component marks the exact spot where a nested child route renders inside a shared layout?',
        explanationBn: '`<Outlet />` একটি প্লেসহোল্ডার — React Router ঠিক এই জায়গায় বর্তমান সক্রিয় চাইল্ড রাউটটি বসিয়ে দেয়।',
        explanationEn: '`<Outlet />` acts as a placeholder where React Router mounts the matched child route.',
        options: [
          { textBn: '`<Outlet />`', textEn: '`<Outlet />`', isCorrect: true },
          { textBn: '`<RouterView />`', textEn: '`<RouterView />`', isCorrect: false },
          { textBn: '`<Slot />`', textEn: '`<Slot />`', isCorrect: false },
          { textBn: '`<ChildPage />`', textEn: '`<ChildPage />`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`<NavLink to="/dashboard" end>`-এ `end` অ্যাট্রিবিউটটি কী কাজ করে?',
        questionEn: 'What does the `end` prop do on `<NavLink to="/dashboard" end>`?',
        explanationBn: '`end` থাকলে লিংকটি শুধু হুবহু `/dashboard` URL-এই active হয়; `/dashboard/orders`-এ গেলে আর active থাকে না।',
        explanationEn: '`end` limits the active state to the exact `/dashboard` path instead of matching nested sub-routes.',
        options: [
          { textBn: 'শুধু হুবহু `/dashboard` মিলেই active হবে, সাব-রাউটে নয়', textEn: 'Matches active styling only on the exact `/dashboard` URL', isCorrect: true },
          { textBn: 'রাউটটিকে অ্যাপ থেকে মুছে দেয়', textEn: 'Disables the link permanently', isCorrect: false },
          { textBn: 'লিংকটি নতুন ট্যাবে খোলে', textEn: 'Opens the route in a new browser tab', isCorrect: false },
          { textBn: 'রেন্ডারের শেষে স্ক্রল করে নিচে নামায়', textEn: 'Scrolls to the bottom of the page after navigation', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'error-boundaries',
    groupKey: 'react-advanced',
    sortOrder: 29,
    titleBn: 'Error Boundaries ও Fallbacks',
    titleEn: 'Error Boundaries & Fallbacks',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `রেন্ডারের সময় কোনো একটি ছোট কম্পোনেন্ট (যেমন একটা চার্ট বা ইউজার কার্ড) ক্র্যাশ করলে সাধারণত পুরো React অ্যাপই সাদা হয়ে বন্ধ হয়ে যায়! **Error Boundary** হলো একটি সেফটি নেট — কোনো নির্দিষ্ট অংশ ক্র্যাশ করলে শুধু সেই অংশটার বদলে সুন্দর একটি *"কিছু একটা ভুল হয়েছে"* fallback UI দেখায়, আর অ্যাপের বাকি অংশ সচল থাকে।

## একটি রিইউজেবল Error Boundary কম্পোনেন্ট

মনে রেখো: Error Boundary লিখতে এখনো **class component** (অথবা \`react-error-boundary\` লাইব্রেরি) লাগে, কারণ \`getDerivedStateFromError\` ও \`componentDidCatch\`-এর কোনো বিল্ট-ইন হুক এখনো নেই।

\`\`\`tsx
import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback?: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.error('UI crashed:', error.message)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <p>এই অংশটি লোড করা যায়নি।</p>
    }
    return this.props.children
  }
}
\`\`\`

ব্যবহার:

\`\`\`tsx
<ErrorBoundary fallback={<p>চার্ট লোডে সমস্যা হয়েছে</p>}>
  <RevenueChart />
</ErrorBoundary>
\`\`\`

## Error Boundary কী কী ধরতে পারে না?

[[warn]]
Error Boundary **নিচের এররগুলো ধরে না**:
- ইভেন্ট হ্যান্ডলার (\`onClick\`) এর ভেতরের এরর — সেখানে সাধারণ \`try/catch\` দাও।
- Async কোড (\`setTimeout\`, \`fetch\` promise rejection)।
- Error Boundary কম্পোনেন্টের নিজের ভেতরের এরর।
[[/warn]]

## TryIt: সেফটি নেট সিমুলেশন

\`\`\`js
function renderWithBoundary(renderWidget, fallback) {
  try {
    return renderWidget();
  } catch (err) {
    console.log('[Caught by boundary]:', err.message);
    return fallback;
  }
}

const okWidget = () => '<div>স্বাগতম ড্যাশবোর্ডে</div>';
const brokenWidget = () => { throw new Error('data is null'); };

console.log('Widget 1:', renderWithBoundary(okWidget, 'Fallback UI'));
console.log('Widget 2:', renderWithBoundary(brokenWidget, 'Fallback UI — রিফ্রেশ করো'));
\`\`\`

[[tip]]
প্রোডাকশন অ্যাপে নিজে class না লিখে জনপ্রিয় \`react-error-boundary\` প্যাকেজও ব্যবহার করতে পারো — সেখানে সরাসরি রিসেট বাটন ও \`FallbackComponent\` সাপোর্ট থাকে।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Without protection, a single \`Cannot read properties of undefined\` inside a tiny widget blanks out your entire React app. An **Error Boundary** catches rendering crashes in its subtree and renders a calm fallback UI while the rest of the page stays usable.

## Writing a Reusable Error Boundary

Because React still exposes \`getDerivedStateFromError\` and \`componentDidCatch\` only on class components, you write an Error Boundary once (or install \`react-error-boundary\`) and wrap risky sections with it:

\`\`\`tsx
import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback?: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.error('UI crashed:', error.message)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <p>Unable to load this section.</p>
    }
    return this.props.children
  }
}
\`\`\`

Wrap widgets independently so one failure never takes down the navbar:

\`\`\`tsx
<ErrorBoundary fallback={<p>Chart failed to load.</p>}>
  <RevenueChart />
</ErrorBoundary>
\`\`\`

## What Error Boundaries Do NOT Catch

[[warn]]
Error Boundaries only guard the render tree. They will **not** catch:
- Errors thrown inside event handlers like \`onClick\` (use \`try/catch\`).
- Unhandled async rejections inside \`setTimeout\` or \`fetch\`.
- Errors thrown inside the Error Boundary itself.
[[/warn]]

## Try Fallback Isolation Live

\`\`\`js
function renderWithBoundary(renderWidget, fallback) {
  try {
    return renderWidget();
  } catch (err) {
    console.log('[Caught by boundary]:', err.message);
    return fallback;
  }
}

const okWidget = () => '<div>Dashboard healthy</div>';
const brokenWidget = () => { throw new Error('data is null'); };

console.log('Widget 1:', renderWithBoundary(okWidget, 'Fallback UI'));
console.log('Widget 2:', renderWithBoundary(brokenWidget, 'Fallback UI — try reloading'));
\`\`\`

[[tip]]
In production apps, consider the lightweight \`react-error-boundary\` package — it wraps this pattern in a clean API with built-in reset buttons and \`FallbackComponent\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন এররটি একটি React Error Boundary ধরতে পারে না?',
        questionEn: 'Which error is NOT caught by a React Error Boundary?',
        explanationBn: 'Error Boundary শুধু রেন্ডারিং, লাইফসাইকেল ও চাইল্ড কনস্ট্রাক্টরের এরর ধরে — ইভেন্ট হ্যান্ডলারের (`onClick`) ভেতরের এররের জন্য `try/catch` লাগে।',
        explanationEn: 'Error Boundaries catch render-phase crashes, not errors inside event handlers like `onClick`.',
        options: [
          { textBn: '`onClick` ইভেন্ট হ্যান্ডলারের ভেতরের এরর', textEn: 'An error thrown inside an `onClick` handler', isCorrect: true },
          { textBn: 'চাইল্ড কম্পোনেন্টের `return` (রেন্ডার) এর সময় এরর', textEn: 'An error thrown while rendering a child component', isCorrect: false },
          { textBn: 'চাইল্ড কম্পোনেন্টে `undefined.name` অ্যাক্সেস করা', textEn: 'Reading `undefined.name` inside JSX render', isCorrect: false },
          { textBn: 'চাইল্ড কম্পোনেন্টের `useMemo` ক্যালকুলেশনে এরর', textEn: 'An error thrown inside a child `useMemo` calculation', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'রেন্ডার এররের পর fallback UI দেখানোর জন্য state আপডেট করে কোন মেথডটি?',
        questionEn: 'Which static lifecycle method updates state so an Error Boundary renders its fallback UI?',
        explanationBn: '`static getDerivedStateFromError()` এরর ধরা পড়লে নতুন fallback state রিটার্ন করে।',
        explanationEn: '`static getDerivedStateFromError()` returns the updated error state during the render phase.',
        options: [
          { textBn: '`static getDerivedStateFromError()`', textEn: '`static getDerivedStateFromError()`', isCorrect: true },
          { textBn: '`useEffect()`', textEn: '`useEffect()`', isCorrect: false },
          { textBn: '`useCatchError()`', textEn: '`useCatchError()`', isCorrect: false },
          { textBn: '`componentWillUnmount()`', textEn: '`componentWillUnmount()`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'react-19-features',
    groupKey: 'react-advanced',
    sortOrder: 30,
    titleBn: 'Modern React 19 Features',
    titleEn: 'Modern React 19 Features',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `React 19 পুরোনো অনেক বয়লারপ্লেট কমিয়ে দিয়েছে। আগে ফর্ম সাবমিটের জন্য আলাদা \`isPending\`, \`error\`, \`onSubmit\`, \`e.preventDefault()\` লিখতে হতো — এখন React নিজেই সেই কাজগুলো অনেক পরিষ্কারভাবে সামলে নেয়।

## ১. \`useActionState\` দিয়ে সহজ ফর্ম অ্যাকশন

\`<form action={...}>\` দিলে React নিজেই ফর্ম সাবমিশন, pending স্টেট ও এরর হ্যান্ডেল করে:

\`\`\`tsx
import { useActionState } from 'react'

async function saveNote(_prev: string, formData: FormData) {
  const note = String(formData.get('note') ?? '').trim()
  if (!note) return 'নোট খালি রাখা যাবে না।'
  await new Promise((r) => setTimeout(r, 400))
  return \`সেভ হয়েছে: \${note}\`
}

export function QuickNoteForm() {
  const [message, formAction, isPending] = useActionState(saveNote, '')

  return (
    <form action={formAction}>
      <input name="note" placeholder="নোট লেখো..." />
      <button type="submit" disabled={isPending}>
        {isPending ? 'সেভ হচ্ছে...' : 'সেভ করো'}
      </button>
      {message && <p>{message}</p>}
    </form>
  )
}
\`\`\`

## ২. \`use()\` দিয়ে Promise ও Context পড়া

React 19-এ নতুন **\`use()\`** API দিয়ে \`Suspense\` বাউন্ডারির ভেতরে সরাসরি Promise পড়া যায় — এমনকি সাধারণ হুকের মতো নয়, **\`if\` ব্লকের ভেতরেও \`use(Context)\` কল করা যায়!**

\`\`\`tsx
import { use } from 'react'

function Greeting({ userPromise }: { userPromise: Promise<{ name: string }> }) {
  const user = use(userPromise)
  return <h3>হ্যালো, {user.name}!</h3>
}
\`\`\`

## ৩. \`ref\` এখন সাধারণ প্রপ — \`forwardRef\` আর লাগছে না

\`\`\`tsx
function TextInput({ ref, label }: { ref?: React.Ref<HTMLInputElement>; label: string }) {
  return (
    <label>
      {label}
      <input ref={ref} />
    </label>
  )
}
\`\`\`

[[important]]
React 19-এ \`useActionState\` সবসময় \`[state, formAction, isPending]\` টাপল রিটার্ন করে — আর অ্যাকশন ফাংশনের প্রথম প্যারামিটার হয় আগের \`state\`, দ্বিতীয়টি হয় \`formData\`।
[[/important]]

## TryIt: ফর্ম অ্যাকশন ফ্লো সিমুলেশন

\`\`\`js
async function runAction(prevState, text) {
  console.log('isPending: true');
  const trimmed = text.trim();
  if (!trimmed) {
    console.log('isPending: false');
    return 'খালি নোট সেভ হবে না';
  }
  await new Promise((r) => setTimeout(r, 100));
  console.log('isPending: false');
  return \`সংরক্ষিত: \${trimmed} (আগের: \${prevState || 'নেই'})\`;
}

(async () => {
  const s1 = await runAction('', '   ');
  console.log('Result 1:', s1);
  const s2 = await runAction(s1, 'React 19 শিখছি');
  console.log('Result 2:', s2);
})();
\`\`\`

[[tip]]
\`useOptimistic\` হুক দিয়ে সার্ভারের উত্তর আসার আগেই UI-তে লাইক বা মেসেজ সাথে সাথে দেখাতে পারবে — এতে অ্যাপ অনেক দ্রুত মনে হয়।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `React 19 removes a heap of repetitive boilerplate around forms, pending states, refs, and async rendering. Instead of wiring \`onSubmit\`, \`e.preventDefault()\`, \`isSubmitting\`, and \`forwardRef\` by hand on every component, the framework now gives you direct primitives.

## 1. Form Actions with \`useActionState\`

Pass an async action straight to \`<form action={formAction}>\` and let React track the pending flag and latest return value:

\`\`\`tsx
import { useActionState } from 'react'

async function saveNote(_prev: string, formData: FormData) {
  const note = String(formData.get('note') ?? '').trim()
  if (!note) return 'Please enter a note.'
  await new Promise((r) => setTimeout(r, 400))
  return \`Saved: \${note}\`
}

export function QuickNoteForm() {
  const [message, formAction, isPending] = useActionState(saveNote, '')

  return (
    <form action={formAction}>
      <input name="note" placeholder="Write a note..." />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save Note'}
      </button>
      {message && <p>{message}</p>}
    </form>
  )
}
\`\`\`

## 2. Reading Promises & Context with \`use()\`

Inside a \`<Suspense>\` boundary, \`use(promise)\` unwraps async data directly during render. Unlike classic Hooks, **\`use()\` can even be called conditionally** inside \`if\` blocks or loops:

\`\`\`tsx
import { use } from 'react'

function Greeting({ userPromise }: { userPromise: Promise<{ name: string }> }) {
  const user = use(userPromise)
  return <h3>Hello, {user.name}!</h3>
}
\`\`\`

## 3. \`ref\` as a Normal Prop (No More \`forwardRef\`)

\`\`\`tsx
function TextInput({ ref, label }: { ref?: React.Ref<HTMLInputElement>; label: string }) {
  return (
    <label>
      {label}
      <input ref={ref} />
    </label>
  )
}
\`\`\`

[[important]]
\`useActionState\` returns \`[state, formAction, isPending]\`. Remember that your action function receives \`previousState\` as its **first** argument and \`formData\` as its **second**.
[[/important]]

## Try the Action State Flow Live

\`\`\`js
async function runAction(prevState, text) {
  console.log('isPending: true');
  const trimmed = text.trim();
  if (!trimmed) {
    console.log('isPending: false');
    return 'Empty note rejected';
  }
  await new Promise((r) => setTimeout(r, 100));
  console.log('isPending: false');
  return \`Saved: \${trimmed} (prev: \${prevState || 'none'})\`;
}

(async () => {
  const s1 = await runAction('', '   ');
  console.log('Result 1:', s1);
  const s2 = await runAction(s1, 'Learning React 19');
  console.log('Result 2:', s2);
})();
\`\`\`

[[tip]]
Pair Actions with \`useOptimistic\` when you want instant feedback (like posting a chat bubble or toggling a star) while the network request finishes in the background.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React 19-এর কোন API-টি `if` শর্তের ভেতরেও (conditionally) কল করা যায়?',
        questionEn: 'Which React 19 API can be called conditionally inside an `if` block?',
        explanationBn: 'সাধারণ হুকের বিপরীতে `use()` (Context বা Promise পড়ার জন্য) শর্তসাপেক্ষ `if` ব্লকের ভেতরেও ব্যবহার করা যায়।',
        explanationEn: 'Unlike traditional Hooks, `use()` is allowed inside conditional statements and loops.',
        options: [
          { textBn: '`use()`', textEn: '`use()`', isCorrect: true },
          { textBn: '`useState()`', textEn: '`useState()`', isCorrect: false },
          { textBn: '`useEffect()`', textEn: '`useEffect()`', isCorrect: false },
          { textBn: '`useActionState()`', textEn: '`useActionState()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'React 19-এ ফাংশন কম্পোনেন্টে `ref` পাস করতে এখন কী আর বাধ্যতামূলক নয়?',
        questionEn: 'In React 19, what wrapper is no longer required just to accept a `ref` on a function component?',
        explanationBn: 'React 19-এ `ref` এখন সাধারণ প্রপের মতোই সরাসরি গ্রহণ করা যায়, তাই `forwardRef` ছাড়াই কাজ হয়।',
        explanationEn: 'React 19 lets function components receive `ref` as an ordinary prop, eliminating `forwardRef` boilerplate.',
        options: [
          { textBn: '`forwardRef()`', textEn: '`forwardRef()`', isCorrect: true },
          { textBn: '`createContext()`', textEn: '`createContext()`', isCorrect: false },
          { textBn: '`BrowserRouter`', textEn: '`BrowserRouter`', isCorrect: false },
          { textBn: '`ErrorBoundary`', textEn: '`ErrorBoundary`', isCorrect: false },
        ],
      },
    ],
  },
]
