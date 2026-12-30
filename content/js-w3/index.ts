export { JS_GROUPS } from './groups'
export type {
  JsChapterDef,
  JsGroupDef,
  JsGroupKey,
  JsPracticeDef,
  JsQuizDef,
  JsSubLessonDef,
} from './types'

import { JS_BATCH_01 } from './batch-01'
import { JS_BATCH_02 } from './batch-02'
import { JS_BATCH_03 } from './batch-03'
import { JS_BATCH_04 } from './batch-04'
import { JS_BATCH_05 } from './batch-05'
import { JS_BATCH_06 } from './batch-06'
import { JS_BATCH_07 } from './batch-07'
import { JS_BATCH_08 } from './batch-08'
import { JS_BATCH_09 } from './batch-09'
import { JS_BATCH_10 } from './batch-10'
import { JS_PRACTICE_B1_05 } from './practice-b1-05'
import { JS_PRACTICE_B6_10 } from './practice-b6-10'
import { buildJsChapterSubLessons } from './sublessons'
import type { JsChapterDef, JsPracticeDef, JsSubLessonDef } from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'todo-project'])

export const JS_PRACTICE: Record<string, JsPracticeDef> = {
  ...JS_PRACTICE_B1_05,
  ...JS_PRACTICE_B6_10,
}

const rawChapters: JsChapterDef[] = [
  ...JS_BATCH_01,
  ...JS_BATCH_02,
  ...JS_BATCH_03,
  ...JS_BATCH_04,
  ...JS_BATCH_05,
  ...JS_BATCH_06,
  ...JS_BATCH_07,
  ...JS_BATCH_08,
  ...JS_BATCH_09,
  ...JS_BATCH_10,
]

/**
 * Combined W3Schools-ordered JavaScript chapters.
 */
export const JS_CHAPTERS: JsChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns the nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getJsChapterSubLessons(ch: JsChapterDef): JsSubLessonDef[] {
  return buildJsChapterSubLessons(ch, JS_PRACTICE)
}
