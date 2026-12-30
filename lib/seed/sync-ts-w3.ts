import prisma from '@/lib/prisma'
import { TS_GROUPS, TS_CHAPTERS, getTsChapterSubLessons } from '@/content/ts-w3'

const TUTORIAL_SLUG = 'typescript'
const TUTORIAL_DATA = {
  titleBn: 'TypeScript টিউটোরিয়াল',
  titleEn: 'TypeScript Tutorial',
  descriptionBn:
    'সহজ বাংলায় আধুনিক TypeScript শিখুন — বেসিক টাইপ, ইন্টারফেস, ইউনিয়ন, ন্যারোয়িং, জেনেরিক্স ও ইউটিলিটি টাইপসহ অনুশীলনী এবং কোড চ্যালেঞ্জ।',
  descriptionEn:
    'Learn modern TypeScript step by step — core types, interfaces, unions, narrowing, generics, utility types, real-world patterns, exercises, and code challenges.',
  icon: '📘',
  difficulty: 'beginner',
  duration: 210,
  isPublished: true,
  isActive: true,
}

export type SyncTsW3Result = {
  tutorialId: string
  tutorialSlug: string
  groupsCount: number
  chaptersCount: number
  lessonsCount: number
  quizzesCount: number
  removedChaptersCount: number
  removedGroupsCount: number
  syncedSlugs: string[]
}

async function runInChunks<T, R>(
  items: T[],
  chunkSize: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = []
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize)
    const chunkRes = await Promise.all(chunk.map(fn))
    results.push(...chunkRes)
  }
  return results
}

export async function syncTsW3Course(options?: {
  clean?: boolean
  slugs?: string[]
  offset?: number
  limit?: number
}): Promise<SyncTsW3Result> {
  const clean = Boolean(options?.clean)
  const filterSlugs = (options?.slugs ?? [])
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)

  let targetChapters =
    filterSlugs.length > 0
      ? TS_CHAPTERS.filter((c) => filterSlugs.includes(c.slug.toLowerCase()))
      : TS_CHAPTERS

  if (typeof options?.offset === 'number' || typeof options?.limit === 'number') {
    const start = Math.max(0, options?.offset ?? 0)
    const end = typeof options?.limit === 'number' ? start + Math.max(1, options.limit) : undefined
    targetChapters = targetChapters.slice(start, end)
  }

  if (targetChapters.length === 0) {
    throw new Error(`No matching TypeScript chapter slugs found: ${filterSlugs.join(', ')}`)
  }

  const tutorial = await prisma.tutorial.upsert({
    where: { slug: TUTORIAL_SLUG },
    update: TUTORIAL_DATA,
    create: {
      slug: TUTORIAL_SLUG,
      ...TUTORIAL_DATA,
      rating: 4.9,
    },
  })

  const groupIdByKey = new Map<string, string>()
  for (const g of TS_GROUPS) {
    const existing = await prisma.chapterGroup.findFirst({
      where: {
        tutorialId: tutorial.id,
        titleEn: g.titleEn,
      },
    })

    const saved = existing
      ? await prisma.chapterGroup.update({
          where: { id: existing.id },
          data: {
            titleBn: g.titleBn,
            titleEn: g.titleEn,
            sortOrder: g.sortOrder,
          },
        })
      : await prisma.chapterGroup.create({
          data: {
            tutorialId: tutorial.id,
            titleBn: g.titleBn,
            titleEn: g.titleEn,
            sortOrder: g.sortOrder,
          },
        })

    groupIdByKey.set(g.key, saved.id)
  }

  let removedChaptersCount = 0
  let removedGroupsCount = 0
  if (clean) {
    const keepChapterSlugs = TS_CHAPTERS.map((c) => c.slug)
    const removedChapters = await prisma.chapter.deleteMany({
      where: {
        tutorialId: tutorial.id,
        slug: { notIn: keepChapterSlugs },
      },
    })
    removedChaptersCount = removedChapters.count

    const keepGroupTitles = TS_GROUPS.map((g) => g.titleEn)
    const removedGroups = await prisma.chapterGroup.deleteMany({
      where: {
        tutorialId: tutorial.id,
        OR: [{ titleEn: null }, { titleEn: { notIn: keepGroupTitles } }],
      },
    })
    removedGroupsCount = removedGroups.count
  }

  const perChapterResults = await runInChunks(targetChapters, 4, async (ch) => {
    const groupId = groupIdByKey.get(ch.groupKey) ?? null
    const subLessons = getTsChapterSubLessons(ch)
    const isSinglePage = subLessons.length === 0

    const chapterContentBn = isSinglePage ? ch.contentBn : null
    const chapterContentEn = isSinglePage ? ch.contentEn : null
    const chapterCodeBn = isSinglePage ? (ch.codeExampleBn ?? null) : null
    const chapterCodeEn = isSinglePage ? (ch.codeExampleEn ?? null) : null

    const savedChapter = await prisma.chapter.upsert({
      where: {
        tutorialId_slug: {
          tutorialId: tutorial.id,
          slug: ch.slug,
        },
      },
      update: {
        groupId,
        titleBn: ch.titleBn,
        titleEn: ch.titleEn,
        sortOrder: ch.sortOrder,
        contentBn: chapterContentBn,
        contentEn: chapterContentEn,
        codeExampleBn: chapterCodeBn,
        codeExampleEn: chapterCodeEn,
      },
      create: {
        tutorialId: tutorial.id,
        groupId,
        slug: ch.slug,
        titleBn: ch.titleBn,
        titleEn: ch.titleEn,
        sortOrder: ch.sortOrder,
        contentBn: chapterContentBn,
        contentEn: chapterContentEn,
        codeExampleBn: chapterCodeBn,
        codeExampleEn: chapterCodeEn,
      },
    })

    let chapterQuizzes = 0

    if (isSinglePage) {
      await Promise.all([
        prisma.lesson.deleteMany({ where: { chapterId: savedChapter.id } }),
        prisma.quizQuestion.deleteMany({
          where: {
            tutorialId: tutorial.id,
            chapterId: savedChapter.id,
            lessonId: null,
          },
        }),
      ])

      await Promise.all(
        ch.quizzes.map((q) =>
          prisma.quizQuestion.create({
            data: {
              tutorialId: tutorial.id,
              chapterId: savedChapter.id,
              orderIndex: q.orderIndex,
              questionBn: q.questionBn,
              questionEn: q.questionEn,
              explanationBn: q.explanationBn,
              explanationEn: q.explanationEn,
              options: {
                create: q.options.map((opt, idx) => ({
                  textBn: opt.textBn,
                  textEn: opt.textEn,
                  isCorrect: opt.isCorrect,
                  optionOrder: idx + 1,
                })),
              },
            },
          })
        )
      )
      chapterQuizzes = ch.quizzes.length
      return { slug: ch.slug, lessonsCount: 0, quizzesCount: chapterQuizzes }
    }

    const keepLessonSlugs = subLessons.map((l) => l.slug)
    await Promise.all([
      prisma.quizQuestion.deleteMany({
        where: {
          tutorialId: tutorial.id,
          chapterId: savedChapter.id,
          lessonId: null,
        },
      }),
      prisma.lesson.deleteMany({
        where: {
          chapterId: savedChapter.id,
          slug: { notIn: keepLessonSlugs },
        },
      }),
    ])

    const lessonResults = await Promise.all(
      subLessons.map(async (sub) => {
        const savedLesson = await prisma.lesson.upsert({
          where: {
            chapterId_slug: {
              chapterId: savedChapter.id,
              slug: sub.slug,
            },
          },
          update: {
            titleBn: sub.titleBn,
            titleEn: sub.titleEn,
            sortOrder: sub.sortOrder,
            contentBn: sub.contentBn,
            contentEn: sub.contentEn,
            codeExampleBn: sub.codeExampleBn ?? null,
            codeExampleEn: sub.codeExampleEn ?? null,
          },
          create: {
            chapterId: savedChapter.id,
            slug: sub.slug,
            titleBn: sub.titleBn,
            titleEn: sub.titleEn,
            sortOrder: sub.sortOrder,
            contentBn: sub.contentBn,
            contentEn: sub.contentEn,
            codeExampleBn: sub.codeExampleBn ?? null,
            codeExampleEn: sub.codeExampleEn ?? null,
          },
        })

        await prisma.quizQuestion.deleteMany({
          where: {
            tutorialId: tutorial.id,
            lessonId: savedLesson.id,
          },
        })

        await Promise.all(
          sub.quizzes.map((q) =>
            prisma.quizQuestion.create({
              data: {
                tutorialId: tutorial.id,
                chapterId: savedChapter.id,
                lessonId: savedLesson.id,
                orderIndex: q.orderIndex,
                questionBn: q.questionBn,
                questionEn: q.questionEn,
                explanationBn: q.explanationBn,
                explanationEn: q.explanationEn,
                options: {
                  create: q.options.map((opt, idx) => ({
                    textBn: opt.textBn,
                    textEn: opt.textEn,
                    isCorrect: opt.isCorrect,
                    optionOrder: idx + 1,
                  })),
                },
              },
            })
          )
        )

        return sub.quizzes.length
      })
    )

    chapterQuizzes = lessonResults.reduce((sum, n) => sum + n, 0)
    return { slug: ch.slug, lessonsCount: subLessons.length, quizzesCount: chapterQuizzes }
  })

  return {
    tutorialId: tutorial.id,
    tutorialSlug: tutorial.slug,
    groupsCount: TS_GROUPS.length,
    chaptersCount: targetChapters.length,
    lessonsCount: perChapterResults.reduce((s, r) => s + r.lessonsCount, 0),
    quizzesCount: perChapterResults.reduce((s, r) => s + r.quizzesCount, 0),
    removedChaptersCount,
    removedGroupsCount,
    syncedSlugs: perChapterResults.map((r) => r.slug),
  }
}
