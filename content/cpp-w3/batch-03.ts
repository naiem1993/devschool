import type { CppChapterDef } from './types'

export const CPP_BATCH_03: CppChapterDef[] = [
  {
    slug: 'constructors-destructors',
    groupKey: 'cpp-oop',
    sortOrder: 11,
    titleBn: 'C++ Constructors, Initializer Lists ও Destructors',
    titleEn: 'C++ Constructors, Initializer Lists & Destructors',
    shortTitleBn: 'Constructors ও Destructors',
    shortTitleEn: 'Constructors & Destructors',
    contentBn: `**Constructor** অবজেক্ট তৈরি হওয়ার মুহূর্তেই তার মেম্বারগুলোকে নিরাপদ প্রাথমিক মানে সেট করে, আর **Destructor (\`~ClassName()\`)** অবজেক্ট স্কোপ থেকে বের হলে রিসোর্স পরিষ্কার করে। এটাই C++-এর বিখ্যাত **RAII** (Resource Acquisition Is Initialization) প্যাটার্নের ভিত্তি।

## ১. Member Initializer List (সেরা অভ্যাস)

কনস্ট্রাক্টর বডির ভেতরে অ্যাসাইন না করে কোলন (\`:\`) দিয়ে **member initializer list** ব্যবহার করো — এতে \`const\` মেম্বার ও রেফারেন্সও ইনিশিয়ালাইজ করা যায় এবং অপ্রয়োজনীয় ডিফল্ট-কনস্ট্রাকশন বাঁচে:

\`\`\`cpp
#include <iostream>
#include <string>

class Course {
    std::string title_;
    int credits_;
public:
    // Default constructor
    Course() : title_{"Untitled"}, credits_{0} {}

    // Parameterized constructor with initializer list
    Course(std::string title, int credits)
        : title_{std::move(title)}, credits_{credits} {}

    // Delegating constructor (C++11+)
    explicit Course(std::string title) : Course(std::move(title), 3) {}

    ~Course() {
        std::cout << "Destroyed: " << title_ << '\\n';
    }

    void show() const {
        std::cout << title_ << " (" << credits_ << " cr)\\n";
    }
};
\`\`\`

[[tip]]
এক প্যারামিটারের কনস্ট্রাক্টরে সবসময় **\`explicit\`** দাও — এতে \`Course c = "DSA";\`-এর মতো অনিচ্ছাকৃত ইমপ্লিসিট কনভার্সন আটকে যাবে।
[[/tip]]

## ২. Destruction Order (LIFO)

একই স্কোপে তৈরি স্ট্যাক অবজেক্টগুলো **উল্টো ক্রমে (Last-In, First-Out)** ধ্বংস হয় — যেটি সবার পরে তৈরি হয়, সেটি সবার আগে \`~Destructor()\` চালায়।

\`\`\`cpp
int main() {
    Course c1{"C++20", 4};
    Course c2{"Algorithms"}; // delegates to (title, 3)
    c1.show();
    c2.show();
    // Exiting main(): ~Course() runs for c2 FIRST, then c1!
    return 0;
}
\`\`\`

## ৩. ইন্টারঅ্যাক্টিভ লাইফসাইকেল ট্রেসার (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="lcPush()" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Construct Object</button>
    <button type="button" onclick="lcExit()" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">Exit Scope (LIFO)</button>
  </div>
  <pre id="lcOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;max-height:150px;overflow:auto;"></pre>
</div>
<script>
  const lcStack = [];
  const lcLog = [];
  let lcId = 1;
  function lcRender() {
    document.getElementById('lcOut').textContent =
      'Live stack: [' + lcStack.join(', ') + ']\\n' + lcLog.slice(-5).join('\\n');
  }
  function lcPush() {
    const nm = 'Obj' + (lcId++);
    lcStack.push(nm);
    lcLog.push('Course()  -> constructed ' + nm);
    lcRender();
  }
  function lcExit() {
    if (lcStack.length === 0) { lcLog.push('Scope empty'); return lcRender(); }
    while (lcStack.length > 0) {
      const nm = lcStack.pop();
      lcLog.push('~Course() -> destroyed ' + nm);
    }
    lcRender();
  }
  lcPush(); lcPush();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `A **constructor** initializes an object the instant it is created, while a **destructor (\`~ClassName()\`)** automatically cleans up when it leaves scope — the cornerstone of C++ **RAII** (Resource Acquisition Is Initialization).

## 1. Member Initializer Lists

Prefer a **member initializer list** (\`:\`) over assigning inside the constructor body. It initializes \`const\` and reference members directly and avoids redundant default-construction:

\`\`\`cpp
#include <iostream>
#include <string>

class Course {
    std::string title_;
    int credits_;
public:
    Course() : title_{"Untitled"}, credits_{0} {}

    Course(std::string title, int credits)
        : title_{std::move(title)}, credits_{credits} {}

    // Delegating constructor
    explicit Course(std::string title) : Course(std::move(title), 3) {}

    ~Course() {
        std::cout << "Destroyed: " << title_ << '\\n';
    }

    void show() const {
        std::cout << title_ << " (" << credits_ << " cr)\\n";
    }
};
\`\`\`

[[tip]]
Mark single-argument constructors **\`explicit\`** to prevent accidental implicit conversions at call sites.
[[/tip]]

## 2. Destruction Order (LIFO)

Stack-allocated objects in the same scope are destroyed in **reverse order of construction (Last-In, First-Out)**:

\`\`\`cpp
int main() {
    Course c1{"C++20", 4};
    Course c2{"Algorithms"}; // delegates to (title, 3)
    c1.show();
    c2.show();
    // Exiting main(): c2 is destroyed FIRST, then c1
    return 0;
}
\`\`\`

## 3. Interactive Lifecycle Tracer (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="lcPush()" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Construct Object</button>
    <button type="button" onclick="lcExit()" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">Exit Scope (LIFO)</button>
  </div>
  <pre id="lcOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;max-height:150px;overflow:auto;"></pre>
</div>
<script>
  const lcStack = [];
  const lcLog = [];
  let lcId = 1;
  function lcRender() {
    document.getElementById('lcOut').textContent =
      'Live stack: [' + lcStack.join(', ') + ']\\n' + lcLog.slice(-5).join('\\n');
  }
  function lcPush() {
    const nm = 'Obj' + (lcId++);
    lcStack.push(nm);
    lcLog.push('Course()  -> constructed ' + nm);
    lcRender();
  }
  function lcExit() {
    if (lcStack.length === 0) { lcLog.push('Scope empty'); return lcRender(); }
    while (lcStack.length > 0) {
      const nm = lcStack.pop();
      lcLog.push('~Course() -> destroyed ' + nm);
    }
    lcRender();
  }
  lcPush(); lcPush();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একই স্কোপে `a` ও তারপর `b` তৈরি হলে কোনটির destructor আগে চলে?',
        questionEn: 'If stack object `a` is constructed before `b` in the same scope, which destructor runs first?',
        explanationBn: 'স্ট্যাক অবজেক্ট LIFO (Last-In, First-Out) ক্রমে ধ্বংস হয়, তাই `b`-এর destructor আগে চলে।',
        explanationEn: 'Destructors run in reverse order of construction (LIFO), so `~b()` runs before `~a()`.',
        options: [
          { textBn: 'b (আগে ~b(), তারপর ~a())', textEn: 'b (~b() runs before ~a())', isCorrect: true },
          { textBn: 'a (আগে ~a(), তারপর ~b())', textEn: 'a (~a() runs before ~b())', isCorrect: false },
          { textBn: 'একই সাথে প্যারালালে', textEn: 'Both concurrently', isCorrect: false },
          { textBn: 'যেকোনো র‍্যান্ডম ক্রমে', textEn: 'In arbitrary order', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'এক আর্গুমেন্টের কনস্ট্রাক্টরে `explicit` ব্যবহারের প্রধান উদ্দেশ্য কী?',
        questionEn: 'Why should single-argument constructors normally be marked `explicit`?',
        explanationBn: 'এটি অনিচ্ছাকৃত ইমপ্লিসিট টাইপ কনভার্সন রোধ করে কোডকে নিরাপদ রাখে।',
        explanationEn: 'It prevents unintended implicit conversions when passing values or initializing objects.',
        options: [
          { textBn: 'অনিচ্ছাকৃত ইমপ্লিসিট কনভার্সন আটকানো', textEn: 'Prevent unintended implicit conversions', isCorrect: true },
          { textBn: 'কনস্ট্রাক্টরকে inline করা', textEn: 'Force inlining', isCorrect: false },
          { textBn: 'অবজেক্টকে heap-এ রাখা', textEn: 'Allocate on the heap', isCorrect: false },
          { textBn: 'destructor নিষ্ক্রিয় করা', textEn: 'Disable the destructor', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'encapsulation-const',
    groupKey: 'cpp-oop',
    sortOrder: 12,
    titleBn: 'C++ Encapsulation, Access Specifiers ও const Methods',
    titleEn: 'C++ Encapsulation, Access Specifiers & const Methods',
    shortTitleBn: 'Encapsulation ও const',
    shortTitleEn: 'Encapsulation & const',
    contentBn: `**Encapsulation** মানে অবজেক্টের অভ্যন্তরীণ ডেটাকে \`private\` রেখে শুধু যাচাইকৃত \`public\` মেথডের মাধ্যমে পরিবর্তন করতে দেওয়া — এতে ক্লাসের নিয়ম (invariant) কখনো ভাঙতে পারে না।

## ১. Access Specifiers (\`public\`, \`private\`, \`protected\`)

| Specifier | ক্লাসের ভেতরে | Derived ক্লাসে | বাইরে থেকে |
| --- | --- | --- | --- |
| \`private\` | হ্যাঁ | না | না |
| \`protected\` | হ্যাঁ | হ্যাঁ | না |
| \`public\` | হ্যাঁ | হ্যাঁ | হ্যাঁ |

## ২. ভ্যালিডেটেড সেটার ও \`const\` গেটার

\`\`\`cpp
#include <iostream>
#include <stdexcept>

class Thermostat {
    double celsius_{22.0};
public:
    double celsius() const { return celsius_; }
    double fahrenheit() const { return celsius_ * 9.0 / 5.0 + 32.0; }

    void setCelsius(double value) {
        if (value < -50.0 || value > 100.0) {
            throw std::out_of_range("Temperature out of safe range");
        }
        celsius_ = value;
    }
};
\`\`\`

## ৩. \`static\` মেম্বার ও \`this\` পয়েন্টার

- **\`this\`**: বর্তমান অবজেক্টের অ্যাড্রেস ধরে রাখে (\`this->celsius_\`)।
- **\`static\` মেম্বার**: সব অবজেক্টের মধ্যে শেয়ার্ড হয় (C++17-এ \`inline static int count{0};\` লিখে ক্লাসের ভেতরেই ইনিশিয়ালাইজ করা যায়!)।

[[note]]
ক্যাশ বা মিউটেক্সের মতো লজিক্যালি-নন-স্টেট ডেটা \`const\` মেথডের ভেতরে আপডেট করতে শুধু দরকার হলে **\`mutable\`** ব্যবহার করা হয়।
[[/note]]

## ৪. ইন্টারঅ্যাক্টিভ থার্মোস্ট্যাট ইনভ্যারিয়েন্ট গার্ড (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <input id="thVal" type="number" value="24" style="width:80px;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="setTemp()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">setCelsius()</button>
  </div>
  <pre id="thOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let tempC = 22.0;
  function showTemp(note) {
    const f = tempC * 9 / 5 + 32;
    document.getElementById('thOut').textContent =
      'celsius() const    = ' + tempC.toFixed(1) + ' C\\n' +
      'fahrenheit() const = ' + f.toFixed(1) + ' F\\n' +
      'guard              = ' + note;
  }
  function setTemp() {
    const v = Number(document.getElementById('thVal').value);
    if (Number.isNaN(v) || v < -50 || v > 100) {
      return showTemp('REJECTED (valid range: -50..100 C)');
    }
    tempC = v;
    showTemp('Updated safely');
  }
  showTemp('Initialized');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `**Encapsulation** keeps internal state \`private\` and exposes controlled \`public\` methods so class invariants can never be corrupted from outside.

## 1. Access Specifiers

| Specifier | Inside class | Derived classes | Outside |
| --- | --- | --- | --- |
| \`private\` | Yes | No | No |
| \`protected\` | Yes | Yes | No |
| \`public\` | Yes | Yes | Yes |

## 2. Validated Setter & \`const\` Getters

\`\`\`cpp
#include <stdexcept>

class Thermostat {
    double celsius_{22.0};
public:
    double celsius() const { return celsius_; }
    double fahrenheit() const { return celsius_ * 9.0 / 5.0 + 32.0; }

    void setCelsius(double value) {
        if (value < -50.0 || value > 100.0) {
            throw std::out_of_range("Temperature out of safe range");
        }
        celsius_ = value;
    }
};
\`\`\`

## 3. \`static\` Members & \`this\` Pointer

- **\`this\`**: points to the current object instance.
- **\`inline static\` (C++17+)**: lets you declare and initialize class-wide shared state cleanly inside the class body.

[[note]]
Use **\`mutable\`** sparingly for logically-const internal fields such as caches or \`std::mutex\` locks updated inside \`const\` methods.
[[/note]]

## 4. Interactive Invariant Guard (TryIt)

\`\`\`html
<div style="max-width:400px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
    <input id="thVal" type="number" value="24" style="width:80px;padding:4px 6px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="setTemp()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">setCelsius()</button>
  </div>
  <pre id="thOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  let tempC = 22.0;
  function showTemp(note) {
    const f = tempC * 9 / 5 + 32;
    document.getElementById('thOut').textContent =
      'celsius() const    = ' + tempC.toFixed(1) + ' C\\n' +
      'fahrenheit() const = ' + f.toFixed(1) + ' F\\n' +
      'guard              = ' + note;
  }
  function setTemp() {
    const v = Number(document.getElementById('thVal').value);
    if (Number.isNaN(v) || v < -50 || v > 100) {
      return showTemp('REJECTED (valid range: -50..100 C)');
    }
    tempC = v;
    showTemp('Updated safely');
  }
  showTemp('Initialized');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন access specifier ক্লাসের বাইরে লুকানো রাখে কিন্তু চাইল্ড (derived) ক্লাস থেকে অ্যাক্সেস করতে দেয়?',
        questionEn: 'Which access specifier hides members from outside code while allowing derived classes to access them?',
        explanationBn: '`protected` মেম্বারগুলো শুধু নিজের ক্লাস ও derived ক্লাস থেকে অ্যাক্সেস করা যায়।',
        explanationEn: '`protected` restricts access to the class itself and its derived subclasses.',
        options: [
          { textBn: 'protected', textEn: 'protected', isCorrect: true },
          { textBn: 'private', textEn: 'private', isCorrect: false },
          { textBn: 'public', textEn: 'public', isCorrect: false },
          { textBn: 'static', textEn: 'static', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C++17-এ ক্লাসের ভেতরেই একটি শেয়ার্ড `static` কাউন্টার ইনিশিয়ালাইজ করার সবচেয়ে পরিষ্কার উপায় কোনটি?',
        questionEn: 'What is the cleanest C++17 way to define and initialize a shared `static` counter inside a class?',
        explanationBn: '`inline static int count{0};` দিলে আলাদা `.cpp` ডেফিনেশন ছাড়াই কাজ হয়।',
        explanationEn: '`inline static` allows in-class definition and initialization without a separate out-of-line definition.',
        options: [
          { textBn: 'inline static int count{0};', textEn: 'inline static int count{0};', isCorrect: true },
          { textBn: 'mutable int count{0};', textEn: 'mutable int count{0};', isCorrect: false },
          { textBn: 'virtual int count{0};', textEn: 'virtual int count{0};', isCorrect: false },
          { textBn: 'extern int count{0};', textEn: 'extern int count{0};', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'inheritance-basics',
    groupKey: 'cpp-oop',
    sortOrder: 13,
    titleBn: 'C++ Inheritance ও protected Access',
    titleEn: 'C++ Inheritance & protected Access',
    shortTitleBn: 'Inheritance Basics',
    shortTitleEn: 'Inheritance Basics',
    contentBn: `**Inheritance** এর মাধ্যমে একটি চাইল্ড (derived) ক্লাস প্যারেন্ট (base) ক্লাসের প্রপার্টি ও আচরণ পুনরায় ব্যবহার করতে পারে — যেমন \`Dog\` হলো এক ধরনের \`Animal\` ("is-a" সম্পর্ক)।

## ১. Public Inheritance ও Base Constructor কল

\`\`\`cpp
#include <iostream>
#include <string>

class Animal {
protected:
    std::string name_;
public:
    explicit Animal(std::string name) : name_{std::move(name)} {}
    void eat() const { std::cout << name_ << " is eating.\\n"; }
};

class Dog : public Animal {
    std::string breed_;
public:
    Dog(std::string name, std::string breed)
        : Animal(std::move(name)), breed_{std::move(breed)} {}

    void bark() const {
        std::cout << name_ << " (" << breed_ << ") says Woof!\\n";
    }
};

int main() {
    Dog d{"Bruno", "Labrador"};
    d.eat();   // inherited from Animal
    d.bark();  // defined in Dog
    return 0;
}
\`\`\`

## ২. Construction বনাম Destruction ক্রম

- **তৈরির সময়**: আগে **Base (\`Animal\`)** কনস্ট্রাক্টর, তারপর **Derived (\`Dog\`)** কনস্ট্রাক্টর।
- **ধ্বংসের সময়**: উল্টো ক্রমে — আগে **Derived (\`~Dog\`)**, তারপর **Base (\`~Animal\`)**।

[[tip]]
সবসময় **composition ("has-a")** আগে ভাবো। শুধু সত্যিকারের **"is-a"** সম্পর্ক থাকলেই \`public\` inheritance ব্যবহার করো — এতে কোড সহজ ও টেস্টেবল থাকে।
[[/tip]]

## ৩. \`final\` কিওয়ার্ড

কোনো ক্লাস থেকে আর ইনহেরিট করা আটকাতে চাইলে \`class Guarded final {};\` লিখো।

## ৪. ইন্টারঅ্যাক্টিভ ইনহেরিট্যান্স অর্ডার ট্রেসার (TryIt)

\`\`\`html
<div style="max-width:410px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="inhRun('create')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Create Dog</button>
    <button type="button" onclick="inhRun('destroy')" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">Destroy Dog</button>
  </div>
  <pre id="inhOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function inhRun(mode) {
    document.getElementById('inhOut').textContent = mode === 'create'
      ? '1. Animal::Animal("Bruno")\\n2. Dog::Dog("Bruno", "Labrador")'
      : '1. Dog::~Dog()\\n2. Animal::~Animal()';
  }
  inhRun('create');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `**Inheritance** lets a derived class reuse and extend a base class when modeling a genuine **"is-a"** relationship (e.g., a \`Dog\` *is an* \`Animal\`).

## 1. Public Inheritance & Base Constructor Chaining

\`\`\`cpp
#include <iostream>
#include <string>

class Animal {
protected:
    std::string name_;
public:
    explicit Animal(std::string name) : name_{std::move(name)} {}
    void eat() const { std::cout << name_ << " is eating.\\n"; }
};

class Dog : public Animal {
    std::string breed_;
public:
    Dog(std::string name, std::string breed)
        : Animal(std::move(name)), breed_{std::move(breed)} {}

    void bark() const {
        std::cout << name_ << " (" << breed_ << ") says Woof!\\n";
    }
};

int main() {
    Dog d{"Bruno", "Labrador"};
    d.eat();   // inherited from Animal
    d.bark();  // defined in Dog
    return 0;
}
\`\`\`

## 2. Construction vs Destruction Order

- **Construction**: **Base (\`Animal\`)** first, then **Derived (\`Dog\`)**.
- **Destruction**: **Derived (\`~Dog\`)** first, then **Base (\`~Animal\`)**.

[[tip]]
Prefer **composition ("has-a")** over deep inheritance hierarchies — only inherit publicly when a true **"is-a"** contract exists.
[[/tip]]

## 3. Preventing Subclassing with \`final\`

Mark a class \`final\` (\`class Sealed final {};\`) to prohibit further inheritance.

## 4. Interactive Inheritance Order Tracer (TryIt)

\`\`\`html
<div style="max-width:410px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="inhRun('create')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Create Dog</button>
    <button type="button" onclick="inhRun('destroy')" style="padding:5px 9px;background:#be123c;color:#fff;border:none;border-radius:5px;cursor:pointer;">Destroy Dog</button>
  </div>
  <pre id="inhOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function inhRun(mode) {
    document.getElementById('inhOut').textContent = mode === 'create'
      ? '1. Animal::Animal("Bruno")\\n2. Dog::Dog("Bruno", "Labrador")'
      : '1. Dog::~Dog()\\n2. Animal::~Animal()';
  }
  inhRun('create');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `Dog` অবজেক্ট (যেটি `Animal` থেকে ইনহেরিট করে) তৈরি হলে কোন কনস্ট্রাক্টর আগে চলে?',
        questionEn: 'When creating a `Dog` object derived from `Animal`, which constructor runs first?',
        explanationBn: 'সর্বদা বেস ক্লাসের (`Animal`) কনস্ট্রাক্টর আগে চলে, তারপর derived ক্লাসের (`Dog`)।',
        explanationEn: 'Base class constructors always execute before derived class constructors.',
        options: [
          { textBn: 'Animal (base class)', textEn: 'Animal (base class)', isCorrect: true },
          { textBn: 'Dog (derived class)', textEn: 'Dog (derived class)', isCorrect: false },
          { textBn: 'শুধু Dog চলে', textEn: 'Only Dog runs', isCorrect: false },
          { textBn: 'কোনো ক্রম নির্দিষ্ট নয়', textEn: 'No guaranteed order', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোনো ক্লাস থেকে আর ইনহেরিট করা নিষিদ্ধ করতে কোন কিওয়ার্ড ব্যবহার করা হয়?',
        questionEn: 'Which keyword prevents another class from inheriting from a given class?',
        explanationBn: 'ক্লাস নামের পরে `final` লিখলে তা থেকে আর সাবক্লাস বানানো যায় না।',
        explanationEn: 'Adding `final` after the class name forbids further derivation.',
        options: [
          { textBn: 'final', textEn: 'final', isCorrect: true },
          { textBn: 'sealed', textEn: 'sealed', isCorrect: false },
          { textBn: 'const', textEn: 'const', isCorrect: false },
          { textBn: 'static', textEn: 'static', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'polymorphism-virtual',
    groupKey: 'cpp-oop',
    sortOrder: 14,
    titleBn: 'C++ Polymorphism, virtual, override ও Abstract Classes',
    titleEn: 'C++ Polymorphism, virtual, override & Abstract Classes',
    shortTitleBn: 'Polymorphism ও virtual',
    shortTitleEn: 'Polymorphism & virtual',
    contentBn: `**Runtime Polymorphism**-এর মাধ্যমে একটি বেস ক্লাসের রেফারেন্স বা পয়েন্টার (\`const Shape&\` বা \`std::unique_ptr<Shape>\`) দিয়ে বিভিন্ন চাইল্ড অবজেক্টের নিজস্ব ইমপ্লিমেন্টেশন রানটাইমে কল করা যায়!

## ১. Abstract Base Class, \`virtual\` ও \`override\`

\`\`\`cpp
#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual double area() const = 0; // pure virtual function
    virtual ~Shape() = default;      // ALWAYS virtual in polymorphic bases!
};

class Circle : public Shape {
    double r_;
public:
    explicit Circle(double r) : r_{r} {}
    double area() const override { return 3.14159 * r_ * r_; }
};

class Rectangle : public Shape {
    double w_, h_;
public:
    Rectangle(double w, double h) : w_{w}, h_{h} {}
    double area() const override { return w_ * h_; }
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(3.0));
    shapes.push_back(std::make_unique<Rectangle>(4.0, 5.0));

    for (const auto& s : shapes) {
        std::cout << "Area = " << s->area() << '\\n';
    }
    return 0;
}
\`\`\`

[[important]]
যেকোনো বেস ক্লাসে \`virtual\` ফাংশন থাকলে তার **destructor-ও অবশ্যই \`virtual ~Base() = default;\`** হতে হবে — না হলে বেস পয়েন্টার দিয়ে ডিলিট করলে চাইল্ডের destructor চলবে না এবং মেমোরি লিক (UB) হবে!
[[/important]]

## ২. \`override\` কেন জরুরি?

মেথড সিগনেচারে সামান্য বানান বা \`const\` ভুল হলে **\`override\`** দিলে কম্পাইলার সাথে সাথে এরর ধরিয়ে দেয় — নীরবে নতুন ফাংশন তৈরি হতে দেয় না।

## ৩. ইন্টারঅ্যাক্টিভ পলিমরফিক ডিসপ্যাচ ডেমো (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="polyDraw('circle')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Shape* -> Circle(3)</button>
    <button type="button" onclick="polyDraw('rect')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Shape* -> Rect(4,5)</button>
    <button type="button" onclick="polyDraw('all')" style="padding:5px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">Loop Vector</button>
  </div>
  <pre id="polyOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function polyDraw(k) {
    const out = document.getElementById('polyOut');
    if (k === 'circle') out.textContent = 'vtable -> Circle::area()\\nArea = 28.27';
    else if (k === 'rect') out.textContent = 'vtable -> Rectangle::area()\\nArea = 20.00';
    else out.textContent = 'shapes[0]->area() = 28.27 (Circle)\\nshapes[1]->area() = 20.00 (Rectangle)\\nTotal = 48.27';
  }
  polyDraw('all');
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `**Runtime polymorphism** lets a base reference or pointer (\`const Shape&\` or \`std::unique_ptr<Shape>\`) dispatch to the concrete derived class's implementation dynamically at runtime.

## 1. Abstract Base Class, \`virtual\`, and \`override\`

\`\`\`cpp
#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual double area() const = 0; // pure virtual
    virtual ~Shape() = default;      // ALWAYS virtual in polymorphic bases!
};

class Circle : public Shape {
    double r_;
public:
    explicit Circle(double r) : r_{r} {}
    double area() const override { return 3.14159 * r_ * r_; }
};

class Rectangle : public Shape {
    double w_, h_;
public:
    Rectangle(double w, double h) : w_{w}, h_{h} {}
    double area() const override { return w_ * h_; }
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(3.0));
    shapes.push_back(std::make_unique<Rectangle>(4.0, 5.0));

    for (const auto& s : shapes) {
        std::cout << "Area = " << s->area() << '\\n';
    }
    return 0;
}
\`\`\`

[[important]]
Any polymorphic base class with \`virtual\` methods **must** declare a **\`virtual\` destructor** (\`virtual ~Shape() = default;\`) so deleting through a base pointer safely destroys the derived object.
[[/important]]

## 2. Why \`override\` Matters

Adding \`override\` asks the compiler to verify you actually matched the base signature (including \`const\`), catching silent bugs at compile time.

## 3. Interactive Polymorphic Dispatch Demo (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="polyDraw('circle')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Shape* -> Circle(3)</button>
    <button type="button" onclick="polyDraw('rect')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">Shape* -> Rect(4,5)</button>
    <button type="button" onclick="polyDraw('all')" style="padding:5px 9px;background:#6d28d9;color:#fff;border:none;border-radius:5px;cursor:pointer;">Loop Vector</button>
  </div>
  <pre id="polyOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function polyDraw(k) {
    const out = document.getElementById('polyOut');
    if (k === 'circle') out.textContent = 'vtable -> Circle::area()\\nArea = 28.27';
    else if (k === 'rect') out.textContent = 'vtable -> Rectangle::area()\\nArea = 20.00';
    else out.textContent = 'shapes[0]->area() = 28.27 (Circle)\\nshapes[1]->area() = 20.00 (Rectangle)\\nTotal = 48.27';
  }
  polyDraw('all');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো বেস ক্লাসে `virtual` মেথড থাকলে তার destructor কেমন হওয়া বাধ্যতামূলক?',
        questionEn: 'What kind of destructor must a polymorphic base class with `virtual` functions declare?',
        explanationBn: 'বেস পয়েন্টার দিয়ে চাইল্ড অবজেক্ট নিরাপদে ডিলিট করতে `virtual ~Base() = default;` প্রয়োজন।',
        explanationEn: 'A `virtual` destructor ensures the derived destructor runs when deleting through a base pointer.',
        options: [
          { textBn: 'virtual destructor', textEn: 'virtual destructor', isCorrect: true },
          { textBn: 'private destructor', textEn: 'private destructor', isCorrect: false },
          { textBn: 'static destructor', textEn: 'static destructor', isCorrect: false },
          { textBn: 'destructor লাগে না', textEn: 'No destructor needed', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`virtual double area() const = 0;` থাকা ক্লাসকে সরাসরি ইনস্ট্যানশিয়েট করা যাবে কি?',
        questionEn: 'Can a class containing a pure virtual function (`= 0`) be instantiated directly?',
        explanationBn: 'না — এটি একটি abstract class; এর সাবক্লাসে ফাংশনটি override করে অবজেক্ট বানাতে হয়।',
        explanationEn: 'No — a pure virtual function makes the class abstract until overridden in a derived class.',
        options: [
          { textBn: 'না, এটি একটি abstract class', textEn: 'No, it is an abstract class', isCorrect: true },
          { textBn: 'হ্যাঁ, কোনো সমস্যা নেই', textEn: 'Yes, directly', isCorrect: false },
          { textBn: 'শুধু const হিসেবে', textEn: 'Only as const', isCorrect: false },
          { textBn: 'শুধু heap-এ', textEn: 'Only on the heap', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'operator-overloading',
    groupKey: 'cpp-oop',
    sortOrder: 15,
    titleBn: 'C++ Operator Overloading ও Friend Functions',
    titleEn: 'C++ Operator Overloading & Friend Functions',
    shortTitleBn: 'Operator Overloading',
    shortTitleEn: 'Operator Overloading',
    contentBn: `C++-এ তুমি নিজের ক্লাসের জন্য \`+\`, \`==\`, \`<<\` কিংবা C++20-এর **\`<=>\` (spaceship operator)** ওভারলোড করতে পারো — ফলে \`v1 + v2\` বা \`std::cout << v\` স্বাভাবিক ম্যাথের মতো পড়া যায়!

## ১. ভেক্টর ক্লাসে \`+\`, \`==\` ও \`<<\` ওভারলোডিং

\`\`\`cpp
#include <iostream>
#include <compare>

struct Vec2 {
    double x{0.0};
    double y{0.0};

    // C++20 spaceship operator generates ==, !=, <, <=, >, >=!
    auto operator<=>(const Vec2&) const = default;

    Vec2 operator+(const Vec2& other) const {
        return {x + other.x, y + other.y};
    }

    friend std::ostream& operator<<(std::ostream& os, const Vec2& v) {
        return os << '(' << v.x << ", " << v.y << ')';
    }
};

int main() {
    Vec2 a{2.0, 3.0}, b{4.0, 1.0};
    Vec2 c = a + b;
    std::cout << a << " + " << b << " = " << c << '\\n';
    std::cout << std::boolalpha << (a == b) << '\\n'; // false
    return 0;
}
\`\`\`

[[tip]]
**\`friend std::ostream& operator<<\`** লিখলে \`std::cout << myObj\` কাজ করে — কারণ বামদিকের অপারেন্ড হলো \`std::ostream\`, আমাদের ক্লাস নয়!
[[/tip]]

## ২. C++20 Spaceship Operator (\`<=>\`)

\`auto operator<=>(const Vec2&) const = default;\` এক লাইন লিখলেই কম্পাইলার স্বয়ংক্রিয়ভাবে সব তুলনামূলক অপারেটর (\`==\`, \`!=\`, \`<\`, \`<=\`, \`>\`, \`>=\`) তৈরি করে দেয়!

[[warn]]
যে অপারেটরটির অর্থ সবার কাছে স্পষ্ট নয় (যেমন \`BankAccount\`-এ \`*\`), তা কখনোই ওভারলোড করবে না। সরলতা ও পঠনযোগ্যতা সবার আগে।
[[/warn]]

## ৩. ইন্টারঅ্যাক্টিভ \`Vec2\` অপারেটর ক্যালকুলেটর (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;font-size:12px;">
    A(<input id="ax" type="number" value="2" oninput="vecCalc()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />,
      <input id="ay" type="number" value="3" oninput="vecCalc()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />)
    B(<input id="bx" type="number" value="4" oninput="vecCalc()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />,
      <input id="by" type="number" value="1" oninput="vecCalc()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />)
  </div>
  <pre id="vecOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function vecCalc() {
    const ax = Number(document.getElementById('ax').value) || 0;
    const ay = Number(document.getElementById('ay').value) || 0;
    const bx = Number(document.getElementById('bx').value) || 0;
    const by = Number(document.getElementById('by').value) || 0;
    const eq = (ax === bx && ay === by);
    document.getElementById('vecOut').textContent =
      'std::cout << (A + B) -> (' + (ax + bx) + ', ' + (ay + by) + ')\\n' +
      'A == B               -> ' + eq;
  }
  vecCalc();
</script>
\`\`\`

## কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `C++ lets user-defined types overload operators like \`+\`, \`==\`, \`<<\`, and the C++20 **spaceship operator (\`<=>\`)**, making custom math and value types feel built-in.

## 1. Overloading \`+\`, \`==\`, and \`<<\` on \`Vec2\`

\`\`\`cpp
#include <iostream>
#include <compare>

struct Vec2 {
    double x{0.0};
    double y{0.0};

    // C++20 spaceship operator generates ==, !=, <, <=, >, >=
    auto operator<=>(const Vec2&) const = default;

    Vec2 operator+(const Vec2& other) const {
        return {x + other.x, y + other.y};
    }

    friend std::ostream& operator<<(std::ostream& os, const Vec2& v) {
        return os << '(' << v.x << ", " << v.y << ')';
    }
};

int main() {
    Vec2 a{2.0, 3.0}, b{4.0, 1.0};
    Vec2 c = a + b;
    std::cout << a << " + " << b << " = " << c << '\\n';
    std::cout << std::boolalpha << (a == b) << '\\n'; // false
    return 0;
}
\`\`\`

[[tip]]
Stream insertion (\`operator<<\`) is normally declared as a **\`friend\`** free function because the left-hand operand is \`std::ostream\`, not your class.
[[/tip]]

## 2. C++20 Spaceship Operator (\`<=>\`)

Defaulting \`operator<=>\` synthesizes all six relational/equality comparisons from member order with zero boilerplate.

[[warn]]
Only overload operators whose mathematical or domain meaning is immediately obvious — never surprise readers with clever operator hacks.
[[/warn]]

## 3. Interactive \`Vec2\` Operator Calculator (TryIt)

\`\`\`html
<div style="max-width:420px;padding:14px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;font-size:12px;">
    A(<input id="ax" type="number" value="2" oninput="vecCalc()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />,
      <input id="ay" type="number" value="3" oninput="vecCalc()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />)
    B(<input id="bx" type="number" value="4" oninput="vecCalc()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />,
      <input id="by" type="number" value="1" oninput="vecCalc()" style="width:45px;padding:3px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />)
  </div>
  <pre id="vecOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;line-height:1.5;"></pre>
</div>
<script>
  function vecCalc() {
    const ax = Number(document.getElementById('ax').value) || 0;
    const ay = Number(document.getElementById('ay').value) || 0;
    const bx = Number(document.getElementById('bx').value) || 0;
    const by = Number(document.getElementById('by').value) || 0;
    const eq = (ax === bx && ay === by);
    document.getElementById('vecOut').textContent =
      'std::cout << (A + B) -> (' + (ax + bx) + ', ' + (ay + by) + ')\\n' +
      'A == B               -> ' + eq;
  }
  vecCalc();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ক্লাসের জন্য `operator<<` সাধারণত `friend` ফাংশন হিসেবে কেন লেখা হয়?',
        questionEn: 'Why is `operator<<` usually implemented as a `friend` non-member function?',
        explanationBn: '`std::cout << obj`-এ বামদিকের অপারেন্ড হলো `std::ostream`, আমাদের নিজের ক্লাস নয়।',
        explanationEn: 'The left-hand operand is `std::ostream`, which we cannot add member functions to.',
        options: [
          { textBn: 'বামদিকের অপারেন্ড std::ostream হওয়ায়', textEn: 'Because the left operand is std::ostream', isCorrect: true },
          { textBn: 'friend ছাড়া cout ইমপোর্ট হয় না', textEn: 'cout requires friend headers', isCorrect: false },
          { textBn: 'মেম্বার ফাংশন স্ট্রিং প্রিন্ট করতে পারে না', textEn: 'Member functions cannot print strings', isCorrect: false },
          { textBn: 'এটি মেমোরি কমায়', textEn: 'It halves stack size', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'C++20-এর কোন অপারেটরটি এক লাইনে সব তুলনা (`==`, `!=`, `<`, `<=`, `>`, `>=`) তৈরি করে দেয়?',
        questionEn: 'Which C++20 operator can synthesize all equality and relational comparisons when defaulted?',
        explanationBn: 'Three-way comparison বা spaceship operator `<=>`।',
        explanationEn: 'The defaulted three-way comparison (spaceship) operator `<=>`.',
        options: [
          { textBn: '<=>', textEn: '<=>', isCorrect: true },
          { textBn: '===', textEn: '===', isCorrect: false },
          { textBn: '<>', textEn: '<>', isCorrect: false },
          { textBn: '::', textEn: '::', isCorrect: false },
        ],
      },
    ],
  },
]
