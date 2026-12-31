export { NEXT_GROUPS } from './groups'
export type {
  NextChapterDef,
  NextGroupDef,
  NextGroupKey,
  NextPracticeDef,
  NextQuizDef,
  NextSubLessonDef,
} from './types'

import { NEXT_BATCH_01 } from './batch-01'
import { NEXT_BATCH_02 } from './batch-02'
import { NEXT_BATCH_03 } from './batch-03'
import { NEXT_BATCH_04 } from './batch-04'
import { NEXT_BATCH_05 } from './batch-05'
import { NEXT_PRACTICE_B1_03 } from './practice-b1-03'
import { NEXT_PRACTICE_B4_05 } from './practice-b4-05'
import { buildNextChapterSubLessons } from './sublessons'
import type {
  NextChapterDef,
  NextPracticeDef,
  NextSubLessonDef,
} from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'blog-capstone-project'])

export const NEXT_PRACTICE: Record<string, NextPracticeDef> = {
  ...NEXT_PRACTICE_B1_03,
  ...NEXT_PRACTICE_B4_05,
}

const rawChapters: NextChapterDef[] = [
  ...NEXT_BATCH_01,
  ...NEXT_BATCH_02,
  ...NEXT_BATCH_03,
  ...NEXT_BATCH_04,
  ...NEXT_BATCH_05,
]

/** Combined modern Next.js App Router chapters. */
export const NEXT_CHAPTERS: NextChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getNextChapterSubLessons(
  ch: NextChapterDef
): NextSubLessonDef[] {
  return buildNextChapterSubLessons(ch, NEXT_PRACTICE)
}
