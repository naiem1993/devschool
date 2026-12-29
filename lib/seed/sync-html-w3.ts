import prisma from '@/lib/prisma'
import { HTML_GROUPS, HTML_CHAPTERS } from '@/content/html-w3'

const TUTORIAL_SLUG = 'html'
const TUTORIAL_DATA = {
  titleBn: 'HTML টিউটোরিয়াল',
  titleEn: 'HTML Tutorial',
  descriptionBn:
    'শূন্য থেকে HTML শিখুন ছোট ছোট ধাপে — W3Schools-এর সিরিয়ালে, লাইভ TryIt কোড, বাস্তব উদাহরণ ও কুইজসহ।',
  descriptionEn:
    'Learn HTML from scratch in short, practical lessons — ordered the W3Schools way with live TryIt examples and quick quizzes.',
  icon: '🌐',
  difficulty: 'beginner',
  duration: 180,
  isPublished: true,
  isActive: true,
}

export type SyncHtmlW3Result = {
  tutorialId: string
  tutorialSlug: string
  groupsCount: number
  chaptersCount: number
  quizzesCount: number
  removedChaptersCount: number
  removedGroupsCount: number
  syncedSlugs: string[]
}

export async function syncHtmlW3Course(options?: {
  clean?: boolean
  slugs?: string[]
}): Promise<SyncHtmlW3Result> {
  const clean = Boolean(options?.clean)
  const filterSlugs = (options?.slugs ?? [])
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)

  const targetChapters =
    filterSlugs.length > 0
      ? HTML_CHAPTERS.filter((c) => filterSlugs.includes(c.slug.toLowerCase()))
      : HTML_CHAPTERS

  if (targetChapters.length === 0) {
    throw new Error(`No matching HTML chapter slugs found: ${filterSlugs.join(', ')}`)
  }

  // 1. Ensure canonical Tutorial ('html')
  const tutorial = await prisma.tutorial.upsert({
    where: { slug: TUTORIAL_SLUG },
    update: TUTORIAL_DATA,
    create: {
      slug: TUTORIAL_SLUG,
      ...TUTORIAL_DATA,
      rating: 4.9,
    },
  })

  // 2. Ensure all W3Schools ChapterGroups (keyed by titleEn)
  const groupIdByKey = new Map<string, string>()
  for (const g of HTML_GROUPS) {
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

  // Optional clean: remove old/test chapters & groups inside 'html' not in content/html-w3
  let removedChaptersCount = 0
  let removedGroupsCount = 0
  if (clean) {
    const keepChapterSlugs = HTML_CHAPTERS.map((c) => c.slug)
    const removedChapters = await prisma.chapter.deleteMany({
      where: {
        tutorialId: tutorial.id,
        slug: { notIn: keepChapterSlugs },
      },
    })
    removedChaptersCount = removedChapters.count

    const keepGroupTitles = HTML_GROUPS.map((g) => g.titleEn)
    const removedGroups = await prisma.chapterGroup.deleteMany({
      where: {
        tutorialId: tutorial.id,
        OR: [{ titleEn: null }, { titleEn: { notIn: keepGroupTitles } }],
      },
    })
    removedGroupsCount = removedGroups.count
  }

  // 3. Upsert each Chapter and cleanly sync its QuizQuestions
  let quizzesCount = 0
  const syncedSlugs: string[] = []

  for (const ch of targetChapters) {
    const groupId = groupIdByKey.get(ch.groupKey) ?? null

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
        contentBn: ch.contentBn,
        contentEn: ch.contentEn,
        codeExampleBn: ch.codeExampleBn ?? null,
        codeExampleEn: ch.codeExampleEn ?? null,
      },
      create: {
        tutorialId: tutorial.id,
        groupId,
        slug: ch.slug,
        titleBn: ch.titleBn,
        titleEn: ch.titleEn,
        sortOrder: ch.sortOrder,
        contentBn: ch.contentBn,
        contentEn: ch.contentEn,
        codeExampleBn: ch.codeExampleBn ?? null,
        codeExampleEn: ch.codeExampleEn ?? null,
      },
    })

    // All W3 chapters are single-page; remove any legacy nested Lessons on this chapter
    await prisma.lesson.deleteMany({
      where: { chapterId: savedChapter.id },
    })

    // Sync quizzes idempotently for this chapter (single-page chapter → lessonId: null)
    await prisma.quizQuestion.deleteMany({
      where: {
        tutorialId: tutorial.id,
        chapterId: savedChapter.id,
        lessonId: null,
      },
    })

    for (const q of ch.quizzes) {
      await prisma.quizQuestion.create({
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
      quizzesCount += 1
    }

    syncedSlugs.push(ch.slug)
  }

  return {
    tutorialId: tutorial.id,
    tutorialSlug: tutorial.slug,
    groupsCount: HTML_GROUPS.length,
    chaptersCount: targetChapters.length,
    quizzesCount,
    removedChaptersCount,
    removedGroupsCount,
    syncedSlugs,
  }
}
