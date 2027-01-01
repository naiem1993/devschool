import test from 'node:test'
import assert from 'node:assert/strict'
import {
  SASS_GROUPS,
  SASS_CHAPTERS,
  getSassChapterSubLessons,
} from '../../content/sass-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

function stripCodeFences(md: string): string {
  return md.replace(/```[\s\S]*?```/g, '')
}

test('Sass course places Home first with 15 unique ascending chapters across 3 groups', () => {
  const slugs = SASS_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'setup-compilation')
  assert.equal(slugs[3], 'variables-scope')
  assert.equal(slugs[4], 'nesting-parent-selector')
  assert.equal(slugs[5], 'partials-use-forward')
  assert.equal(slugs[6], 'mixins-include')
  assert.equal(slugs[7], 'extend-inheritance')
  assert.equal(slugs[8], 'operators-functions')
  assert.equal(slugs[9], 'lists-maps')
  assert.equal(slugs[10], 'conditionals-if-else')
  assert.equal(slugs[11], 'loops-each-for-while')
  assert.equal(slugs[12], 'builtin-modules')
  assert.equal(slugs[13], 'architecture-best-practices')
  assert.equal(slugs[14], 'design-system-project')

  assert.equal(slugs.length, 15)
  assert.equal(new Set(slugs).size, slugs.length)

  SASS_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 5) {
      assert.equal(ch.groupKey, 'sass-basics', `${ch.slug} should be in sass-basics`)
    } else if (idx < 10) {
      assert.equal(ch.groupKey, 'sass-modular', `${ch.slug} should be in sass-modular`)
    } else {
      assert.equal(ch.groupKey, 'sass-pro', `${ch.slug} should be in sass-pro`)
    }
  })
})

test('Sass single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'design-system-project'])

  for (const ch of SASS_CHAPTERS) {
    const subs = getSassChapterSubLessons(ch)
    if (singlePageSlugs.has(ch.slug)) {
      assert.equal(ch.isSinglePage, true, `${ch.slug} must be single-page`)
      assert.equal(subs.length, 0, `${ch.slug} must have 0 sub-lessons`)
      assert.ok(ch.quizzes.length >= 1, `${ch.slug} needs chapter-level quizzes`)
      assert.equal(/^#\s+/m.test(stripCodeFences(ch.contentBn)), false, `${ch.slug} BN has forbidden H1`)
      assert.equal(/^#\s+/m.test(stripCodeFences(ch.contentEn)), false, `${ch.slug} EN has forbidden H1`)
    } else {
      assert.equal(ch.isSinglePage, false, `${ch.slug} must be nested`)
      assert.equal(subs.length, 3, `${ch.slug} should have [Lesson, Exercises, Code Challenge]`)
      assert.equal(subs[0].slug, ch.slug)
      assert.equal(subs[1].slug, 'exercises')
      assert.equal(subs[2].slug, 'code-challenge')

      assert.ok(subs[0].quizzes.length >= 1, `${ch.slug} main lesson needs quizzes`)
      assert.equal(subs[2].quizzes.length, 0, `${ch.slug} code challenge must have 0 quizzes`)

      for (const sub of subs) {
        assert.ok(sub.titleBn.trim().length > 0)
        assert.ok(sub.titleEn.trim().length > 0)
        assert.ok(sub.contentBn.trim().length > 0)
        assert.ok(sub.contentEn.trim().length > 0)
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

test('buildSidebarSections emits Sass group headers and canonical /tutorials/sass URLs', () => {
  const g1 = SASS_GROUPS[0]
  const navGroups = [{ id: 'sass-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = SASS_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'sass-g1',
    lessons: getSassChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const varNav = navChapters.find((c) => c.slug === 'variables-scope')!
  assert.equal(chapterTargetUrl('sass', varNav), '/tutorials/sass/variables-scope')
  assert.equal(lessonUrl('sass', varNav, varNav.lessons[0]), '/tutorials/sass/variables-scope')
  assert.equal(lessonUrl('sass', varNav, varNav.lessons[1]), '/tutorials/sass/variables-scope/exercises')
  assert.equal(lessonUrl('sass', varNav, varNav.lessons[2]), '/tutorials/sass/variables-scope/code-challenge')
})
