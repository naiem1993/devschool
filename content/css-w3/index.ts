export { CSS_GROUPS } from './groups'
export type {
  CssChapterDef,
  CssGroupDef,
  CssGroupKey,
  CssPracticeDef,
  CssQuizDef,
  CssSubLessonDef,
} from './types'

import { CSS_BATCH_01 } from './batch-01'
import { CSS_BATCH_02 } from './batch-02'
import { CSS_BATCH_03 } from './batch-03'
import { CSS_BATCH_04 } from './batch-04'
import { CSS_BATCH_05 } from './batch-05'
import { CSS_BATCH_06 } from './batch-06'
import { CSS_BATCH_07 } from './batch-07'
import { CSS_BATCH_08 } from './batch-08'
import { CSS_BATCH_09 } from './batch-09'
import { CSS_BATCH_10 } from './batch-10'
import { CSS_BATCH_11 } from './batch-11'
import { CSS_PRACTICE_B1_04 } from './practice-b1-04'
import { CSS_PRACTICE_B5_08 } from './practice-b5-08'
import { CSS_PRACTICE_B9_11 } from './practice-b9-11'
import { buildCssChapterSubLessons } from './sublessons'
import type { CssChapterDef, CssPracticeDef, CssSubLessonDef } from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'project-1', 'project-2', 'grid-responsive'])

export const CSS_PRACTICE: Record<string, CssPracticeDef> = {
  ...CSS_PRACTICE_B1_04,
  ...CSS_PRACTICE_B5_08,
  ...CSS_PRACTICE_B9_11,
}

const rawChapters: CssChapterDef[] = [
  ...CSS_BATCH_01,
  ...CSS_BATCH_02,
  ...CSS_BATCH_03,
  ...CSS_BATCH_04,
  ...CSS_BATCH_05,
  ...CSS_BATCH_06,
  ...CSS_BATCH_07,
  ...CSS_BATCH_08,
  ...CSS_BATCH_09,
  ...CSS_BATCH_10,
  ...CSS_BATCH_11,
]

/**
 * Combined W3Schools-ordered CSS chapters.
 */
export const CSS_CHAPTERS: CssChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns the nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getCssChapterSubLessons(ch: CssChapterDef): CssSubLessonDef[] {
  return buildCssChapterSubLessons(ch, CSS_PRACTICE)
}
