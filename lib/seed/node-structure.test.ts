import test from 'node:test'
import assert from 'node:assert/strict'
import {
  NODE_GROUPS,
  NODE_CHAPTERS,
  getNodeChapterSubLessons,
} from '../../content/node-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

test('Modern Node.js & Express course places Home first with unique ascending chapters', () => {
  const slugs = NODE_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'setup-nvm')
  assert.equal(slugs[3], 'modules-esm')
  assert.equal(slugs[4], 'npm-packages')
  assert.equal(slugs[5], 'fs-module')
  assert.equal(slugs[6], 'path-os')
  assert.equal(slugs[7], 'events-streams')
  assert.equal(slugs[8], 'buffers-binary')
  assert.equal(slugs[9], 'env-config')
  assert.equal(slugs[10], 'http-server')
  assert.equal(slugs[11], 'urls-query')
  assert.equal(slugs[12], 'http-methods')
  assert.equal(slugs[13], 'json-apis')
  assert.equal(slugs[14], 'async-errors')
  assert.equal(slugs[15], 'express-intro')
  assert.equal(slugs[16], 'express-routing')
  assert.equal(slugs[17], 'express-middleware')
  assert.equal(slugs[18], 'request-response')
  assert.equal(slugs[19], 'express-error-handler')
  assert.equal(slugs[20], 'rest-crud')
  assert.equal(slugs[21], 'input-validation')
  assert.equal(slugs[22], 'cors-security')
  assert.equal(slugs[23], 'auth-jwt')
  assert.equal(slugs[24], 'file-uploads')
  assert.equal(slugs[25], 'logging-debugging')
  assert.equal(slugs[26], 'testing-node')
  assert.equal(slugs[27], 'database-basics')
  assert.equal(slugs[28], 'deploy-best-practices')
  assert.equal(slugs[29], 'notes-api-project')

  assert.equal(slugs.length, 30)
  assert.equal(new Set(slugs).size, slugs.length)

  NODE_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 5) {
      assert.equal(ch.groupKey, 'node-basics', `${ch.slug} should be in node-basics`)
    } else if (idx < 15) {
      assert.equal(ch.groupKey, 'node-core', `${ch.slug} should be in node-core`)
    } else if (idx < 25) {
      assert.equal(ch.groupKey, 'node-express', `${ch.slug} should be in node-express`)
    } else {
      assert.equal(ch.groupKey, 'node-production', `${ch.slug} should be in node-production`)
    }
  })
})

test('Node.js single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'notes-api-project'])

  for (const ch of NODE_CHAPTERS) {
    const subs = getNodeChapterSubLessons(ch)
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

test('buildSidebarSections emits Node.js group headers and canonical /tutorials/nodejs URLs', () => {
  const g1 = NODE_GROUPS[0]
  const navGroups = [{ id: 'node-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = NODE_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'node-g1',
    lessons: getNodeChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const esmNav = navChapters.find((c) => c.slug === 'modules-esm')!
  assert.equal(chapterTargetUrl('nodejs', esmNav), '/tutorials/nodejs/modules-esm')
  assert.equal(lessonUrl('nodejs', esmNav, esmNav.lessons[0]), '/tutorials/nodejs/modules-esm')
  assert.equal(lessonUrl('nodejs', esmNav, esmNav.lessons[1]), '/tutorials/nodejs/modules-esm/exercises')
  assert.equal(lessonUrl('nodejs', esmNav, esmNav.lessons[2]), '/tutorials/nodejs/modules-esm/code-challenge')
})
