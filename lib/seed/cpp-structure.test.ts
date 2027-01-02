import test from 'node:test'
import assert from 'node:assert/strict'
import {
  CPP_GROUPS,
  CPP_CHAPTERS,
  getCppChapterSubLessons,
} from '../../content/cpp-w3'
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

test('C++ course places Home first with unique ascending chapters and 4 groups', () => {
  const slugs = CPP_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.ok(slugs.length >= 5)
  assert.equal(new Set(slugs).size, slugs.length)
  assert.equal(CPP_GROUPS.length, 4)

  CPP_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    const expectedGroup =
      idx < 9
        ? 'cpp-basics'
        : idx < 18
          ? 'cpp-oop'
          : idx < 27
            ? 'cpp-stl'
            : 'cpp-pro'
    assert.equal(
      ch.groupKey,
      expectedGroup,
      `${ch.slug} (index ${idx}) should belong to ${expectedGroup}`
    )
  })
})

test('C++ single-page vs nested chapters produce [Lesson, Exercises, Code Challenge] with 2+ quizzes', () => {
  const singlePageSlugs = new Set(['home', 'bank-system-project'])

  for (const ch of CPP_CHAPTERS) {
    const subs = getCppChapterSubLessons(ch)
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

test('buildSidebarSections emits C++ group headers and canonical /tutorials/cpp URLs', () => {
  const navGroups = CPP_GROUPS.map((g) => ({
    id: g.key,
    title: g.titleEn,
    sortOrder: g.sortOrder,
  }))
  const navChapters: ChapterNav[] = CPP_CHAPTERS.map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: ch.groupKey,
    lessons: getCppChapterSubLessons(ch).map((l) => ({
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
  assert.equal(chapterTargetUrl('cpp', homeNav), '/tutorials/cpp/home')

  const opsNav = navChapters.find((c) => c.slug === 'operators-strings')!
  assert.equal(chapterTargetUrl('cpp', opsNav), '/tutorials/cpp/operators-strings')
  assert.equal(lessonUrl('cpp', opsNav, opsNav.lessons[0]), '/tutorials/cpp/operators-strings')
  assert.equal(lessonUrl('cpp', opsNav, opsNav.lessons[1]), '/tutorials/cpp/operators-strings/exercises')
  assert.equal(lessonUrl('cpp', opsNav, opsNav.lessons[2]), '/tutorials/cpp/operators-strings/code-challenge')

  const clsNav = navChapters.find((c) => c.slug === 'classes-objects')!
  assert.equal(chapterTargetUrl('cpp', clsNav), '/tutorials/cpp/classes-objects')
  assert.equal(lessonUrl('cpp', clsNav, clsNav.lessons[1]), '/tutorials/cpp/classes-objects/exercises')
  assert.equal(lessonUrl('cpp', clsNav, clsNav.lessons[2]), '/tutorials/cpp/classes-objects/code-challenge')

  const polyNav = navChapters.find((c) => c.slug === 'polymorphism-virtual')!
  assert.equal(chapterTargetUrl('cpp', polyNav), '/tutorials/cpp/polymorphism-virtual')
  assert.equal(lessonUrl('cpp', polyNav, polyNav.lessons[1]), '/tutorials/cpp/polymorphism-virtual/exercises')
  assert.equal(lessonUrl('cpp', polyNav, polyNav.lessons[2]), '/tutorials/cpp/polymorphism-virtual/code-challenge')

  const vecNav = navChapters.find((c) => c.slug === 'std-vector-array')!
  assert.equal(chapterTargetUrl('cpp', vecNav), '/tutorials/cpp/std-vector-array')
  assert.equal(lessonUrl('cpp', vecNav, vecNav.lessons[1]), '/tutorials/cpp/std-vector-array/exercises')
  assert.equal(lessonUrl('cpp', vecNav, vecNav.lessons[2]), '/tutorials/cpp/std-vector-array/code-challenge')

  const spNav = navChapters.find((c) => c.slug === 'smart-pointers')!
  assert.equal(chapterTargetUrl('cpp', spNav), '/tutorials/cpp/smart-pointers')
  assert.equal(lessonUrl('cpp', spNav, spNav.lessons[1]), '/tutorials/cpp/smart-pointers/exercises')
  assert.equal(lessonUrl('cpp', spNav, spNav.lessons[2]), '/tutorials/cpp/smart-pointers/code-challenge')

  const rgNav = navChapters.find((c) => c.slug === 'ranges-concepts')!
  assert.equal(chapterTargetUrl('cpp', rgNav), '/tutorials/cpp/ranges-concepts')
  assert.equal(lessonUrl('cpp', rgNav, rgNav.lessons[1]), '/tutorials/cpp/ranges-concepts/exercises')
  assert.equal(lessonUrl('cpp', rgNav, rgNav.lessons[2]), '/tutorials/cpp/ranges-concepts/code-challenge')
})
