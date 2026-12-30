import test from 'node:test'
import assert from 'node:assert/strict'
import { TS_GROUPS, TS_CHAPTERS, getTsChapterSubLessons } from '../../content/ts-w3'
import { buildSidebarSections, chapterTargetUrl, lessonUrl, type ChapterNav } from '../tutorial-types'

test('Modern W3Schools TypeScript course places Home first with unique ascending chapters', () => {
  const slugs = TS_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'get-started')
  assert.equal(slugs[3], 'simple-types')
  assert.equal(slugs[4], 'special-types')
  assert.equal(slugs[5], 'arrays')
  assert.equal(slugs[6], 'tuples')
  assert.equal(slugs[7], 'object-types')
  assert.equal(slugs[8], 'enums')
  assert.equal(slugs[9], 'aliases-interfaces')
  assert.equal(slugs[10], 'union-types')
  assert.equal(slugs[11], 'literal-types')
  assert.equal(slugs[12], 'functions')
  assert.equal(slugs[13], 'casting')
  assert.equal(slugs[14], 'classes')
  assert.equal(slugs[15], 'type-narrowing')
  assert.equal(slugs[16], 'type-guards')
  assert.equal(slugs[17], 'discriminated-unions')
  assert.equal(slugs[18], 'null-safety')
  assert.equal(slugs[19], 'keyof-typeof')
  assert.equal(slugs[20], 'generics')
  assert.equal(slugs[21], 'generic-constraints')
  assert.equal(slugs[22], 'utility-types-1')
  assert.equal(slugs[23], 'utility-types-2')
  assert.equal(slugs[24], 'modules-tsconfig')
  assert.equal(slugs[25], 'async-fetch')
  assert.equal(slugs[26], 'dom-events')
  assert.equal(slugs[27], 'error-handling')
  assert.equal(slugs[28], 'best-practices')
  assert.equal(slugs[29], 'expense-tracker-project')

  assert.equal(slugs.length, 30)
  assert.equal(new Set(slugs).size, slugs.length)

  TS_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 10) {
      assert.equal(ch.groupKey, 'ts-basics', `${ch.slug} should be in ts-basics`)
    } else if (idx < 20) {
      assert.equal(ch.groupKey, 'ts-core', `${ch.slug} should be in ts-core`)
    } else if (idx < 25) {
      assert.equal(ch.groupKey, 'ts-generics', `${ch.slug} should be in ts-generics`)
    } else {
      assert.equal(ch.groupKey, 'ts-real-world', `${ch.slug} should be in ts-real-world`)
    }
  })
})

test('TS single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'expense-tracker-project'])

  for (const ch of TS_CHAPTERS) {
    const subs = getTsChapterSubLessons(ch)
    if (singlePageSlugs.has(ch.slug)) {
      assert.equal(ch.isSinglePage, true, `${ch.slug} must be single-page`)
      assert.equal(subs.length, 0, `${ch.slug} must have 0 sub-lessons`)
      assert.ok(ch.quizzes.length >= 1, `${ch.slug} needs chapter-level quizzes`)
      assert.equal(/^#\s+/m.test(ch.contentBn), false, `${ch.slug} BN has forbidden H1`)
      assert.equal(/^#\s+/m.test(ch.contentEn), false, `${ch.slug} EN has forbidden H1`)
    } else {
      assert.equal(ch.isSinglePage, false, `${ch.slug} must be nested`)
      assert.equal(subs.length, 3, `${ch.slug} should have [Lesson, Exercises, Code Challenge]`)
      assert.equal(subs[0].slug, ch.slug)
      assert.equal(subs[1].slug, 'exercises')
      assert.equal(subs[2].slug, 'code-challenge')

      assert.ok(subs[0].quizzes.length >= 1, `${ch.slug} main lesson needs quizzes`)
      assert.ok(subs[1].quizzes.length >= 1, `${ch.slug} exercises needs quizzes`)

      for (const sub of subs) {
        assert.ok(sub.titleBn.trim().length > 0)
        assert.ok(sub.titleEn.trim().length > 0)
        assert.ok(sub.contentBn.trim().length > 0)
        assert.ok(sub.contentEn.trim().length > 0)
        assert.equal(/^#\s+/m.test(sub.contentBn), false, `${ch.slug}/${sub.slug} BN has forbidden H1`)
        assert.equal(/^#\s+/m.test(sub.contentEn), false, `${ch.slug}/${sub.slug} EN has forbidden H1`)
        for (const q of sub.quizzes) {
          assert.equal(
            q.options.filter((o) => o.isCorrect).length,
            1,
            `${ch.slug}/${sub.slug} quiz must have exactly 1 correct option`
          )
        }
      }
    }
  }
})

test('buildSidebarSections emits TS group headers and canonical /tutorials/typescript URLs', () => {
  const g1 = TS_GROUPS[0]
  const navGroups = [{ id: 'ts-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = TS_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'ts-g1',
    lessons: getTsChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const simpleNav = navChapters.find((c) => c.slug === 'simple-types')!
  assert.equal(chapterTargetUrl('typescript', simpleNav), '/tutorials/typescript/simple-types')
  assert.equal(lessonUrl('typescript', simpleNav, simpleNav.lessons[0]), '/tutorials/typescript/simple-types')
  assert.equal(lessonUrl('typescript', simpleNav, simpleNav.lessons[1]), '/tutorials/typescript/simple-types/exercises')
  assert.equal(lessonUrl('typescript', simpleNav, simpleNav.lessons[2]), '/tutorials/typescript/simple-types/code-challenge')
})
