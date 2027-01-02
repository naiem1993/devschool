import test from 'node:test'
import assert from 'node:assert/strict'
import {
  computeCourseFingerprint,
  evaluateCourseSyncStatus,
  type CourseSyncSnapshot,
} from './sync-fingerprint'

test('computeCourseFingerprint is deterministic and detects deep edits', () => {
  const base = {
    slug: 'jquery',
    groups: [{ key: 'g1', sortOrder: 1, titleEn: 'jQuery Tutorial' }],
    chapters: [{ slug: 'home', titleEn: 'jQuery Home', quizzes: [{ q: 'What is $?' }] }],
  }
  const reorderedKeys = {
    chapters: [{ quizzes: [{ q: 'What is $?' }], titleEn: 'jQuery Home', slug: 'home' }],
    groups: [{ titleEn: 'jQuery Tutorial', sortOrder: 1, key: 'g1' }],
    slug: 'jquery',
  }
  const edited = {
    ...base,
    chapters: [{ slug: 'home', titleEn: 'jQuery Home', quizzes: [{ q: 'What is jQuery()?' }] }],
  }

  const h1 = computeCourseFingerprint(base)
  const h2 = computeCourseFingerprint(reorderedKeys)
  const h3 = computeCourseFingerprint(edited)

  assert.equal(h1.length, 16)
  assert.equal(h1, h2)
  assert.notEqual(h1, h3)
})

test('evaluateCourseSyncStatus covers not_synced, unverified_sync, update_available, and up_to_date', () => {
  assert.equal(
    evaluateCourseSyncStatus({
      codeHash: 'abc123',
      codeChapters: 20,
      codeLessons: 54,
      dbChapters: 0,
      dbLessons: 0,
      saved: null,
    }).status,
    'not_synced'
  )

  const legacyExact = evaluateCourseSyncStatus({
    codeHash: 'abc123',
    codeChapters: 20,
    codeLessons: 54,
    dbChapters: 20,
    dbLessons: 54,
    saved: null,
  })
  assert.equal(legacyExact.status, 'unverified_sync')
  assert.equal(legacyExact.needsSync, true)

  const saved: CourseSyncSnapshot = {
    hash: 'oldhash111',
    chaptersCount: 20,
    subLessonsCount: 54,
    groupsCount: 4,
    syncedAt: '2026-01-01T00:00:00.000Z',
  }

  const updatedContent = evaluateCourseSyncStatus({
    codeHash: 'newhash222',
    codeChapters: 21,
    codeLessons: 57,
    dbChapters: 20,
    dbLessons: 54,
    saved,
  })
  assert.equal(updatedContent.status, 'update_available')
  assert.equal(updatedContent.needsSync, true)
  assert.equal(updatedContent.chaptersDelta, 1)
  assert.equal(updatedContent.lessonsDelta, 3)

  const inSync = evaluateCourseSyncStatus({
    codeHash: 'oldhash111',
    codeChapters: 20,
    codeLessons: 54,
    dbChapters: 20,
    dbLessons: 54,
    saved,
  })
  assert.equal(inSync.status, 'up_to_date')
  assert.equal(inSync.needsSync, false)
})
