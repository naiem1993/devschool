import test from 'node:test'
import assert from 'node:assert/strict'
import { JS_GROUPS, JS_CHAPTERS, getJsChapterSubLessons } from '../../content/js-w3'
import { buildSidebarSections, chapterTargetUrl, lessonUrl, type ChapterNav } from '../tutorial-types'

test('W3Schools JavaScript course places Home first with unique ascending chapters', () => {
  const slugs = JS_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'where-to')
  assert.equal(slugs[3], 'output')
  assert.equal(slugs[4], 'statements')
  assert.equal(slugs[5], 'syntax')
  assert.equal(slugs[6], 'comments')
  assert.equal(slugs[7], 'variables')
  assert.equal(slugs[8], 'let')
  assert.equal(slugs[9], 'const')
  assert.equal(slugs[10], 'operators')
  assert.equal(slugs[11], 'arithmetic')
  assert.equal(slugs[12], 'assignment')
  assert.equal(slugs[13], 'data-types')
  assert.equal(slugs[14], 'functions')
  assert.equal(slugs[15], 'objects')
  assert.equal(slugs[16], 'events')
  assert.equal(slugs[17], 'strings')
  assert.equal(slugs[18], 'string-methods')
  assert.equal(slugs[19], 'template-literals')
  assert.equal(slugs[20], 'numbers')
  assert.equal(slugs[21], 'arrays')
  assert.equal(slugs[22], 'array-methods')
  assert.equal(slugs[23], 'array-iteration')
  assert.equal(slugs[24], 'dates')
  assert.equal(slugs[25], 'math')
  assert.equal(slugs[26], 'booleans')
  assert.equal(slugs[27], 'comparisons')
  assert.equal(slugs[28], 'if-else')
  assert.equal(slugs[29], 'switch')
  assert.equal(slugs[30], 'loop-for')
  assert.equal(slugs[31], 'loop-while')
  assert.equal(slugs[32], 'break')
  assert.equal(slugs[33], 'scope')
  assert.equal(slugs[34], 'hoisting')
  assert.equal(slugs[35], 'arrow-functions')
  assert.equal(slugs[36], 'destructuring')
  assert.equal(slugs[37], 'spread-rest')
  assert.equal(slugs[38], 'json')
  assert.equal(slugs[39], 'error-handling')
  assert.equal(slugs[40], 'callbacks')
  assert.equal(slugs[41], 'promises')
  assert.equal(slugs[42], 'async-await')
  assert.equal(slugs[43], 'dom-intro')
  assert.equal(slugs[44], 'dom-selectors')
  assert.equal(slugs[45], 'dom-html-css')
  assert.equal(slugs[46], 'dom-events')
  assert.equal(slugs[47], 'fetch-api')
  assert.equal(slugs[48], 'local-storage')
  assert.equal(slugs[49], 'todo-project')

  assert.equal(slugs.length, 50)
  assert.equal(new Set(slugs).size, slugs.length)

  JS_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 25) {
      assert.equal(ch.groupKey, 'js-tutorial', `${ch.slug} should be in js-tutorial`)
    } else if (idx < 35) {
      assert.equal(ch.groupKey, 'js-logic', `${ch.slug} should be in js-logic`)
    } else if (idx < 43) {
      assert.equal(ch.groupKey, 'js-modern', `${ch.slug} should be in js-modern`)
    } else {
      assert.equal(ch.groupKey, 'js-dom', `${ch.slug} should be in js-dom`)
    }
  })
})

test('JS single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'todo-project'])

  for (const ch of JS_CHAPTERS) {
    const subs = getJsChapterSubLessons(ch)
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
      }
    }
  }
})

test('buildSidebarSections emits JS group headers and canonical /tutorials/javascript URLs', () => {
  const g1 = JS_GROUPS[0]
  const navGroups = [{ id: 'js-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = JS_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'js-g1',
    lessons: getJsChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const outputNav = navChapters.find((c) => c.slug === 'output')!
  assert.equal(chapterTargetUrl('javascript', outputNav), '/tutorials/javascript/output')
  assert.equal(lessonUrl('javascript', outputNav, outputNav.lessons[0]), '/tutorials/javascript/output')
  assert.equal(lessonUrl('javascript', outputNav, outputNav.lessons[1]), '/tutorials/javascript/output/exercises')
  assert.equal(lessonUrl('javascript', outputNav, outputNav.lessons[2]), '/tutorials/javascript/output/code-challenge')
})
