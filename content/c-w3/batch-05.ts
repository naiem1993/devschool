import type { CChapterDef } from './types'

export const C_BATCH_05: CChapterDef[] = [
  {
    slug: 'pointers-functions',
    groupKey: 'c-pointers-memory',
    sortOrder: 21,
    titleBn: 'Pass by Reference ও Function Pointers',
    titleEn: 'Pass by Reference & Function Pointers',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `C ভাষায় একটি ফাংশনের ভেতর থেকে \`main()\`-এর আসল ভ্যারিয়েবল পরিবর্তন করতে হলে **পয়েন্টার প্যারামিটার (Pass by Reference)** পাঠাতে হয়! আর **Function Pointer** দিয়ে ফাংশনকে নিজেই আর্গুমেন্ট বা কলব্যাক হিসেবে পাঠানো যায়।

## Pass by Reference ও Callback Function Pointer

\`\`\`c
#include <stdio.h>

void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int add(int x, int y) { return x + y; }
int mul(int x, int y) { return x * y; }

int apply(int x, int y, int (*op)(int, int)) {
    return op(x, y); // কলব্যাক ফাংশন চালানো হলো!
}

int main(void) {
    int p = 10, q = 25;
    swap(&p, &q);
    printf("After swap: p=%d, q=%d\\n", p, q); // 25, 10

    printf("apply(add) = %d\\n", apply(4, 5, add)); // 9
    printf("apply(mul) = %d\\n", apply(4, 5, mul)); // 20
    return 0;
}
\`\`\`

[[tip]]
স্ট্যান্ডার্ড লাইব্রেরির \`qsort()\` ফাংশনটিও ঠিক এভাবেই একটি **comparator function pointer** গ্রহণ করে!
[[/tip]]

## Try It: Function Pointer Callback ডিসপ্যাচার

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <input id="fpA" type="number" value="6" style="width:60px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="fpB" type="number" value="7" style="width:60px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="callOp('add')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">op = add</button>
    <button type="button" onclick="callOp('mul')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">op = mul</button>
    <button type="button" onclick="callOp('max')" style="padding:5px 10px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">op = max</button>
  </div>
  <pre id="fpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const OPS = {
    add: (a, b) => a + b,
    mul: (a, b) => a * b,
    max: (a, b) => (a > b ? a : b)
  };
  function callOp(name) {
    const a = Number(document.getElementById('fpA').value) || 0;
    const b = Number(document.getElementById('fpB').value) || 0;
    document.getElementById('fpOut').textContent =
      'int (*op)(int, int) = ' + name + ';\\napply(' + a + ', ' + b + ', op) -> ' + OPS[name](a, b);
  }
  callOp('add');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Pass a variable's address (**pointer parameter**) when a function needs to modify caller state or return multiple outputs. Use **function pointers** to pass behavior dynamically as callbacks.

## Pass by Reference & Callback Function Pointers

\`\`\`c
#include <stdio.h>

void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int add(int x, int y) { return x + y; }
int mul(int x, int y) { return x * y; }

int apply(int x, int y, int (*op)(int, int)) {
    return op(x, y); // invoke callback
}

int main(void) {
    int p = 10, q = 25;
    swap(&p, &q);
    printf("After swap: p=%d, q=%d\\n", p, q); // 25, 10

    printf("apply(add) = %d\\n", apply(4, 5, add)); // 9
    printf("apply(mul) = %d\\n", apply(4, 5, mul)); // 20
    return 0;
}
\`\`\`

[[tip]]
Standard library routines like \`qsort()\` rely on this exact pattern — passing a comparator function pointer to customize sorting.
[[/tip]]

## Try It: Function Pointer Callback Dispatcher

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
    <input id="fpA" type="number" value="6" style="width:60px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="fpB" type="number" value="7" style="width:60px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="callOp('add')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">op = add</button>
    <button type="button" onclick="callOp('mul')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">op = mul</button>
    <button type="button" onclick="callOp('max')" style="padding:5px 10px;background:#0284c7;color:#fff;border:none;border-radius:5px;cursor:pointer;">op = max</button>
  </div>
  <pre id="fpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const OPS = {
    add: (a, b) => a + b,
    mul: (a, b) => a * b,
    max: (a, b) => (a > b ? a : b)
  };
  function callOp(name) {
    const a = Number(document.getElementById('fpA').value) || 0;
    const b = Number(document.getElementById('fpB').value) || 0;
    document.getElementById('fpOut').textContent =
      'int (*op)(int, int) = ' + name + ';\\napply(' + a + ', ' + b + ', op) -> ' + OPS[name](a, b);
  }
  callOp('add');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ডিক্লেয়ারেশনটি দুটি `int` নিয়ে একটি `int` রিটার্ন করে এমন ফাংশনের পয়েন্টার `op` বোঝায়?',
        questionEn: 'Which syntax declares `op` as a pointer to a function taking `(int, int)` and returning `int`?',
        explanationBn: '`(*op)` ব্র্যাকেটে রাখা জরুরি—নইলে `int *op(int, int)` মানে হবে `int *` রিটার্নকারী ফাংশন!',
        explanationEn: 'Parentheses around `(*op)` bind `*` to the name rather than the return type.',
        options: [
          { textBn: 'int (*op)(int, int);', textEn: 'int (*op)(int, int);', isCorrect: true },
          { textBn: 'int *op(int, int);', textEn: 'int *op(int, int);', isCorrect: false },
          { textBn: 'func<int> op;', textEn: 'func<int> op;', isCorrect: false },
          { textBn: 'int op*(int, int);', textEn: 'int op*(int, int);', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'একটি ফাংশন থেকে একই সাথে দুই বা ততোধিক মান (যেমন `min` ও `max`) ফিরিয়ে দেওয়ার প্রচলিত C কৌশল কী?',
        questionEn: 'What is the idiomatic C technique for returning multiple output values (like `min` and `max`) from a function?',
        explanationBn: 'কলার থেকে আউটপুট ভ্যারিয়েবলের পয়েন্টার (`int *outMin, int *outMax`) পাস করে ভেতর থেকে মান বসিয়ে দেওয়া হয়।',
        explanationEn: 'Accept output pointer parameters and write computed values directly through them.',
        options: [
          { textBn: 'Output pointer parameters পাঠানো', textEn: 'Passing output pointer parameters', isCorrect: true },
          { textBn: 'return min, max; লেখা', textEn: 'Writing return min, max;', isCorrect: false },
          { textBn: 'গ্লোবাল অ্যারে বানানো বাধ্যতামূলক', textEn: 'Always using global arrays', isCorrect: false },
          { textBn: 'একাধিক main() লেখা', textEn: 'Writing multiple main() functions', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'dynamic-memory',
    groupKey: 'c-pointers-memory',
    sortOrder: 22,
    titleBn: 'Dynamic Memory (malloc, calloc, realloc, free)',
    titleEn: 'Dynamic Memory (malloc, calloc, realloc, free)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রোগ্রাম চলার সময় (runtime) ঠিক কতটুকু মেমোরি লাগবে তা আগে থেকে জানা না থাকলে **Heap মেমোরি** থেকে জায়গা নিতে হয়! \`<stdlib.h>\`-এর **\`malloc\`, \`calloc\`, \`realloc\` ও \`free\`** দিয়ে এই নিয়ন্ত্রণ পাওয়া যায়।

## নিরাপদ Heap Allocation প্যাটার্ন

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 3;
    int *arr = calloc(n, sizeof(*arr)); // 0 দিয়ে ইনিশিয়ালাইজড!
    if (arr == NULL) {
        return 1; // Allocation ব্যর্থ হলে চেক করা বাধ্যতামূলক
    }

    arr[0] = 10; arr[1] = 20; arr[2] = 30;

    // নিরাপদ realloc: সরাসরি arr-এ না বসিয়ে tmp-তে রাখো!
    size_t newN = 5;
    int *tmp = realloc(arr, newN * sizeof(*arr));
    if (tmp == NULL) {
        free(arr); // আসল ব্লকটি এখনো মুক্ত করা জরুরি!
        return 1;
    }
    arr = tmp;
    arr[3] = 40; arr[4] = 50;

    for (size_t i = 0; i < newN; i++) printf("%d ", arr[i]);
    printf("\\n");

    free(arr);  // মেমোরি ফিরিয়ে দাও
    arr = NULL; // dangling pointer এড়াতে NULL সেট করো!
    return 0;
}
\`\`\`

[[warn]]
৩টি মারাত্মক মেমোরি বাগ থেকে সাবধান:
1. **Memory Leak:** \`malloc/calloc\` করার পর \`free()\` করতে ভুলে যাওয়া।
2. **Use-After-Free:** \`free(p)\` করার পর আবার \`*p\` পড়া বা লেখা।
3. **Double Free:** একই পয়েন্টারে দুবার \`free()\` কল করা (\`p = NULL;\` সেট করলে এটি এড়ানো যায়!)।
[[/warn]]

## Try It: Heap Allocation লাইফসাইকেল সিমুলেটর

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="heapAct('calloc')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">calloc(3)</button>
    <button type="button" onclick="heapAct('realloc')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">realloc(5)</button>
    <button type="button" onclick="heapAct('free')" style="padding:5px 9px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">free() &amp; NULL</button>
  </div>
  <pre id="hpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let hp = null;
  function showHp(msg) {
    document.getElementById('hpOut').textContent = hp === null
      ? msg + '\\nHeap state: NULL (0 bytes active)'
      : msg + '\\nHeap state: [' + hp.join(', ') + '] (' + (hp.length * 4) + ' bytes active)';
  }
  function heapAct(a) {
    if (a === 'calloc') { hp = [0, 0, 0]; showHp('calloc(3, 4) zero-initialized 12 bytes.'); }
    else if (a === 'realloc') {
      if (hp === null) { showHp('Allocate first with calloc(3)!'); return; }
      hp = [10, 20, 30, 0, 0];
      showHp('realloc(tmp, 20) expanded buffer safely.');
    } else if (a === 'free') {
      if (hp === null) { showHp('free(NULL) is a safe no-op.'); return; }
      hp = null;
      showHp('Freed block & set ptr = NULL.');
    }
  }
  showHp('Click calloc(3) to allocate heap memory.');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `When you don't know the required buffer size until runtime, allocate from the **heap** using \`malloc\`, \`calloc\`, \`realloc\`, and \`free\` from \`<stdlib.h>\`.

## Safe Dynamic Allocation Pattern

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 3;
    int *arr = calloc(n, sizeof(*arr)); // zero-initialized!
    if (arr == NULL) {
        return 1; // always check allocation failure
    }

    arr[0] = 10; arr[1] = 20; arr[2] = 30;

    // Assign realloc result to a temporary pointer first
    size_t newN = 5;
    int *tmp = realloc(arr, newN * sizeof(*arr));
    if (tmp == NULL) {
        free(arr); // original block still needs freeing on failure!
        return 1;
    }
    arr = tmp;
    arr[3] = 40; arr[4] = 50;

    for (size_t i = 0; i < newN; i++) printf("%d ", arr[i]);
    printf("\\n");

    free(arr);  // release memory back to allocator
    arr = NULL; // prevent dangling pointer reuse
    return 0;
}
\`\`\`

[[warn]]
Avoid the Big Three heap bugs:
1. **Memory Leak:** Forgetting to call \`free()\`.
2. **Use-After-Free:** Reading or writing memory after \`free()\`.
3. **Double Free:** Calling \`free()\` twice on the same live address (mitigate by setting \`ptr = NULL;\`).
[[/warn]]

## Try It: Heap Allocation Lifecycle Simulator

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="heapAct('calloc')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">calloc(3)</button>
    <button type="button" onclick="heapAct('realloc')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">realloc(5)</button>
    <button type="button" onclick="heapAct('free')" style="padding:5px 9px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">free() &amp; NULL</button>
  </div>
  <pre id="hpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let hp = null;
  function showHp(msg) {
    document.getElementById('hpOut').textContent = hp === null
      ? msg + '\\nHeap state: NULL (0 bytes active)'
      : msg + '\\nHeap state: [' + hp.join(', ') + '] (' + (hp.length * 4) + ' bytes active)';
  }
  function heapAct(a) {
    if (a === 'calloc') { hp = [0, 0, 0]; showHp('calloc(3, 4) zero-initialized 12 bytes.'); }
    else if (a === 'realloc') {
      if (hp === null) { showHp('Allocate first with calloc(3)!'); return; }
      hp = [10, 20, 30, 0, 0];
      showHp('realloc(tmp, 20) expanded buffer safely.');
    } else if (a === 'free') {
      if (hp === null) { showHp('free(NULL) is a safe no-op.'); return; }
      hp = null;
      showHp('Freed block & set ptr = NULL.');
    }
  }
  showHp('Click calloc(3) to allocate heap memory.');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`malloc()` এবং `calloc()`-এর মূল পার্থক্য কী?',
        questionEn: 'What is the key difference between `malloc()` and `calloc()`?',
        explanationBn: '`calloc(n, size)` বরাদ্দকৃত সব বাইট `0` দিয়ে ইনিশিয়ালাইজ করে দেয়, কিন্তু `malloc()`-এ গারবেজ মান থাকে।',
        explanationEn: '`calloc()` zero-initializes every allocated byte, whereas `malloc()` leaves contents uninitialized.',
        options: [
          { textBn: 'calloc() সব বাইট 0 দিয়ে পরিষ্কার করে দেয়', textEn: 'calloc() zero-initializes all bytes', isCorrect: true },
          { textBn: 'malloc() নিজেই free করে দেয়', textEn: 'malloc() frees itself automatically', isCorrect: false },
          { textBn: 'calloc() কেবল Stack ব্যবহার করে', textEn: 'calloc() allocates on the stack', isCorrect: false },
          { textBn: 'কোনো পার্থক্য নেই', textEn: 'There is no difference', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`realloc()` কল করার সময় সরাসরি `ptr = realloc(ptr, newSz);` না লিখে আলাদা `tmp` ভ্যারিয়েবল ব্যবহার করা জরুরি কেন?',
        questionEn: 'Why should you assign `realloc()` to a temporary pointer `tmp` instead of directly overwriting `ptr`?',
        explanationBn: '`realloc()` ব্যর্থ হলে `NULL` রিটার্ন করে; সরাসরি `ptr`-এ বসালে আসল মেমোরি ঠিকানাটি হারিয়ে গিয়ে memory leak হবে!',
        explanationEn: 'If `realloc()` fails and returns `NULL`, overwriting `ptr` loses the original pointer and leaks that block.',
        options: [
          { textBn: 'ব্যর্থ হলে আসল ptr হারিয়ে memory leak হবে', textEn: 'Failure returns NULL and would leak the original block', isCorrect: true },
          { textBn: 'কম্পাইল এরর হয়', textEn: 'It causes a compile error', isCorrect: false },
          { textBn: 'গতি অর্ধেক হয়ে যায়', textEn: 'It runs half as fast', isCorrect: false },
          { textBn: 'tmp ছাড়া স্ট্রিং রাখা যায় না', textEn: 'Strings require tmp', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'structs-typedef',
    groupKey: 'c-pointers-memory',
    sortOrder: 23,
    titleBn: 'Structs, Nested Structs ও typedef',
    titleEn: 'Structs, Nested Structs & typedef',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একজন শিক্ষার্থীর নাম (\`char[]\`), আইডি (\`int\`) ও GPA (\`double\`)—এভাবে ভিন্ন ভিন্ন ডেটা টাইপকে একটি প্যাকেটে গুছিয়ে রাখতে C ভাষায় **\`struct\`** ব্যবহার করা হয়! আর **\`typedef\`** দিয়ে সংক্ষিপ্ত ও সুন্দর টাইপ নাম তৈরি করা যায়।

## \`struct\`, Dot (\`.\`) ও Arrow (\`->\`) অপারেটর

\`\`\`c
#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char name[40];
    double gpa;
} Student;

void printStudent(const Student *s) {
    // পয়েন্টার দিয়ে সদস্য অ্যাক্সেস করতে '->' ব্যবহার করো!
    printf("#%d | %s | GPA: %.2f\\n", s->id, s->name, s->gpa);
}

int main(void) {
    Student st = { .id = 101, .name = "Tarek", .gpa = 3.88 }; // Designated init!
    st.gpa = 3.92; // সাধারণ struct-এ '.' অপারেটর
    printStudent(&st);
    return 0;
}
\`\`\`

[[note]]
C99/C11-এর **Designated Initializers** (\`{ .id = 101, .gpa = 3.88 }\`) ব্যবহার করলে ফিল্ডের ক্রম মনে রাখার ঝামেলা থাকে না এবং বাকি ফিল্ডগুলো স্বয়ংক্রিয়ভাবে \`0\` হয়!
[[/note]]

## Try It: \`Student\` Struct রেকর্ড প্রিভিউ

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
    <input id="stId" type="number" value="101" oninput="updSt()" style="width:65px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="stNm" value="Tarek" oninput="updSt()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="stGpa" type="number" step="0.01" value="3.92" oninput="updSt()" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="stOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function updSt() {
    const id = Number(document.getElementById('stId').value) || 0;
    const nm = document.getElementById('stNm').value.slice(0, 39);
    const gpa = (Number(document.getElementById('stGpa').value) || 0).toFixed(2);
    document.getElementById('stOut').textContent =
      'Student st = { .id = ' + id + ', .name = "' + nm + '", .gpa = ' + gpa + ' };\\n' +
      's->id = ' + id + ' | s->name = "' + nm + '" | s->gpa = ' + gpa + '\\n' +
      'Approx sizeof(Student) = 56 bytes (with padding)';
  }
  updSt();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `A **\`struct\`** groups related variables of different types under one name (like a student record holding an ID, name, and GPA). Pair it with **\`typedef\`** for clean, concise declarations.

## \`struct\`, Dot (\`.\`), and Arrow (\`->\`)

\`\`\`c
#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char name[40];
    double gpa;
} Student;

void printStudent(const Student *s) {
    // Use '->' when accessing members through a struct pointer
    printf("#%d | %s | GPA: %.2f\\n", s->id, s->name, s->gpa);
}

int main(void) {
    Student st = { .id = 101, .name = "Tarek", .gpa = 3.88 };
    st.gpa = 3.92; // Use '.' for a direct struct value
    printStudent(&st);
    return 0;
}
\`\`\`

[[note]]
C99/C11 **designated initializers** (\`{ .id = 101, .gpa = 3.88 }\`) make struct initialization self-documenting and zero-initialize omitted fields automatically.
[[/note]]

## Try It: \`Student\` Struct Record Preview

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
    <input id="stId" type="number" value="101" oninput="updSt()" style="width:65px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="stNm" value="Tarek" oninput="updSt()" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="stGpa" type="number" step="0.01" value="3.92" oninput="updSt()" style="width:70px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <pre id="stOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function updSt() {
    const id = Number(document.getElementById('stId').value) || 0;
    const nm = document.getElementById('stNm').value.slice(0, 39);
    const gpa = (Number(document.getElementById('stGpa').value) || 0).toFixed(2);
    document.getElementById('stOut').textContent =
      'Student st = { .id = ' + id + ', .name = "' + nm + '", .gpa = ' + gpa + ' };\\n' +
      's->id = ' + id + ' | s->name = "' + nm + '" | s->gpa = ' + gpa + '\\n' +
      'Approx sizeof(Student) = 56 bytes (with padding)';
  }
  updSt();
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `Student *s` পয়েন্টার দিয়ে `id` ফিল্ডটি অ্যাক্সেস করতে কোন অপারেটরটি ব্যবহৃত হয়?',
        questionEn: 'Which operator accesses field `id` through a struct pointer `Student *s`?',
        explanationBn: 'পয়েন্টারের মাধ্যমে সদস্য অ্যাক্সেস করতে `s->id` (যা `(*s).id`-এর সংক্ষিপ্ত রূপ) ব্যবহৃত হয়।',
        explanationEn: '`s->id` dereferences the pointer and selects member `id` in one concise step.',
        options: [
          { textBn: '-> (arrow operator)', textEn: '-> (arrow operator)', isCorrect: true },
          { textBn: '. (dot operator directly on ptr)', textEn: '. (dot operator directly)', isCorrect: false },
          { textBn: '::', textEn: '::', isCorrect: false },
          { textBn: '&', textEn: '&', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'বড় `struct`-কে ফাংশনে কপি না করে দ্রুত ও নিরাপদে পড়তে কীভাবে পাঠানো উত্তম?',
        questionEn: 'What is the most efficient way to pass a large read-only `struct` to a function?',
        explanationBn: '`const Student *s` পাঠালে কেবল ৮-বাইটের একটি ঠিকানা যায় এবং ডেটাও নিরাপদ (অপরিবর্তিত) থাকে।',
        explanationEn: 'Pass a `const Student *` pointer to avoid copying the entire struct while preventing mutation.',
        options: [
          { textBn: 'const Student *s পয়েন্টার হিসেবে', textEn: 'As a const Student * pointer', isCorrect: true },
          { textBn: 'সব ফিল্ড আলাদা গ্লোবালে রেখে', textEn: 'Via global variables', isCorrect: false },
          { textBn: 'স্ট্রিংয়ে কনভার্ট করে', textEn: 'Serialized as a string', isCorrect: false },
          { textBn: 'সর্বদা ভ্যালু কপি করে', textEn: 'Always copy by value', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'unions-enums',
    groupKey: 'c-pointers-memory',
    sortOrder: 24,
    titleBn: 'Unions, Enums ও Bitfields Basics',
    titleEn: 'Unions, Enums & Bitfields Basics',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `\`struct\`-এ প্রতিটি সদস্যের জন্য আলাদা মেমোরি থাকে, কিন্তু **\`union\`**-এ সব সদস্য **একই মেমোরি জায়গা শেয়ার করে** (ফলে সাইজ হয় সবচেয়ে বড় সদস্যের সমান)! আর **\`enum\`** দিয়ে ম্যাজিক নাম্বারের বদলে অর্থপূর্ণ নামকরণ করা যায়।

## Tagged Union ও Enum

\`\`\`c
#include <stdio.h>

typedef enum {
    VAL_INT = 0,
    VAL_DOUBLE = 1
} ValueKind;

typedef struct {
    ValueKind kind;
    union {
        int i;
        double d;
    } data;
} TaggedValue;

int main(void) {
    TaggedValue v = { .kind = VAL_DOUBLE, .data.d = 3.14159 };
    if (v.kind == VAL_DOUBLE) {
        printf("Double: %.5f (union size=%zu)\\n", v.data.d, sizeof(v.data)); // 8 bytes
    }
    return 0;
}
\`\`\`

[[tip]]
একটি \`union\`-এ একবারে **কেবল একটিই সদস্য** সক্রিয় থাকে! তাই সাথে একটি \`enum\` ট্যাগ রাখলে (Tagged Union প্যাটার্ন) কখনোই ভুল টাইপ পড়ার ঝুঁকি থাকে না।
[[/tip]]

## Try It: \`struct\` vs \`union\` মেমোরি তুলনা

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="cmpSU('struct')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">struct { int; double; char; }</button>
    <button type="button" onclick="cmpSU('union')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">union { int; double; char; }</button>
  </div>
  <pre id="suOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function cmpSU(kind) {
    document.getElementById('suOut').textContent = kind === 'struct'
      ? 'struct layout: each member gets its own bytes.\\nApprox sizeof(struct) = 24 bytes (with alignment padding)'
      : 'union layout: ALL members overlap at offset 0!\\nsizeof(union) = 8 bytes (size of largest member: double)';
  }
  cmpSU('union');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Unlike a \`struct\` (where every member owns separate bytes), a **\`union\`** lets all members **share the same memory space**. Combine it with an **\`enum\`** tag for type-safe variant data.

## Tagged Union & Enum Pattern

\`\`\`c
#include <stdio.h>

typedef enum {
    VAL_INT = 0,
    VAL_DOUBLE = 1
} ValueKind;

typedef struct {
    ValueKind kind;
    union {
        int i;
        double d;
    } data;
} TaggedValue;

int main(void) {
    TaggedValue v = { .kind = VAL_DOUBLE, .data.d = 3.14159 };
    if (v.kind == VAL_DOUBLE) {
        printf("Double: %.5f (union size=%zu)\\n", v.data.d, sizeof(v.data)); // 8 bytes
    }
    return 0;
}
\`\`\`

[[tip]]
Only one member of a \`union\` is valid at a time. Wrapping a \`union\` alongside an \`enum\` discriminant creates the safe **tagged union** pattern used across systems C code.
[[/tip]]

## Try It: \`struct\` vs \`union\` Memory Comparison

\`\`\`html
<div style="max-width:400px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="cmpSU('struct')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">struct { int; double; char; }</button>
    <button type="button" onclick="cmpSU('union')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">union { int; double; char; }</button>
  </div>
  <pre id="suOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function cmpSU(kind) {
    document.getElementById('suOut').textContent = kind === 'struct'
      ? 'struct layout: each member gets its own bytes.\\nApprox sizeof(struct) = 24 bytes (with alignment padding)'
      : 'union layout: ALL members overlap at offset 0!\\nsizeof(union) = 8 bytes (size of largest member: double)';
  }
  cmpSU('union');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `union`-এর `sizeof` সাধারণত কোন সদস্যের সাইজের সমান হয়?',
        questionEn: 'What determines the minimum size of a `union` in C?',
        explanationBn: 'সব সদস্য একই জায়গা শেয়ার করে, তাই `union`-এর সাইজ হয় তার সবচেয়ে বড় সদস্যের সমান (padding সহ)।',
        explanationEn: 'Because members overlap in memory, a `union` must be at least as large as its biggest member.',
        options: [
          { textBn: 'সবচেয়ে বড় সদস্যটির সাইজ', textEn: 'Size of its largest member', isCorrect: true },
          { textBn: 'সব সদস্যের যোগফল', textEn: 'Sum of all members', isCorrect: false },
          { textBn: 'সবচেয়ে ছোট সদস্যটির সাইজ', textEn: 'Size of its smallest member', isCorrect: false },
          { textBn: 'সবসময় 4 বাইট', textEn: 'Always 4 bytes', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`enum Status { OK, WARN, ERR };` ডিক্লেয়ার করলে `OK`, `WARN`, `ERR`-এর ডিফল্ট মান কত?',
        questionEn: 'What are the default integer values for `enum Status { OK, WARN, ERR };`?',
        explanationBn: 'নির্দিষ্ট মান না দিলে `enum` `0` থেকে শুরু হয়ে ১ করে বাড়ে: `0, 1, 2`।',
        explanationEn: 'Enum constants start at `0` by default and increment by `1`.',
        options: [
          { textBn: '0, 1, 2', textEn: '0, 1, 2', isCorrect: true },
          { textBn: '1, 2, 3', textEn: '1, 2, 3', isCorrect: false },
          { textBn: '-1, 0, 1', textEn: '-1, 0, 1', isCorrect: false },
          { textBn: '10, 20, 30', textEn: '10, 20, 30', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'file-io-basics',
    groupKey: 'c-files-project',
    sortOrder: 25,
    titleBn: 'Text File I/O (fopen, fprintf, fgets, fclose)',
    titleEn: 'Text File I/O (fopen, fprintf, fgets, fclose)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রোগ্রাম বন্ধ হয়ে গেলেও ডেটা হারিয়ে না যেতে চাইলে ফাইল সংরক্ষণ জরুরি! C-তে \`<stdio.h>\`-এর **\`FILE *\`** স্ট্রিম দিয়ে টেক্সট ফাইল পড়া ও লেখা হয়: **\`fopen()\` → চেক \`NULL\` → পড়া/লেখা → \`fclose()\`**।

## প্রধান ফাইল মোডসমূহ

| মোড | কাজ |
| --- | --- |
| \`"r"\` | পড়ার জন্য (ফাইল না থাকলে \`NULL\` দেয়) |
| \`"w"\` | লেখার জন্য (আগের কনটেন্ট মুছে নতুন করে লেখে!) |
| \`"a"\` | শেষে যোগ করার জন্য (append) |

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("notes.txt", "w");
    if (fp == NULL) {
        perror("fopen write failed");
        return 1;
    }
    fprintf(fp, "Line 1: Learning C File I/O\\n");
    fprintf(fp, "Line 2: Always close streams!\\n");
    fclose(fp);

    fp = fopen("notes.txt", "r");
    if (fp == NULL) return 1;
    char line[128];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}
\`\`\`

[[warn]]
প্রতিবার \`fopen()\` কল করার পর **\`if (fp == NULL)\`** চেক করবে এবং কাজ শেষে অবশ্যই **\`fclose(fp);\`** কল করবে—নচেৎ ডেটা ডিস্কে সেভ না হয়ে বাফারেই আটকে থাকতে পারে!
[[/warn]]

## Try It: ভার্চুয়াল টেক্সট ফাইল I/O সিমুলেটর

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="fLine" value="Student: Rafi, GPA 3.9" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="fileAct('w')" style="padding:5px 9px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">"w"</button>
    <button type="button" onclick="fileAct('a')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">"a"</button>
    <button type="button" onclick="fileAct('r')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">"r"</button>
  </div>
  <pre id="fOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">notes.txt is ready.</pre>
</div>
<script>
  let disk = ['Line 1: Initial record'];
  function fileAct(mode) {
    const txt = document.getElementById('fLine').value;
    if (mode === 'w') disk = [txt];
    else if (mode === 'a') disk.push(txt);
    document.getElementById('fOut').textContent =
      'fopen("notes.txt", "' + mode + '") -> OK\\n' +
      disk.map((l, i) => (i + 1) + ': ' + l).join('\\n') +
      '\\nfclose(fp) -> flushed!';
  }
  fileAct('r');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    contentEn: `Persist data beyond a program's lifetime using C's \`FILE *\` streams in \`<stdio.h>\`: **\`fopen()\` → check \`NULL\` → read/write → \`fclose()\`**.

## Common File Modes

| Mode | Behavior |
| --- | --- |
| \`"r"\` | Read existing text file (returns \`NULL\` if missing) |
| \`"w"\` | Create or **truncate** file to write fresh |
| \`"a"\` | Append to the end without erasing existing lines |

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("notes.txt", "w");
    if (fp == NULL) {
        perror("fopen write failed");
        return 1;
    }
    fprintf(fp, "Line 1: Learning C File I/O\\n");
    fprintf(fp, "Line 2: Always close streams!\\n");
    fclose(fp);

    fp = fopen("notes.txt", "r");
    if (fp == NULL) return 1;
    char line[128];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}
\`\`\`

[[warn]]
Always verify **\`fp != NULL\`** after \`fopen()\`, and always call **\`fclose(fp)\`** when finished so buffered writes flush cleanly to disk.
[[/warn]]

## Try It: Virtual Text File I/O Simulator

\`\`\`html
<div style="max-width:410px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="fLine" value="Student: Rafi, GPA 3.9" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="fileAct('w')" style="padding:5px 9px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">"w"</button>
    <button type="button" onclick="fileAct('a')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">"a"</button>
    <button type="button" onclick="fileAct('r')" style="padding:5px 9px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">"r"</button>
  </div>
  <pre id="fOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">notes.txt is ready.</pre>
</div>
<script>
  let disk = ['Line 1: Initial record'];
  function fileAct(mode) {
    const txt = document.getElementById('fLine').value;
    if (mode === 'w') disk = [txt];
    else if (mode === 'a') disk.push(txt);
    document.getElementById('fOut').textContent =
      'fopen("notes.txt", "' + mode + '") -> OK\\n' +
      disk.map((l, i) => (i + 1) + ': ' + l).join('\\n') +
      '\\nfclose(fp) -> flushed!';
  }
  fileAct('r');
</script>
\`\`\`

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আগের ডেটা না মুছে ফাইলের একদম শেষে নতুন লাইন যোগ করতে কোন `fopen` মোডটি ব্যবহার করবে?',
        questionEn: 'Which `fopen()` mode adds new lines to the end of a file without erasing existing content?',
        explanationBn: '`"a"` (append) মোডে ফাইল খুললে আগের ডেটা অক্ষত রেখে শেষে লেখা যোগ হয়।',
        explanationEn: 'Open with `"a"` (append) to preserve existing content and write at the end.',
        options: [
          { textBn: '"a"', textEn: '"a"', isCorrect: true },
          { textBn: '"w"', textEn: '"w"', isCorrect: false },
          { textBn: '"r"', textEn: '"r"', isCorrect: false },
          { textBn: '"x"', textEn: '"x"', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`fopen()` ফাইল খুলতে ব্যর্থ হলে কী রিটার্ন করে?',
        questionEn: 'What does `fopen()` return when it fails to open a file?',
        explanationBn: '`fopen()` ব্যর্থ হলে `NULL` রিটার্ন করে, তাই সবসময় `if (fp == NULL)` চেক করতে হয়।',
        explanationEn: '`fopen()` returns `NULL` on error, so always check before reading or writing.',
        options: [
          { textBn: 'NULL', textEn: 'NULL', isCorrect: true },
          { textBn: '-1', textEn: '-1', isCorrect: false },
          { textBn: '0', textEn: '0', isCorrect: false },
          { textBn: 'EOF', textEn: 'EOF', isCorrect: false },
        ],
      },
    ],
  },
]
