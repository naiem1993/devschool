import test from 'node:test'
import assert from 'node:assert/strict'
import {
  BOOTSTRAP_GROUPS,
  BOOTSTRAP_CHAPTERS,
  getBootstrapChapterSubLessons,
} from '../../content/bootstrap-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

function stripCodeFences(md: string): string {
  return md.replace(/```[\s\S]*?```/g, '')
}

test('Bootstrap 5 course places Home first with 25 unique ascending chapters across 4 groups', () => {
  const slugs = BOOTSTRAP_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'get-started')
  assert.equal(slugs[2], 'containers')
  assert.equal(slugs[3], 'grid-basic')
  assert.equal(slugs[4], 'typography')
  assert.equal(slugs[5], 'colors')
  assert.equal(slugs[6], 'tables')
  assert.equal(slugs[7], 'images-alerts')
  assert.equal(slugs[8], 'buttons-badges')
  assert.equal(slugs[9], 'progress-spinners')
  assert.equal(slugs[10], 'cards')
  assert.equal(slugs[11], 'dropdowns-collapse')
  assert.equal(slugs[12], 'navs-tabs')
  assert.equal(slugs[13], 'navbar')
  assert.equal(slugs[14], 'carousel-modal')
  assert.equal(slugs[15], 'forms-inputs')
  assert.equal(slugs[16], 'select-checks-range')
  assert.equal(slugs[17], 'form-validation')
  assert.equal(slugs[18], 'flex-utilities')
  assert.equal(slugs[19], 'spacing-sizing-helpers')
  assert.equal(slugs[20], 'grid-breakpoints')
  assert.equal(slugs[21], 'grid-advanced')
  assert.equal(slugs[22], 'icons-customization')
  assert.equal(slugs[23], 'best-practices')
  assert.equal(slugs[24], 'portfolio-dashboard-project')

  assert.equal(slugs.length, 25)
  assert.equal(new Set(slugs).size, slugs.length)

  BOOTSTRAP_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 7) {
      assert.equal(ch.groupKey, 'bs-basics', `${ch.slug} should be in bs-basics`)
    } else if (idx < 15) {
      assert.equal(ch.groupKey, 'bs-components', `${ch.slug} should be in bs-components`)
    } else if (idx < 20) {
      assert.equal(ch.groupKey, 'bs-forms-utils', `${ch.slug} should be in bs-forms-utils`)
    } else {
      assert.equal(ch.groupKey, 'bs-grid-project', `${ch.slug} should be in bs-grid-project`)
    }
  })
})

test('Bootstrap single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'portfolio-dashboard-project'])

  for (const ch of BOOTSTRAP_CHAPTERS) {
    const subs = getBootstrapChapterSubLessons(ch)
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
      assert.ok(subs[1].quizzes.length >= 1, `${ch.slug} exercises needs quizzes`)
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

test('buildSidebarSections emits Bootstrap group headers and canonical /tutorials/bootstrap URLs', () => {
  const g1 = BOOTSTRAP_GROUPS[0]
  const navGroups = [{ id: 'bs-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = BOOTSTRAP_CHAPTERS.slice(0, 7).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'bs-g1',
    lessons: getBootstrapChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const gridNav = navChapters.find((c) => c.slug === 'grid-basic')!
  assert.equal(chapterTargetUrl('bootstrap', gridNav), '/tutorials/bootstrap/grid-basic')
  assert.equal(lessonUrl('bootstrap', gridNav, gridNav.lessons[0]), '/tutorials/bootstrap/grid-basic')
  assert.equal(lessonUrl('bootstrap', gridNav, gridNav.lessons[1]), '/tutorials/bootstrap/grid-basic/exercises')
  assert.equal(lessonUrl('bootstrap', gridNav, gridNav.lessons[2]), '/tutorials/bootstrap/grid-basic/code-challenge')
})
