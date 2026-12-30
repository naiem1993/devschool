export { TS_GROUPS } from './groups'
export type {
  TsChapterDef,
  TsGroupDef,
  TsGroupKey,
  TsPracticeDef,
  TsQuizDef,
  TsSubLessonDef,
} from './types'

import { TS_BATCH_01 } from './batch-01'
import { TS_BATCH_02 } from './batch-02'
import { TS_BATCH_03 } from './batch-03'
import { TS_BATCH_04 } from './batch-04'
import { TS_BATCH_05 } from './batch-05'
import { TS_BATCH_06 } from './batch-06'
import { TS_PRACTICE_B1_03 } from './practice-b1-03'
import { TS_PRACTICE_B4_06 } from './practice-b4-06'
import { buildTsChapterSubLessons } from './sublessons'
import type { TsChapterDef, TsPracticeDef, TsSubLessonDef } from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'expense-tracker-project'])

export const TS_PRACTICE: Record<string, TsPracticeDef> = {
  ...TS_PRACTICE_B1_03,
  ...TS_PRACTICE_B4_06,
}

const rawChapters: TsChapterDef[] = [
  ...TS_BATCH_01,
  ...TS_BATCH_02,
  ...TS_BATCH_03,
  ...TS_BATCH_04,
  ...TS_BATCH_05,
  ...TS_BATCH_06,
]

/**
 * Combined modern W3Schools-ordered TypeScript chapters.
 */
export const TS_CHAPTERS: TsChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns the nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getTsChapterSubLessons(ch: TsChapterDef): TsSubLessonDef[] {
  return buildTsChapterSubLessons(ch, TS_PRACTICE)
}
