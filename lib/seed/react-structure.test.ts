import test from 'node:test'
import assert from 'node:assert/strict'
import { REACT_GROUPS, REACT_CHAPTERS, getReactChapterSubLessons } from '../../content/react-w3'
import { buildSidebarSections, chapterTargetUrl, lessonUrl, type ChapterNav } from '../tutorial-types'

test('Modern W3Schools React course places Home first with unique ascending chapters', () => {
  const slugs = REACT_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'get-started')
  assert.equal(slugs[3], 'jsx')
  assert.equal(slugs[4], 'components')
  assert.equal(slugs[5], 'props')
  assert.equal(slugs[6], 'conditionals')
  assert.equal(slugs[7], 'lists-keys')
  assert.equal(slugs[8], 'events')
  assert.equal(slugs[9], 'styling')
  assert.equal(slugs[10], 'use-state')
  assert.equal(slugs[11], 'state-updates')
  assert.equal(slugs[12], 'forms')
  assert.equal(slugs[13], 'lifting-state')
  assert.equal(slugs[14], 'use-effect')
  assert.equal(slugs[15], 'effect-cleanup')
  assert.equal(slugs[16], 'data-fetching')
  assert.equal(slugs[17], 'use-ref')
  assert.equal(slugs[18], 'use-context')
  assert.equal(slugs[19], 'use-reducer')
  assert.equal(slugs[20], 'custom-hooks')
  assert.equal(slugs[21], 'rules-of-hooks')
  assert.equal(slugs[22], 'composition-children')
  assert.equal(slugs[23], 'use-memo')
  assert.equal(slugs[24], 'use-callback')
  assert.equal(slugs[25], 'react-router-basics')
  assert.equal(slugs[26], 'dynamic-routes')
  assert.equal(slugs[27], 'navigation-layouts')
  assert.equal(slugs[28], 'error-boundaries')
  assert.equal(slugs[29], 'react-19-features')
  assert.equal(slugs[30], 'react-typescript')
  assert.equal(slugs[31], 'state-architecture')
  assert.equal(slugs[32], 'testing-basics')
  assert.equal(slugs[33], 'best-practices')
  assert.equal(slugs[34], 'task-board-project')

  assert.equal(slugs.length, 35)
  assert.equal(new Set(slugs).size, slugs.length)

  REACT_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 10) {
      assert.equal(ch.groupKey, 'react-basics', `${ch.slug} should be in react-basics`)
    } else if (idx < 20) {
      assert.equal(ch.groupKey, 'react-state', `${ch.slug} should be in react-state`)
    } else if (idx < 30) {
      assert.equal(ch.groupKey, 'react-advanced', `${ch.slug} should be in react-advanced`)
    } else {
      assert.equal(ch.groupKey, 'react-real-world', `${ch.slug} should be in react-real-world`)
    }
  })
})

test('React single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'task-board-project'])

  for (const ch of REACT_CHAPTERS) {
    const subs = getReactChapterSubLessons(ch)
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

test('buildSidebarSections emits React group headers and canonical /tutorials/react URLs', () => {
  const g1 = REACT_GROUPS[0]
  const navGroups = [{ id: 'react-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = REACT_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'react-g1',
    lessons: getReactChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const jsxNav = navChapters.find((c) => c.slug === 'jsx')!
  assert.equal(chapterTargetUrl('react', jsxNav), '/tutorials/react/jsx')
  assert.equal(lessonUrl('react', jsxNav, jsxNav.lessons[0]), '/tutorials/react/jsx')
  assert.equal(lessonUrl('react', jsxNav, jsxNav.lessons[1]), '/tutorials/react/jsx/exercises')
  assert.equal(lessonUrl('react', jsxNav, jsxNav.lessons[2]), '/tutorials/react/jsx/code-challenge')
})
