import test from 'node:test'
import assert from 'node:assert/strict'
import { HTML_GROUPS, HTML_CHAPTERS, getChapterSubLessons } from '../../content/html-w3'
import { buildSidebarSections, chapterTargetUrl, lessonUrl, type ChapterNav } from '../tutorial-types'
import { extractMetaDescription } from '../seo-text'

test('W3Schools HTML course places Home, Editors, Project I & II in exact positions', () => {
  const slugs = HTML_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'editors')
  assert.equal(slugs[3], 'basic')

  const stylesIdx = slugs.indexOf('styles')
  assert.equal(slugs[stylesIdx + 1], 'project-1')
  assert.equal(slugs[stylesIdx + 2], 'formatting')

  const cssIdx = slugs.indexOf('css')
  assert.equal(slugs[cssIdx + 1], 'project-2')
  assert.equal(slugs[cssIdx + 2], 'links')

  // No duplicate chapter slugs
  assert.equal(new Set(slugs).size, slugs.length)

  // Strictly ascending sortOrder 1..N
  HTML_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
  })
})

test('Single-page vs nested chapters produce W3Schools dropdown sub-lessons cleanly', () => {
  const singlePageSlugs = new Set(['home', 'editors', 'project-1', 'project-2'])

  for (const ch of HTML_CHAPTERS) {
    const subs = getChapterSubLessons(ch)
    if (singlePageSlugs.has(ch.slug)) {
      assert.equal(ch.isSinglePage, true, `${ch.slug} must be single-page`)
      assert.equal(subs.length, 0, `${ch.slug} must have 0 sub-lessons`)
      assert.ok(ch.quizzes.length >= 1, `${ch.slug} needs chapter-level quizzes`)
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

test('buildSidebarSections emits group header first and builds canonical W3 URLs', () => {
  const g1 = HTML_GROUPS[0]
  const navGroups = [{ id: 'g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = HTML_CHAPTERS.slice(0, 4).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'g1',
    lessons: getChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const basicNav = navChapters.find((c) => c.slug === 'basic')!
  assert.equal(chapterTargetUrl('html', basicNav), '/tutorials/html/basic')
  assert.equal(lessonUrl('html', basicNav, basicNav.lessons[0]), '/tutorials/html/basic')
  assert.equal(lessonUrl('html', basicNav, basicNav.lessons[1]), '/tutorials/html/basic/exercises')
  assert.equal(lessonUrl('html', basicNav, basicNav.lessons[2]), '/tutorials/html/basic/code-challenge')
})

test('extractMetaDescription strips [[solution]], [[tryit]], [[quiz]], and code blocks', () => {
  const md = `First clean sentence about HTML paragraphs.

\`\`\`html
<p>Code snippet</p>
\`\`\`

[[solution]]
Hidden solution text that must not leak.
[[/solution]]

[[quiz]]`

  const desc = extractMetaDescription(md, 'Fallback')
  assert.equal(desc, 'First clean sentence about HTML paragraphs.')
})
