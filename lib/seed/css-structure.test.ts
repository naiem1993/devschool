import test from 'node:test'
import assert from 'node:assert/strict'
import { CSS_GROUPS, CSS_CHAPTERS, getCssChapterSubLessons } from '../../content/css-w3'
import { buildSidebarSections, chapterTargetUrl, lessonUrl, type ChapterNav } from '../tutorial-types'

test('W3Schools CSS course places Home first with unique ascending chapters', () => {
  const slugs = CSS_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'syntax')
  assert.equal(slugs[3], 'selectors')
  assert.equal(slugs[4], 'how-to')
  assert.equal(slugs[5], 'comments')
  assert.equal(slugs[6], 'colors')
  assert.equal(slugs[7], 'backgrounds')
  assert.equal(slugs[8], 'borders')
  assert.equal(slugs[9], 'margins')
  assert.equal(slugs[10], 'padding')
  assert.equal(slugs[11], 'height-width')
  assert.equal(slugs[12], 'box-model')
  assert.equal(slugs[13], 'outline')
  assert.equal(slugs[14], 'text')
  assert.equal(slugs[15], 'fonts')
  assert.equal(slugs[16], 'icons')
  assert.equal(slugs[17], 'links')
  assert.equal(slugs[18], 'lists')
  assert.equal(slugs[19], 'tables')

  assert.equal(new Set(slugs).size, slugs.length)

  CSS_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
  })
})

test('CSS single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'project-1', 'project-2'])

  for (const ch of CSS_CHAPTERS) {
    const subs = getCssChapterSubLessons(ch)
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

test('buildSidebarSections emits CSS group headers and canonical /tutorials/css URLs', () => {
  const g1 = CSS_GROUPS[0]
  const navGroups = [{ id: 'css-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = CSS_CHAPTERS.slice(0, 4).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'css-g1',
    lessons: getCssChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const syntaxNav = navChapters.find((c) => c.slug === 'syntax')!
  assert.equal(chapterTargetUrl('css', syntaxNav), '/tutorials/css/syntax')
  assert.equal(lessonUrl('css', syntaxNav, syntaxNav.lessons[0]), '/tutorials/css/syntax')
  assert.equal(lessonUrl('css', syntaxNav, syntaxNav.lessons[1]), '/tutorials/css/syntax/exercises')
  assert.equal(lessonUrl('css', syntaxNav, syntaxNav.lessons[2]), '/tutorials/css/syntax/code-challenge')
})
