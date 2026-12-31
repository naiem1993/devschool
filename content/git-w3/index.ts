export { GIT_GROUPS } from './groups'
export type {
  GitChapterDef,
  GitGroupDef,
  GitGroupKey,
  GitPracticeDef,
  GitQuizDef,
  GitSubLessonDef,
} from './types'

import { GIT_BATCH_01 } from './batch-01'
import { GIT_BATCH_02 } from './batch-02'
import { GIT_BATCH_03 } from './batch-03'
import { GIT_PRACTICE_B1_03 } from './practice-b1-03'
import { buildGitChapterSubLessons } from './sublessons'
import type {
  GitChapterDef,
  GitPracticeDef,
  GitSubLessonDef,
} from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'open-source-pr-project'])

export const GIT_PRACTICE: Record<string, GitPracticeDef> = {
  ...GIT_PRACTICE_B1_03,
}

const rawChapters: GitChapterDef[] = [
  ...GIT_BATCH_01,
  ...GIT_BATCH_02,
  ...GIT_BATCH_03,
]

/** Combined Git & GitHub chapters. */
export const GIT_CHAPTERS: GitChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getGitChapterSubLessons(
  ch: GitChapterDef
): GitSubLessonDef[] {
  return buildGitChapterSubLessons(ch, GIT_PRACTICE)
}
