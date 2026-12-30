import type { ReactChapterDef, ReactPracticeDef, ReactSubLessonDef } from './types'

/**
 * Converts a React chapter + optional practice spec into nested sub-lessons:
 *   1. {shortTitle}     → canonical /tutorials/react/{slug}
 *   2. Exercises        → /tutorials/react/{slug}/exercises
 *   3. Code Challenge   → /tutorials/react/{slug}/code-challenge
 *
 * Modern React/TSX snippets render as crisp read-only `tsx` blocks, while
 * runnable JavaScript/HTML simulations render inside live `TryIt` sandboxes so
 * learners can experiment instantly in the browser.
 */
export function buildReactChapterSubLessons(
  ch: ReactChapterDef,
  practiceMap: Record<string, ReactPracticeDef>
): ReactSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^React\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^React\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: ReactSubLessonDef = {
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

  if (!practice) {
    return [lesson1]
  }

  const exerciseContentBn = `${practice.exercise.promptBn}

### React / TSX লক্ষ্য কোড

\`\`\`tsx
${practice.exercise.tsxExample}
\`\`\`

### লাইভ রানটাইম স্যান্ডবক্স (TryIt — JS সিমুলেশন)

\`\`\`js
${practice.exercise.starterCode}
\`\`\`

[[tip]]
উপরের JS কোডটা বদলে **Run** চাপো এবং আউটপুট দেখো। হয়ে গেলে নিচের **সমাধান দেখো** খুলে আসল React/TSX কোডের সাথে মিলিয়ে নাও।
[[/tip]]

[[solution]]
\`\`\`tsx
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## প্র্যাকটিস কুইজ (Exercises)

[[quiz]]`

  const exerciseContentEn = `${practice.exercise.promptEn}

### Target React / TSX Snippet

\`\`\`tsx
${practice.exercise.tsxExample}
\`\`\`

### Live Runtime Sandbox (TryIt — JS Simulation)

\`\`\`js
${practice.exercise.starterCode}
\`\`\`

[[tip]]
Edit the runnable JavaScript simulation and hit **Run** to confirm how the logic behaves, then expand the solution to compare the clean React/TSX component.
[[/tip]]

[[solution]]
\`\`\`tsx
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: ReactSubLessonDef = {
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

## স্টার্টার কোড (TSX)

\`\`\`tsx
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**হিন্ট:** ${practice.challenge.hintBn}
[[/tip]]

[[solution]]
আগে নিজে চেষ্টা করে নাও, তারপর নিচের ক্লিন React সমাধানটি খুলে দেখো:

\`\`\`tsx
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const challengeContentEn = `${practice.challenge.briefEn}

## Challenge Requirements

${tasksMdEn}

## Starter Workspace (TSX)

\`\`\`tsx
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**Hint:** ${practice.challenge.hintEn}
[[/tip]]

[[solution]]
Solve it on your own first, then expand below to inspect one clean React solution:

\`\`\`tsx
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const lesson3: ReactSubLessonDef = {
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
