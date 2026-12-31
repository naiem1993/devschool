import test from 'node:test'
import assert from 'node:assert/strict'
import {
  SQL_GROUPS,
  SQL_CHAPTERS,
  getSqlChapterSubLessons,
} from '../../content/sql-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

test('SQL & PostgreSQL course places Home first with unique ascending chapters', () => {
  const slugs = SQL_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'select-basics')
  assert.equal(slugs[3], 'distinct-alias')
  assert.equal(slugs[4], 'where-filtering')
  assert.equal(slugs[5], 'and-or-not')
  assert.equal(slugs[6], 'order-limit')
  assert.equal(slugs[7], 'between-in-like')
  assert.equal(slugs[8], 'null-values')
  assert.equal(slugs[9], 'insert-update-delete')
  assert.equal(slugs[10], 'aggregate-functions')
  assert.equal(slugs[11], 'group-by-having')
  assert.equal(slugs[12], 'primary-foreign-keys')
  assert.equal(slugs[13], 'inner-join')
  assert.equal(slugs[14], 'left-right-full-join')
  assert.equal(slugs[15], 'self-cross-joins')
  assert.equal(slugs[16], 'union-set-ops')
  assert.equal(slugs[17], 'case-when')
  assert.equal(slugs[18], 'data-types')
  assert.equal(slugs[19], 'create-alter-table')
  assert.equal(slugs[20], 'constraints')
  assert.equal(slugs[21], 'subqueries')
  assert.equal(slugs[22], 'ctes-with')
  assert.equal(slugs[23], 'window-functions')
  assert.equal(slugs[24], 'indexes-explain')
  assert.equal(slugs[25], 'transactions-acid')
  assert.equal(slugs[26], 'views-functions')
  assert.equal(slugs[27], 'jsonb-postgres')
  assert.equal(slugs[28], 'security-injection')
  assert.equal(slugs[29], 'ecommerce-db-project')

  assert.equal(slugs.length, 30)
  assert.equal(new Set(slugs).size, slugs.length)

  SQL_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 10) {
      assert.equal(ch.groupKey, 'sql-basics', `${ch.slug} should be in sql-basics`)
    } else if (idx < 18) {
      assert.equal(ch.groupKey, 'sql-joins', `${ch.slug} should be in sql-joins`)
    } else if (idx < 25) {
      assert.equal(ch.groupKey, 'sql-postgres', `${ch.slug} should be in sql-postgres`)
    } else {
      assert.equal(ch.groupKey, 'sql-real-world', `${ch.slug} should be in sql-real-world`)
    }
  })
})

test('SQL single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'ecommerce-db-project'])

  for (const ch of SQL_CHAPTERS) {
    const subs = getSqlChapterSubLessons(ch)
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

test('buildSidebarSections emits SQL group headers and canonical /tutorials/sql URLs', () => {
  const g1 = SQL_GROUPS[0]
  const navGroups = [{ id: 'sql-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = SQL_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'sql-g1',
    lessons: getSqlChapterSubLessons(ch).map((l) => ({
      id: `${ch.slug}-${l.slug}`,
      slug: l.slug,
      title: l.titleEn,
      sortOrder: l.sortOrder,
    })),
  }))

  const sections = buildSidebarSections(navGroups, navChapters)
  assert.equal(sections[0].type, 'group')
  assert.equal(sections[1].type, 'chapter')

  const selectNav = navChapters.find((c) => c.slug === 'select-basics')!
  assert.equal(chapterTargetUrl('sql', selectNav), '/tutorials/sql/select-basics')
  assert.equal(lessonUrl('sql', selectNav, selectNav.lessons[0]), '/tutorials/sql/select-basics')
  assert.equal(lessonUrl('sql', selectNav, selectNav.lessons[1]), '/tutorials/sql/select-basics/exercises')
  assert.equal(lessonUrl('sql', selectNav, selectNav.lessons[2]), '/tutorials/sql/select-basics/code-challenge')
})
