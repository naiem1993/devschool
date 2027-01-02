import test from 'node:test'
import assert from 'node:assert/strict'
import {
  C_GROUPS,
  C_CHAPTERS,
  getCChapterSubLessons,
} from '../../content/c-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

function stripCodeFences(md: string): string {
  return md.replace(/```[\s\S]*?```/g, '')
}

function assertValidCalloutMarkers(md: string, label: string) {
  assert.equal(/\[\[\s*warning\s*\]\]/i.test(md), false, `${label} contains unsupported [[warning]] marker (use [[warn]])`)
  const tags = ['note', 'tip', 'warn', 'important', 'solution'] as const
  for (const tag of tags) {
    const opens = (md.match(new RegExp(`\\[\\[${tag}\\]\\]`, 'g')) ?? []).length
    const closes = (md.match(new RegExp(`\\[\\[/${tag}\\]\\]`, 'g')) ?? []).length
    assert.equal(opens, closes, `${label} has mismatched [[${tag}]] (${opens} opens vs ${closes} closes)`)
  }
}

test('C course places Home first with 30 unique ascending chapters and 4 groups', () => {
  const slugs = C_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[slugs.length - 1], 'student-records-project')
  assert.equal(slugs.length, 30)
  assert.equal(new Set(slugs).size, slugs.length)
  assert.equal(C_GROUPS.length, 4)

  C_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    const expectedGroup =
      idx < 9
        ? 'c-basics'
        : idx < 17
          ? 'c-arrays-functions'
          : idx < 24
            ? 'c-pointers-memory'
            : 'c-files-project'
    assert.equal(
      ch.groupKey,
      expectedGroup,
      `${ch.slug} (index ${idx}) should belong to ${expectedGroup}`
    )
  })
})

test('C single-page vs nested chapters produce [Lesson, Exercises, Code Challenge] with 2+ quizzes', () => {
  const singlePageSlugs = new Set(['home', 'student-records-project'])

  for (const ch of C_CHAPTERS) {
    const subs = getCChapterSubLessons(ch)
    assertValidCalloutMarkers(ch.contentBn, `${ch.slug} BN`)
    assertValidCalloutMarkers(ch.contentEn, `${ch.slug} EN`)

    if (singlePageSlugs.has(ch.slug)) {
      assert.equal(ch.isSinglePage, true, `${ch.slug} must be single-page`)
      assert.equal(subs.length, 0, `${ch.slug} must have 0 sub-lessons`)
      assert.ok(ch.quizzes.length >= 2, `${ch.slug} needs at least 2 chapter-level quizzes`)
      assert.equal(/^#\s+/m.test(stripCodeFences(ch.contentBn)), false, `${ch.slug} BN has forbidden H1`)
      assert.equal(/^#\s+/m.test(stripCodeFences(ch.contentEn)), false, `${ch.slug} EN has forbidden H1`)
      for (const q of ch.quizzes) {
        assert.equal(q.options.filter((o) => o.isCorrect).length, 1, `${ch.slug} quiz must have 1 correct option`)
      }
    } else {
      assert.equal(ch.isSinglePage, false, `${ch.slug} must be nested`)
      assert.equal(subs.length, 3, `${ch.slug} should have [Lesson, Exercises, Code Challenge]`)
      assert.equal(subs[0].slug, ch.slug)
      assert.equal(subs[1].slug, 'exercises')
      assert.equal(subs[2].slug, 'code-challenge')

      assert.ok(subs[0].quizzes.length >= 2, `${ch.slug} main lesson needs at least 2 quizzes`)
      assert.ok(subs[1].quizzes.length >= 1, `${ch.slug} exercises lesson needs quizzes`)
      assert.equal(subs[2].quizzes.length, 0, `${ch.slug} code challenge must have 0 quizzes`)

      for (const sub of subs) {
        assert.ok(sub.titleBn.trim().length > 0)
        assert.ok(sub.titleEn.trim().length > 0)
        assert.ok(sub.contentBn.trim().length > 0)
        assert.ok(sub.contentEn.trim().length > 0)
        assertValidCalloutMarkers(sub.contentBn, `${ch.slug}/${sub.slug} BN`)
        assertValidCalloutMarkers(sub.contentEn, `${ch.slug}/${sub.slug} EN`)
        assert.equal(/^#\s+/m.test(stripCodeFences(sub.contentBn)), false, `${ch.slug}/${sub.slug} BN has forbidden H1`)
        assert.equal(/^#\s+/m.test(stripCodeFences(sub.contentEn)), false, `${ch.slug}/${sub.slug} EN has forbidden H1`)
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

test('buildSidebarSections emits C group headers and canonical /tutorials/c URLs', () => {
  const navGroups = C_GROUPS.map((g) => ({
    id: g.key,
    title: g.titleEn,
    sortOrder: g.sortOrder,
  }))
  const navChapters: ChapterNav[] = C_CHAPTERS.map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: ch.groupKey,
    lessons: getCChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  assert.equal(sections.filter((s) => s.type === 'group').length, 4)

  const homeNav = navChapters.find((c) => c.slug === 'home')!
  assert.equal(chapterTargetUrl('c', homeNav), '/tutorials/c/home')

  const varsNav = navChapters.find((c) => c.slug === 'variables-datatypes')!
  assert.equal(chapterTargetUrl('c', varsNav), '/tutorials/c/variables-datatypes')
  assert.equal(lessonUrl('c', varsNav, varsNav.lessons[0]), '/tutorials/c/variables-datatypes')
  assert.equal(lessonUrl('c', varsNav, varsNav.lessons[1]), '/tutorials/c/variables-datatypes/exercises')
  assert.equal(lessonUrl('c', varsNav, varsNav.lessons[2]), '/tutorials/c/variables-datatypes/code-challenge')

  const arrNav = navChapters.find((c) => c.slug === 'arrays-1d')!
  assert.equal(chapterTargetUrl('c', arrNav), '/tutorials/c/arrays-1d')
  assert.equal(lessonUrl('c', arrNav, arrNav.lessons[1]), '/tutorials/c/arrays-1d/exercises')
  assert.equal(lessonUrl('c', arrNav, arrNav.lessons[2]), '/tutorials/c/arrays-1d/code-challenge')

  const fnNav = navChapters.find((c) => c.slug === 'functions-basics')!
  assert.equal(chapterTargetUrl('c', fnNav), '/tutorials/c/functions-basics')
  assert.equal(lessonUrl('c', fnNav, fnNav.lessons[1]), '/tutorials/c/functions-basics/exercises')
  assert.equal(lessonUrl('c', fnNav, fnNav.lessons[2]), '/tutorials/c/functions-basics/code-challenge')

  const ptrNav = navChapters.find((c) => c.slug === 'pointers-basics')!
  assert.equal(chapterTargetUrl('c', ptrNav), '/tutorials/c/pointers-basics')
  assert.equal(lessonUrl('c', ptrNav, ptrNav.lessons[1]), '/tutorials/c/pointers-basics/exercises')
  assert.equal(lessonUrl('c', ptrNav, ptrNav.lessons[2]), '/tutorials/c/pointers-basics/code-challenge')

  const fileNav = navChapters.find((c) => c.slug === 'file-io-basics')!
  assert.equal(chapterTargetUrl('c', fileNav), '/tutorials/c/file-io-basics')
  assert.equal(lessonUrl('c', fileNav, fileNav.lessons[1]), '/tutorials/c/file-io-basics/exercises')
  assert.equal(lessonUrl('c', fileNav, fileNav.lessons[2]), '/tutorials/c/file-io-basics/code-challenge')

  const capNav = navChapters.find((c) => c.slug === 'student-records-project')!
  assert.equal(chapterTargetUrl('c', capNav), '/tutorials/c/student-records-project')
})
