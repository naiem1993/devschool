import type {
  CppChapterDef,
  CppPracticeDef,
  CppSubLessonDef,
} from './types'

/**
 * Converts a C++ chapter + optional practice spec into nested sub-lessons:
 *   1. {shortTitle}     -> canonical /tutorials/cpp/{slug}
 *   2. Exercises        -> /tutorials/cpp/{slug}/exercises
 *   3. Code Challenge   -> /tutorials/cpp/{slug}/code-challenge
 */
export function buildCppChapterSubLessons(
  ch: CppChapterDef,
  practiceMap: Record<string, CppPracticeDef>
): CppSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^C\+\+\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^C\+\+\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: CppSubLessonDef = {
    slug: ch.slug,
    sortOrder: 1,
    titleBn: shortTitleBn,
    titleEn: shortTitleEn,
    contentBn: ch.contentBn,
    contentEn: ch.contentEn,
    codeExampleBn: ch.codeExampleBn ?? null,
    codeExampleEn: ch.codeExampleEn ?? null,
    quizzes: ch.quizzes,
  }

  if (!practice) return [lesson1]

  const exerciseContentBn = `${practice.exercise.promptBn}

### লক্ষ্য C++ প্যাটার্ন

\`\`\`cpp
${practice.exercise.cppExample}
\`\`\`

### লাইভ স্যান্ডবক্স (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
উপরের কোড এডিট করে **Run** চাপো, তারপর নিচের **সমাধান দেখো** খুলে মিলিয়ে নাও।
[[/tip]]

[[solution]]
\`\`\`html
${practice.exercise.solutionHtml}
\`\`\`
[[/solution]]

## প্র্যাকটিস কুইজ (Exercises)

[[quiz]]`

  const exerciseContentEn = `${practice.exercise.promptEn}

### Target C++ Pattern

\`\`\`cpp
${practice.exercise.cppExample}
\`\`\`

### Live Sandbox (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
Edit the snippet inside the sandbox and click **Run** to verify output, then expand the solution block to compare.
[[/tip]]

[[solution]]
\`\`\`html
${practice.exercise.solutionHtml}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: CppSubLessonDef = {
    slug: 'exercises',
    sortOrder: 2,
    titleBn: 'অনুশীলনী (Exercises)',
    titleEn: 'Exercises',
    contentBn: exerciseContentBn,
    contentEn: exerciseContentEn,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: practice.exercise.quizzes,
  }

  const tasksMdBn = practice.challenge.tasksBn.map((t, idx) => `${idx + 1}. ${t}`).join('\n')
  const tasksMdEn = practice.challenge.tasksEn.map((t, idx) => `${idx + 1}. ${t}`).join('\n')

  const challengeContentBn = `${practice.challenge.briefBn}

## চ্যালেঞ্জের শর্তাবলি

${tasksMdBn}

## স্টার্টার কোড

\`\`\`html
${practice.challenge.starterHtml}
\`\`\`

[[tip]]
**হিন্ট:** ${practice.challenge.hintBn}
[[/tip]]

[[solution]]
আগে নিজে চেষ্টা করে নাও, তারপর নিচের সমাধানটি মিলিয়ে দেখো:

\`\`\`html
${practice.challenge.solutionHtml}
\`\`\`
[[/solution]]`

  const challengeContentEn = `${practice.challenge.briefEn}

## Challenge Requirements

${tasksMdEn}

## Starter Markup

\`\`\`html
${practice.challenge.starterHtml}
\`\`\`

[[tip]]
**Hint:** ${practice.challenge.hintEn}
[[/tip]]

[[solution]]
Try solving it yourself first, then expand below to inspect a clean solution:

\`\`\`html
${practice.challenge.solutionHtml}
\`\`\`
[[/solution]]`

  const lesson3: CppSubLessonDef = {
    slug: 'code-challenge',
    sortOrder: 3,
    titleBn: 'কোড চ্যালেঞ্জ',
    titleEn: 'Code Challenge',
    contentBn: challengeContentBn,
    contentEn: challengeContentEn,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [],
  }

  return [lesson1, lesson2, lesson3]
}
