import test from 'node:test'
import assert from 'node:assert/strict'
import {
  TAILWIND_GROUPS,
  TAILWIND_CHAPTERS,
  getTailwindChapterSubLessons,
} from '../../content/tailwind-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

test('Modern Tailwind CSS v4 course places Home first with unique ascending chapters', () => {
  const slugs = TAILWIND_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'setup-v4')
  assert.equal(slugs[3], 'colors-backgrounds')
  assert.equal(slugs[4], 'spacing-sizing')
  assert.equal(slugs[5], 'typography')
  assert.equal(slugs[6], 'borders-shadows')
  assert.equal(slugs[7], 'flexbox')
  assert.equal(slugs[8], 'grid')
  assert.equal(slugs[9], 'positioning-zindex')
  assert.equal(slugs[10], 'responsive-design')
  assert.equal(slugs[11], 'hover-focus-states')
  assert.equal(slugs[12], 'dark-mode')
  assert.equal(slugs[13], 'custom-theme')
  assert.equal(slugs[14], 'transitions-animations')
  assert.equal(slugs[15], 'forms-inputs')
  assert.equal(slugs[16], 'cards-navbars')
  assert.equal(slugs[17], 'reusable-patterns')
  assert.equal(slugs[18], 'best-practices')
  assert.equal(slugs[19], 'landing-page-project')

  assert.equal(slugs.length, 20)
  assert.equal(new Set(slugs).size, slugs.length)

  TAILWIND_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 5) {
      assert.equal(ch.groupKey, 'tw-basics', `${ch.slug} should be in tw-basics`)
    } else if (idx < 10) {
      assert.equal(ch.groupKey, 'tw-layout', `${ch.slug} should be in tw-layout`)
    } else if (idx < 15) {
      assert.equal(ch.groupKey, 'tw-responsive', `${ch.slug} should be in tw-responsive`)
    } else {
      assert.equal(ch.groupKey, 'tw-real-world', `${ch.slug} should be in tw-real-world`)
    }
  })
})

test('Tailwind single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'landing-page-project'])

  for (const ch of TAILWIND_CHAPTERS) {
    const subs = getTailwindChapterSubLessons(ch)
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

test('buildSidebarSections emits Tailwind group headers and canonical /tutorials/tailwind URLs', () => {
  const g1 = TAILWIND_GROUPS[0]
  const navGroups = [{ id: 'tw-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = TAILWIND_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'tw-g1',
    lessons: getTailwindChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const setupNav = navChapters.find((c) => c.slug === 'setup-v4')!
  assert.equal(chapterTargetUrl('tailwind', setupNav), '/tutorials/tailwind/setup-v4')
  assert.equal(lessonUrl('tailwind', setupNav, setupNav.lessons[0]), '/tutorials/tailwind/setup-v4')
  assert.equal(lessonUrl('tailwind', setupNav, setupNav.lessons[1]), '/tutorials/tailwind/setup-v4/exercises')
  assert.equal(lessonUrl('tailwind', setupNav, setupNav.lessons[2]), '/tutorials/tailwind/setup-v4/code-challenge')
})
