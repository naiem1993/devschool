export { NODE_GROUPS } from './groups'
export type {
  NodeChapterDef,
  NodeGroupDef,
  NodeGroupKey,
  NodePracticeDef,
  NodeQuizDef,
  NodeSubLessonDef,
} from './types'

import { NODE_BATCH_01 } from './batch-01'
import { NODE_BATCH_02 } from './batch-02'
import { NODE_BATCH_03 } from './batch-03'
import { NODE_BATCH_04 } from './batch-04'
import { NODE_BATCH_05 } from './batch-05'
import { NODE_BATCH_06 } from './batch-06'
import { NODE_PRACTICE_B1_03 } from './practice-b1-03'
import { NODE_PRACTICE_B4_06 } from './practice-b4-06'
import { buildNodeChapterSubLessons } from './sublessons'
import type {
  NodeChapterDef,
  NodePracticeDef,
  NodeSubLessonDef,
} from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'notes-api-project'])

export const NODE_PRACTICE: Record<string, NodePracticeDef> = {
  ...NODE_PRACTICE_B1_03,
  ...NODE_PRACTICE_B4_06,
}

const rawChapters: NodeChapterDef[] = [
  ...NODE_BATCH_01,
  ...NODE_BATCH_02,
  ...NODE_BATCH_03,
  ...NODE_BATCH_04,
  ...NODE_BATCH_05,
  ...NODE_BATCH_06,
]

/** Combined modern Node.js & Express chapters. */
export const NODE_CHAPTERS: NodeChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getNodeChapterSubLessons(
  ch: NodeChapterDef
): NodeSubLessonDef[] {
  return buildNodeChapterSubLessons(ch, NODE_PRACTICE)
}
