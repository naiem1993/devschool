import type { CppPracticeDef } from './types'

export const CPP_PRACTICE_B3: Record<string, CppPracticeDef> = {
  'constructors-destructors': {
    shortTitleBn: 'Constructors ও Destructors',
    shortTitleEn: 'Constructors & Destructors',
    exercise: {
      promptBn: 'একটি `TimerScope` RAII গার্ড সিমুলেট করো যা তৈরি হলে শুরু এবং স্কোপ শেষে elapsed সময় দেখায়।',
      promptEn: 'Simulate an RAII `ScopeGuard` that prints a message on construction and automatically cleans up on destruction.',
      cppExample: `struct ScopeGuard {
    std::string name;
    explicit ScopeGuard(std::string n) : name{std::move(n)} { std::cout << "Enter " << name << '\\n'; }
    ~ScopeGuard() { std::cout << "Exit " << name << '\\n'; }
};`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="runGuard()">Run Scope</button>
  <pre id="sgOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="runGuard()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Run Nested Scope</button>
  <pre id="sgOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function runGuard() {
    document.getElementById('sgOut').textContent =
      'Enter Outer\\n  Enter Inner\\n  Exit Inner  (~ScopeGuard)\\nExit Outer    (~ScopeGuard)';
  }
  runGuard();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ক্লাসের ভেতর `const` ডেটা মেম্বার কোথায় ইনিশিয়ালাইজ করতে হয়?',
          questionEn: 'Where must a `const` member variable without a default initializer be initialized?',
          explanationBn: 'কনস্ট্রাক্টর বডিতে অ্যাসাইন করা যায় না — member initializer list (`:`)-এ ইনিশিয়ালাইজ করতে হয়।',
          explanationEn: 'A `const` member must be initialized in the constructor member initializer list.',
          options: [
            { textBn: 'Member initializer list-এ', textEn: 'In the member initializer list', isCorrect: true },
            { textBn: 'Constructor বডির শেষে', textEn: 'At the end of the constructor body', isCorrect: false },
            { textBn: 'Destructor-এ', textEn: 'Inside the destructor', isCorrect: false },
            { textBn: 'main() ফাংশনে', textEn: 'Inside main()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ডিফল্ট ও প্যারামিটারাইজড `Course` অবজেক্ট বিল্ডার বানাও যা initializer list আউটপুট দেখাবে।',
      briefEn: 'Build a `Course` constructor generator showing default, delegating, and full initializer-list calls.',
      tasksBn: [
        'কোর্সের নাম ও ক্রেডিট ইনপুট রাখো।',
        'ক্রেডিট খালি থাকলে delegating constructor (default 3) দেখাও।',
      ],
      tasksEn: [
        'Add title and optional credits inputs.',
        'Emit the delegating constructor call when credits are omitted.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="crT" value="C++20" oninput="mkCourse()" />
  <pre id="crOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:390px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="crT" value="C++20" placeholder="Title" oninput="mkCourse()" style="width:130px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="crC" type="number" placeholder="Credits (opt)" oninput="mkCourse()" style="width:110px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  </div>
  <pre id="crOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function mkCourse() {
    const t = document.getElementById('crT').value.trim();
    const c = document.getElementById('crC').value.trim();
    const out = document.getElementById('crOut');
    if (!t) out.textContent = 'Course c{}; // default -> "Untitled" (0 cr)';
    else if (!c) out.textContent = 'Course c{"' + t + '"}; // delegates -> (' + t + ', 3 cr)';
    else out.textContent = 'Course c{"' + t + '", ' + c + '}; // full init list';
  }
  mkCourse();
</script>`,
      hintBn: 'খালি ইনপুটের ভিত্তিতে default, delegating ও full constructor আলাদা দেখাও।',
      hintEn: 'Branch on whether title and credits are provided to display the matching constructor overload.',
    },
  },

  'encapsulation-const': {
    shortTitleBn: 'Encapsulation ও const',
    shortTitleEn: 'Encapsulation & const',
    exercise: {
      promptBn: 'একটি `UserAge` ক্লাস সিমুলেট করো যা শুধু `0..130` রেঞ্জের বয়স গ্রহণ করে।',
      promptEn: 'Simulate an encapsulated `UserProfile` class enforcing valid age invariants (`0..130`).',
      cppExample: `void setAge(int a) {
    if (a < 0 || a > 130) throw std::invalid_argument("Invalid age");
    age_ = a;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="agIn" type="number" value="25" />
  <button type="button" onclick="chkAg()">setAge()</button>
  <pre id="agOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="agIn" type="number" value="25" style="width:70px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="chkAg()" style="padding:4px 10px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">setAge()</button>
  </div>
  <pre id="agOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let curAge = 20;
  function chkAg() {
    const v = Number(document.getElementById('agIn').value);
    const out = document.getElementById('agOut');
    if (Number.isNaN(v) || v < 0 || v > 130) {
      out.textContent = 'Exception: Invalid age (' + v + ')\\nage() remains ' + curAge;
    } else {
      curAge = v;
      out.textContent = 'Updated! age() const -> ' + curAge;
    }
  }
  chkAg();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`const` মেম্বার ফাংশনের ভেতর কোন কিওয়ার্ডযুক্ত ডেটা মেম্বার পরিবর্তন করা যায়?',
          questionEn: 'Which keyword allows a specific data member to be modified inside a `const` member function?',
          explanationBn: '`mutable` কিওয়ার্ড ক্যাশ বা মিউটেক্সের মতো ফিল্ডকে `const` মেথডে আপডেট করার অনুমতি দেয়।',
          explanationEn: '`mutable` permits modifying internal helper state (e.g., caches, mutexes) inside `const` methods.',
          options: [
            { textBn: 'mutable', textEn: 'mutable', isCorrect: true },
            { textBn: 'volatile', textEn: 'volatile', isCorrect: false },
            { textBn: 'override', textEn: 'override', isCorrect: false },
            { textBn: 'explicit', textEn: 'explicit', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `inline static` অবজেক্ট কাউন্টার ডেমো বানাও যেখানে অবজেক্ট তৈরি/মুছলে মোট সংখ্যা সাথে সাথে আপডেট হবে।',
      briefEn: 'Create a shared `inline static` instance counter demo tracking live objects.',
      tasksBn: [
        'Create ও Destroy বাটন রাখো।',
        'প্রতিটি অবজেক্টের আইডি ও মোট `Widget::liveCount()` দেখাও।',
      ],
      tasksEn: [
        'Add Create and Destroy buttons.',
        'Display the shared `Widget::liveCount()` across all instances.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="wAdd()">New Widget</button>
  <pre id="wOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="wAdd()" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">+ Create</button>
    <button type="button" onclick="wDel()" style="padding:4px 9px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">- Destroy</button>
  </div>
  <pre id="wOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let wCount = 0;
  function wDraw() { document.getElementById('wOut').textContent = 'Widget::liveCount() = ' + wCount; }
  function wAdd() { ++wCount; wDraw(); }
  function wDel() { if (wCount > 0) --wCount; wDraw(); }
  wAdd(); wAdd();
</script>`,
      hintBn: 'শেয়ার্ড কাউন্টার ভ্যারিয়েবল কনস্ট্রাক্টরে বাড়িয়ে destructor-এ কমাও।',
      hintEn: 'Increment the shared counter on creation and decrement it on destruction (clamped at 0).',
    },
  },

  'inheritance-basics': {
    shortTitleBn: 'Inheritance Basics',
    shortTitleEn: 'Inheritance Basics',
    exercise: {
      promptBn: 'একটি `Vehicle -> Car / Bike` হায়ারার্কি ডেমো করো যেখানে কমন `speed()` মেথড বেস ক্লাস থেকে আসে।',
      promptEn: 'Demonstrate a `Vehicle -> Car / Bike` hierarchy inheriting shared methods.',
      cppExample: `class Vehicle {
protected: int maxSpeed_{100};
public: int maxSpeed() const { return maxSpeed_; }
};`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="vh('car')">Car</button>
  <pre id="vhOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="vh('car')" style="padding:4px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">Car</button>
    <button type="button" onclick="vh('bike')" style="padding:4px 9px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Bike</button>
  </div>
  <pre id="vhOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function vh(k) {
    document.getElementById('vhOut').textContent = k === 'car'
      ? 'class Car : public Vehicle\\nmaxSpeed() -> 220 km/h (4 doors)'
      : 'class Bike : public Vehicle\\nmaxSpeed() -> 140 km/h (2 wheels)';
  }
  vh('car');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কখন `public` inheritance-এর বদলে composition ("has-a") ব্যবহার করা উত্তম?',
          questionEn: 'When should composition ("has-a") be preferred over public inheritance?',
          explanationBn: 'যখন একটি ক্লাস অন্য আরেকটির ধরন নয় বরং তা ধারণ করে (যেমন `Car` has an `Engine`)।',
          explanationEn: 'Whenever one type uses or owns another rather than fulfilling an "is-a" contract.',
          options: [
            { textBn: 'যখন সম্পর্কটি "is-a" না হয়ে "has-a" হয়', textEn: 'When the relationship is "has-a" instead of "is-a"', isCorrect: true },
            { textBn: 'যখন কোনো ক্লাসে string থাকে', textEn: 'Whenever a class has a string', isCorrect: false },
            { textBn: 'কখনোই না', textEn: 'Never', isCorrect: false },
            { textBn: 'শুধু main() ফাইলে', textEn: 'Only inside main()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'বেস ক্লাসের `public`, `protected`, ও `private` মেম্বার Derived ক্লাস থেকে অ্যাক্সেসযোগ্য কিনা তা দেখানোর একটি কুইক ম্যাট্রিক্স বানাও।',
      briefEn: 'Build an interactive access-specifier checker comparing Derived vs Outside visibility.',
      tasksBn: [
        'তিনটি specifiers-এর বাটন দাও।',
        'প্রতিটির জন্য ক্লাসের ভেতরে, Derived এবং Outside অ্যাক্সেস স্ট্যাটাস দেখাও।',
      ],
      tasksEn: [
        'Add buttons for `public`, `protected`, and `private`.',
        'Print visibility inside the class, derived class, and external callers.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="acc('pub')">public</button>
  <pre id="accOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="acc('pub')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">public</button>
    <button type="button" onclick="acc('pro')" style="padding:4px 8px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">protected</button>
    <button type="button" onclick="acc('prv')" style="padding:4px 8px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">private</button>
  </div>
  <pre id="accOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const AMAP = {
    pub: 'public    -> Base: YES | Derived: YES | Outside: YES',
    pro: 'protected -> Base: YES | Derived: YES | Outside: NO',
    prv: 'private   -> Base: YES | Derived: NO  | Outside: NO'
  };
  function acc(k) { document.getElementById('accOut').textContent = AMAP[k]; }
  acc('pub');
</script>`,
      hintBn: 'লুকআপ অবজেক্টে প্রতিটি access level-এর তিনটি স্ট্যাটাস রাখো।',
      hintEn: 'Map each specifier key to its Base / Derived / Outside visibility summary.',
    },
  },

  'polymorphism-virtual': {
    shortTitleBn: 'Polymorphism ও virtual',
    shortTitleEn: 'Polymorphism & virtual',
    exercise: {
      promptBn: 'একটি পেমেন্ট প্রসেসর (`CreditCard`, `Bkash`, `Nagad`) পলিমরফিক ডিসপ্যাচ ডেমো করো।',
      promptEn: 'Simulate a polymorphic `PaymentMethod` interface dispatching `pay()` across concrete providers.',
      cppExample: `struct Payment { virtual void pay(int bdt) const = 0; virtual ~Payment() = default; };`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="payNow('bKash')">Pay via bKash</button>
  <pre id="payOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="payNow('Card')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">Card</button>
    <button type="button" onclick="payNow('bKash')" style="padding:4px 8px;background:#be123c;color:#fff;border:none;border-radius:4px;cursor:pointer;">bKash</button>
    <button type="button" onclick="payNow('Nagad')" style="padding:4px 8px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">Nagad</button>
  </div>
  <pre id="payOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function payNow(m) {
    document.getElementById('payOut').textContent = 'Payment* p -> ' + m + '::pay(500)\\nPaid 500 BDT successfully!';
  }
  payNow('bKash');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Derived ক্লাসের মেথডে `override` লেখার প্রধান সুবিধা কী?',
          questionEn: 'What is the main benefit of adding `override` to a derived virtual method?',
          explanationBn: 'সিগনেচার বা `const`-এ কোনো ভুল হলে কম্পাইল টাইমেই এরর ধরিয়ে দেয়।',
          explanationEn: 'The compiler verifies at compile time that the signature matches a base virtual function.',
          options: [
            { textBn: 'ভুল সিগনেচার হলে কম্পাইল এরর দেয়', textEn: 'Catches signature mismatches at compile time', isCorrect: true },
            { textBn: 'কোড দ্বিগুণ দ্রুত করে', textEn: 'Doubles runtime speed', isCorrect: false },
            { textBn: 'virtual destructor বাদ দেওয়া যায়', textEn: 'Removes the need for a virtual destructor', isCorrect: false },
            { textBn: 'private মেথড অ্যাক্সেস করা যায়', textEn: 'Grants access to private base fields', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `Shape` লিস্টে বৃত্ত ও আয়তক্ষেত্র যোগ করে সবগুলোর মোট ক্ষেত্রফল হিসাব করো।',
      briefEn: 'Build a polymorphic shape collection summing `area()` across circles and rectangles.',
      tasksBn: [
        'Add Circle ও Add Rect বাটন রাখো।',
        'প্রতিবার যোগ হলে `totalArea` আপডেট করো।',
      ],
      tasksEn: [
        'Provide buttons to push a Circle or Rectangle into the list.',
        'Recompute and print the total area via polymorphic iteration.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="shAdd('c')">+ Circle(2)</button>
  <pre id="shOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="shAdd('c')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">+ Circle(2)</button>
    <button type="button" onclick="shAdd('r')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">+ Rect(3,4)</button>
    <button type="button" onclick="shClr()" style="padding:4px 8px;background:#475569;color:#fff;border:none;border-radius:4px;cursor:pointer;">Clear</button>
  </div>
  <pre id="shOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let shList = [];
  function shDraw() {
    const sum = shList.reduce((a, b) => a + b.a, 0);
    document.getElementById('shOut').textContent =
      'count     = ' + shList.length + ' (' + shList.map(x => x.t).join(', ') + ')\\ntotalArea = ' + sum.toFixed(2);
  }
  function shAdd(k) {
    shList.push(k === 'c' ? { t: 'C', a: Math.PI * 4 } : { t: 'R', a: 12 });
    shDraw();
  }
  function shClr() { shList = []; shDraw(); }
  shAdd('c'); shAdd('r');
</script>`,
      hintBn: 'প্রতিটি শেপের `{type, area}` অবজেক্ট অ্যারেতে রেখে `reduce()` দিয়ে যোগফল বের করো।',
      hintEn: 'Store shape entries with precomputed areas and sum them with `reduce()`.',
    },
  },

  'operator-overloading': {
    shortTitleBn: 'Operator Overloading',
    shortTitleEn: 'Operator Overloading',
    exercise: {
      promptBn: 'একটি `Money(bdt)` ক্লাসে `+` এবং `==` ওভারলোড করার আচরণ সিমুলেট করো।',
      promptEn: 'Simulate overloaded `+` and `==` operators on a `Money` value type.',
      cppExample: `struct Money {
    int bdt{0};
    auto operator<=>(const Money&) const = default;
    Money operator+(const Money& o) const { return {bdt + o.bdt}; }
};`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="m1" type="number" value="250" oninput="mnCalc()" />
  <input id="m2" type="number" value="250" oninput="mnCalc()" />
  <pre id="mnOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="m1" type="number" value="250" oninput="mnCalc()" style="width:80px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="m2" type="number" value="250" oninput="mnCalc()" style="width:80px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  </div>
  <pre id="mnOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function mnCalc() {
    const a = Number(document.getElementById('m1').value) || 0;
    const b = Number(document.getElementById('m2').value) || 0;
    const cmp = a < b ? 'less' : a > b ? 'greater' : 'equal';
    document.getElementById('mnOut').textContent =
      'm1 + m2   = ' + (a + b) + ' BDT\\nm1 <=> m2 = ' + cmp;
  }
  mnCalc();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন অপারেটরটি C++-এ ওভারলোড করা যায় না?',
          questionEn: 'Which operator cannot be overloaded in C++?',
          explanationBn: 'স্কোপ রেজোলিউশন (`::`), ডট (`.`), ternary (`?:`) ও `sizeof` ওভারলোড করা যায় না।',
          explanationEn: 'Operators `::`, `.`, `.*`, `?:`, and `sizeof` cannot be overloaded.',
          options: [
            { textBn: '::', textEn: '::', isCorrect: true },
            { textBn: '+', textEn: '+', isCorrect: false },
            { textBn: '==', textEn: '==', isCorrect: false },
            { textBn: '<<', textEn: '<<', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `Fraction` তুলনা টুল বানাও যা ক্রস-মাল্টিপ্লাই করে দুটি ভগ্নাংশের `==`, `<`, `>` এবং যোগফল দেখাবে।',
      briefEn: 'Build a `Fraction` operator explorer computing sum and `<=>` comparison for two fractions.',
      tasksBn: [
        'দুটি ভগ্নাংশের লব/হর ইনপুট রাখো।',
        'হর ০ হলে নিরাপদ এরর দেখাও, অন্যথায় যোগফল ও তুলনা দেখাও।',
      ],
      tasksEn: [
        'Accept numerator/denominator inputs for two fractions.',
        'Guard against zero denominators and print sum + `<=>` ordering.',
      ],
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="frRun()">Compare</button>
  <pre id="frOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;margin-bottom:8px;font-size:12px;">
    <input id="fn1" type="number" value="1" oninput="frRun()" style="width:42px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />/
    <input id="fd1" type="number" value="2" oninput="frRun()" style="width:42px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <span style="margin:0 4px;">vs</span>
    <input id="fn2" type="number" value="2" oninput="frRun()" style="width:42px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />/
    <input id="fd2" type="number" value="3" oninput="frRun()" style="width:42px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  </div>
  <pre id="frOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function frRun() {
    const n1 = Number(document.getElementById('fn1').value) || 0;
    const d1 = Number(document.getElementById('fd1').value) || 0;
    const n2 = Number(document.getElementById('fn2').value) || 0;
    const d2 = Number(document.getElementById('fd2').value) || 0;
    const out = document.getElementById('frOut');
    if (d1 === 0 || d2 === 0) { out.textContent = 'Error: denominator cannot be 0'; return; }
    const l = n1 * d2, r = n2 * d1;
    const ord = l < r ? '<' : l > r ? '>' : '==';
    out.textContent = n1 + '/' + d1 + ' ' + ord + ' ' + n2 + '/' + d2 + '\\nsum = ' + (l + r) + '/' + (d1 * d2);
  }
  frRun();
</script>`,
      hintBn: 'ক্রস-মাল্টিপ্লাই (`n1*d2` বনাম `n2*d1`) ব্যবহার করে ফ্লোটিং-পয়েন্ট ত্রুটি ছাড়াই তুলনা করো।',
      hintEn: 'Compare via cross-multiplication (`n1 * d2` vs `n2 * d1`) to avoid floating-point drift.',
    },
  },
}
