import test from 'node:test'
import assert from 'node:assert/strict'
import {
  VUE_GROUPS,
  VUE_CHAPTERS,
  getVueChapterSubLessons,
} from '../../content/vue-w3'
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

test('Vue.js 3 course places Home first with 25 unique ascending chapters across 4 groups', () => {
  const slugs = VUE_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs.length, 25)
  assert.equal(slugs[slugs.length - 1], 'task-board-project')
  assert.equal(new Set(slugs).size, slugs.length)
  assert.equal(VUE_GROUPS.length, 4)

  VUE_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    const expectedGroup =
      idx < 7
        ? 'vue-basics'
        : idx < 15
          ? 'vue-components'
          : idx < 20
            ? 'vue-composition'
            : 'vue-pro'
    assert.equal(
      ch.groupKey,
      expectedGroup,
      `${ch.slug} (index ${idx}) should belong to ${expectedGroup}`
    )
  })
})

test('Vue 3 single-page vs nested chapters produce [Lesson, Exercises, Code Challenge] with 2+ quizzes', () => {
  const singlePageSlugs = new Set(['home', 'task-board-project'])

  for (const ch of VUE_CHAPTERS) {
    const subs = getVueChapterSubLessons(ch)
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

test('buildSidebarSections emits Vue group headers and canonical /tutorials/vue URLs', () => {
  const navGroups = VUE_GROUPS.map((g) => ({
    id: g.key,
    title: g.titleEn,
    sortOrder: g.sortOrder,
  }))
  const navChapters: ChapterNav[] = VUE_CHAPTERS.map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: ch.groupKey,
    lessons: getVueChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')
  for (const g of VUE_GROUPS) {
    assert.ok(
      sections.some((s) => s.type === 'group' && s.group.id === g.key),
      `Sidebar should include ${g.key} group divider`
    )
  }

  const evNav = navChapters.find((c) => c.slug === 'events-v-for')!
  assert.equal(chapterTargetUrl('vue', evNav), '/tutorials/vue/events-v-for')
  assert.equal(lessonUrl('vue', evNav, evNav.lessons[0]), '/tutorials/vue/events-v-for')
  assert.equal(lessonUrl('vue', evNav, evNav.lessons[1]), '/tutorials/vue/events-v-for/exercises')
  assert.equal(lessonUrl('vue', evNav, evNav.lessons[2]), '/tutorials/vue/events-v-for/code-challenge')

  const routerNav = navChapters.find((c) => c.slug === 'vue-router-basics')!
  assert.equal(chapterTargetUrl('vue', routerNav), '/tutorials/vue/vue-router-basics')
  assert.equal(lessonUrl('vue', routerNav, routerNav.lessons[2]), '/tutorials/vue/vue-router-basics/code-challenge')

  const capNav = navChapters.find((c) => c.slug === 'task-board-project')!
  assert.equal(capNav.lessons.length, 0)
  assert.equal(chapterTargetUrl('vue', capNav), '/tutorials/vue/task-board-project')
})
