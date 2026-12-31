import test from 'node:test'
import assert from 'node:assert/strict'
import {
  GIT_GROUPS,
  GIT_CHAPTERS,
  getGitChapterSubLessons,
} from '../../content/git-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

function stripCodeFences(md: string): string {
  return md.replace(/```[\s\S]*?```/g, '')
}

test('Git & GitHub course places Home first with unique ascending chapters', () => {
  const slugs = GIT_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'setup-init')
  assert.equal(slugs[3], 'staging-commits')
  assert.equal(slugs[4], 'status-log-diff')
  assert.equal(slugs[5], 'branching-basics')
  assert.equal(slugs[6], 'merging-conflicts')
  assert.equal(slugs[7], 'remotes-github')
  assert.equal(slugs[8], 'cloning-forking-pr')
  assert.equal(slugs[9], 'undo-restore-reset')
  assert.equal(slugs[10], 'rebase-squash')
  assert.equal(slugs[11], 'stash-cherrypick-tags')
  assert.equal(slugs[12], 'github-actions-ci')
  assert.equal(slugs[13], 'team-workflows-best-practices')
  assert.equal(slugs[14], 'open-source-pr-project')

  assert.equal(slugs.length, 15)
  assert.equal(new Set(slugs).size, slugs.length)

  GIT_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 5) {
      assert.equal(ch.groupKey, 'git-basics', `${ch.slug} should be in git-basics`)
    } else if (idx < 10) {
      assert.equal(ch.groupKey, 'git-collab', `${ch.slug} should be in git-collab`)
    } else {
      assert.equal(ch.groupKey, 'git-pro', `${ch.slug} should be in git-pro`)
    }
  })
})

test('Git single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'open-source-pr-project'])

  for (const ch of GIT_CHAPTERS) {
    const subs = getGitChapterSubLessons(ch)
    if (singlePageSlugs.has(ch.slug)) {
      assert.equal(ch.isSinglePage, true, `${ch.slug} must be single-page`)
      assert.equal(subs.length, 0, `${ch.slug} must have 0 sub-lessons`)
      assert.ok(ch.quizzes.length >= 1, `${ch.slug} needs chapter-level quizzes`)
      assert.equal(/^#\s+/m.test(stripCodeFences(ch.contentBn)), false, `${ch.slug} BN has forbidden H1`)
      assert.equal(/^#\s+/m.test(stripCodeFences(ch.contentEn)), false, `${ch.slug} EN has forbidden H1`)
      for (const q of ch.quizzes) {
        assert.equal(
          q.options.filter((o) => o.isCorrect).length,
          1,
          `${ch.slug} quiz must have exactly 1 correct option`
        )
      }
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

test('buildSidebarSections emits Git group headers and canonical /tutorials/git URLs', () => {
  const g1 = GIT_GROUPS[0]
  const navGroups = [{ id: 'git-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = GIT_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'git-g1',
    lessons: getGitChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const introNav = navChapters.find((c) => c.slug === 'introduction')!
  assert.equal(chapterTargetUrl('git', introNav), '/tutorials/git/introduction')
  assert.equal(lessonUrl('git', introNav, introNav.lessons[0]), '/tutorials/git/introduction')
  assert.equal(lessonUrl('git', introNav, introNav.lessons[1]), '/tutorials/git/introduction/exercises')
  assert.equal(lessonUrl('git', introNav, introNav.lessons[2]), '/tutorials/git/introduction/code-challenge')
})
