import type { TsChapterDef, TsPracticeDef, TsSubLessonDef } from './types'

/**
 * Converts a TypeScript chapter + optional practice spec into nested sub-lessons:
 *   1. {shortTitle}     → canonical /tutorials/typescript/{slug}
 *   2. Exercises        → /tutorials/typescript/{slug}/exercises
 *   3. Code Challenge   → /tutorials/typescript/{slug}/code-challenge
 *
 * Static TypeScript snippets render as crisp read-only `ts` blocks, while
 * runtime JavaScript examples render inside live `TryIt` sandboxes so learners
 * can tweak and execute code right away.
 */
export function buildTsChapterSubLessons(
  ch: TsChapterDef,
  practiceMap: Record<string, TsPracticeDef>
): TsSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^(TypeScript|TS)\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^(TypeScript|TS)\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: TsSubLessonDef = {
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

### TypeScript লক্ষ্য কোড

\`\`\`ts
${practice.exercise.tsExample}
\`\`\`

### লাইভ রানটাইম প্র্যাকটিস (TryIt — JS আউটপুট)

\`\`\`js
${practice.exercise.starterCode}
\`\`\`

[[tip]]
নিজে কোড বদলে **Run** চাপো। আউটপুট মিললে নিচের **সমাধান দেখো** খুলে TypeScript ভার্সনের সাথে মিলিয়ে নাও।
[[/tip]]

[[solution]]
\`\`\`ts
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## প্র্যাকটিস কুইজ (Exercises)

[[quiz]]`

  const exerciseContentEn = `${practice.exercise.promptEn}

### Target TypeScript Snippet

\`\`\`ts
${practice.exercise.tsExample}
\`\`\`

### Live Runtime Sandbox (TryIt — Compiled JS)

\`\`\`js
${practice.exercise.starterCode}
\`\`\`

[[tip]]
Tweak the runnable JavaScript output and hit **Run** to verify behavior, then expand the solution below to compare the fully typed TypeScript version.
[[/tip]]

[[solution]]
\`\`\`ts
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: TsSubLessonDef = {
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

## স্টার্টার কোড (TypeScript)

\`\`\`ts
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**হিন্ট:** ${practice.challenge.hintBn}
[[/tip]]

[[solution]]
আগে নিজে চেষ্টা করে নাও, তারপর নিচের ক্লিন TypeScript সমাধানটি খুলে দেখো:

\`\`\`ts
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const challengeContentEn = `${practice.challenge.briefEn}

## Challenge Requirements

${tasksMdEn}

## Starter Workspace (TypeScript)

\`\`\`ts
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**Hint:** ${practice.challenge.hintEn}
[[/tip]]

[[solution]]
Solve it on your own first, then expand below to inspect one clean TypeScript solution:

\`\`\`ts
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const lesson3: TsSubLessonDef = {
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
