import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PYTHON_GROUPS,
  PYTHON_CHAPTERS,
  getPythonChapterSubLessons,
} from '../../content/python-w3'
import {
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
  type ChapterNav,
} from '../tutorial-types'

function stripCodeFences(md: string): string {
  return md.replace(/```[\s\S]*?```/g, '')
}

test('Python 3 course places Home first with unique ascending chapters', () => {
  const slugs = PYTHON_CHAPTERS.map((c) => c.slug)
  assert.equal(slugs[0], 'home')
  assert.equal(slugs[1], 'introduction')
  assert.equal(slugs[2], 'syntax-indentation')
  assert.equal(slugs[3], 'variables-types')
  assert.equal(slugs[4], 'numbers-math')
  assert.equal(slugs[5], 'strings-slicing')
  assert.equal(slugs[6], 'string-methods-fstrings')
  assert.equal(slugs[7], 'booleans-operators')
  assert.equal(slugs[8], 'if-else-match')
  assert.equal(slugs[9], 'user-input-casting')
  assert.equal(slugs[10], 'lists-basics')
  assert.equal(slugs[11], 'list-methods-slicing')
  assert.equal(slugs[12], 'tuples-sets')
  assert.equal(slugs[13], 'dictionaries')
  assert.equal(slugs[14], 'for-loops-range')
  assert.equal(slugs[15], 'while-break-continue')
  assert.equal(slugs[16], 'comprehensions')
  assert.equal(slugs[17], 'functions-params')
  assert.equal(slugs[18], 'scope-lambda')
  assert.equal(slugs[19], 'type-hints')
  assert.equal(slugs[20], 'error-handling')
  assert.equal(slugs[21], 'modules-packages')
  assert.equal(slugs[22], 'venv-pip')
  assert.equal(slugs[23], 'file-io-pathlib')
  assert.equal(slugs[24], 'json-csv')
  assert.equal(slugs[25], 'classes-objects')
  assert.equal(slugs[26], 'inheritance-dunder')
  assert.equal(slugs[27], 'dataclasses-enums')
  assert.equal(slugs[28], 'iterators-generators')
  assert.equal(slugs[29], 'decorators-closures')
  assert.equal(slugs[30], 'datetime-timezone')
  assert.equal(slugs[31], 'regex-re')
  assert.equal(slugs[32], 'http-apis')
  assert.equal(slugs[33], 'async-asyncio')
  assert.equal(slugs[34], 'testing-pytest')
  assert.equal(slugs[35], 'sqlite-python')
  assert.equal(slugs[36], 'fastapi-intro')
  assert.equal(slugs[37], 'cli-env-secrets')
  assert.equal(slugs[38], 'best-practices-lint')
  assert.equal(slugs[39], 'expense-cli-project')

  assert.equal(slugs.length, 40)
  assert.equal(new Set(slugs).size, slugs.length)

  PYTHON_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.sortOrder, idx + 1)
    if (idx < 10) {
      assert.equal(ch.groupKey, 'py-basics', `${ch.slug} should be in py-basics`)
    } else if (idx < 20) {
      assert.equal(ch.groupKey, 'py-structures', `${ch.slug} should be in py-structures`)
    } else if (idx < 30) {
      assert.equal(ch.groupKey, 'py-intermediate', `${ch.slug} should be in py-intermediate`)
    } else {
      assert.equal(ch.groupKey, 'py-real-world', `${ch.slug} should be in py-real-world`)
    }
  })
})

test('Python single-page vs nested chapters produce [Lesson, Exercises, Code Challenge]', () => {
  const singlePageSlugs = new Set(['home', 'expense-cli-project'])

  for (const ch of PYTHON_CHAPTERS) {
    const subs = getPythonChapterSubLessons(ch)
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

test('buildSidebarSections emits Python group headers and canonical /tutorials/python URLs', () => {
  const g1 = PYTHON_GROUPS[0]
  const navGroups = [{ id: 'py-g1', title: g1.titleEn, sortOrder: g1.sortOrder }]
  const navChapters: ChapterNav[] = PYTHON_CHAPTERS.slice(0, 5).map((ch) => ({
    id: ch.slug,
    slug: ch.slug,
    title: ch.titleEn,
    sortOrder: ch.sortOrder,
    groupId: 'py-g1',
    lessons: getPythonChapterSubLessons(ch).map((l) => ({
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
  assert.equal(chapterTargetUrl('python', introNav), '/tutorials/python/introduction')
  assert.equal(lessonUrl('python', introNav, introNav.lessons[0]), '/tutorials/python/introduction')
  assert.equal(lessonUrl('python', introNav, introNav.lessons[1]), '/tutorials/python/introduction/exercises')
  assert.equal(lessonUrl('python', introNav, introNav.lessons[2]), '/tutorials/python/introduction/code-challenge')
})
