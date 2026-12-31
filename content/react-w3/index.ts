export { REACT_GROUPS } from './groups'
export type {
  ReactChapterDef,
  ReactGroupDef,
  ReactGroupKey,
  ReactPracticeDef,
  ReactQuizDef,
  ReactSubLessonDef,
} from './types'

import { REACT_BATCH_01 } from './batch-01'
import { REACT_BATCH_02 } from './batch-02'
import { REACT_BATCH_03 } from './batch-03'
import { REACT_BATCH_04 } from './batch-04'
import { REACT_BATCH_05 } from './batch-05'
import { REACT_BATCH_06 } from './batch-06'
import { REACT_BATCH_07 } from './batch-07'
import { REACT_PRACTICE_B1_04 } from './practice-b1-04'
import { REACT_PRACTICE_B5_07 } from './practice-b5-07'
import { buildReactChapterSubLessons } from './sublessons'
import type { ReactChapterDef, ReactPracticeDef, ReactSubLessonDef } from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'task-board-project'])

export const REACT_PRACTICE: Record<string, ReactPracticeDef> = {
  ...REACT_PRACTICE_B1_04,
  ...REACT_PRACTICE_B5_07,
}

const rawChapters: ReactChapterDef[] = [
  ...REACT_BATCH_01,
  ...REACT_BATCH_02,
  ...REACT_BATCH_03,
  ...REACT_BATCH_04,
  ...REACT_BATCH_05,
  ...REACT_BATCH_06,
  ...REACT_BATCH_07,
]

/**
 * Combined modern W3Schools-ordered React chapters.
 */
export const REACT_CHAPTERS: ReactChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns the nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getReactChapterSubLessons(ch: ReactChapterDef): ReactSubLessonDef[] {
  return buildReactChapterSubLessons(ch, REACT_PRACTICE)
}
