import type { PyChapterDef } from './types'

export const PYTHON_BATCH_06: PyChapterDef[] = [
  {
    slug: 'classes-objects',
    groupKey: 'py-intermediate',
    sortOrder: 26,
    titleBn: 'OOP: ক্লাস, `__init__` এবং `self`',
    titleEn: 'OOP: Classes, `__init__` & `self`',
    shortTitleBn: 'Classes ও __init__',
    shortTitleEn: 'Classes & __init__',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সম্পর্কিত ডেটা ও সেই ডেটার ওপর কাজ করা ফাংশনগুলোকে একসাথে গুছিয়ে রাখতে Python-এ **Object-Oriented Programming (OOP)** ব্যবহার করা হয়। একটি **\`class\`** হলো নকশা (blueprint), আর তা থেকে তৈরি প্রতিটি আসল জিনিস হলো **Object (Instance)**।

## \`class\`, \`__init__\` কনস্ট্রাক্টর ও \`self\`

নতুন অবজেক্ট তৈরি হলে Python স্বয়ংক্রিয়ভাবে **\`__init__\`** মেথড চালায়। প্রথম প্যারামিটার **\`self\`** সব সময় সেই নির্দিষ্ট অবজেক্টকেই নির্দেশ করে।

\`\`\`python
class Course:
    platform = "DevSchool"      # Class attribute (সব অবজেক্টের জন্য একই)

    def __init__(self, title: str, lessons: int):
        self.title = title      # Instance attribute (প্রতিটি অবজেক্টের নিজস্ব)
        self.lessons = lessons

    def summary(self) -> str:
        return f"{self.title} ({self.lessons} lessons) — {self.platform}"

py = Course("Python 3", 40)
print(py.summary())
\`\`\`

## Class Attribute বনাম Instance Attribute

\`platform\` ক্লাসের ভেতরে তৈরি হওয়ায় প্রতিটি ইনস্ট্যান্স এটি শেয়ার করে। কিন্তু **\`self.title\`** প্রতিটি আলাদা অবজেক্টের জন্য স্বতন্ত্র।

[[warn]]
ক্লাস বডিতে সরাসরি mutable ডিফল্ট (যেমন \`enrolled = []\`) লিখলে সব অবজেক্ট **একই লিস্ট** শেয়ার করবে! ব্যক্তিগত লিস্ট বা ডিক্ট সব সময় \`__init__\`-এর ভেতর \`self.enrolled = []\` হিসেবে তৈরি করো।
[[/warn]]

## নিজে চেষ্টা করো: Class Instance ও \`self\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showObj('a')">Course("Python 3", 40)</button>
<button class="alt" onclick="showObj('b')">Course("SQL", 30)</button>
<pre id="out"></pre>

<script>
  function showObj(which) {
    if (which === 'a') document.getElementById('out').textContent = 'self.title = "Python 3" | self.lessons = 40\\nsummary() → "Python 3 (40 lessons) — DevSchool"';
    else document.getElementById('out').textContent = 'self.title = "SQL" | self.lessons = 30\\nsummary() → "SQL (30 lessons) — DevSchool"';
  }
  showObj('a');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Object-Oriented Programming (OOP) bundles related state and behavior into reusable blueprints called **classes**. Each concrete value instantiated from a class is an **object (instance)**.

## Defining \`class\`, \`__init__\` & \`self\`

Whenever you instantiate a class, Python automatically runs **\`__init__\`** to initialize attributes on the new instance, passed explicitly as the first parameter **\`self\`**:

\`\`\`python
class Course:
    platform = "DevSchool"      # Class attribute shared across instances

    def __init__(self, title: str, lessons: int):
        self.title = title      # Instance attribute unique per object
        self.lessons = lessons

    def summary(self) -> str:
        return f"{self.title} ({self.lessons} lessons) — {self.platform}"

py = Course("Python 3", 40)
print(py.summary())
\`\`\`

## Class Attributes vs Instance Attributes

Attributes attached directly to \`self\` inside \`__init__\` belong exclusively to that object, while attributes declared at the class body level are shared across all instances.

[[warn]]
Never place mutable collections like \`students = []\` directly in the class body—every instance will silently share the same list! Always initialize mutable per-instance containers inside \`__init__\` (\`self.students = []\`).
[[/warn]]

## Try It: Class Instances & \`self\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showObj('a')">Course("Python 3", 40)</button>
<button class="alt" onclick="showObj('b')">Course("SQL", 30)</button>
<pre id="out"></pre>

<script>
  function showObj(which) {
    if (which === 'a') document.getElementById('out').textContent = 'self.title = "Python 3" | self.lessons = 40\\nsummary() → "Python 3 (40 lessons) — DevSchool"';
    else document.getElementById('out').textContent = 'self.title = "SQL" | self.lessons = 30\\nsummary() → "SQL (30 lessons) — DevSchool"';
  }
  showObj('a');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ইনস্ট্যান্স মেথডের প্রথম প্যারামিটার হিসেবে কনভেনশন অনুযায়ী কোন নামটি লেখা হয়—যা বর্তমান অবজেক্টকে নির্দেশ করে?',
        questionEn: 'By Python convention, what is the name of the first parameter of an instance method pointing to the current object?',
        explanationBn: 'Python-এ প্রতিটি ইনস্ট্যান্স মেথড বর্তমান অবজেক্ট রেফারেন্স হিসেবে `self` গ্রহণ করে।',
        explanationEn: 'Python passes the object instance automatically as `self` (the first parameter of instance methods).',
        options: [
          { textBn: '`self`', textEn: '`self`', isCorrect: true },
          { textBn: '`this`', textEn: '`this`', isCorrect: false },
          { textBn: '`super`', textEn: '`super`', isCorrect: false },
          { textBn: '`me`', textEn: '`me`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একটি ক্লাস থেকে নতুন অবজেক্ট তৈরি হওয়ার সাথে সাথেই স্বয়ংক্রিয়ভাবে কোন মেথডটি রান হয়?',
        questionEn: 'Which special method runs automatically to initialize attributes right after an object is created?',
        explanationBn: '`__init__` হলো Python-এর ইনস্ট্যান্স ইনিশিয়ালাইজার মেথড যা অবজেক্ট তৈরি হলেই স্বয়ংক্রিয়ভাবে চলে।',
        explanationEn: '`__init__` is Python\'s initializer method invoked whenever you construct a new class instance.',
        options: [
          { textBn: '`__init__`', textEn: '`__init__`', isCorrect: true },
          { textBn: '`__start__`', textEn: '`__start__`', isCorrect: false },
          { textBn: '`constructor`', textEn: '`constructor`', isCorrect: false },
          { textBn: '`__main__`', textEn: '`__main__`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'inheritance-dunder',
    groupKey: 'py-intermediate',
    sortOrder: 27,
    titleBn: 'ইনহেরিটেন্স, `super()` ও ডান্ডার মেথড',
    titleEn: 'Inheritance, `super()` & Dunder Methods',
    shortTitleBn: 'Inheritance ও Dunder',
    shortTitleEn: 'Inheritance & Dunder',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি সাধারণ প্যারেন্ট ক্লাসের বৈশিষ্ট্য ও মেথড অন্য একটি চাইল্ড ক্লাসে পুনরায় ব্যবহার করতে **Inheritance** ব্যবহার করা হয়। পাশাপাশি \`__str__\` বা \`__repr__\`-এর মতো **Dunder (Double Underscore) Methods** দিয়ে অবজেক্টকে Python-এর বিল্ট-ইন ফাংশনের সাথে খাপ খাওয়ানো যায়।

## চাইল্ড ক্লাস ও \`super()\` কল

\`\`\`python
class User:
    def __init__(self, name: str):
        self.name = name

    def role_label(self) -> str:
        return "Member"

class Instructor(User):
    def __init__(self, name: str, track: str):
        super().__init__(name)      # প্যারেন্ট User-এর __init__ চালায়
        self.track = track

    def role_label(self) -> str:    # Method overriding
        return f"Instructor ({self.track})"
\`\`\`

## \`__str__\`, \`__repr__\` ও \`__len__\` ডান্ডার মেথড

\`\`\`python
class Cart:
    def __init__(self, items: list[str]):
        self.items = items

    def __str__(self) -> str:
        return f"Cart with {len(self.items)} item(s)"

    def __len__(self) -> int:
        return len(self.items)

c = Cart(["Book", "Pen"])
print(c)       # "Cart with 2 item(s)" (__str__ কল হয়)
print(len(c))  # 2 (__len__ কল হয়)
\`\`\`

[[tip]]
ব্যবহারকারীর জন্য সুন্দর টেক্সট দেখাতে **\`__str__\`**, আর ডিবাগিংয়ে ডেভেলপারদের জন্য নির্ভুল অবজেক্ট রিপ্রেজেন্টেশন দেখাতে **\`__repr__\`** ব্যবহার করা হয়। \`print(obj)\` প্রথমে \`__str__\` খোঁজে, না পেলে \`__repr__\` চালায়।
[[/tip]]

## নিজে চেষ্টা করো: Inheritance ও Dunder প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showInh('super')">Instructor.role_label()</button>
<button class="alt" onclick="showInh('str')">print(cart) &amp; len(cart)</button>
<pre id="out"></pre>

<script>
  function showInh(k) {
    if (k === 'super') document.getElementById('out').textContent = 'super().__init__("Tariq") → self.name = "Tariq"\\nrole_label() → "Instructor (Python)"';
    else document.getElementById('out').textContent = '__str__ → "Cart with 2 item(s)"\\n__len__ → 2';
  }
  showInh('super');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**Inheritance** lets a specialized child class extend and override a parent class without duplicating logic, while **dunder** (double-underscore) methods integrate your objects with built-ins like \`print()\`, \`len()\`, and \`==\`.

## Subclassing & \`super()\`

\`\`\`python
class User:
    def __init__(self, name: str):
        self.name = name

    def role_label(self) -> str:
        return "Member"

class Instructor(User):
    def __init__(self, name: str, track: str):
        super().__init__(name)      # Delegate shared setup to User.__init__
        self.track = track

    def role_label(self) -> str:    # Override parent method
        return f"Instructor ({self.track})"
\`\`\`

## Integrating with Python Built-ins via Dunder Methods

\`\`\`python
class Cart:
    def __init__(self, items: list[str]):
        self.items = items

    def __str__(self) -> str:
        return f"Cart with {len(self.items)} item(s)"

    def __len__(self) -> int:
        return len(self.items)

c = Cart(["Book", "Pen"])
print(c)       # Calls __str__ -> "Cart with 2 item(s)"
print(len(c))  # Calls __len__ -> 2
\`\`\`

[[tip]]
Implement **\`__repr__\`** for unambiguous developer debugging output and **\`__str__\`** for user-friendly \`print()\` formatting. If \`__str__\` is omitted, \`print()\` falls back to \`__repr__\`.
[[/tip]]

## Try It: Inheritance & Dunder Behavior

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showInh('super')">Instructor.role_label()</button>
<button class="alt" onclick="showInh('str')">print(cart) &amp; len(cart)</button>
<pre id="out"></pre>

<script>
  function showInh(k) {
    if (k === 'super') document.getElementById('out').textContent = 'super().__init__("Tariq") → self.name = "Tariq"\\nrole_label() → "Instructor (Python)"';
    else document.getElementById('out').textContent = '__str__ → "Cart with 2 item(s)"\\n__len__ → 2';
  }
  showInh('super');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'চাইল্ড ক্লাসের ভেতর থেকে প্যারেন্ট ক্লাসের `__init__` বা অন্য মেথড কল করতে কোন বিল্ট-ইন ফাংশনটি ব্যবহার করা হয়?',
        questionEn: 'Which built-in function delegates a method call from a child class up to its parent class?',
        explanationBn: '`super().__init__(...)` ব্যবহার করে চাইল্ড ক্লাস প্যারেন্ট ক্লাসের মেথড বা কনস্ট্রাক্টর কল করে।',
        explanationEn: 'Calling `super().__init__(...)` invokes the parent class implementation cleanly.',
        options: [
          { textBn: '`super()`', textEn: '`super()`', isCorrect: true },
          { textBn: '`parent()`', textEn: '`parent()`', isCorrect: false },
          { textBn: '`base()`', textEn: '`base()`', isCorrect: false },
          { textBn: '`self.up()`', textEn: '`self.up()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কাস্টম ক্লাসে `len(my_obj)` কাজ করাতে চাইলে ক্লাসের ভেতর কোন ডান্ডার মেথডটি ডিফাইন করতে হয়?',
        questionEn: 'Which dunder method must a custom class implement so that `len(my_obj)` works?',
        explanationBn: '`__len__(self)` ইমপ্লিমেন্ট করলে বিল্ট-ইন `len(my_obj)` সেই ফলাফল ফেরত দেয়।',
        explanationEn: 'Implementing `__len__(self)` allows Python\'s built-in `len()` to inspect your object.',
        options: [
          { textBn: '`__len__`', textEn: '`__len__`', isCorrect: true },
          { textBn: '`__size__`', textEn: '`__size__`', isCorrect: false },
          { textBn: '`__count__`', textEn: '`__count__`', isCorrect: false },
          { textBn: '`__length__`', textEn: '`__length__`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'dataclasses-enums',
    groupKey: 'py-intermediate',
    sortOrder: 28,
    titleBn: '`@dataclass` এবং `Enum`',
    titleEn: '`@dataclass` & `Enum`',
    shortTitleBn: '@dataclass ও Enum',
    shortTitleEn: '@dataclass & Enum',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শুধু ডেটা ধরে রাখার জন্য প্রতিটি ক্লাসে বারবার \`__init__\`, \`__repr__\` আর \`__eq__\` লেখা বিরক্তিকর বয়লারপ্লেট। আধুনিক Python-এ এই কাজটি মাত্র এক ডেকোরেটরে করে দেয় **\`@dataclass\`**, আর নির্দিষ্ট কিছু স্থির মান (constants) নিরাপদ রাখতে ব্যবহার হয় **\`Enum\`**।

## \`@dataclass\` (এবং \`frozen=True\`)

\`\`\`python
from dataclasses import dataclass, field

@dataclass(frozen=True)     # frozen=True দিলে অবজেক্ট immutable হয়
class Product:
    name: str
    price: float
    tags: list[str] = field(default_factory=list)

p1 = Product("Keyboard", 1800.0)
p2 = Product("Keyboard", 1800.0)
print(p1 == p2)             # True (__eq__ স্বয়ংক্রিয়ভাবে তৈরি হয়!)
print(p1)                   # Product(name='Keyboard', price=1800.0, tags=[])
\`\`\`

## \`Enum\` দিয়ে নিরাপদ স্টেট ম্যানেজমেন্ট

স্ট্রিং টাইপো (যেমন \`"paidd"\` বনাম \`"paid"\`) আটকাতে **\`Enum\`** ব্যবহার করো:

\`\`\`python
from enum import Enum

class OrderStatus(Enum):
    PENDING = "pending"
    PAID = "paid"
    SHIPPED = "shipped"

status = OrderStatus.PAID
print(status.value)         # "paid"
\`\`\`

[[important]]
\`@dataclass\`-এ ডিফল্ট \`list\` বা \`dict\` ফিল্ড দিতে হলে অবশ্যই **\`field(default_factory=list)\`** ব্যবহার করতে হবে—সরাসরি \`tags: list[str] = []\` লিখলে Python \`ValueError\` দেয়!
[[/important]]

## নিজে চেষ্টা করো: \`@dataclass\` ও \`Enum\` প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showDc('eq')">p1 == p2 (@dataclass)</button>
<button class="alt" onclick="showDc('enum')">OrderStatus.PAID</button>
<pre id="out"></pre>

<script>
  function showDc(k) {
    if (k === 'eq') document.getElementById('out').textContent = 'Auto-generated __init__, __repr__, __eq__:\\np1 == p2 → True';
    else document.getElementById('out').textContent = 'OrderStatus.PAID.name  → "PAID"\\nOrderStatus.PAID.value → "paid"';
  }
  showDc('eq');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Writing \`__init__\`, \`__repr__\`, and \`__eq__\` by hand for every data-holding class creates unnecessary boilerplate. Python's **\`@dataclass\`** generates them automatically, while **\`Enum\`** replaces fragile magic strings with type-safe choices.

## Concise Data Models with \`@dataclass\`

\`\`\`python
from dataclasses import dataclass, field

@dataclass(frozen=True)     # frozen=True prevents mutation after creation
class Product:
    name: str
    price: float
    tags: list[str] = field(default_factory=list)

p1 = Product("Keyboard", 1800.0)
p2 = Product("Keyboard", 1800.0)
print(p1 == p2)             # True (auto-generated __eq__!)
print(p1)                   # Product(name='Keyboard', price=1800.0, tags=[])
\`\`\`

## Eliminating String Typos with \`Enum\`

\`\`\`python
from enum import Enum

class OrderStatus(Enum):
    PENDING = "pending"
    PAID = "paid"
    SHIPPED = "shipped"

status = OrderStatus.PAID
print(status.value)         # "paid"
\`\`\`

[[important]]
In a \`@dataclass\`, mutable defaults like lists or dicts must use **\`field(default_factory=list)\`**. Writing \`tags: list[str] = []\` raises a \`ValueError\` at class definition time.
[[/important]]

## Try It: \`@dataclass\` & \`Enum\` Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="showDc('eq')">p1 == p2 (@dataclass)</button>
<button class="alt" onclick="showDc('enum')">OrderStatus.PAID</button>
<pre id="out"></pre>

<script>
  function showDc(k) {
    if (k === 'eq') document.getElementById('out').textContent = 'Auto-generated __init__, __repr__, __eq__:\\np1 == p2 → True';
    else document.getElementById('out').textContent = 'OrderStatus.PAID.name  → "PAID"\\nOrderStatus.PAID.value → "paid"';
  }
  showDc('eq');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`@dataclass(frozen=True)` লিখলে তৈরি হওয়া অবজেক্টটির আচরণে কী পরিবর্তন আসে?',
        questionEn: 'What does `@dataclass(frozen=True)` enforce on instances of that class?',
        explanationBn: '`frozen=True` ক্লাসের ফিল্ডগুলোকে অপরিবর্তনযোগ্য (immutable) করে তোলে—মান বদলাতে গেলে `FrozenInstanceError` আসে।',
        explanationEn: 'Setting `frozen=True` makes instances immutable; modifying any field afterward raises `FrozenInstanceError`.',
        options: [
          { textBn: 'অবজেক্টটি immutable হয়ে যায় (পরবর্তীতে ফিল্ড বদলানো যায় না)', textEn: 'Makes instances immutable (field reassignment raises an error)', isCorrect: true },
          { textBn: 'অবজেক্টটিকে শুধু JSON-এ সেভ করা যায়', textEn: 'Restricts the class to JSON export only', isCorrect: false },
          { textBn: '`__init__` তৈরি হওয়া বন্ধ হয়ে যায়', textEn: 'Disables `__init__` generation', isCorrect: false },
          { textBn: 'ইনহেরিটেন্স নিষিদ্ধ হয়ে যায়', textEn: 'Forbids subclassing completely', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`@dataclass`-এ কোনো ফিল্ডের ডিফল্ট মান একটি নতুন খালি লিস্ট রাখতে চাইলে সঠিক সিনট্যাক্স কোনটি?',
        questionEn: 'In a `@dataclass`, what is the valid way to give a field a fresh empty list by default?',
        explanationBn: 'প্রতিটি ইনস্ট্যান্সের জন্য আলাদা লিস্ট তৈরি করতে `field(default_factory=list)` ব্যবহার করা হয়।',
        explanationEn: 'Use `field(default_factory=list)` so each instance receives its own independent list.',
        options: [
          { textBn: '`items: list[str] = field(default_factory=list)`', textEn: '`items: list[str] = field(default_factory=list)`', isCorrect: true },
          { textBn: '`items: list[str] = []`', textEn: '`items: list[str] = []`', isCorrect: false },
          { textBn: '`items: list[str] = new list()`', textEn: '`items: list[str] = new list()`', isCorrect: false },
          { textBn: '`items: list[str] = Enum.EMPTY`', textEn: '`items: list[str] = Enum.EMPTY`', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'iterators-generators',
    groupKey: 'py-intermediate',
    sortOrder: 29,
    titleBn: 'ইটারেটর, জেনারেটর (`yield`) ও Lazy Memory',
    titleEn: 'Iterators, Generators (`yield`) & Lazy Memory',
    shortTitleBn: 'Generators ও yield',
    shortTitleEn: 'Generators & yield',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার কাছে ১০ লক্ষ লাইনের একটি লগ ফাইল আছে। পুরো ফাইল একসাথে লিস্টে লোড করলে র‍্যাম ভরে যাবে। এখানেই আসে Python-এর **Generator (\`yield\`)**—যা পুরো ডেটা মেমোরিতে না রেখে প্রয়োজনের মুহূর্তে **একটি করে মান** তৈরি করে (Lazy Evaluation)।

## \`return\` বনাম \`yield\` এবং \`next()\`

সাধারণ ফাংশন \`return\` করলে ফাংশনের কাজ শেষ হয়ে যায়। কিন্তু **\`yield\`** ফাংশনকে সেখানেই সাময়িকভাবে পজ (pause) করে মানটি দেয় এবং পরের বার \`next()\` চাইলে ঠিক সেখান থেকেই আবার শুরু করে!

\`\`\`python
def countdown(n: int):
    while n > 0:
        yield n        # মানটি দিয়ে এখানে পজ থাকে
        n -= 1

gen = countdown(3)
print(next(gen))       # 3
print(list(gen))       # বাকি [2, 1]
\`\`\`

## Generator Expression \`(...)\`

লিস্ট কম্প্রিহেনশনে \`[]\`-এর বদলে সাধারণ বন্ধনী **\`()\`** লিখলেই তৈরি হয় মেমোরি-সাশ্রয়ী **Generator Expression**।

\`\`\`python
# বড় রেঞ্জে লিস্ট বানালে অনেক মেমোরি লাগে; জেনারেটরে প্রায় ০!
total = sum(n * n for n in range(1_000_000))
print(total)
\`\`\`

[[tip]]
একটি জেনারেটর এক বার শেষ (exhaust) হয়ে গেলে তা পুনরায় প্রথম থেকে চালু হয় না। একাধিকবার ব্যবহার দরকার হলে লিস্ট বানাও বা জেনারেটর ফাংশনটি আবার কল করো।
[[/tip]]

## নিজে চেষ্টা করো: \`yield\` স্টেপ-বাই-স্টেপ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="stepGen()">next(gen)</button>
<button class="alt" onclick="resetGen()">Reset gen</button>
<pre id="out"></pre>

<script>
  var val = 3;
  function stepGen() {
    if (val > 0) {
      document.getElementById('out').textContent = 'yield → ' + val + ' (paused at yield line, tiny memory!)';
      val -= 1;
    } else {
      document.getElementById('out').textContent = 'StopIteration: generator exhausted!';
    }
  }
  function resetGen() {
    val = 3;
    document.getElementById('out').textContent = 'gen = countdown(3) ready — click next(gen)';
  }
  resetGen();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Loading a 1-million-line log file into a list wastes gigabytes of RAM. Python **generators** use lazy evaluation—yielding one value at a time on demand without storing the whole sequence in memory.

## Generator Functions with \`yield\`

While \`return\` exits a function forever, **\`yield\`** pauses execution, hands back the next value, and resumes right where it left off on the next \`next()\` call:

\`\`\`python
def countdown(n: int):
    while n > 0:
        yield n        # Pauses here and emits n
        n -= 1

gen = countdown(3)
print(next(gen))       # 3
print(list(gen))       # Remaining [2, 1]
\`\`\`

## Generator Expressions \`(...)\`

Replacing square brackets \`[]\` with parentheses \`()\` creates a lazy **generator expression**—ideal inside \`sum()\`, \`any()\`, or \`max()\`:

\`\`\`python
# Streams one squared value at a time in constant memory
total = sum(n * n for n in range(1_000_000))
print(total)
\`\`\`

[[tip]]
Generators are single-pass: once exhausted, they raise \`StopIteration\` and yield nothing further. Call the generator function again if you need a fresh stream.
[[/tip]]

## Try It: Step Through \`yield\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="stepGen()">next(gen)</button>
<button class="alt" onclick="resetGen()">Reset gen</button>
<pre id="out"></pre>

<script>
  var val = 3;
  function stepGen() {
    if (val > 0) {
      document.getElementById('out').textContent = 'yield → ' + val + ' (paused at yield line, tiny memory!)';
      val -= 1;
    } else {
      document.getElementById('out').textContent = 'StopIteration: generator exhausted!';
    }
  }
  function resetGen() {
    val = 3;
    document.getElementById('out').textContent = 'gen = countdown(3) ready — click next(gen)';
  }
  resetGen();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো জেনারেটর থেকে আর কোনো মান বাকি না থাকলে পরের বার `next(gen)` কল করলে Python কোন এক্সসেপশন ছুড়ে দেয়?',
        questionEn: 'What exception does `next(gen)` raise once a generator has no remaining values to yield?',
        explanationBn: 'ইটারেটর বা জেনারেটর শেষ হয়ে গেলে `StopIteration` এক্সসেপশন উঠে, যা `for` লুপ স্বয়ংক্রিয়ভাবে হ্যান্ডেল করে।',
        explanationEn: 'When exhausted, an iterator or generator raises `StopIteration` (`for` loops catch this automatically).',
        options: [
          { textBn: '`StopIteration`', textEn: '`StopIteration`', isCorrect: true },
          { textBn: '`IndexError`', textEn: '`IndexError`', isCorrect: false },
          { textBn: '`EndGeneratorError`', textEn: '`EndGeneratorError`', isCorrect: false },
          { textBn: '`NoneError`', textEn: '`NoneError`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`[x * 2 for x in range(10**6)]` এর বদলে `(x * 2 for x in range(10**6))` লিখলে প্রধান সুবিধা কী?',
        questionEn: 'What is the main advantage of `(x * 2 for x in range(10**6))` over `[x * 2 for x in range(10**6)]`?',
        explanationBn: 'জেনারেটর এক্সপ্রেশন `( ... )` পুরো ১০ লক্ষ মান র‍্যামে জমা না রেখে একবারে একটি করে মান তৈরি করে, ফলে মেমোরি খরচ নগণ্য হয়।',
        explanationEn: 'The generator expression yields values lazily one at a time, avoiding allocating a huge list in memory.',
        options: [
          { textBn: 'পুরো তালিকা র‍্যামে না জমিয়ে প্রায় শূন্য মেমোরিতে একটি করে মান তৈরি হয়', textEn: 'Uses negligible memory by yielding one item lazily at a time', isCorrect: true },
          { textBn: 'ফলাফলকে অপরিবর্তনযোগ্য `tuple` হিসেবে সেভ করে', textEn: 'Materializes an immutable `tuple` immediately', isCorrect: false },
          { textBn: 'স্বয়ংক্রিয়ভাবে GPU-তে রান হয়', textEn: 'Runs automatically on the GPU', isCorrect: false },
          { textBn: 'সব মান আগেই ডিস্কে ক্যাশ হয়ে থাকে', textEn: 'Pre-caches every result onto disk', isCorrect: false },
        ],
      },
    ],
  },

  {
    slug: 'decorators-closures',
    groupKey: 'py-intermediate',
    sortOrder: 30,
    titleBn: 'ক্লোজার ও ডেকোরেটর (`@decorator`)',
    titleEn: 'Closures & `@decorators`',
    shortTitleBn: 'Closures ও Decorators',
    shortTitleEn: 'Closures & Decorators',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Flask বা FastAPI-তে \`@app.get("/users")\` অথবা \`@dataclass\` দেখেছ? এগুলো সবই Python-এর **Decorator**! মূল ফাংশনের কোড এক অক্ষর না বদলিয়ে তার আগে ও পরে বাড়তি আচরণ (যেমন লগিং, টাইমিং বা অথেনটিকেশন চেক) যোগ করাই ডেকোরেটরের কাজ।

## Closure — বাইরের ফাংশনের ভেরিয়েবল মনে রাখা

Python-এ ফাংশনকে ভেরিয়েবলের মতো পাস ও রিটার্ন করা যায়। ভেতরের ফাংশন বাইরের ফাংশনের মান মনে রাখলে তাকে **Closure** বলে।

\`\`\`python
def make_multiplier(factor: int):
    def multiply(x: int) -> int:
        return x * factor      # factor মনে রেখেছে (Closure)
    return multiply

double = make_multiplier(2)
print(double(9))               # 18
\`\`\`

## \`@functools.wraps\` সহ কাস্টম ডেকোরেটর

\`\`\`python
from functools import wraps

def log_call(fn):
    @wraps(fn)                 # মূল ফাংশনের __name__ ও docstring অক্ষত রাখে
    def wrapper(*args, **kwargs):
        print(f"Calling {fn.__name__}...")
        return fn(*args, **kwargs)
    return wrapper

@log_call
def greet(name: str) -> str:
    return f"Hi, {name}!"

print(greet("Sadia"))
\`\`\`

[[important]]
কাস্টম ডেকোরেটর লেখার সময় সব সময় ভেতরের \`wrapper\` ফাংশনের ওপর **\`@functools.wraps(fn)\`** ব্যবহার করো—নইলে \`fn.__name__\` হারিয়ে গিয়ে সব ফাংশনের নাম \`"wrapper"\` হয়ে যায়!
[[/important]]

## নিজে চেষ্টা করো: \`@decorator\` র‍্যাপিং ফ্লো

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runDec('call')">Call @log_call greet("Sadia")</button>
<button class="alt" onclick="runDec('name')">Check greet.__name__</button>
<pre id="out"></pre>

<script>
  function runDec(mode) {
    if (mode === 'call') document.getElementById('out').textContent = '1. [wrapper] Calling greet...\\n2. [inner] "Hi, Sadia!" returned';
    else document.getElementById('out').textContent = 'With @wraps(fn): greet.__name__ → "greet"\\nWithout @wraps: greet.__name__ → "wrapper"';
  }
  runDec('call');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Ever wondered how frameworks like FastAPI (\`@app.get("/items")\`), \`@dataclass\`, or \`@pytest.mark\` work? They are powered by Python **decorators**—functions built on **closures** that wrap another function cleanly without altering its source.

## Closures: Inner Functions Remembering Outer State

Because Python functions are first-class objects, an outer factory function can return an inner function that retains access to the outer variables:

\`\`\`python
def make_multiplier(factor: int):
    def multiply(x: int) -> int:
        return x * factor      # Closes over 'factor'
    return multiply

double = make_multiplier(2)
print(double(9))               # 18
\`\`\`

## Writing Clean Decorators with \`@functools.wraps\`

\`\`\`python
from functools import wraps

def log_call(fn):
    @wraps(fn)                 # Preserves original __name__ and docstring
    def wrapper(*args, **kwargs):
        print(f"Calling {fn.__name__}...")
        return fn(*args, **kwargs)
    return wrapper

@log_call
def greet(name: str) -> str:
    return f"Hi, {name}!"

print(greet("Sadia"))
\`\`\`

[[important]]
Always decorate your \`wrapper\` function with **\`@functools.wraps(fn)\`**. Otherwise, \`greet.__name__\` and docstrings get overwritten by \`"wrapper"\`, confusing debuggers and documentation tools.
[[/important]]

## Try It: Decorator Execution Flow

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #0284c7; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>

<button onclick="runDec('call')">Call @log_call greet("Sadia")</button>
<button class="alt" onclick="runDec('name')">Check greet.__name__</button>
<pre id="out"></pre>

<script>
  function runDec(mode) {
    if (mode === 'call') document.getElementById('out').textContent = '1. [wrapper] Calling greet...\\n2. [inner] "Hi, Sadia!" returned';
    else document.getElementById('out').textContent = 'With @wraps(fn): greet.__name__ → "greet"\\nWithout @wraps: greet.__name__ → "wrapper"';
  }
  runDec('call');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ফাংশনের ওপর `@log_call` ডেকোরেটর লেখা মূলত নিচের কোনটির সংক্ষিপ্ত রূপ?',
        questionEn: 'Placing `@log_call` directly above `def greet():` is syntactic sugar for which assignment?',
        explanationBn: '`@decorator` সিনট্যাক্স ফাংশনটিকে ডেকোরেটরে পাস করে (`greet = log_call(greet)`)।',
        explanationEn: 'A `@decorator` annotation rebinds the function name to the decorated result: `greet = log_call(greet)`.',
        options: [
          { textBn: '`greet = log_call(greet)`', textEn: '`greet = log_call(greet)`', isCorrect: true },
          { textBn: '`log_call = greet()`', textEn: '`log_call = greet()`', isCorrect: false },
          { textBn: '`import log_call from greet`', textEn: '`import log_call from greet`', isCorrect: false },
          { textBn: '`class greet(log_call):`', textEn: '`class greet(log_call):`', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কাস্টম ডেকোরেটরের ভেতর `wrapper` ফাংশনে `@functools.wraps(fn)` ব্যবহার না করলে কী সমস্যা হয়?',
        questionEn: 'What happens if you omit `@functools.wraps(fn)` inside a custom decorator?',
        explanationBn: '`@wraps(fn)` ছাড়া মূল ফাংশনের `__name__` ও ডকস্ট্রিং হারিয়ে গিয়ে `wrapper` নামে দেখা যায়।',
        explanationEn: 'Without `@wraps(fn)`, metadata like `__name__` and `__doc__` gets replaced by `wrapper`.',
        options: [
          { textBn: 'মূল ফাংশনের `__name__` ও docstring হারিয়ে গিয়ে `"wrapper"` দেখা যায়', textEn: 'Original `__name__` and docstring are overwritten with `"wrapper"`', isCorrect: true },
          { textBn: 'ডেকোরেটরটি কখনোই রান হয় না', textEn: 'The decorator never executes', isCorrect: false },
          { textBn: 'ফাংশনের রিটার্ন মান স্বয়ংক্রিয়ভাবে `None` হয়', textEn: 'The wrapped function always returns `None`', isCorrect: false },
          { textBn: 'আর্গুমেন্ট পাস করলে `SyntaxError` আসে', textEn: 'Passing arguments triggers a `SyntaxError`', isCorrect: false },
        ],
      },
    ],
  },
]
