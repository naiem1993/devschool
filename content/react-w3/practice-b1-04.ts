import type { ReactPracticeDef } from './types'

export const REACT_PRACTICE_B1_04: Record<string, ReactPracticeDef> = {
  introduction: {
    shortTitleBn: 'পরিচিতি',
    shortTitleEn: 'Introduction',
    exercise: {
      promptBn:
        'একটি সাধারণ Declarative ফাংশন `renderBadge(count)` লিখো, যা `0` হলে `"কোনো নতুন মেসেজ নেই"` এবং `0`-এর বেশি হলে `"Xটি নতুন মেসেজ"` রিটার্ন করবে। নিচের TryIt স্যান্ডবক্সে বিভিন্ন সংখ্যা দিয়ে পরীক্ষা করো।',
      promptEn:
        'Write a declarative `renderBadge(count)` helper that returns `"No new messages"` when `count` is `0`, and `"X new message(s)"` otherwise. Test multiple values in the TryIt sandbox below.',
      tsxExample: `function InboxBadge({ count }: { count: number }) {
  return (
    <span className="badge">
      {count === 0 ? 'কোনো নতুন মেসেজ নেই' : \`\${count}টি নতুন মেসেজ\`}
    </span>
  )
}`,
      starterCode: `function renderBadge(count) {
  // TODO: count === 0 হলে আলাদা মেসেজ রিটার্ন করো
  return count === 0 ? 'কোনো নতুন মেসেজ নেই' : \`\${count}টি নতুন মেসেজ\`;
}

console.log(renderBadge(0));
console.log(renderBadge(3));
console.log(renderBadge(12));`,
      solutionCode: `function InboxBadge({ count }: { count: number }) {
  const label =
    count === 0 ? 'কোনো নতুন মেসেজ নেই' : \`\${count}টি নতুন মেসেজ\`
  return <span className="badge">{label}</span>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'React-এ UI আপডেট করার সবচেয়ে পরিষ্কার পদ্ধতি কোনটি?',
          questionEn: 'What is the cleanest way to update UI in React when data changes?',
          explanationBn: 'React-এ সরাসরি DOM না ধরে ডাটা বা state আপডেট করা হয়; UI নিজে থেকেই নতুন ডাটা অনুযায়ী রেন্ডার হয়।',
          explanationEn: 'Update state/data instead of querying DOM nodes manually, and React updates the interface declaratively.',
          options: [
            { textBn: 'ডাটা (state) বদলে দেওয়া, DOM আপডেট React-কে করতে দেওয়া', textEn: 'Update state and let React re-render the UI', isCorrect: true },
            { textBn: 'প্রতিবার `document.getElementById` দিয়ে টেক্সট বদলানো', textEn: 'Call `document.getElementById` on every click', isCorrect: false },
            { textBn: 'পুরো `window.location.reload()` চালানো', textEn: 'Trigger `window.location.reload()` after edits', isCorrect: false },
            { textBn: 'নতুন HTML ফাইল তৈরি করা', textEn: 'Generate a new HTML file on disk', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `StatusBanner` React কম্পোনেন্ট ডিজাইন করো, যা `online` স্ট্যাটাস অনুযায়ী আলাদা টেক্সট ও ব্যাকগ্রাউন্ড ক্লাস দেখাবে।',
      briefEn:
        'Design a `StatusBanner` React component that renders a distinct status label and CSS class based on an `online` boolean.',
      tasksBn: [
        '`online: boolean` প্রপ গ্রহণ করো।',
        '`true` হলে `"অনলাইন — সব ঠিক আছে"` ও `"bg-green"` ক্লাস দাও।',
        '`false` হলে `"অফলাইন — কানেকশন চেক করো"` ও `"bg-red"` ক্লাস দাও।',
      ],
      tasksEn: [
        'Accept an `online: boolean` prop.',
        'When `true`, render `"Online — Connected"` with class `"bg-green"`.',
        'When `false`, render `"Offline — Check connection"` with class `"bg-red"`.',
      ],
      starterCode: `export function StatusBanner({ online }: { online: boolean }) {
  // তোমার কোড এখানে লেখো
  return <div>Status here</div>
}`,
      solutionCode: `export function StatusBanner({ online }: { online: boolean }) {
  const className = online ? 'banner bg-green' : 'banner bg-red'
  const message = online
    ? 'অনলাইন — সব ঠিক আছে'
    : 'অফলাইন — কানেকশন চেক করো'

  return <div className={className}>{message}</div>
}`,
      hintBn: 'টার্নারি অপারেটর (`condition ? a : b`) দিয়ে `className` এবং `message` দুটোই আগে ঠিক করে নাও।',
      hintEn: 'Compute both `className` and `message` with a ternary before returning JSX.',
    },
  },
  'get-started': {
    shortTitleBn: 'শুরু করা (Vite)',
    shortTitleEn: 'Get Started',
    exercise: {
      promptBn:
        'React অ্যাপ যেভাবে `#root` এলিমেন্টে মাউন্ট হয়, ঠিক সেভাবে একটি `mountApp(selector, html)` ফাংশন লিখে চেক করো। লক্ষ্য রাখো — এলিমেন্ট না থাকলে যেন নিরাপদ মেসেজ দেখায়।',
      promptEn:
        'Simulate how React mounts into `#root` by writing a `mountApp(target, html)` helper that handles missing containers safely.',
      tsxExample: `import { createRoot } from 'react-dom/client'
import App from './App'

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(<App />)
}`,
      starterCode: `function mountApp(target, html) {
  if (!target) {
    return 'Error: #root container পাওয়া যায়নি!';
  }
  return \`Mounted inside \${target}: \${html}\`;
}

console.log(mountApp('#root', '<App />'));
console.log(mountApp(null, '<App />'));`,
      solutionCode: `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

const rootEl = document.getElementById('root')
if (!rootEl) {
  throw new Error('Root element #root is missing in index.html')
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Vite দিয়ে তৈরি React প্রজেক্টে মূল মাউন্ট এলিমেন্ট `<div id="root"></div>` সাধারণত কোন ফাইলে থাকে?',
          questionEn: 'In a Vite React project, which file contains the `<div id="root"></div>` mount element?',
          explanationBn: 'Vite-এ একটাই `index.html` থাকে, যার ভেতরে `<div id="root"></div>` রাখা হয় এবং `src/main.tsx` সেখানে অ্যাপ বসায়।',
          explanationEn: 'Vite serves a single `index.html` containing `<div id="root"></div>`, where `src/main.tsx` mounts the React tree.',
          options: [
            { textBn: '`index.html`', textEn: '`index.html`', isCorrect: true },
            { textBn: '`package.json`', textEn: '`package.json`', isCorrect: false },
            { textBn: '`tsconfig.json`', textEn: '`tsconfig.json`', isCorrect: false },
            { textBn: '`App.css`', textEn: '`App.css`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সেফ `boot.tsx` এন্ট্রি ফাইল লেখো, যা `#root` না থাকলে পরিষ্কার এরর ছুড়বে আর থাকলে `<StrictMode>`-এর ভেতরে `<App />` রেন্ডার করবে।',
      briefEn:
        'Write a safe entry module that throws a clear error when `#root` is missing and otherwise mounts `<App />` inside `<StrictMode>`.',
      tasksBn: [
        '`document.getElementById("root")` একটি ভেরিয়েবলে রাখো।',
        'ভ্যালু `null` হলে `throw new Error(...)` করো (non-null `!` এড়িয়ে যাও)।',
        '`createRoot` ও `<StrictMode>` ব্যবহার করে `<App />` রেন্ডার করো।',
      ],
      tasksEn: [
        'Store `document.getElementById("root")` in a variable.',
        'Throw a descriptive `Error` if it is `null` instead of using a blind `!` assertion.',
        'Render `<App />` inside `<StrictMode>` using `createRoot`.',
      ],
      starterCode: `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// এখানে নিরাপদে মাউন্ট করো`,
      solutionCode: `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

const container = document.getElementById('root')
if (!container) {
  throw new Error('Could not find #root element to mount React app.')
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
)`,
      hintBn: 'TypeScript-এ `if (!container) throw ...` লিখলে নিচে `container`-এর টাইপ স্বয়ংক্রিয়ভাবে `HTMLElement` হয়ে যায়।',
      hintEn: 'An `if (!container) throw ...` guard narrows `container` from `HTMLElement | null` to `HTMLElement`.',
    },
  },
  jsx: {
    shortTitleBn: 'JSX',
    shortTitleEn: 'JSX',
    exercise: {
      promptBn:
        'নিচের ভুল JSX উদাহরণটি লক্ষ্য করো (একাধিক রুট ট্যাগ, `class`, বন্ধ না হওয়া `<input>`) এবং TryIt-এ JS এক্সপ্রেশন দিয়ে ঠিক করা আউটপুট পরীক্ষা করো।',
      promptEn:
        'Spot the JSX mistakes in the target snippet (multiple roots, `class`, unclosed `<input>`), then run the expression check in TryIt.',
      tsxExample: `function SearchBar() {
  const placeholder = 'কোর্স খুঁজুন...'
  return (
    <>
      <label className="label" htmlFor="q">সার্চ</label>
      <input id="q" type="text" placeholder={placeholder} />
    </>
  )
}`,
      starterCode: `const user = { name: 'সজীব', score: 85 };
const grade = user.score >= 80 ? 'A+' : 'B';

console.log(\`<h3 class="title">\${user.name}</h3>\`);
console.log(\`<p>গ্রেড: \${grade} (\${user.score}%)</p>\`);`,
      solutionCode: `function ScoreCard() {
  const user = { name: 'সজীব', score: 85 }
  const grade = user.score >= 80 ? 'A+' : 'B'

  return (
    <>
      <h3 className="title">{user.name}</h3>
      <p>গ্রেড: {grade} ({user.score}%)</p>
    </>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'JSX-এর `{ }` ব্র্যাকেটের ভেতরে নিচের কোনটি সরাসরি লেখা যায়?',
          questionEn: 'Which of the following can be placed directly inside JSX curly braces `{ }`?',
          explanationBn: 'JSX `{ }` শুধু JavaScript expression (যা একটি মান রিটার্ন করে) গ্রহণ করে — যেমন টার্নারি অপারেটর। `if` বা `for` হলো statement।',
          explanationEn: 'Curly braces in JSX accept JavaScript expressions that produce a value (such as ternaries), not statements like `if` or `for`.',
          options: [
            { textBn: 'টার্নারি এক্সপ্রেশন (`a ? b : c`)', textEn: 'A ternary expression (`a ? b : c`)', isCorrect: true },
            { textBn: 'একটি `if (...) { ... }` স্টেটমেন্ট', textEn: 'An `if (...) { ... }` statement', isCorrect: false },
            { textBn: 'একটি `for` লুপ ব্লক', textEn: 'A `for` loop block', isCorrect: false },
            { textBn: 'একটি `let x = 1` ডিক্লেয়ারেশন', textEn: 'A `let x = 1` declaration', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `NewsletterBox` JSX কম্পোনেন্ট তৈরি করো, যেখানে সঠিক Fragment, `htmlFor`, `className` এবং self-closing `<input />` ব্যবহার হবে।',
      briefEn:
        'Build a valid `NewsletterBox` JSX component using a Fragment, `htmlFor`, `className`, and a self-closing `<input />`.',
      tasksBn: [
        'কোনো অতিরিক্ত `<div>` ছাড়া Fragment `<> ... </>` ব্যবহার করো।',
        '`<label>`-এর জন্য `htmlFor="email"` ও `className` ঠিক করো।',
        '`<input />` ট্যাগটি সঠিকভাবে বন্ধ করো।',
      ],
      tasksEn: [
        'Wrap sibling elements in a Fragment (`<> ... </>`) with no extra `<div>`.',
        'Use `htmlFor="email"` and `className` properly on the `<label>`.',
        'Self-close the `<input />` element.',
      ],
      starterCode: `export function NewsletterBox() {
  // এই ভাঙা HTML-কে সঠিক JSX-এ বদলাও:
  // <label for="email" class="lbl">ইমেইল</label>
  // <input id="email" type="email">
  return null
}`,
      solutionCode: `export function NewsletterBox() {
  return (
    <>
      <label htmlFor="email" className="lbl">
        ইমেইল
      </label>
      <input id="email" type="email" placeholder="you@example.com" />
    </>
  )
}`,
      hintBn: 'HTML-এর `for` অ্যাট্রিবিউট JSX-এ হয়ে যায় `htmlFor`।',
      hintEn: 'HTML’s `for` attribute becomes `htmlFor` in JSX.',
    },
  },
  components: {
    shortTitleBn: 'কম্পোনেন্টস',
    shortTitleEn: 'Components',
    exercise: {
      promptBn:
        'একটি `renderPage()` JS সিমুলেশন চালাও যেখানে `Header`, `Main`, এবং `Footer` আলাদা ফাংশন হিসেবে জোড়া লেগে পুরো লেআউট তৈরি করে।',
      promptEn:
        'Run a quick JS composition simulation where `Header`, `Main`, and `Footer` stay separate functions assembled inside `Page`.',
      tsxExample: `function Header() {
  return <header><h1>DevSchool</h1></header>
}
function Footer() {
  return <footer><small>© DevSchool</small></footer>
}
export function Page() {
  return (
    <>
      <Header />
      <main>মূল কন্টেন্ট</main>
      <Footer />
    </>
  )
}`,
      starterCode: `function Header() { return '[Header: DevSchool]'; }
function Main() { return '[Main: React Components]'; }
function Footer() { return '[Footer: © DevSchool]'; }

function Page() {
  return [Header(), Main(), Footer()].join('\\n');
}

console.log(Page());`,
      solutionCode: `export function Header() {
  return (
    <header>
      <h1>DevSchool</h1>
    </header>
  )
}

export function Main() {
  return (
    <main>
      <p>React Components</p>
    </main>
  )
}

export function Footer() {
  return (
    <footer>
      <small>© DevSchool</small>
    </footer>
  )
}

export default function Page() {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Named Export (`export function Badge() {}`) অন্য ফাইলে কীভাবে ইমপোর্ট করতে হয়?',
          questionEn: 'How do you import a named export (`export function Badge() {}`) into another file?',
          explanationBn: 'Named export ইমপোর্ট করতে `{ Badge }` এর মতো কার্লি ব্র্যাকেট ব্যবহার করতে হয় এবং নাম হুবহু মিলতে হয়।',
          explanationEn: 'Named exports require curly braces matching the exported name: `import { Badge } from ...`.',
          options: [
            { textBn: "`import { Badge } from './Badge'`", textEn: "`import { Badge } from './Badge'`", isCorrect: true },
            { textBn: "`import Badge from './Badge'`", textEn: "`import Badge from './Badge'`", isCorrect: false },
            { textBn: "`require { Badge } './Badge'`", textEn: "`require { Badge } './Badge'`", isCorrect: false },
            { textBn: "`include Badge from './Badge'`", textEn: "`include Badge from './Badge'`", isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট `ProductLayout` মডিউল সাজাও যেখানে `Navbar`, `ProductCard`, এবং `Footer` আলাদা টপ-লেভেল কম্পোনেন্ট হিসেবে থাকবে।',
      briefEn:
        'Compose a `ProductLayout` module with `Navbar`, `ProductCard`, and `Footer` all declared cleanly at top level.',
      tasksBn: [
        'কোনো কম্পোনেন্ট আরেকটির ভেতরে ডিফাইন করো না।',
        'প্রতিটির নাম PascalCase-এ রাখো।',
        '`ProductLayout`-এ `Navbar`, দুটি `<ProductCard />`, ও `Footer` রেন্ডার করো।',
      ],
      tasksEn: [
        'Declare every component at module top level (never nested).',
        'Use PascalCase names for all components.',
        'Render `Navbar`, two `<ProductCard />` items, and `Footer` inside `ProductLayout`.',
      ],
      starterCode: `// Navbar, ProductCard, Footer এবং ProductLayout এখানে তৈরি করো
export default function ProductLayout() {
  return null
}`,
      solutionCode: `function Navbar() {
  return <nav>DevShop</nav>
}

function ProductCard() {
  return <article className="card">মেকানিক্যাল কিবোর্ড</article>
}

function Footer() {
  return <footer>ধন্যবাদ ভিজিট করার জন্য</footer>
}

export default function ProductLayout() {
  return (
    <>
      <Navbar />
      <main>
        <ProductCard />
        <ProductCard />
      </main>
      <Footer />
    </>
  )
}`,
      hintBn: 'সব কম্পোনেন্ট ফাইলের টপ লেভেলে লিখে `ProductLayout`-এ শুধু তাদের JSX ট্যাগ হিসেবে বসাও।',
      hintEn: 'Place every helper component at the top level and compose them as JSX tags inside `ProductLayout`.',
    },
  },
  props: {
    shortTitleBn: 'Props',
    shortTitleEn: 'Props',
    exercise: {
      promptBn:
        'একটি `ProductCard` ফাংশনে `{ name, price, inStock = true }` destructuring করো এবং default প্রপ দিয়ে TryIt-এ দুটি প্রোডাক্ট প্রিন্ট করো।',
      promptEn:
        'Destructure `{ name, price, inStock = true }` inside `ProductCard` and test both default and explicit props in TryIt.',
      tsxExample: `type ProductCardProps = {
  name: string
  price: number
  inStock?: boolean
}

export function ProductCard({ name, price, inStock = true }: ProductCardProps) {
  return (
    <article>
      <h3>{name}</h3>
      <p>৳{price} — {inStock ? 'স্টকে আছে' : 'স্টক শেষ'}</p>
    </article>
  )
}`,
      starterCode: `function ProductCard({ name, price, inStock = true }) {
  return \`\${name} | ৳\${price} | \${inStock ? 'স্টকে আছে' : 'স্টক শেষ'}\`;
}

console.log(ProductCard({ name: 'কিবোর্ড', price: 2500 }));
console.log(ProductCard({ name: 'মাউস', price: 950, inStock: false }));`,
      solutionCode: `type ProductCardProps = {
  name: string
  price: number
  inStock?: boolean
}

export function ProductCard({
  name,
  price,
  inStock = true,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <h3>{name}</h3>
      <p>৳{price}</p>
      <span>{inStock ? 'স্টকে আছে' : 'স্টক শেষ'}</span>
    </article>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'চাইল্ড কম্পোনেন্টে নিচের কোন কাজটি করা ভুল?',
          questionEn: 'Which action inside a child component violates React’s rules for props?',
          explanationBn: 'Props অপরিবর্তনীয় (read-only); চাইল্ড কম্পোনেন্টে `props.price = 0` লেখা যাবে না।',
          explanationEn: 'Props are read-only inputs; directly mutating `props.price` breaks React’s one-way data flow.',
          options: [
            { textBn: '`props.price = 0` লিখে প্রপ সরাসরি বদলে দেওয়া', textEn: 'Mutating `props.price = 0` directly', isCorrect: true },
            { textBn: '`const { price } = props` করে পড়া', textEn: 'Reading values via `const { price } = props`', isCorrect: false },
            { textBn: 'ডিফল্ট ভ্যালু `{ price = 100 }` দেওয়া', textEn: 'Providing a default like `{ price = 100 }`', isCorrect: false },
            { textBn: 'প্যারেন্ট থেকে পাঠানো ফাংশন কল করা', textEn: 'Calling a callback function passed as a prop', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি পুনর্ব্যবহারযোগ্য `AlertBadge` কম্পোনেন্ট তৈরি করো যা `text`, এবং ঐচ্ছিক `tone` প্রপ (`"info" | "success" | "danger"`, ডিফল্ট `"info"`) নেবে।',
      briefEn:
        'Create a reusable `AlertBadge` component accepting `text` and an optional `tone` prop (`"info" | "success" | "danger"`, defaulting to `"info"`).',
      tasksBn: [
        '`AlertBadgeProps` টাইপ ডিফাইন করো।',
        '`tone`-এর ডিফল্ট মান `"info"` দাও।',
        '`className` হিসেবে `badge badge-${tone}` সেট করো।',
      ],
      tasksEn: [
        'Define an `AlertBadgeProps` type.',
        'Default `tone` to `"info"` when omitted.',
        'Render a `<span>` with class `badge badge-${tone}`.',
      ],
      starterCode: `export function AlertBadge() {
  // Props ও ডিফল্ট ভ্যালু যোগ করো
  return null
}`,
      solutionCode: `type AlertBadgeProps = {
  text: string
  tone?: 'info' | 'success' | 'danger'
}

export function AlertBadge({ text, tone = 'info' }: AlertBadgeProps) {
  return <span className={\`badge badge-\${tone}\`}>{text}</span>
}`,
      hintBn: 'ইউনিয়ন টাইপ `"info" | "success" | "danger"` ব্যবহার করলে ভুল টোন দিলে TypeScript সাথে সাথে ধরে ফেলবে।',
      hintEn: 'A string literal union lets TypeScript catch typos in `tone` immediately.',
    },
  },
  conditionals: {
    shortTitleBn: 'কন্ডিশনাল রেন্ডারিং',
    shortTitleEn: 'Conditionals',
    exercise: {
      promptBn:
        'TryIt-এ `renderNotifications(count)` ফাংশনটি এমনভাবে চালাও যেন `count === 0` হলে স্ক্রিনে `0` না ছাপিয়ে পরিষ্কার `"সব পড়া শেষ"` দেখায়।',
      promptEn:
        'Update `renderNotifications(count)` in TryIt so `0` never leaks into the output and instead prints `"All caught up"`.',
      tsxExample: `function Notifications({ count }: { count: number }) {
  return (
    <div>
      {count > 0 ? <span>{count}টি নতুন</span> : <span>সব পড়া শেষ</span>}
    </div>
  )
}`,
      starterCode: `function renderNotifications(count) {
  // নিরাপদ কন্ডিশন ব্যবহার করো
  return count > 0 ? \`\${count}টি নতুন নোটিফিকেশন\` : 'সব পড়া শেষ';
}

console.log(renderNotifications(0));
console.log(renderNotifications(5));`,
      solutionCode: `export function Notifications({ count }: { count: number }) {
  return (
    <div className="notifications">
      {count > 0 ? <span>{count}টি নতুন নোটিফিকেশন</span> : <span>সব পড়া শেষ</span>}
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন লেখাটি খালি অ্যারের ক্ষেত্রে স্ক্রিনে `0` প্রিন্ট হওয়া এড়াতে নিরাপদ?',
          questionEn: 'Which JSX expression safely avoids rendering a stray `0` when `items` is empty?',
          explanationBn: '`items.length > 0` একটি বুলিয়ান (`false`), আর React কখনো `false` রেন্ডার করে না।',
          explanationEn: '`items.length > 0` evaluates to the boolean `false`, which React skips rendering cleanly.',
          options: [
            { textBn: '`{items.length > 0 && <List />}`', textEn: '`{items.length > 0 && <List />}`', isCorrect: true },
            { textBn: '`{items.length && <List />}`', textEn: '`{items.length && <List />}`', isCorrect: false },
            { textBn: '`{0 && <List />}`', textEn: '`{0 && <List />}`', isCorrect: false },
            { textBn: '`{items.length || <List />}`', textEn: '`{items.length || <List />}`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `DataView` কম্পোনেন্ট লেখো যেটি `loading`, `error`, ও `items` প্রপ অনুযায়ী ৪টি আলাদা অবস্থা হ্যান্ডেল করবে (Loading, Error, Empty, এবং List)।',
      briefEn:
        'Write a `DataView` component that cleanly handles four UI states using early returns: Loading, Error, Empty, and populated List.',
      tasksBn: [
        '`loading` সত্য হলে লোডিং প্যারাগ্রাফ রিটার্ন করো।',
        '`error` থাকলে লাল এরর মেসেজ দেখাও।',
        '`items.length === 0` হলে `"কোনো ডাটা পাওয়া যায়নি"` দেখাও।',
        'নাহলে `items` ম্যাপ করে `<ul>` রিটার্ন করো।',
      ],
      tasksEn: [
        'Return a loading indicator if `loading` is `true`.',
        'Return an error message if `error` is non-empty.',
        'Return an empty state if `items.length === 0`.',
        'Otherwise render a `<ul>` listing each item.',
      ],
      starterCode: `type DataViewProps = {
  loading: boolean
  error: string | null
  items: string[]
}

export function DataView({ loading, error, items }: DataViewProps) {
  return null
}`,
      solutionCode: `type DataViewProps = {
  loading: boolean
  error: string | null
  items: string[]
}

export function DataView({ loading, error, items }: DataViewProps) {
  if (loading) return <p>লোড হচ্ছে...</p>
  if (error) return <p className="error">{error}</p>
  if (items.length === 0) return <p>কোনো ডাটা পাওয়া যায়নি।</p>

  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}`,
      hintBn: 'পরপর তিনটি early `if (...) return ...` লিখলে নেস্টিং ছাড়াই কোড পরিষ্কার থাকবে।',
      hintEn: 'Three sequential early returns eliminate nesting completely.',
    },
  },
  'lists-keys': {
    shortTitleBn: 'লিস্ট ও Keys',
    shortTitleEn: 'Lists & Keys',
    exercise: {
      promptBn:
        'একটি `courses` অ্যারে থেকে শুধু `published: true` কোর্সগুলো `filter()` ও `map()` দিয়ে প্রিন্ট করো এবং প্রতিটিতে `id` ভিত্তিক key দেখাও।',
      promptEn:
        'Filter `courses` to only `published: true` items and map them with stable `id` keys in TryIt.',
      tsxExample: `<ul>
  {courses
    .filter((c) => c.published)
    .map((c) => (
      <li key={c.id}>{c.title}</li>
    ))}
</ul>`,
      starterCode: `const courses = [
  { id: 'html', title: 'HTML5', published: true },
  { id: 'css', title: 'CSS3', published: true },
  { id: 'rust', title: 'Rust (Draft)', published: false },
];

const list = courses
  .filter((c) => c.published)
  .map((c) => \`<li key="\${c.id}">\${c.title}</li>\`)
  .join('\\n');

console.log(list);`,
      solutionCode: `type Course = { id: string; title: string; published: boolean }

export function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul>
      {courses
        .filter((c) => c.published)
        .map((c) => (
          <li key={c.id}>{c.title}</li>
        ))}
    </ul>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন লিস্টে অ্যারে `index` কে `key` হিসেবে ব্যবহার করলে সবচেয়ে বড় বাগ তৈরি হয়?',
          questionEn: 'In which type of list does using the array `index` as `key` cause the worst bugs?',
          explanationBn: 'যখন লিস্টে নতুন আইটেম যোগ হয়, মুছে ফেলা হয় বা সর্ট করা হয়, তখন index বদলে যায় এবং ইনপুট/চেকবক্স স্টেট ভুল রো-তে চলে যায়।',
          explanationEn: 'Whenever items are added at the top, removed, or reordered, array indices shift and state sticks to the wrong row.',
          options: [
            { textBn: 'যে লিস্টে আইটেম ডিলিট, সর্ট বা রিঅর্ডার হয়', textEn: 'A list where items are deleted, sorted, or reordered', isCorrect: true },
            { textBn: 'যে লিস্টে মাত্র একটি স্থির আইটেম থাকে', textEn: 'A hardcoded static list that never changes', isCorrect: false },
            { textBn: 'একটি read-only ফুটার লিংক তালিকা', textEn: 'A fixed footer navigation list', isCorrect: false },
            { textBn: 'কোনো লিস্টেই কখনো সমস্যা হয় না', textEn: 'It never causes bugs in any list', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `StudentTable` কম্পোনেন্ট লেখো যা `students` অ্যারে নিয়ে প্রতিটি শিক্ষার্থীর জন্য `key={student.id}` সহ `<tr>` রেন্ডার করবে এবং পাস/ফেল ব্যাজ দেখাবে।',
      briefEn:
        'Build a `StudentTable` component that renders a `<tr>` with `key={student.id}` for every student and shows a Pass/Fail badge (`score >= 40`).',
      tasksBn: [
        'প্রতিটি `<tr>`-এ স্থায়ী `student.id` দিয়ে `key` দাও।',
        'স্কোর `40` বা তার বেশি হলে `"পাস"`, না হলে `"ফেল"` দেখাও।',
        'টেবিলের ভেতরে `<thead>` ও `<tbody>` সঠিকভাবে ব্যবহার করো।',
      ],
      tasksEn: [
        'Set `key={student.id}` on each `<tr>` inside `<tbody>`.',
        'Show `"Pass"` when `score >= 40`, otherwise `"Fail"`.',
        'Use proper `<thead>` and `<tbody>` markup.',
      ],
      starterCode: `type Student = { id: string; name: string; score: number }

export function StudentTable({ students }: { students: Student[] }) {
  return null
}`,
      solutionCode: `type Student = { id: string; name: string; score: number }

export function StudentTable({ students }: { students: Student[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>নাম</th>
          <th>স্কোর</th>
          <th>ফলাফল</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.score}</td>
            <td>{s.score >= 40 ? 'পাস' : 'ফেল'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}`,
      hintBn: '`key` সবসময় `.map()` থেকে রিটার্ন করা সবচেয়ে বাইরের এলিমেন্ট (`<tr>`) এ বসাতে হয়।',
      hintEn: 'Always put `key` on the outermost element returned directly by `.map()` (`<tr>`).',
    },
  },
  events: {
    shortTitleBn: 'ইভেন্টস',
    shortTitleEn: 'Events',
    exercise: {
      promptBn:
        'একটি `onItemSelect(id)` কলব্যাক যেভাবে arrow function দিয়ে মুড়ে পাঠানো হয়, তা নিচের TryIt স্যান্ডবক্সে পরীক্ষা করো।',
      promptEn:
        'Practice deferring a parameterized callback with an arrow function in the TryIt sandbox below.',
      tsxExample: `function DeleteButton({ id, onDelete }: { id: number; onDelete: (id: number) => void }) {
  return <button onClick={() => onDelete(id)}>ডিলিট #{id}</button>
}`,
      starterCode: `function createClickHandler(id, onDelete) {
  return () => onDelete(id);
}

const removeFirst = createClickHandler(101, (id) => {
  console.log(\`আইটেম #\${id} মুছে ফেলা হয়েছে\`);
});

console.log('রেন্ডার সম্পন্ন — এখনো ক্লিক হয়নি');
removeFirst();`,
      solutionCode: `type DeleteButtonProps = {
  id: number
  onDelete: (id: number) => void
}

export function DeleteButton({ id, onDelete }: DeleteButtonProps) {
  return (
    <button type="button" onClick={() => onDelete(id)}>
      ডিলিট #{id}
    </button>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি কার্ডের ভেতরের "Delete" বাটনে ক্লিক করলে যেন পুরো কার্ডের `onClick` ট্রিগার না হয়, তার জন্য কী কল করতে হয়?',
          questionEn: 'Which method stops a click on a nested Delete button from triggering the parent card’s `onClick`?',
          explanationBn: '`e.stopPropagation()` ইভেন্টটিকে প্যারেন্ট এলিমেন্টে bubble হওয়া থেকে আটকে দেয়।',
          explanationEn: '`e.stopPropagation()` prevents the click event from bubbling up to ancestor handlers.',
          options: [
            { textBn: '`e.stopPropagation()`', textEn: '`e.stopPropagation()`', isCorrect: true },
            { textBn: '`e.preventDefault()`', textEn: '`e.preventDefault()`', isCorrect: false },
            { textBn: '`return null`', textEn: '`return null`', isCorrect: false },
            { textBn: '`event.remove()`', textEn: '`event.remove()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `ClickableCard` কম্পোনেন্ট লেখো যেখানে পুরো কার্ডে ক্লিক করলে `onOpen(id)` কল হবে, কিন্তু কার্ডের ভেতরের Delete বাটনে ক্লিক করলে শুধু `onDelete(id)` কল হবে (প্যারেন্ট ক্লিক হবে না)।',
      briefEn:
        'Build a `ClickableCard` where clicking the card calls `onOpen(id)`, while clicking the nested Delete button calls only `onDelete(id)` without triggering `onOpen`.',
      tasksBn: [
        'কার্ডের `onClick`-এ `() => onOpen(id)` দাও।',
        'Delete বাটনের `onClick`-এ `e.stopPropagation()` কল করে তারপর `onDelete(id)` চালাও।',
        'বাটনে `type="button"` রাখো।',
      ],
      tasksEn: [
        'Attach `onClick={() => onOpen(id)}` to the card container.',
        'Call `e.stopPropagation()` before `onDelete(id)` in the button handler.',
        'Include `type="button"` on the Delete button.',
      ],
      starterCode: `type CardProps = {
  id: number
  title: string
  onOpen: (id: number) => void
  onDelete: (id: number) => void
}

export function ClickableCard({ id, title, onOpen, onDelete }: CardProps) {
  return null
}`,
      solutionCode: `type CardProps = {
  id: number
  title: string
  onOpen: (id: number) => void
  onDelete: (id: number) => void
}

export function ClickableCard({ id, title, onOpen, onDelete }: CardProps) {
  return (
    <div className="card" onClick={() => onOpen(id)}>
      <h3>{title}</h3>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onDelete(id)
        }}
      >
        ডিলিট
      </button>
    </div>
  )
}`,
      hintBn: 'বাটনের অ্যারো ফাংশন `(e) => { e.stopPropagation(); onDelete(id) }` লিখলে bubbling বন্ধ হয়ে যাবে।',
      hintEn: 'Accept the event parameter `e` on the button handler and call `e.stopPropagation()`.',
    },
  },
  styling: {
    shortTitleBn: 'স্টাইলিং',
    shortTitleEn: 'Styling',
    exercise: {
      promptBn:
        'একটি হেল্পার ফাংশন `buttonClasses(variant, active)` লিখে দেখো কীভাবে শর্ত অনুযায়ী ডাইনামিক `className` তৈরি করা যায়।',
      promptEn:
        'Build a `buttonClasses(variant, active)` helper in TryIt to combine dynamic React class names cleanly.',
      tsxExample: `function ActionButton({ variant, active }: { variant: 'primary' | 'ghost'; active: boolean }) {
  const cls = ['btn', \`btn-\${variant}\`, active && 'btn-active'].filter(Boolean).join(' ')
  return <button className={cls}>ক্লিক</button>
}`,
      starterCode: `function buttonClasses(variant, active) {
  return ['btn', \`btn-\${variant}\`, active && 'btn-active']
    .filter(Boolean)
    .join(' ');
}

console.log(buttonClasses('primary', true));
console.log(buttonClasses('ghost', false));`,
      solutionCode: `type ActionButtonProps = {
  variant: 'primary' | 'ghost'
  active?: boolean
  label: string
}

export function ActionButton({
  variant,
  active = false,
  label,
}: ActionButtonProps) {
  const className = ['btn', \`btn-\${variant}\`, active && 'btn-active']
    .filter(Boolean)
    .join(' ')

  return <button className={className}>{label}</button>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনলাইন style অবজেক্টে `style={{ padding: 16 }}` লিখলে ব্রাউজারে এটি কীভাবে প্রয়োগ হয়?',
          questionEn: 'When you write `style={{ padding: 16 }}` in React, how is it applied?',
          explanationBn: 'React সংখ্যাসূচক পিক্সেল প্রপার্টির (যেমন `padding`, `margin`, `fontSize`) সাথে নিজেই `px` যোগ করে দেয়।',
          explanationEn: 'React automatically appends `px` to unitless numbers for pixel-based CSS properties like `padding` and `margin`.',
          options: [
            { textBn: '`padding: 16px` হিসেবে', textEn: 'As `padding: 16px`', isCorrect: true },
            { textBn: '`padding: 16rem` হিসেবে', textEn: 'As `padding: 16rem`', isCorrect: false },
            { textBn: '`padding: 16%` হিসেবে', textEn: 'As `padding: 16%`', isCorrect: false },
            { textBn: 'কাজ করে না, এরর দেয়', textEn: 'It throws a syntax error', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `TagPill` কম্পোনেন্ট লেখো যেটি `color` প্রপ ইনলাইন `style`-এ বসাবে এবং `selected` সত্য হলে ডাইনামিক `"is-selected"` ক্লাস যোগ করবে।',
      briefEn:
        'Write a `TagPill` component that applies `color` via inline `style` and toggles an `"is-selected"` class when `selected` is `true`.',
      tasksBn: [
        '`selected` সত্য হলে `className`-এ `"is-selected"` যুক্ত করো।',
        'ইনলাইন `style`-এ `borderColor: color` ও `color` সেট করো।',
        '`label` টেক্সটটি রেন্ডার করো।',
      ],
      tasksEn: [
        'Conditionally append `"is-selected"` to `className` when `selected` is true.',
        'Set `borderColor: color` and `color` inside the inline `style` object.',
        'Render the `label` text inside a `<span>`.',
      ],
      starterCode: `type TagPillProps = {
  label: string
  color: string
  selected?: boolean
}

export function TagPill({ label, color, selected = false }: TagPillProps) {
  return null
}`,
      solutionCode: `type TagPillProps = {
  label: string
  color: string
  selected?: boolean
}

export function TagPill({ label, color, selected = false }: TagPillProps) {
  const className = selected ? 'tag-pill is-selected' : 'tag-pill'
  return (
    <span className={className} style={{ borderColor: color, color }}>
      {label}
    </span>
  )
}`,
      hintBn: 'CSS-এর `border-color` ইনলাইন React অবজেক্টে `borderColor` (camelCase) হিসেবে লিখতে হবে।',
      hintEn: 'Write `borderColor` in camelCase inside the inline style object.',
    },
  },
  'use-state': {
    shortTitleBn: 'useState হুক',
    shortTitleEn: 'useState',
    exercise: {
      promptBn:
        'একটি `isOpen` বুলিয়ান স্টেট টগল করে মেনু খোলা/বন্ধ করার লজিকটি TryIt-এ চালিয়ে পরীক্ষা করো।',
      promptEn:
        'Practice toggling a boolean `isOpen` state cleanly in the TryIt sandbox below.',
      tsxExample: `import { useState } from 'react'

function ToggleBox() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <button onClick={() => setIsOpen((prev) => !prev)}>
      {isOpen ? 'বন্ধ করো' : 'খোলো'}
    </button>
  )
}`,
      starterCode: `let isOpen = false;
function toggle() {
  isOpen = !isOpen;
  console.log('isOpen =', isOpen, '->', isOpen ? 'বন্ধ করো' : 'খোলো');
}

toggle();
toggle();
toggle();`,
      solutionCode: `import { useState } from 'react'

export function TogglePanel() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      <button type="button" onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? 'লুকাও' : 'বিস্তারিত দেখো'}
      </button>
      {isOpen && <p>এই অংশটি state সত্য হলেই দেখা যায়!</p>}
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বুলিয়ান state (`isOpen`) টগল করার সবচেয়ে নিরাপদ উপায় কোনটি?',
          questionEn: 'What is the safest way to toggle a boolean state like `isOpen`?',
          explanationBn: 'Functional updater `setIsOpen((prev) => !prev)` সবসময় সর্বশেষ মানের বিপরীত মান সেট করে।',
          explanationEn: 'Passing `prev => !prev` always flips the latest queued boolean value safely.',
          options: [
            { textBn: '`setIsOpen((prev) => !prev)`', textEn: '`setIsOpen((prev) => !prev)`', isCorrect: true },
            { textBn: '`isOpen = !isOpen`', textEn: '`isOpen = !isOpen`', isCorrect: false },
            { textBn: '`setIsOpen("toggle")`', textEn: '`setIsOpen("toggle")`', isCorrect: false },
            { textBn: '`useState(!isOpen)`', textEn: '`useState(!isOpen)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `StepCounter` কম্পোনেন্ট লেখো যেখানে `count` কখনো `0`-এর নিচে নামবে না এবং "+১", "-১" ও "রিসেট" বাটন থাকবে।',
      briefEn:
        'Build a `StepCounter` component whose count can never drop below `0`, with `+1`, `-1`, and `Reset` buttons.',
      tasksBn: [
        '`useState(0)` দিয়ে শুরু করো।',
        'ডিক্রিমেন্ট করার সময় `Math.max(0, prev - 1)` ব্যবহার করো।',
        'রিসেট বাটনে `setCount(0)` দাও।',
      ],
      tasksEn: [
        'Initialize state with `useState(0)`.',
        'Guard decrement using `Math.max(0, prev - 1)`.',
        'Reset back to `0` on the Reset button click.',
      ],
      starterCode: `import { useState } from 'react'

export function StepCounter() {
  return null
}`,
      solutionCode: `import { useState } from 'react'

export function StepCounter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>সংখ্যা: {count}</p>
      <button type="button" onClick={() => setCount((prev) => prev + 1)}>+১</button>
      <button type="button" onClick={() => setCount((prev) => Math.max(0, prev - 1))}>-১</button>
      <button type="button" onClick={() => setCount(0)}>রিসেট</button>
    </div>
  )
}`,
      hintBn: '`count === 0` হলে `-১` বাটনে `disabled={count === 0}` যোগ করলে UX আরও ভালো হবে।',
      hintEn: 'Adding `disabled={count === 0}` to the decrement button improves UX too.',
    },
  },
  'state-updates': {
    shortTitleBn: 'Batching ও Immutability',
    shortTitleEn: 'State Updates',
    exercise: {
      promptBn:
        'একটি অবজেক্ট অ্যারেতে কোনো নির্দিষ্ট `id`-র `done` প্রপার্টি সরাসরি মিউটেট না করে `.map()` দিয়ে টগল করো।',
      promptEn:
        'Toggle the `done` flag of one item inside an array immutably using `.map()` and object spread.',
      tsxExample: `setTasks((prev) =>
  prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
)`,
      starterCode: `const tasks = [
  { id: 1, title: 'useState শেখা', done: false },
  { id: 2, title: 'Immutability বোঝা', done: false },
];

const nextTasks = tasks.map((t) =>
  t.id === 2 ? { ...t, done: !t.done } : t
);

console.log('আসল:', tasks);
console.log('নতুন:', nextTasks);`,
      solutionCode: `type Task = { id: number; title: string; done: boolean }

function toggleTask(tasks: Task[], id: number): Task[] {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`items.push(newItem); setItems(items)` লিখলে React কেন UI আপডেট করে না?',
          questionEn: 'Why does React skip re-rendering when you run `items.push(newItem); setItems(items)`?',
          explanationBn: '`.push()` একই অ্যারে রেফারেন্স বদলায় না; `Object.is(prev, next)` সত্য হওয়ায় React মনে করে কোনো পরিবর্তন হয়নি।',
          explanationEn: '`.push()` keeps the exact same array reference, so `Object.is` reports no change and React skips the update.',
          options: [
            { textBn: 'অ্যারের মেমোরি রেফারেন্স বদলায় না, তাই React পরিবর্তন ধরে না', textEn: 'The array reference stays identical so React thinks nothing changed', isCorrect: true },
            { textBn: '`.push()` শুধু সংখ্যার অ্যারেতে কাজ করে', textEn: '`.push()` only supports arrays of numbers', isCorrect: false },
            { textBn: 'React-এ অ্যারে state রাখা যায় না', textEn: 'React forbids arrays inside `useState`', isCorrect: false },
            { textBn: 'এতে `localStorage` ডিলিট হয়ে যায়', textEn: 'It silently clears `localStorage`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `ProfileEditor` কম্পোনেন্ট লেখো যা নেস্টেড `profile` অবজেক্ট (`{ name, address: { city } }`) ইমিউটেবলভাবে আপডেট করবে।',
      briefEn:
        'Write a `ProfileEditor` component that immutably updates a nested `city` field inside `{ name, address: { city } }`.',
      tasksBn: [
        '`name` আপডেটের সময় `{ ...prev, name }` ব্যবহার করো।',
        '`city` আপডেটের সময় `{ ...prev, address: { ...prev.address, city } }` ব্যবহার করো।',
        'সরাসরি কোনো প্রপার্টি পরিবর্তন করবে না।',
      ],
      tasksEn: [
        'Update `name` by spreading `prev`.',
        'Update nested `city` by spreading both `prev` and `prev.address`.',
        'Never mutate `prev` or `prev.address` directly.',
      ],
      starterCode: `import { useState } from 'react'

export function ProfileEditor() {
  const [profile, setProfile] = useState({
    name: 'আরিফ',
    address: { city: 'ঢাকা' },
  })
  return null
}`,
      solutionCode: `import { useState } from 'react'

export function ProfileEditor() {
  const [profile, setProfile] = useState({
    name: 'আরিফ',
    address: { city: 'ঢাকা' },
  })

  return (
    <div>
      <input
        value={profile.name}
        onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
      />
      <input
        value={profile.address.city}
        onChange={(e) =>
          setProfile((prev) => ({
            ...prev,
            address: { ...prev.address, city: e.target.value },
          }))
        }
      />
      <p>{profile.name} — {profile.address.city}</p>
    </div>
  )
}`,
      hintBn: 'নেস্টেড অবজেক্ট আপডেট করতে ভেতরের লেভেলেও spread (`...prev.address`) করতে হয়।',
      hintEn: 'Spread every object level along the path you are updating.',
    },
  },
  forms: {
    shortTitleBn: 'ফর্ম ও Inputs',
    shortTitleEn: 'Forms',
    exercise: {
      promptBn:
        'একটি মাল্টি-ফিল্ড ফর্ম আপডেট হ্যান্ডলার `updateField(form, name, value)` চালিয়ে দেখো কীভাবে এক ফাংশনেই সব ইনপুট আপডেট হয়।',
      promptEn:
        'Test a single computed-property updater `updateField(form, name, value)` in TryIt to update multiple fields cleanly.',
      tsxExample: `function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
  const { name, value } = e.target
  setForm((prev) => ({ ...prev, [name]: value }))
}`,
      starterCode: `function updateField(form, name, value) {
  return { ...form, [name]: value };
}

let form = { name: '', email: '' };
form = updateField(form, 'name', 'সারা');
form = updateField(form, 'email', 'sara@example.com');
console.log(form);`,
      solutionCode: `import { useState, type ChangeEvent } from 'react'

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '' })

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <form>
      <input name="name" value={form.name} onChange={handleChange} placeholder="নাম" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="ইমেইল" />
    </form>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`{ ...prev, [name]: value }` সিনট্যাক্সে `[name]` এর অর্থ কী?',
          questionEn: 'What does `[name]` mean in `{ ...prev, [name]: value }`?',
          explanationBn: 'এটি JavaScript-এর computed property name — `name` ভেরিয়েবলের ভেতরে থাকা স্ট্রিংটিই অবজেক্টের key হিসেবে বসে।',
          explanationEn: 'Computed property syntax uses the runtime string value of `name` as the object key to update.',
          options: [
            { textBn: '`name` ভেরিয়েবলের মানটিকে অবজেক্টের key হিসেবে ব্যবহার করা', textEn: 'Use the runtime value of `name` as the property key', isCorrect: true },
            { textBn: 'একটি এক-উপাদানের অ্যারে তৈরি করা', textEn: 'Create a single-element array', isCorrect: false },
            { textBn: '`name` ফিল্ডটিকে ডিলিট করা', textEn: 'Delete the `name` key from state', isCorrect: false },
            { textBn: 'ফর্মটি সাথে সাথে সাবমিট করা', textEn: 'Submit the form immediately', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `LoginForm` কম্পোনেন্ট লেখো যাতে `email`, `password` ইনপুট থাকবে এবং পাসওয়ার্ড ৬ অক্ষরের কম হলে ইনলাইন এরর দেখাবে।',
      briefEn:
        'Build a controlled `LoginForm` with `email` and `password` fields that displays an inline error when the password is under 6 characters.',
      tasksBn: [
        'সাবমিটে `e.preventDefault()` কল করো।',
        'পাসওয়ার্ড ৬ অক্ষরের কম হলে এরর state সেট করে `return` করো।',
        'সফল হলে এরর খালি করে সাবমিট মেসেজ দেখাও।',
      ],
      tasksEn: [
        'Call `e.preventDefault()` on submit.',
        'Set an error message and return early if `password.length < 6`.',
        'Clear errors and show a success note when valid.',
      ],
      starterCode: `import { useState, type FormEvent } from 'react'

export function LoginForm() {
  return null
}`,
      solutionCode: `import { useState, type FormEvent } from 'react'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (password.length < 6) {
      setSaved(false)
      setError('পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।')
      return
    }
    setError('')
    setSaved(true)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">লগইন</button>
      {error && <p className="error">{error}</p>}
      {saved && <p className="success">লগইন সফল হয়েছে!</p>}
    </form>
  )
}`,
      hintBn: 'কোনো ব্রাউজার `alert()` নয় — ইনলাইন `<p>` ট্যাগেই এরর ও সফল মেসেজ দেখাও।',
      hintEn: 'Show feedback inline with `<p>` elements instead of using browser `alert()`.',
    },
  },
  'lifting-state': {
    shortTitleBn: 'Lifting State Up',
    shortTitleEn: 'Lifting State Up',
    exercise: {
      promptBn:
        'একটি সেলসিয়াস-থেকে-ফারেনহাইট কনভার্টার লজিক TryIt-এ চালিয়ে দেখো — লক্ষ্য করো ফারেনহাইট মানটি আলাদা state না রেখে সরাসরি হিসাব করা হয়েছে।',
      promptEn:
        'Run a temperature conversion helper in TryIt — derive Fahrenheit directly from Celsius instead of duplicating state.',
      tsxExample: `function TempPanel() {
  const [celsius, setCelsius] = useState(25)
  const fahrenheit = (celsius * 9) / 5 + 32
  return <p>{celsius}°C = {fahrenheit.toFixed(1)}°F</p>
}`,
      starterCode: `function convert(celsius) {
  const fahrenheit = (celsius * 9) / 5 + 32;
  return \`\${celsius}°C = \${fahrenheit.toFixed(1)}°F\`;
}

console.log(convert(0));
console.log(convert(25));
console.log(convert(100));`,
      solutionCode: `import { useState } from 'react'

export function TempConverter() {
  const [celsius, setCelsius] = useState(25)
  const fahrenheit = (celsius * 9) / 5 + 32

  return (
    <section>
      <input
        type="number"
        value={celsius}
        onChange={(e) => setCelsius(Number(e.target.value))}
      />
      <p>ফারেনহাইট: {fahrenheit.toFixed(1)}°F</p>
    </section>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন মানটি আলাদা `useState`-এ না রেখে derived value হিসেবে হিসাব করা উচিত?',
          questionEn: 'Which value should be computed as derived data instead of stored in a separate `useState`?',
          explanationBn: 'যে মানটি বিদ্যমান state/props থেকেই হিসাব করা যায় (যেমন `subtotal + tax`), সেটি আলাদা state-এ রাখলে সিঙ্ক হারানোর ঝুঁকি থাকে।',
          explanationEn: 'Values computed purely from existing state or props (like `total = price * qty`) stay accurate when calculated during render.',
          options: [
            { textBn: '`price` ও `qty` থেকে হিসাব করা `total`', textEn: '`total` calculated from `price * qty`', isCorrect: true },
            { textBn: 'ইউজার যে ইনপুট বক্সে টাইপ করছে তার বর্তমান লেখা', textEn: 'The current text typed into a search input', isCorrect: false },
            { textBn: 'মডাল খোলা নাকি বন্ধ তা বোঝাতে `isModalOpen`', textEn: '`isModalOpen` boolean for toggling a dialog', isCorrect: false },
            { textBn: 'API থেকে আনা সার্ভার লিস্ট ডাটা', textEn: 'Data fetched asynchronously from an API', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `CartSummary` প্যারেন্ট কম্পোনেন্ট তৈরি করো যা দুটি sibling চাইল্ড — `CartItem` ও `TotalBar` — এর মধ্যে `qty` state শেয়ার করবে।',
      briefEn:
        'Build a `CartSummary` parent that lifts `qty` state to coordinate two sibling components: `CartItem` and `TotalBar`.',
      tasksBn: [
        'প্যারেন্টে `qty` state রাখো (`useState(1)`).',
        '`CartItem`-এ `qty` এবং `onChange` পাঠাও।',
        '`TotalBar`-এ derived `total = qty * unitPrice` পাঠাও।',
      ],
      tasksEn: [
        'Hold `qty` state inside `CartSummary` (`useState(1)`).',
        'Pass `qty` and `onChange` down to `CartItem`.',
        'Pass the derived `total = qty * unitPrice` down to `TotalBar`.',
      ],
      starterCode: `import { useState } from 'react'

export function CartSummary() {
  const unitPrice = 500
  return null
}`,
      solutionCode: `import { useState } from 'react'

function CartItem({ qty, onChange }: { qty: number; onChange: (n: number) => void }) {
  return (
    <div>
      <span>টি-শার্ট (৳৫০০)</span>
      <button type="button" onClick={() => onChange(Math.max(1, qty - 1))}>-</button>
      <span>{qty}</span>
      <button type="button" onClick={() => onChange(qty + 1)}>+</button>
    </div>
  )
}

function TotalBar({ total }: { total: number }) {
  return <strong>মোট বিল: ৳{total}</strong>
}

export function CartSummary() {
  const [qty, setQty] = useState(1)
  const unitPrice = 500

  return (
    <section>
      <CartItem qty={qty} onChange={setQty} />
      <TotalBar total={qty * unitPrice} />
    </section>
  )
}`,
      hintBn: 'দুই চাইল্ডে আলাদা `qty` রেখো না — প্যারেন্টে একটাই `useState(1)` রাখলেই সবসময় সিঙ্ক থাকবে।',
      hintEn: 'Keep a single `useState(1)` in the parent and derive `qty * unitPrice` right before passing it to `TotalBar`.',
    },
  },
  'use-effect': {
    shortTitleBn: 'useEffect হুক',
    shortTitleEn: 'useEffect',
    exercise: {
      promptBn:
        'TryIt-এ একটি ছোট সিমুলেটর চালিয়ে দেখো কখন `[]`, `[query]`, এবং ডিপেন্ডেন্সি ছাড়া ইফেক্টগুলো রান হয়।',
      promptEn:
        'Run the dependency-tracking simulator in TryIt to observe how `[]` vs `[query]` behaves across renders.',
      tsxExample: `useEffect(() => {
  document.title = query ? \`সার্চ: \${query}\` : 'DevSchool'
}, [query])`,
      starterCode: `function simulate(renders) {
  let prevQuery;
  renders.forEach((r, idx) => {
    const isMount = idx === 0;
    if (isMount) console.log(\`Render \${idx + 1}: [mount [] effect রান]\`);
    if (isMount || r.query !== prevQuery) {
      console.log(\`Render \${idx + 1}: [query effect] -> "\${r.query}"\`);
      prevQuery = r.query;
    } else {
      console.log(\`Render \${idx + 1}: (query একই, skip)\`);
    }
  });
}

simulate([
  { query: '' },
  { query: '' },
  { query: 'react' },
  { query: 'react' },
]);`,
      solutionCode: `import { useEffect, useState } from 'react'

export function SearchTitle() {
  const [query, setQuery] = useState('')

  useEffect(() => {
    document.title = query ? \`সার্চ: \${query}\` : 'DevSchool'
  }, [query])

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="সার্চ..."
    />
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`useEffect` সাধারণত কোন কাজের জন্য ব্যবহার করা উচিত?',
          questionEn: 'Which task genuinely belongs inside `useEffect`?',
          explanationBn: 'বাইরের সিস্টেমের (যেমন `document.title`, `localStorage`, সার্ভার API বা টাইমার) সাথে সিঙ্ক করার জন্য `useEffect` দরকার হয়।',
          explanationEn: '`useEffect` is designed for synchronizing with external systems such as `document.title`, timers, or storage APIs.',
          options: [
            { textBn: '`document.title` বা `localStorage`-এর মতো বাইরের API-র সাথে সিঙ্ক করা', textEn: 'Synchronizing with external APIs like `document.title` or `localStorage`', isCorrect: true },
            { textBn: 'দুটি সংখ্যা যোগ করে JSX-এ দেখানো', textEn: 'Adding two props together before returning JSX', isCorrect: false },
            { textBn: 'একটি অ্যারে ফিল্টার করে লিস্ট দেখানো', textEn: 'Filtering an array for rendering a list', isCorrect: false },
            { textBn: 'বাটনের CSS ক্লাস নির্ধারণ করা', textEn: 'Computing a button’s CSS class string', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `ThemeSaver` কম্পোনেন্ট লেখো যেটি `theme` (`"light" | "dark"`) বদলালেই `localStorage.setItem("theme", theme)` চালাবে।',
      briefEn:
        'Create a `ThemeSaver` component that persists `theme` (`"light" | "dark"`) into `localStorage` whenever it changes.',
      tasksBn: [
        '`useState<"light" | "dark">("light")` তৈরি করো।',
        '`useEffect` এর dependency array-তে `[theme]` দাও।',
        'টগল বাটনে ক্লিক করলে `"light"` ও `"dark"` অদলবদল করো।',
      ],
      tasksEn: [
        'Initialize state with `useState<"light" | "dark">("light")`.',
        'List `[theme]` in the `useEffect` dependency array.',
        'Toggle cleanly between `"light"` and `"dark"` on button click.',
      ],
      starterCode: `import { useEffect, useState } from 'react'

export function ThemeSaver() {
  return null
}`,
      solutionCode: `import { useEffect, useState } from 'react'

export function ThemeSaver() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <button
      type="button"
      onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
    >
      থিম: {theme}
    </button>
  )
}`,
      hintBn: '`useEffect`-এর ভেতরে `localStorage.setItem` কল করে `[theme]` ডিপেন্ডেন্সি দিলে অন্য কোনো state বদলালে অযথা রাইট হবে না।',
      hintEn: 'Include `[theme]` so `localStorage` is only written when the theme actually changes.',
    },
  },
  'effect-cleanup': {
    shortTitleBn: 'Effect Cleanup',
    shortTitleEn: 'Effect Cleanup',
    exercise: {
      promptBn:
        'একটি `window` লিসেনার যুক্ত ও পরিষ্কার করার চক্রটি TryIt-এ চালিয়ে দেখো কীভাবে cleanup ছাড়া লিসেনার জমতে থাকে।',
      promptEn:
        'Simulate registering and cleaning up a listener in TryIt to see why cleanup prevents duplicate callbacks.',
      tsxExample: `useEffect(() => {
  function onResize() {
    setWidth(window.innerWidth)
  }
  window.addEventListener('resize', onResize)
  return () => window.removeEventListener('resize', onResize)
}, [])`,
      starterCode: `const listeners = new Set();
function mount(fn) {
  listeners.add(fn);
  console.log('মাউন্ট — মোট লিসেনার:', listeners.size);
  return () => {
    listeners.delete(fn);
    console.log('cleanup — মোট লিসেনার:', listeners.size);
  };
}

const cleanup1 = mount(() => {});
cleanup1(); // পুরনোটা বন্ধ!
const cleanup2 = mount(() => {});
cleanup2();`,
      solutionCode: `import { useEffect, useState } from 'react'

export function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth)

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return <p>উইন্ডো প্রস্থ: {width}px</p>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ডেভেলপমেন্টে `<StrictMode>` চালু থাকলে যদি একটি `setInterval` দ্বিগুণ দ্রুত চলে, তবে এর মূল কারণ কী?',
          questionEn: 'If a `setInterval` ticks twice as fast during dev with `<StrictMode>`, what did you forget?',
          explanationBn: '`<StrictMode>` setup -> cleanup -> setup চালায়; cleanup-এ `clearInterval(id)` না থাকায় দুটি টাইমার একসাথে চালু থাকে।',
          explanationEn: 'Without returning `clearInterval(id)`, `<StrictMode>`’s dev double-invocation leaves two timers ticking simultaneously.',
          options: [
            { textBn: 'cleanup ফাংশনে `clearInterval(id)` রিটার্ন করতে ভুলে যাওয়া', textEn: 'Forgetting to return `() => clearInterval(id)` from `useEffect`', isCorrect: true },
            { textBn: 'CSS ট্রানজিশন বন্ধ না করা', textEn: 'Leaving CSS transitions enabled', isCorrect: false },
            { textBn: 'React 19-এ `setInterval` কাজ না করা', textEn: '`setInterval` being removed in React 19', isCorrect: false },
            { textBn: 'ভুল `className` দেওয়া', textEn: 'Using an invalid `className` string', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `EscapeListener` কম্পোনেন্ট লেখো যেটি `Escape` কী চাপলে `onClose()` কল করবে এবং আনমাউন্টে লিসেনার রিমুভ করবে।',
      briefEn:
        'Write an `EscapeListener` component that listens for the `Escape` key, calls `onClose()`, and removes the listener on unmount.',
      tasksBn: [
        '`window.addEventListener("keydown", handler)` যুক্ত করো।',
        '`e.key === "Escape"` হলে `onClose()` কল করো।',
        'Cleanup-এ `window.removeEventListener("keydown", handler)` রিটার্ন করো।',
      ],
      tasksEn: [
        'Register a `keydown` listener on `window`.',
        'Invoke `onClose()` when `e.key === "Escape"`.',
        'Clean up the listener with `window.removeEventListener`.',
      ],
      starterCode: `import { useEffect } from 'react'

export function EscapeListener({ onClose }: { onClose: () => void }) {
  return null
}`,
      solutionCode: `import { useEffect } from 'react'

export function EscapeListener({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return null
}`,
      hintBn: '`onClose` যেহেতু একটি প্রপ, তাই dependency array-তে `[onClose]` রাখা নিরাপদ অভ্যাস।',
      hintEn: 'List `[onClose]` in the dependency array so React always calls the latest callback.',
    },
  },
  'data-fetching': {
    shortTitleBn: 'ডাটা ফেচিং',
    shortTitleEn: 'Data Fetching',
    exercise: {
      promptBn:
        'একটি async স্টেট ট্রানজিশন (`loading`, `error`, `data`) হ্যান্ডেলার TryIt-এ চালিয়ে দেখো এবং `res.ok` চেক করার অভ্যাস তৈরি করো।',
      promptEn:
        'Trace how `loading`, `error`, and `data` update inside a safe async fetch helper in TryIt.',
      tsxExample: `if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
const data = await res.json()`,
      starterCode: `function parseResponse(status, body) {
  if (status < 200 || status >= 300) {
    return { loading: false, error: \`HTTP \${status}\`, data: null };
  }
  return { loading: false, error: null, data: body };
}

console.log(parseResponse(200, ['React', 'TS']));
console.log(parseResponse(404, null));`,
      solutionCode: `async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal })
  if (!res.ok) {
    throw new Error(\`Request failed with HTTP \${res.status}\`)
  }
  return (await res.json()) as T
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কম্পোনেন্ট আনমাউন্ট হওয়ার পর `controller.abort()` কল হলে `catch` ব্লকে কোন এররটি উপেক্ষা (ignore) করা উচিত?',
          questionEn: 'When `controller.abort()` cancels a fetch on unmount, which error name should your `catch` block ignore?',
          explanationBn: 'রিকোয়েস্ট ইচ্ছে করে বাতিল করলে `err.name === "AbortError"` আসে; এটি আসল নেটওয়ার্ক এরর নয়, তাই UI-তে লাল এরর দেখানো উচিত নয়।',
          explanationEn: 'An intentional cancellation throws an `AbortError`, which should not be shown to users as a failure.',
          options: [
            { textBn: '`AbortError`', textEn: '`AbortError`', isCorrect: true },
            { textBn: '`TypeError`', textEn: '`TypeError`', isCorrect: false },
            { textBn: '`SyntaxError`', textEn: '`SyntaxError`', isCorrect: false },
            { textBn: '`RangeError`', textEn: '`RangeError`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `PostPreview` কম্পোনেন্ট লেখো যা `postId` প্রপ বদলালেই নতুন পোস্ট ফেচ করবে এবং পুরনো রিকোয়েস্ট `AbortController` দিয়ে বাতিল করবে।',
      briefEn:
        'Build a `PostPreview` component that refetches whenever `postId` changes and aborts any stale in-flight request.',
      tasksBn: [
        'Dependency array-তে `[postId]` দাও।',
        'প্রতিবার `AbortController` তৈরি করে cleanup-এ `controller.abort()` কল করো।',
        '`loading`, `error` এবং সফল হলে পোস্টের `title` দেখাও।',
      ],
      tasksEn: [
        'Put `[postId]` in the `useEffect` dependency array.',
        'Create an `AbortController` per run and abort it in cleanup.',
        'Render loading, error, and success states cleanly.',
      ],
      starterCode: `import { useEffect, useState } from 'react'

type Post = { id: number; title: string }

export function PostPreview({ postId }: { postId: number }) {
  return null
}`,
      solutionCode: `import { useEffect, useState } from 'react'

type Post = { id: number; title: string }

export function PostPreview({ postId }: { postId: number }) {
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch(
          \`https://jsonplaceholder.typicode.com/posts/\${postId}\`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
        const data: Post = await res.json()
        setPost(data)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }
    void load()
    return () => controller.abort()
  }, [postId])

  if (loading) return <p>লোড হচ্ছে...</p>
  if (error) return <p className="error">{error}</p>
  return <h3>{post?.title}</h3>
}`,
      hintBn: 'cleanup-এ `controller.abort()` থাকায় দ্রুত `postId` বদলালেও পুরনো রেসপন্স নতুন ডাটাকে ওভাররাইট করতে পারে না।',
      hintEn: 'Aborting in cleanup prevents slow earlier responses from overwriting newer `postId` results.',
    },
  },
  'use-ref': {
    shortTitleBn: 'useRef হুক',
    shortTitleEn: 'useRef',
    exercise: {
      promptBn:
        'একটি `prevRef` দিয়ে আগের রেন্ডারের মান সংরক্ষণ করার কৌশলটি TryIt-এ চালিয়ে দেখো।',
      promptEn:
        'Test tracking the previous value across updates using a ref-like container in TryIt.',
      tsxExample: `const prevRef = useRef<number | null>(null)
useEffect(() => {
  prevRef.current = count
}, [count])`,
      starterCode: `const prevRef = { current: null };
function render(count) {
  console.log(\`এখন: \${count} | আগে ছিল: \${prevRef.current}\`);
  prevRef.current = count;
}

render(0);
render(3);
render(7);`,
      solutionCode: `import { useEffect, useRef, useState } from 'react'

export function DiffCounter() {
  const [count, setCount] = useState(0)
  const prevRef = useRef<number | null>(null)

  useEffect(() => {
    prevRef.current = count
  }, [count])

  return (
    <div>
      <p>বর্তমান: {count}</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>+১</button>
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'TypeScript-এ একটি `<input>` এলিমেন্ট রেফার করার জন্য `useRef`-এর সঠিক টাইপ কোনটি?',
          questionEn: 'What is the proper TypeScript type for a `useRef` targeting an `<input>` element?',
          explanationBn: 'DOM ref প্রথম রেন্ডারের আগে `null` থাকে, তাই `useRef<HTMLInputElement>(null)` লেখা সবচেয়ে নিরাপদ।',
          explanationEn: 'Initialize DOM refs with `null` and type them as `useRef<HTMLInputElement>(null)`.',
          options: [
            { textBn: '`useRef<HTMLInputElement>(null)`', textEn: '`useRef<HTMLInputElement>(null)`', isCorrect: true },
            { textBn: '`useRef<string>("")`', textEn: '`useRef<string>("")`', isCorrect: false },
            { textBn: '`useRef<HTMLElement>(0)`', textEn: '`useRef<HTMLElement>(0)`', isCorrect: false },
            { textBn: '`useRef<InputEvent>(null)`', textEn: '`useRef<InputEvent>(null)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `ScrollToBottom` লিস্ট কম্পোনেন্ট লেখো যেখানে বাটনে ক্লিক করলে `useRef` ব্যবহার করে নিচের একটি `<div>`-এ স্মুথ স্ক্রল হবে।',
      briefEn:
        'Build a `ScrollToBottom` component that uses `useRef` to smoothly scroll a marker `<div>` into view on button click.',
      tasksBn: [
        '`endRef = useRef<HTMLDivElement>(null)` তৈরি করো।',
        'তালিকার শেষে `<div ref={endRef} />` বসাও।',
        'বাটনের ক্লিক হ্যান্ডলারে `endRef.current?.scrollIntoView({ behavior: "smooth" })` কল করো।',
      ],
      tasksEn: [
        'Create `const endRef = useRef<HTMLDivElement>(null)`.',
        'Attach `ref={endRef}` to a sentinel `<div>` at the bottom.',
        'Call `endRef.current?.scrollIntoView({ behavior: "smooth" })` on button click.',
      ],
      starterCode: `import { useRef } from 'react'

export function ScrollToBottom({ items }: { items: string[] }) {
  return null
}`,
      solutionCode: `import { useRef } from 'react'

export function ScrollToBottom({ items }: { items: string[] }) {
  const endRef = useRef<HTMLDivElement>(null)

  function jumpToEnd() {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section>
      <button type="button" onClick={jumpToEnd}>নিচে যাও</button>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div ref={endRef} />
    </section>
  )
}`,
      hintBn: 'সবসময় optional chaining (`endRef.current?.`) ব্যবহার করো যাতে প্রথম রেন্ডারের আগে ক্র্যাশ না করে।',
      hintEn: 'Use optional chaining (`endRef.current?.`) to stay safe when the node is not yet attached.',
    },
  },
  'use-context': {
    shortTitleBn: 'useContext হুক',
    shortTitleEn: 'useContext',
    exercise: {
      promptBn:
        'একটি সেফ কাস্টম `useTheme()` হুক তৈরির লজিক TryIt-এ দেখে নাও — Provider-এর বাইরে ব্যবহার করলে পরিষ্কার এরর দেয়।',
      promptEn:
        'Test a defensive `useTheme` lookup pattern in TryIt that throws a helpful error when used outside its Provider.',
      tsxExample: `export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}`,
      starterCode: `function readContext(value) {
  if (!value) {
    return 'Error: useTheme অবশ্যই ThemeProvider-এর ভেতরে ব্যবহার করতে হবে!';
  }
  return 'সফল — থিম: ' + value.theme;
}

console.log(readContext({ theme: 'dark' }));
console.log(readContext(null));`,
      solutionCode: `import { createContext, useContext } from 'react'

type ThemeContextValue = { theme: 'light' | 'dark'; toggle: () => void }
export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used inside <ThemeContext> provider')
  }
  return ctx
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Context তৈরি করার সময় ডিফল্ট মান `null` দিয়ে কাস্টম `useTheme()` হুকে `if (!ctx) throw ...` লেখার সুবিধা কী?',
          questionEn: 'Why do teams initialize context as `null` and throw inside a custom `useTheme()` hook if `!ctx`?',
          explanationBn: 'Provider দিতে ভুলে গেলে সাথে সাথেই পরিষ্কার এরর পাওয়া যায় এবং TypeScript-এ `null` চেক বারবার করতে হয় না।',
          explanationEn: 'It catches missing Providers immediately with a clear error and narrows the TypeScript return type cleanly.',
          options: [
            { textBn: 'Provider না থাকলে পরিষ্কার এরর দেয় ও TS টাইপ নিরাপদ রাখে', textEn: 'It catches missing Providers early and narrows the TypeScript type', isCorrect: true },
            { textBn: 'এতে রি-রেন্ডার সম্পূর্ণ বন্ধ হয়ে যায়', textEn: 'It disables all re-renders in the app', isCorrect: false },
            { textBn: 'এতে CSS ডার্ক মোড অটোমেটিক তৈরি হয়', textEn: 'It generates dark-mode CSS automatically', isCorrect: false },
            { textBn: 'এটি `localStorage` সিঙ্ক করে দেয়', textEn: 'It automatically saves context to `localStorage`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `AuthContext` এবং `AuthProvider` তৈরি করো যা `user` (`string | null`), `login(name)`, ও `logout()` শেয়ার করবে এবং চাইল্ডে `useAuth()` দিয়ে পড়া যাবে।',
      briefEn:
        'Create an `AuthContext`, `AuthProvider`, and safe `useAuth()` hook exposing `user`, `login(name)`, and `logout()`.',
      tasksBn: [
        '`createContext<AuthValue | null>(null)` তৈরি করো।',
        '`AuthProvider` ভেতরে `useState<string | null>(null)` রেখে value পাস করো।',
        '`useAuth()` হুকে `!ctx` হলে পরিষ্কার এরর ছুড়ে দাও।',
      ],
      tasksEn: [
        'Create `AuthContext` initialized with `null`.',
        'Hold `user` state inside `AuthProvider` and provide `{ user, login, logout }`.',
        'Throw a helpful error inside `useAuth()` if called outside `AuthProvider`.',
      ],
      starterCode: `import { createContext, useContext, useState, type ReactNode } from 'react'

type AuthValue = {
  user: string | null
  login: (name: string) => void
  logout: () => void
}

// AuthContext, AuthProvider ও useAuth এখানে লেখো`,
      solutionCode: `import { createContext, useContext, useState, type ReactNode } from 'react'

type AuthValue = {
  user: string | null
  login: (name: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null)

  const value: AuthValue = {
    user,
    login: (name) => setUser(name),
    logout: () => setUser(null),
  }

  return <AuthContext value={value}>{children}</AuthContext>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return ctx
}`,
      hintBn: 'React 19-এ `<AuthContext value={value}>` সরাসরি লেখা যায় (`.Provider` লেখারও দরকার নেই)।',
      hintEn: 'In React 19 you can render `<AuthContext value={value}>` directly without `.Provider`.',
    },
  },
  'use-reducer': {
    shortTitleBn: 'useReducer হুক',
    shortTitleEn: 'useReducer',
    exercise: {
      promptBn:
        'একটি `todoReducer` TryIt-এ চালিয়ে দেখো কীভাবে `add`, `toggle`, ও `remove` অ্যাকশনগুলো এক ফাংশনেই পরিষ্কার থাকে।',
      promptEn:
        'Exercise a pure `todoReducer` in TryIt across `add`, `toggle`, and `remove` actions.',
      tsxExample: `type Action =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: number }
  | { type: 'remove'; id: number }`,
      starterCode: `function todoReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, { id: action.id, title: action.title, done: false }];
    case 'toggle':
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case 'remove':
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

let list = [];
list = todoReducer(list, { type: 'add', id: 1, title: 'useReducer শেখা' });
list = todoReducer(list, { type: 'toggle', id: 1 });
console.log(list);`,
      solutionCode: `type Todo = { id: number; title: string; done: boolean }
type Action =
  | { type: 'add'; id: number; title: string }
  | { type: 'toggle'; id: number }
  | { type: 'remove'; id: number }

export function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'add':
      return [...state, { id: action.id, title: action.title, done: false }]
    case 'toggle':
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t))
    case 'remove':
      return state.filter((t) => t.id !== action.id)
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'TypeScript-এ `Action` টাইপের জন্য Discriminated Union (`{ type: "add"; ... } | { type: "reset" }`) ব্যবহারের সুবিধা কী?',
          questionEn: 'Why pair `useReducer` with a discriminated union for `Action` in TypeScript?',
          explanationBn: '`switch (action.type)` লিখলে প্রতিটি `case`-এ TypeScript স্বয়ংক্রিয়ভাবে সঠিক প্রপার্টিগুলো চিনে নেয় এবং ভুল action নাম দিলে এরর দেয়।',
          explanationEn: 'TypeScript narrows each `case` branch automatically so payload fields are type-safe and typos fail at compile time.',
          options: [
            { textBn: '`switch (action.type)`-এ প্রতিটি অ্যাকশনের payload স্বয়ংক্রিয়ভাবে টাইপ-সেফ হয়', textEn: 'Each `switch` branch gets automatic payload narrowing and typo checks', isCorrect: true },
            { textBn: 'এতে কোনো `return` স্টেটমেন্ট লিখতে হয় না', textEn: 'It removes the need to return next state', isCorrect: false },
            { textBn: 'এটি রানটাইমে অ্যাপের মেমোরি দ্বিগুণ করে দেয়', textEn: 'It doubles runtime memory automatically', isCorrect: false },
            { textBn: 'এটি `useState`-কে ডিলিট করে দেয়', textEn: 'It replaces React’s DOM renderer', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `BankAccount` রিডিউসার ও কম্পোনেন্ট লেখো যাতে `deposit`, `withdraw` (ব্যালেন্স নেগেটিভ হবে না!), ও `reset` অ্যাকশন থাকবে।',
      briefEn:
        'Build a typed `BankAccount` reducer and component handling `deposit`, `withdraw` (never going below 0), and `reset`.',
      tasksBn: [
        '`State = { balance: number }` ও discriminated `Action` টাইপ তৈরি করো।',
        '`withdraw`-এ `state.balance - action.amount < 0` হলে আগের state অপরিবর্তিত রাখো।',
        'UI-তে `+500`, `-200`, ও `Reset` বাটন যোগ করো।',
      ],
      tasksEn: [
        'Define `State = { balance: number }` and a discriminated `Action` union.',
        'In `withdraw`, keep `state` unchanged if the balance would go negative.',
        'Wire `+500`, `-200`, and `Reset` buttons via `dispatch`.',
      ],
      starterCode: `import { useReducer } from 'react'

export function BankAccount() {
  return null
}`,
      solutionCode: `import { useReducer } from 'react'

type State = { balance: number }
type Action =
  | { type: 'deposit'; amount: number }
  | { type: 'withdraw'; amount: number }
  | { type: 'reset' }

function bankReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'deposit':
      return { balance: state.balance + action.amount }
    case 'withdraw':
      if (state.balance - action.amount < 0) return state
      return { balance: state.balance - action.amount }
    case 'reset':
      return { balance: 0 }
  }
}

export function BankAccount() {
  const [state, dispatch] = useReducer(bankReducer, { balance: 1000 })

  return (
    <div>
      <p>ব্যালেন্স: ৳{state.balance}</p>
      <button type="button" onClick={() => dispatch({ type: 'deposit', amount: 500 })}>+৳৫০০</button>
      <button type="button" onClick={() => dispatch({ type: 'withdraw', amount: 200 })}>-৳২০০</button>
      <button type="button" onClick={() => dispatch({ type: 'reset' })}>রিসেট</button>
    </div>
  )
}`,
      hintBn: 'অপর্যাপ্ত ব্যালেন্সের ক্ষেত্রে সরাসরি `return state` করলে React অযথা রি-রেন্ডারও করবে না।',
      hintEn: 'Returning the unchanged `state` reference when a withdrawal is rejected skips unnecessary re-renders.',
    },
  },
}
