import test from 'node:test'
import assert from 'node:assert/strict'
import {
  NEXT_GROUPS,
  NEXT_CHAPTERS,
  getNextChapterSubLessons,
} from '../../content/next-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

test('Modern Next.js App Router course places Home first with unique ascending chapters', () => {
  const slugs = NEXT_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'setup-structure')
  assert.equal(slugs[3], 'routing-pages')
  assert.equal(slugs[4], 'navigation-links')
  assert.equal(slugs[5], 'server-components')
  assert.equal(slugs[6], 'client-components')
  assert.equal(slugs[7], 'loading-errors')
  assert.equal(slugs[8], 'not-found-templates')
  assert.equal(slugs[9], 'data-fetching')
  assert.equal(slugs[10], 'streaming-ssr')
  assert.equal(slugs[11], 'images-fonts')
  assert.equal(slugs[12], 'route-handlers')
  assert.equal(slugs[13], 'server-actions')
  assert.equal(slugs[14], 'revalidation-cache')
  assert.equal(slugs[15], 'proxy-middleware')
  assert.equal(slugs[16], 'metadata-seo')
  assert.equal(slugs[17], 'auth-sessions')
  assert.equal(slugs[18], 'env-config')
  assert.equal(slugs[19], 'database-prisma')
  assert.equal(slugs[20], 'performance-bundle')
  assert.equal(slugs[21], 'i18n-routing')
  assert.equal(slugs[22], 'testing-next')
  assert.equal(slugs[23], 'deploy-vercel')
  assert.equal(slugs[24], 'blog-capstone-project')

  assert.equal(slugs.length, 25)
  assert.equal(new Set(slugs).size, slugs.length)

  NEXT_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 5) {
      assert.equal(ch.groupKey, 'next-basics', `${ch.slug} should be in next-basics`)
    } else if (idx < 12) {
      assert.equal(ch.groupKey, 'next-rendering', `${ch.slug} should be in next-rendering`)
    } else if (idx < 20) {
      assert.equal(ch.groupKey, 'next-fullstack', `${ch.slug} should be in next-fullstack`)
    } else {
      assert.equal(ch.groupKey, 'next-production', `${ch.slug} should be in next-production`)
    }
  })
})

test('Next.js single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'blog-capstone-project'])

  for (const ch of NEXT_CHAPTERS) {
    const subs = getNextChapterSubLessons(ch)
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

test('buildSidebarSections emits Next.js group headers and canonical /tutorials/nextjs URLs', () => {
  const g1 = NEXT_GROUPS[0]
  const navGroups = [{ id: 'next-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = NEXT_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'next-g1',
    lessons: getNextChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const routingNav = navChapters.find((c) => c.slug === 'routing-pages')!
  assert.equal(chapterTargetUrl('nextjs', routingNav), '/tutorials/nextjs/routing-pages')
  assert.equal(lessonUrl('nextjs', routingNav, routingNav.lessons[0]), '/tutorials/nextjs/routing-pages')
  assert.equal(lessonUrl('nextjs', routingNav, routingNav.lessons[1]), '/tutorials/nextjs/routing-pages/exercises')
  assert.equal(lessonUrl('nextjs', routingNav, routingNav.lessons[2]), '/tutorials/nextjs/routing-pages/code-challenge')
})
