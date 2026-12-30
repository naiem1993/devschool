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
import { CSS_PRACTICE_B1_04 } from './practice-b1-04'
import { buildCssChapterSubLessons } from './sublessons'
import type { CssChapterDef, CssPracticeDef, CssSubLessonDef } from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'project-1', 'project-2'])

export const CSS_PRACTICE: Record<string, CssPracticeDef> = {
  ...CSS_PRACTICE_B1_04,
}

const rawChapters: CssChapterDef[] = [
  ...CSS_BATCH_01,
  ...CSS_BATCH_02,
  ...CSS_BATCH_03,
  ...CSS_BATCH_04,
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
