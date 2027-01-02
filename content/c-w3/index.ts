import { C_BATCH_01 } from './batch-01'
import { C_BATCH_02 } from './batch-02'
import { C_BATCH_03 } from './batch-03'
import { C_BATCH_04 } from './batch-04'
import { C_BATCH_05 } from './batch-05'
import { C_BATCH_06 } from './batch-06'
import { C_PRACTICE_B1 } from './practice-b1'
import { C_PRACTICE_B2 } from './practice-b2'
import { C_PRACTICE_B3 } from './practice-b3'
import { C_PRACTICE_B4 } from './practice-b4'
import { C_PRACTICE_B5 } from './practice-b5'
import { C_PRACTICE_B6 } from './practice-b6'
import { buildCChapterSubLessons } from './sublessons'
import type {
  CChapterDef,
  CPracticeDef,
  CSubLessonDef,
} from './types'

export { C_GROUPS } from './groups'
export type {
  CChapterDef,
  CGroupDef,
  CGroupKey,
  CPracticeDef,
  CQuizDef,
  CSubLessonDef,
} from './types'

export const C_PRACTICE: Record<string, CPracticeDef> = {
  ...C_PRACTICE_B1,
  ...C_PRACTICE_B2,
  ...C_PRACTICE_B3,
  ...C_PRACTICE_B4,
  ...C_PRACTICE_B5,
  ...C_PRACTICE_B6,
}

const SINGLE_PAGE_SLUGS = new Set(['home', 'student-records-project'])

const rawChapters: CChapterDef[] = [
  ...C_BATCH_01,
  ...C_BATCH_02,
  ...C_BATCH_03,
  ...C_BATCH_04,
  ...C_BATCH_05,
  ...C_BATCH_06,
]

/** Complete 30-chapter modern C11/C17 curriculum across 4 groups. */
export const C_CHAPTERS: CChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getCChapterSubLessons(
  ch: CChapterDef
): CSubLessonDef[] {
  return buildCChapterSubLessons(ch, C_PRACTICE)
}
