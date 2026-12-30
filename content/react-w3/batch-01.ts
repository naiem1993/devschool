import type { ReactChapterDef } from './types'

export const REACT_BATCH_01: ReactChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'react-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'React হোম',
    titleEn: 'React Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `React হলো আধুনিক ওয়েব অ্যাপের UI (ইউজার ইন্টারফেস) তৈরি করার জন্য সবচেয়ে জনপ্রিয় JavaScript লাইব্রেরি। পুরো পেজ বারবার রিলোড না করে ছোট ছোট **Component** দিয়ে দ্রুত ও পরিষ্কার ইন্টারফেস বানাতেই ডেভেলপাররা React ব্যবহার করে।

তুমি ইতিমধ্যে HTML, CSS, JavaScript এবং TypeScript শিখে ফেলেছো — তাই React শেখাটা এখন তোমার জন্য অনেক সহজ লাগবে।

## প্রথম নজরে একটি React Component

একটা React কম্পোনেন্ট আসলে সাধারণ একটি JavaScript ফাংশন, যেটা UI রিটার্ন করে:

\`\`\`tsx
function WelcomeCard() {
  return (
    <div className="card">
      <h2>স্বাগতম DevSchool-এ!</h2>
      <p>একটা ফাংশন থেকেই তৈরি হলো পুরো UI কার্ড।</p>
    </div>
  )
}
\`\`\`

## লাইভ রানটাইম ধারণা (TryIt)

React ঠিক এই আইডিয়াটার ওপরই কাজ করে — **ডাটা দাও, ফাংশন UI রিটার্ন করবে**। নিচের JS উদাহরণটা চালিয়ে দেখো:

\`\`\`js
function WelcomeCard(name, track) {
  return \`[\${track}] স্বাগতম, \${name}! তোমার প্রথম UI তৈরি।\`;
}

console.log(WelcomeCard('রাফি', 'React'));
console.log(WelcomeCard('মিতু', 'React + TS'));
\`\`\`

## এই কোর্সে যা যা শিখবে

| গ্রুপ | কী থাকছে |
| --- | --- |
| React ফান্ডামেন্টালস | JSX, Components, Props, Lists, Events ও Styling |
| স্টেট, ফর্ম ও ইফেক্টস | \`useState\`, Forms, \`useEffect\`, Fetch, Context ও \`useReducer\` |
| হুকস ও রাউটিং | Custom Hooks, \`useMemo\`, Router, Error Boundary ও React 19 |
| রিয়েল-ওয়ার্ল্ড | React + TypeScript, Testing, Best Practices ও **Task Board** প্রজেক্ট |

[[tip]]
এই কোর্সটি পুরোপুরি আধুনিক **Functional Components ও Hooks** ভিত্তিক। পুরনো class component নিয়ে অযথা মাথা ঘামাতে হবে না — যেখানে প্রাসঙ্গিক, সেখানে শুধু এক লাইনে তুলনা করে দেবো।
[[/tip]]

[[note]]
React-এর লাইভ প্রজেক্ট চালাতে নিজের কম্পিউটারে **Node.js** ও **Vite** ব্যবহার করবে। আর এখানে প্রতিটি লেসনেই **TSX** কোডের পাশাপাশি তাৎক্ষণিক **TryIt JS** স্যান্ডবক্স পাবে।
[[/note]]

## দ্রুত যাচাই (Quiz)

[[quiz]]`,
    contentEn: `React is a JavaScript library for building fast, component-driven user interfaces. Instead of mutating DOM nodes by hand whenever data changes, you describe what the UI should look like and let React update the screen efficiently.

Because you already know HTML, CSS, JavaScript, and TypeScript, you have every building block needed to move comfortably through modern React.

## What a React Component Looks Like

At its core, a modern React component is just a function that returns markup:

\`\`\`tsx
function WelcomeCard() {
  return (
    <div className="card">
      <h2>Welcome to DevSchool</h2>
      <p>One function, one reusable piece of interface.</p>
    </div>
  )
}
\`\`\`

## Try the Core Mental Model (TryIt)

React follows a simple rule: **UI is a function of data**. Tweak the inputs below and run it:

\`\`\`js
function WelcomeCard(name, track) {
  return \`[\${track}] Hey \${name}, your first component rendered!\`;
}

console.log(WelcomeCard('Alex', 'React'));
console.log(WelcomeCard('Maya', 'React + TS'));
\`\`\`

## Course Roadmap

| Group | What You Will Build & Learn |
| --- | --- |
| React Fundamentals | JSX, Components, Props, Conditionals, Lists, Events & Styling |
| State, Forms & Effects | \`useState\`, Controlled Forms, \`useEffect\`, Fetch, Context & \`useReducer\` |
| Hooks & Routing | Custom Hooks, \`useMemo\`, \`useCallback\`, Router & React 19 Features |
| Real-World React | React + TypeScript, Architecture, Testing & a **Task Board** Capstone |

[[tip]]
Every lesson uses modern **function components and Hooks**. We skip outdated class-component boilerplate and focus on the patterns teams actually write today.
[[/tip]]

[[note]]
To run full JSX/TSX apps locally you will use **Node.js + Vite**. Right here in the browser, every lesson pairs clean **TSX** code with an instant **TryIt JS** sandbox to test the underlying logic.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক React-এ একটি UI অংশ (Component) মূলত কী?',
        questionEn: 'What is a modern React component under the hood?',
        explanationBn: 'আধুনিক React-এ কম্পোনেন্ট হলো একটি সাধারণ JavaScript/TypeScript ফাংশন, যা JSX/UI রিটার্ন করে।',
        explanationEn: 'A modern React component is simply a JavaScript or TypeScript function that returns JSX describing the UI.',
        options: [
          { textBn: 'একটি JavaScript ফাংশন যা UI রিটার্ন করে', textEn: 'A JavaScript function that returns UI', isCorrect: true },
          { textBn: 'একটি আলাদা HTML ফাইল', textEn: 'A standalone HTML file', isCorrect: false },
          { textBn: 'একটি SQL ডেটাবেস টেবিল', textEn: 'A SQL database table', isCorrect: false },
          { textBn: 'একটি CSS স্টাইলশিট', textEn: 'A CSS stylesheet', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'React-এর মূল ধারণা নিচের কোন বাক্যটির সাথে মেলে?',
        questionEn: 'Which statement best captures React’s core mental model?',
        explanationBn: 'React-এ UI নির্ভর করে ডাটা বা state-এর ওপর — ডাটা বদলালে React নিজে থেকেই প্রয়োজনীয় অংশ আপডেট করে।',
        explanationEn: 'In React, you treat the UI as a function of data/state and let React reconcile DOM updates automatically.',
        options: [
          { textBn: 'ডাটা বদলালে React নিজে UI আপডেট করে', textEn: 'Change the data and React updates the UI', isCorrect: true },
          { textBn: 'প্রতিটি বাটন ক্লিকে পুরো পেজ রিলোড হয়', textEn: 'Every click reloads the full HTML page', isCorrect: false },
          { textBn: 'HTML-এ কোনো JavaScript ব্যবহার করা যায় না', textEn: 'JavaScript cannot be used alongside markup', isCorrect: false },
          { textBn: 'CSS ছাড়া React চলে না', textEn: 'React refuses to run without external CSS', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'introduction',
    groupKey: 'react-basics',
    sortOrder: 2,
    titleBn: 'React পরিচিতি',
    titleEn: 'React Introduction',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সাধারণ JavaScript দিয়ে DOM ম্যানিপুলেশন করলে ছোট অ্যাপে কাজ চলে যায়, কিন্তু ১০–২০টি বাটন, ফর্ম আর নোটিফিকেশন একসাথে থাকলে কোড জট পাকিয়ে যায়। React সেই সমস্যার সমাধান দেয় **Declarative UI** আর **Reusable Components** দিয়ে।

চায়ের দোকানের উদাহরণ ভাবো। **Imperative** (সাধারণ DOM) মানে: *"একটা কাপ নাও, তাতে চা ঢালো, চিনি দাও, চামচ নাড়ো, তারপর টেবিলে রাখো।"* আর **Declarative** (React) মানে: *"আমাকে এক কাপ দুধ-চা দাও"* — বাকি ব্যবস্থা React নিজে করে নেয়।

## Vanilla JS বনাম React

| বিষয় | Vanilla DOM JS | React |
| --- | --- | --- |
| UI আপডেট | নিজে \`textContent\`, \`appendChild\` লিখতে হয় | ডাটা (state) বদলালেই UI আপডেট হয় |
| কোড পুনর্ব্যবহার | একই HTML বারবার কপি করতে হয় | একটি Component যতবার খুশি ব্যবহার |
| বড় অ্যাপ | সহজেই বাগ ও জট লাগে | ছোট ছোট মডিউলে পরিষ্কার থাকে |

## Declarative চিন্তার লাইভ উদাহরণ

নিচের TryIt-এ দেখো ডাটা অ্যারে বদলালে একই রেন্ডার ফাংশন কীভাবে নতুন তালিকা বানিয়ে দেয়:

\`\`\`js
function renderOrders(orders) {
  return orders.map((item, i) => \`\${i + 1}. \${item}\`).join('\\n');
}

const morningOrders = ['দুধ চা', 'সিঙ্গারা'];
const afternoonOrders = [...morningOrders, 'লেবু চা'];

console.log('--- সকাল ---');
console.log(renderOrders(morningOrders));
console.log('--- বিকেল ---');
console.log(renderOrders(afternoonOrders));
\`\`\`

## React কীভাবে দ্রুত কাজ করে?

React সরাসরি প্রতিবার পুরো DOM মুছে নতুন করে বানায় না। আগে মেমোরিতে একটি হালকা নকশা (**Virtual DOM**) তৈরি করে, আগের নকশার সাথে তুলনা করে (এই প্রক্রিয়াকে বলে **Reconciliation**), আর ঠিক যেটুকু বদলেছে শুধু সেইটুকুই আসল DOM-এ আপডেট করে।

[[warn]]
React কোনো সম্পূর্ণ ফ্রেমওয়ার্ক (যেমন Next.js) নয় — এটি মূলত UI লেয়ার। রাউটিং, ডেটাবেস বা সার্ভার API দরকার হলে আলাদা টুল বা ফ্রেমওয়ার্ক যোগ করতে হয়।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Vanilla DOM manipulation feels fine for a tiny counter or a single modal. Once a page juggles filters, live search, notifications, and forms together, manually keeping every DOM node in sync turns fragile fast. React solves this with **declarative UI** and **reusable components**.

Think of ordering coffee. **Imperative** code lists every step: grab a mug, pull a shot, steam milk, pour, hand it over. **Declarative** code states the end result: *"I want one flat white."* React figures out the DOM steps to match your desired state.

## Vanilla DOM vs React

| Concern | Vanilla DOM | React |
| --- | --- | --- |
| Updating UI | Manually call \`textContent\`, \`classList\`, \`appendChild\` | Update state; React syncs the DOM |
| Reuse | Copy-paste markup & event listeners | Import and reuse a component anywhere |
| Scaling | Easy to desync UI and data | Predictable one-way data flow |

## See Declarative Rendering in Action

Run the snippet below and notice how the same render function produces updated output whenever the array changes:

\`\`\`js
function renderOrders(orders) {
  return orders.map((item, i) => \`\${i + 1}. \${item}\`).join('\\n');
}

const morning = ['Espresso', 'Croissant'];
const afternoon = [...morning, 'Iced Matcha'];

console.log('--- Morning ---');
console.log(renderOrders(morning));
console.log('--- Afternoon ---');
console.log(renderOrders(afternoon));
\`\`\`

## Why React Updates Stay Fast

Instead of wiping the whole page on every change, React builds a lightweight in-memory tree (**Virtual DOM**), compares it against the previous tree (**Reconciliation**), and applies only the minimal changes to the real browser DOM.

[[warn]]
React is a **UI library**, not an all-in-one framework. Features like file-based routing, server rendering, or backend APIs come from companions like **React Router** or **Next.js**.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React-এর "Declarative UI" বলতে কী বোঝায়?',
        questionEn: 'What does "declarative UI" mean in React?',
        explanationBn: 'Declarative মানে তুমি শুধু UI কেমন দেখাবে তা বলে দাও; DOM আপডেটের প্রতিটি ধাপ React নিজে সামলায়।',
        explanationEn: 'Declarative UI means you describe what the interface should look like for a given state, and React handles the DOM mutations.',
        options: [
          { textBn: 'UI কেমন দেখাবে তা বলা, DOM ধাপ React-কে ছেড়ে দেওয়া', textEn: 'Describing the desired UI and letting React handle DOM updates', isCorrect: true },
          { textBn: 'হাতে প্রতিটি DOM এলিমেন্টের ID বদলানো', textEn: 'Manually updating every DOM node ID by hand', isCorrect: false },
          { textBn: 'সব স্টাইল ইনলাইন HTML-এ লেখা', textEn: 'Writing all styles inline inside HTML tags', isCorrect: false },
          { textBn: 'শুধু ডেটাবেস কুয়েরি চালানো', textEn: 'Running SQL queries inside CSS files', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'React পুরনো ও নতুন UI গাছের পার্থক্য বের করে শুধু দরকারি অংশ আপডেট করাকে কী বলে?',
        questionEn: 'What is React’s process of comparing previous and next UI trees to update only what changed?',
        explanationBn: 'Virtual DOM-এর পুরনো ও নতুন ভার্সনের তুলনা করে ন্যূনতম DOM আপডেট করার প্রক্রিয়াকেই Reconciliation বলে।',
        explanationEn: 'Reconciliation compares the previous and next virtual UI trees so React touches only the DOM nodes that actually changed.',
        options: [
          { textBn: 'Reconciliation', textEn: 'Reconciliation', isCorrect: true },
          { textBn: 'Hoisting', textEn: 'Hoisting', isCorrect: false },
          { textBn: 'Serialization', textEn: 'Serialization', isCorrect: false },
          { textBn: 'Transpilation', textEn: 'Transpilation', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'get-started',
    groupKey: 'react-basics',
    sortOrder: 3,
    titleBn: 'React শুরু করা (Vite ও প্রজেক্ট স্ট্রাকচার)',
    titleEn: 'React Get Started',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `নতুন React প্রজেক্ট শুরু করার সবচেয়ে দ্রুত ও আধুনিক উপায় হলো **Vite**। পুরনো \`create-react-app\` এখন আর ব্যবহার হয় না — Vite কয়েক সেকেন্ডেই প্রজেক্ট চালু করে এবং সেভ করার সাথে সাথেই ব্রাউজারে আপডেট দেখায়।

## টার্মিনালে নতুন React + TypeScript অ্যাপ

Node.js ইনস্টল করা থাকলে নিচের তিনটি কমান্ডেই অ্যাপ চালু হয়ে যাবে:

\`\`\`bash
npm create vite@latest my-react-app -- --template react-ts
cd my-react-app
npm install
npm run dev
\`\`\`

## একটি আধুনিক React প্রজেক্টের ফোল্ডার কাঠামো

| ফাইল / ফোল্ডার | কাজ কী |
| --- | --- |
| \`index.html\` | একটাই HTML পেজ, যার ভেতরে থাকে \`<div id="root"></div>\` |
| \`src/main.tsx\` | এন্ট্রি ফাইল — React অ্যাপকে \`#root\`-এ বসায় |
| \`src/App.tsx\` | মূল কম্পোনেন্ট, যেখান থেকে তোমার পুরো UI শুরু হয় |
| \`package.json\` | ইনস্টল করা প্যাকেজ ও স্ক্রিপ্ট (\`dev\`, \`build\`) |

## \`src/main.tsx\` কীভাবে React চালু করে

\`\`\`tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
\`\`\`

## TryIt-এ \`createRoot\` ধারণা দেখো

\`index.html\`-এ একটা খালি \`#root\` থাকে, আর JavaScript/React সেখানে পুরো UI মাউন্ট করে:

\`\`\`html
<div id="root"></div>
<script>
  const root = document.getElementById('root');
  function App() {
    return '<div style="font-family:sans-serif;padding:12px;border:2px solid #06b6d4;border-radius:10px">' +
           '<h3>React অ্যাপ মাউন্ট হয়েছে!</h3>' +
           '<p>এই কন্টেন্টটি #root ডিভের ভেতরে রেন্ডার করা হলো।</p>' +
           '</div>';
  }
  root.innerHTML = App();
</script>
\`\`\`

[[tip]]
**\`<StrictMode>\` কী করে?** ডেভেলপমেন্টের সময় React ইচ্ছে করেই কিছু ফাংশন ও ইফেক্ট দুইবার চালায়, যাতে গোপন বাগ তাড়াতাড়ি ধরা পড়ে। প্রোডাকশন বিল্ডে এটি কোনো প্রভাব ফেলে না।
[[/tip]]

[[warn]]
অনলাইনে পুরনো টিউটোরিয়ালে \`npx create-react-app\` দেখলে এড়িয়ে চলো। React-এর অফিশিয়াল ডকুমেন্টেশন এখন **Vite** (SPA-র জন্য) অথবা **Next.js** (ফুল-স্ট্যাক অ্যাপের জন্য) ব্যবহার করতে বলে।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `The fastest way to spin up a modern React app is **Vite**. The older \`create-react-app\` tool is retired, while Vite starts a dev server in under a second and updates the browser almost instantaneously as you save files.

## Create a React + TypeScript Project

With Node.js installed, four commands get you running locally:

\`\`\`bash
npm create vite@latest my-react-app -- --template react-ts
cd my-react-app
npm install
npm run dev
\`\`\`

## Essential Project Files

| File | Responsibility |
| --- | --- |
| \`index.html\` | Single HTML shell containing \`<div id="root"></div>\` |
| \`src/main.tsx\` | Entry point that mounts React into \`#root\` |
| \`src/App.tsx\` | Root component where your UI tree begins |
| \`package.json\` | Dependencies and \`dev\` / \`build\` scripts |

## How \`src/main.tsx\` Boots React

\`\`\`tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
\`\`\`

## Try the Mounting Concept Live

Just like React attaches \`<App />\` to \`#root\`, run this plain HTML/JS example to see mounting in action:

\`\`\`html
<div id="root"></div>
<script>
  const root = document.getElementById('root');
  function App() {
    return '<div style="font-family:sans-serif;padding:12px;border:2px solid #06b6d4;border-radius:10px">' +
           '<h3>Mounted inside #root</h3>' +
           '<p>Your entire React app starts from one container element.</p>' +
           '</div>';
  }
  root.innerHTML = App();
</script>
\`\`\`

[[tip]]
**Why keep \`<StrictMode>\`?** In development, it intentionally runs certain checks twice to surface accidental side effects early. It adds zero overhead in production builds.
[[/tip]]

[[warn]]
Skip older tutorials telling you to run \`npx create-react-app\`. Use **Vite** for client-side React apps or **Next.js** when you want full-stack routing and server rendering.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নতুন React + TypeScript প্রজেক্ট শুরু করার আধুনিক ও দ্রুত টুল কোনটি?',
        questionEn: 'Which tool is recommended today for quickly scaffolding a client-side React + TypeScript app?',
        explanationBn: 'বর্তমানে Create React App অবসর নিয়েছে; ক্লায়েন্ট-সাইড React অ্যাপের জন্য Vite সবচেয়ে দ্রুত ও স্ট্যান্ডার্ড টুল।',
        explanationEn: 'Vite replaced Create React App as the fast, modern standard for scaffolding client-side React projects.',
        options: [
          { textBn: 'Vite', textEn: 'Vite', isCorrect: true },
          { textBn: 'Create React App', textEn: 'Create React App', isCorrect: false },
          { textBn: 'jQuery CLI', textEn: 'jQuery CLI', isCorrect: false },
          { textBn: 'Bower', textEn: 'Bower', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ডেভেলপমেন্ট মোডে `<StrictMode>`-এর প্রধান কাজ কী?',
        questionEn: 'What is the main purpose of `<StrictMode>` during development?',
        explanationBn: '`<StrictMode>` অতিরিক্ত চেক চালিয়ে সম্ভাব্য বাগ ও ভুল side effect তাড়াতাড়ি ধরিয়ে দেয়; প্রোডাকশনে এর প্রভাব নেই।',
        explanationEn: '`<StrictMode>` enables extra development-only checks to catch accidental side effects and bugs early without affecting production.',
        options: [
          { textBn: 'ডেভেলপমেন্টে সম্ভাব্য বাগ ও সাইড ইফেক্ট আগে ধরা', textEn: 'Catching potential bugs and unsafe side effects early in dev', isCorrect: true },
          { textBn: 'ওয়েবসাইটের ছবি ছোট করা', textEn: 'Compressing images automatically', isCorrect: false },
          { textBn: 'সব CSS ফাইল মুছে ফেলা', textEn: 'Stripping all CSS files at build time', isCorrect: false },
          { textBn: 'ডেটাবেস পাসওয়ার্ড এনক্রিপ্ট করা', textEn: 'Encrypting database passwords', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'jsx',
    groupKey: 'react-basics',
    sortOrder: 4,
    titleBn: 'React JSX',
    titleEn: 'React JSX',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `**JSX** হলো JavaScript-এর ভেতরে HTML-এর মতো দেখতে UI লেখার সিনট্যাক্স। ব্রাউজার সরাসরি JSX বোঝে না — Vite বা Next.js বিল্ড করার সময় এটাকে সাধারণ JavaScript ফাংশন কলে রূপান্তর করে নেয়।

এটাকে খাতায় নোট নেওয়ার মতো ভাবো: সহজ ও দ্রুত পড়তে পারা যায়, তাই জটিল UI দেখেই বোঝা যায় কী রেন্ডার হচ্ছে।

## JSX-এর ৫টি জরুরি নিয়ম

1. **একটিই মূল (Root) এলিমেন্ট রিটার্ন করো** — একাধিক ট্যাগ হলে \`<> ... </>\` (**Fragment**) দিয়ে মুড়ে দাও।
2. **\`class\` নয়, \`className\` লেখো** — কারণ \`class\` JavaScript-এর সংরক্ষিত শব্দ।
3. **সব ট্যাগ বন্ধ করো** — \`<img />\`, \`<br />\`, \`<input />\`।
4. **JavaScript এক্সপ্রেশন লিখতে \`{ }\` ব্যবহার করো** — যেমন \`{user.name}\` বা \`{price * 2}\`।
5. **অ্যাট্রিবিউট camelCase-এ লেখো** — \`onclick\` নয় \`onClick\`, \`tabindex\` নয় \`tabIndex\`।

\`\`\`tsx
function ProfileBadge() {
  const userName = 'তানিয়া'
  const points = 120

  return (
    <>
      <h2 className="title">হ্যালো, {userName}!</h2>
      <p>তোমার মোট পয়েন্ট: {points + 30}</p>
      <img src="/avatar.png" alt="প্রোফাইল ছবি" />
    </>
  )
}
\`\`\`

## \`{ }\`-এর ভেতরে এক্সপ্রেশন চলে, \`if\` নয়!

| JSX-এ কাজ করবে ✅ | কাজ করবে না ❌ |
| --- | --- |
| \`{isPro ? 'Pro' : 'Free'}\` | \`{if (isPro) ...}\` |
| \`{items.length}\` | \`{for (let i = 0; ...)}\` |
| \`{name.toUpperCase()}\` | \`{let x = 5}\` |

## TryIt: JSX এক্সপ্রেশনের মতো টেমপ্লেট সিমুলেশন

নিচের JS কোডটি চালিয়ে দেখো কীভাবে ডেটা ও টার্নারি এক্সপ্রেশন সরাসরি UI স্ট্রিংয়ে বসে যায়:

\`\`\`js
const userName = 'তানিয়া';
const points = 120;
const isPro = points >= 100;

const jsxOutput = \`
  <h2>হ্যালো, \${userName.toUpperCase()}!</h2>
  <p>ব্যাচ: \${isPro ? 'Pro Learner' : 'Starter'}</p>
  <p>বোনাসসহ পয়েন্ট: \${points + 30}</p>
\`;

console.log(jsxOutput.trim());
\`\`\`

[[warn]]
React-এ দুটি ট্যাগ পাশাপাশি রেখে রিটার্ন করলে সাথে সাথে এরর খাবে। অপ্রয়োজনীয় \`<div>\` না বাড়িয়ে খালি **Fragment** \`<> ... </>\` ব্যবহার করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**JSX** lets you write HTML-like markup right inside JavaScript and TypeScript files. Browsers do not run JSX directly — tools like Vite transform it into plain JavaScript calls behind the scenes.

Once you learn five small rules, reading and writing JSX feels completely natural.

## The 5 Rules of JSX

1. **Return a single root element** — wrap sibling tags inside \`<> ... </>\` (**Fragment**).
2. **Use \`className\` instead of \`class\`** because \`class\` is a reserved JS keyword.
3. **Close every tag**, including self-closing ones like \`<img />\`, \`<input />\`, and \`<br />\`.
4. **Embed JavaScript expressions with \`{ }\`**, such as \`{user.name}\` or \`{price * qty}\`.
5. **Write attributes in camelCase** — \`onClick\`, \`onChange\`, \`htmlFor\`, \`tabIndex\`.

\`\`\`tsx
function ProfileBadge() {
  const name = 'Elena'
  const points = 120

  return (
    <>
      <h2 className="title">Hey, {name}!</h2>
      <p>Total points: {points + 30}</p>
      <img src="/avatar.png" alt="User avatar" />
    </>
  )
}
\`\`\`

## Expressions Only Inside \`{ }\`

| Valid in JSX ✅ | Invalid in JSX ❌ |
| --- | --- |
| \`{isPro ? 'Pro' : 'Free'}\` | \`{if (isPro) { ... }}\` |
| \`{items.length}\` | \`{for (const x of list) { ... }}\` |
| \`{name.toUpperCase()}\` | \`{const x = 5}\` |

## Try the Expression Pattern Live

Run this quick simulation to see how expressions and ternaries drop straight into rendered output:

\`\`\`js
const name = 'Elena';
const points = 120;
const isPro = points >= 100;

const output = \`
  <h2>Hey, \${name.toUpperCase()}!</h2>
  <p>Tier: \${isPro ? 'Pro Learner' : 'Starter'}</p>
  <p>With bonus: \${points + 30}</p>
\`;

console.log(output.trim());
\`\`\`

[[warn]]
Returning two sibling tags without a wrapper fails to compile. Reach for a Fragment (\`<> ... </>\`) when you do not want an extra \`<div>\` cluttering your DOM.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JSX-এ HTML-এর `class` অ্যাট্রিবিউট কীভাবে লিখতে হয়?',
        questionEn: 'How do you write an HTML `class` attribute inside JSX?',
        explanationBn: '`class` হলো JavaScript-এর সংরক্ষিত শব্দ, তাই JSX-এ CSS ক্লাস দেওয়ার জন্য `className` লিখতে হয়।',
        explanationEn: 'Because `class` is a reserved keyword in JavaScript, JSX uses `className` for CSS classes.',
        options: [
          { textBn: '`className`', textEn: '`className`', isCorrect: true },
          { textBn: '`class`', textEn: '`class`', isCorrect: false },
          { textBn: '`cssClass`', textEn: '`cssClass`', isCorrect: false },
          { textBn: '`styleClass`', textEn: '`styleClass`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'অতিরিক্ত `<div>` তৈরি না করে একাধিক JSX এলিমেন্ট রিটার্ন করার সঠিক উপায় কী?',
        questionEn: 'How do you return multiple sibling elements in JSX without adding an extra `<div>` to the DOM?',
        explanationBn: 'Fragment (`<> ... </>`) একাধিক এলিমেন্টকে একসাথে র‍্যাপ করে, কিন্তু আসল DOM-এ কোনো অতিরিক্ত ট্যাগ যোগ করে না।',
        explanationEn: 'A Fragment (`<> ... </>`) groups sibling elements together without injecting extra wrapper nodes into the DOM.',
        options: [
          { textBn: 'Fragment (`<> ... </>`) ব্যবহার করা', textEn: 'Wrap them in a Fragment (`<> ... </>`)', isCorrect: true },
          { textBn: 'কমা দিয়ে আলাদা করে রিটার্ন করা', textEn: 'Separate them with commas after return', isCorrect: false },
          { textBn: '`{ }` দিয়ে মুড়ে দেওয়া', textEn: 'Wrap them directly inside `{ }`', isCorrect: false },
          { textBn: 'প্রতিটির আগে `export` লেখা', textEn: 'Prefix each element with `export`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'components',
    groupKey: 'react-basics',
    sortOrder: 5,
    titleBn: 'React কম্পোনেন্টস',
    titleEn: 'React Components',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটা পুরো ওয়েব পেজ এক ফাইলে না লিখে ছোট ছোট, পুনর্ব্যবহারযোগ্য টুকরোয় ভাগ করাই হলো **Component-based Architecture**। যেমন: \`Navbar\`, \`CourseCard\`, \`Footer\` — একেকটি আলাদা কম্পোনেন্ট।

একটা টিফিন বক্সের কথা ভাবো — ভেতরে ভাত, ডাল, সবজির জন্য আলাদা ছোট বাটি থাকে। একটা বাটি বদলালে বাকিগুলোর কিছু হয় না। React কম্পোনেন্টও ঠিক তাই।

## কম্পোনেন্ট বানানোর নিয়ম

- নাম অবশ্যই **Capital Letter (PascalCase)** দিয়ে শুরু হতে হবে: \`CourseCard\` ✅, \`courseCard\` ❌।
- না হলে React সেটাকে সাধারণ HTML ট্যাগ (\`<coursecard>\`) ভেবে ভুল করবে!
- প্রতিটি কম্পোনেন্ট আলাদা ফাইলে রেখে \`export\` করো।

\`\`\`tsx
function CourseCard() {
  return (
    <article className="card">
      <h3>React Fundamentals</h3>
      <p>সহজ বাংলায় হুকস ও প্রজেক্ট।</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <CourseCard />
      <CourseCard />
    </main>
  )
}
\`\`\`

## Named Export বনাম Default Export

| ধরন | লেখা | ইমপোর্ট |
| --- | --- | --- |
| Default Export | \`export default function Card() {}\` | \`import Card from './Card'\` |
| Named Export | \`export function Badge() {}\` | \`import { Badge } from './Badge'\` |

## TryIt: কম্পোনেন্ট জোড়া লাগানো (Composition)

দেখো কীভাবে ছোট ছোট ফাংশন একসাথে জুড়ে একটা পুরো পেজ লেআউট তৈরি হয়:

\`\`\`js
function Header() {
  return '<header><strong>DevSchool</strong></header>';
}

function CourseCard(title) {
  return \`<div style="border:1px solid #cbd5e1;padding:8px;margin:6px 0;border-radius:6px">\${title}</div>\`;
}

function App() {
  return [
    Header(),
    CourseCard('HTML5 ও CSS3'),
    CourseCard('JavaScript ও TypeScript'),
    CourseCard('আধুনিক React'),
  ].join('\\n');
}

console.log(App());
\`\`\`

[[warn]]
কখনোই **একটা কম্পোনেন্টের ভেতরে আরেকটা কম্পোনেন্ট ফাংশন ডিফাইন করবে না**। এতে প্রতিবার রেন্ডারে নতুন ফাংশন তৈরি হয় এবং ভেতরের state ও ফোকাস হারিয়ে যায়! সবসময় বাইরে ডিফাইন করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Instead of stuffing an entire page into one massive file, React lets you split your interface into small, focused pieces called **components** — like \`Navbar\`, \`CourseCard\`, and \`Footer\`.

Think of a bento box. Rice, salad, and curry each sit in their own compartment; changing one never spills into the others.

## The Golden Naming Rule

- Component names **must start with a capital letter (PascalCase)**: \`CourseCard\` ✅, \`courseCard\` ❌.
- Lowercase tags tell React to treat them as built-in HTML elements, not custom components.
- Put reusable components in their own files and export them cleanly.

\`\`\`tsx
function CourseCard() {
  return (
    <article className="card">
      <h3>React Fundamentals</h3>
      <p>Components, hooks, and real projects.</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <CourseCard />
      <CourseCard />
    </main>
  )
}
\`\`\`

## Default vs Named Exports

| Export Style | Definition | Import |
| --- | --- | --- |
| Default Export | \`export default function Card() {}\` | \`import Card from './Card'\` |
| Named Export | \`export function Badge() {}\` | \`import { Badge } from './Badge'\` |

## Try Composing Components Live

See how tiny functions snap together into a complete page structure:

\`\`\`js
function Header() {
  return '<header><strong>DevSchool</strong></header>';
}

function CourseCard(title) {
  return \`<div style="border:1px solid #cbd5e1;padding:8px;margin:6px 0;border-radius:6px">\${title}</div>\`;
}

function App() {
  return [
    Header(),
    CourseCard('HTML5 & CSS3'),
    CourseCard('JavaScript & TypeScript'),
    CourseCard('Modern React'),
  ].join('\\n');
}

console.log(App());
\`\`\`

[[warn]]
Never **define a component inside another component**. Every re-render creates a brand-new component type, wiping out its state and resetting input focus. Always declare components at module top level.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React কম্পোনেন্টের নাম কেন সবসময় বড় হাতের অক্ষর (PascalCase) দিয়ে শুরু করতে হয়?',
        questionEn: 'Why must React component names start with a capital letter (PascalCase)?',
        explanationBn: 'ছোট হাতের অক্ষরের ট্যাগকে React সাধারণ HTML ট্যাগ ধরে নেয়; বড় হাতের অক্ষর দেখলে বুঝতে পারে এটি কাস্টম কম্পোনেন্ট।',
        explanationEn: 'React treats lowercase tags as built-in HTML elements and capitalized tags as custom components.',
        options: [
          { textBn: 'যাতে React সাধারণ HTML ট্যাগ ও কাস্টম কম্পোনেন্ট আলাদা করতে পারে', textEn: 'So React can distinguish custom components from HTML tags', isCorrect: true },
          { textBn: 'CSS ফাইল না দিলে এরর আসে তাই', textEn: 'Because CSS requires uppercase selectors', isCorrect: false },
          { textBn: 'JavaScript সব ফাংশনের নাম বড় হাতের হতে বলে', textEn: 'JavaScript forbids lowercase function names', isCorrect: false },
          { textBn: 'শুধু সৌন্দর্যের জন্য, না লিখলেও একই কাজ করে', textEn: 'Purely cosmetic; lowercase works identically in JSX', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটা কম্পোনেন্টের ভেতরে আরেকটা কম্পোনেন্ট ফাংশন ডিফাইন করলে কী সমস্যা হয়?',
        questionEn: 'What bug happens if you define one component function inside another component?',
        explanationBn: 'প্যারেন্ট রেন্ডার হলেই ভেতরের কম্পোনেন্টটি নতুন করে তৈরি হয়, ফলে তার state এবং DOM ফোকাস বারবার নষ্ট হয়ে যায়।',
        explanationEn: 'Every parent render creates a brand-new component identity, unmounting the child and resetting its state and focus.',
        options: [
          { textBn: 'প্রতিবার রেন্ডারে নতুন কম্পোনেন্ট তৈরি হয়ে state ও ফোকাস হারায়', textEn: 'It gets recreated each render, losing state and focus', isCorrect: true },
          { textBn: 'অ্যাপটি নিজে থেকেই দ্বিগুণ দ্রুত হয়ে যায়', textEn: 'The app runs twice as fast automatically', isCorrect: false },
          { textBn: 'সব `className` মুছে যায়', textEn: 'All `className` attributes are removed', isCorrect: false },
          { textBn: 'কোনো সমস্যা হয় না', textEn: 'Nothing changes at all', isCorrect: false },
        ],
      },
    ],
  },
]
