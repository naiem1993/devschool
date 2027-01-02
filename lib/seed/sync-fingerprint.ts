import { createHash } from 'node:crypto'

export type CourseSyncSnapshot = {
  hash: string
  chaptersCount: number
  subLessonsCount: number
  groupsCount: number
  syncedAt: string
}

export type CourseSyncStatusKind =
  | 'up_to_date'
  | 'update_available'
  | 'unverified_sync'
  | 'not_synced'

export type CourseSyncEvaluation = {
  status: CourseSyncStatusKind
  needsSync: boolean
  reason: string
  chaptersDelta: number
  lessonsDelta: number
}

function stableSortValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stableSortValue)
  }
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>
    const sorted: Record<string, unknown> = {}
    for (const key of Object.keys(record).sort()) {
      const v = record[key]
      if (v !== undefined) {
        sorted[key] = stableSortValue(v)
      }
    }
    return sorted
  }
  return value
}

export function computeCourseFingerprint(payload: unknown): string {
  const canonical = JSON.stringify(stableSortValue(payload))
  return createHash('sha256').update(canonical).digest('hex').slice(0, 16)
}

export function evaluateCourseSyncStatus(input: {
  codeHash: string
  codeChapters: number
  codeLessons: number
  dbChapters: number
  dbLessons: number
  saved?: CourseSyncSnapshot | null
}): CourseSyncEvaluation {
  const { codeHash, codeChapters, codeLessons, dbChapters, dbLessons, saved } = input
  const chaptersDelta = codeChapters - dbChapters
  const lessonsDelta = codeLessons - dbLessons

  if (dbChapters === 0) {
    return {
      status: 'not_synced',
      needsSync: true,
      reason: 'Not synced to database yet',
      chaptersDelta,
      lessonsDelta,
    }
  }

  if (!saved) {
    if (chaptersDelta !== 0 || lessonsDelta !== 0) {
      return {
        status: 'update_available',
        needsSync: true,
        reason: `Structure changed (${dbChapters}→${codeChapters} ch, ${dbLessons}→${codeLessons} lessons)`,
        chaptersDelta,
        lessonsDelta,
      }
    }
    return {
      status: 'unverified_sync',
      needsSync: true,
      reason: 'Synced before hash tracking — click Sync once to enable content change detection',
      chaptersDelta: 0,
      lessonsDelta: 0,
    }
  }

  if (saved.hash !== codeHash) {
    const diffParts: string[] = []
    if (chaptersDelta !== 0) {
      diffParts.push(`${chaptersDelta > 0 ? '+' : ''}${chaptersDelta} chapter(s)`)
    }
    if (lessonsDelta !== 0) {
      diffParts.push(`${lessonsDelta > 0 ? '+' : ''}${lessonsDelta} lesson(s)`)
    }
    const detail = diffParts.length > 0 ? diffParts.join(', ') : 'lesson/quiz content edited'
    return {
      status: 'update_available',
      needsSync: true,
      reason: `Codebase updated (${detail})`,
      chaptersDelta,
      lessonsDelta,
    }
  }

  if (chaptersDelta !== 0 || lessonsDelta !== 0) {
    return {
      status: 'update_available',
      needsSync: true,
      reason: `DB count differs (${dbChapters}/${codeChapters} ch, ${dbLessons}/${codeLessons} lessons)`,
      chaptersDelta,
      lessonsDelta,
    }
  }

  return {
    status: 'up_to_date',
    needsSync: false,
    reason: 'In sync with latest codebase',
    chaptersDelta: 0,
    lessonsDelta: 0,
  }
}
