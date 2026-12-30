export { HTML_GROUPS } from './groups'
export type {
  HtmlChapterDef,
  HtmlGroupDef,
  HtmlGroupKey,
  HtmlPracticeDef,
  HtmlQuizDef,
  HtmlSubLessonDef,
} from './types'

import { BATCH_01 } from './batch-01'
import { BATCH_02 } from './batch-02'
import { BATCH_03 } from './batch-03'
import { BATCH_04 } from './batch-04'
import { BATCH_05 } from './batch-05'
import { BATCH_06 } from './batch-06'
import { BATCH_07 } from './batch-07'
import { BATCH_08 } from './batch-08'
import { BATCH_09 } from './batch-09'
import { BATCH_10 } from './batch-10'
import { BATCH_11 } from './batch-11'
import { BATCH_12 } from './batch-12'
import { HTML_PROJECTS } from './projects'
import { PRACTICE_B1_04 } from './practice-b1-04'
import { PRACTICE_B5_07 } from './practice-b5-07'
import { PRACTICE_B8_12 } from './practice-b8-12'
import { buildChapterSubLessons } from './sublessons'
import type { HtmlChapterDef, HtmlPracticeDef, HtmlSubLessonDef } from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'editors', 'project-1', 'project-2'])

export const HTML_PRACTICE: Record<string, HtmlPracticeDef> = {
  ...PRACTICE_B1_04,
  ...PRACTICE_B5_07,
  ...PRACTICE_B8_12,
}

function insertAfterSlug(
  list: HtmlChapterDef[],
  afterSlug: string,
  item: HtmlChapterDef
): HtmlChapterDef[] {
  const idx = list.findIndex((c) => c.slug === afterSlug)
  if (idx === -1) return [...list, item]
  return [...list.slice(0, idx + 1), item, ...list.slice(idx + 1)]
}

const rawChapters: HtmlChapterDef[] = [
  ...BATCH_01,
  ...BATCH_02,
  ...BATCH_03,
  ...BATCH_04,
  ...BATCH_05,
  ...BATCH_06,
  ...BATCH_07,
  ...BATCH_08,
  ...BATCH_09,
  ...BATCH_10,
  ...BATCH_11,
  ...BATCH_12,
]

const [project1, project2] = HTML_PROJECTS
let ordered = insertAfterSlug(rawChapters, 'styles', project1)
ordered = insertAfterSlug(ordered, 'css', project2)

/**
 * Combined W3Schools-ordered HTML chapters with Projects I & II placed in exact W3 sequence.
 */
export const HTML_CHAPTERS: HtmlChapterDef[] = ordered.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns the nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getChapterSubLessons(ch: HtmlChapterDef): HtmlSubLessonDef[] {
  return buildChapterSubLessons(ch, HTML_PRACTICE)
}
