import { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import Link from 'next/link'
import prisma from '@/lib/prisma'
import TutorialShell from '@/components/TutorialShell'
import LessonContent from '@/components/LessonContent'
import TryIt from '@/components/TryIt'
import { getTutorialNav } from '@/lib/tutorial-data'
import type { Locale } from '@/lib/i18n/config'
import { pickText, localizeLesson } from '@/lib/i18n/localize'
import { TRYIT_TEXT } from '@/lib/i18n/tryit-text'
import { localeHref } from '@/lib/i18n/link'
import { getLessonQuiz } from '@/lib/quiz-data'
import { extractMetaDescription, safeJsonLd } from '@/lib/seo-text'
import { absoluteUrl } from '@/lib/site-url'

type PageProps = {
  params: Promise<{ locale: string; slug: string; chapter: string; lesson: string }>
}

export const revalidate = 86400

/** শুধু nested chapter-এর ২য়+ lesson-এর জন্য static params (first lesson chapter-এ redirect) */
export async function generateStaticParams() {
  try {
    const tutorials = await prisma.tutorial.findMany({
      where: { isPublished: true },
      select: {
        slug: true,
        chapters: {
          select: {
            slug: true,
            lessons: { orderBy: { sortOrder: 'asc' }, select: { slug: true } },
          },
        },
      },
      take: 100,
    })
    return tutorials.flatMap((t) =>
      t.chapters.flatMap((c) =>
        c.lessons.slice(1).map((l) => ({
          slug: t.slug,
          chapter: c.slug,
          lesson: l.slug,
        }))
      )
    )
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug, chapter, lesson } = await params
  try {
    const ls = await prisma.lesson.findFirst({
      where: {
        slug: lesson,
        chapter: { slug: chapter, tutorial: { slug, isPublished: true } },
      },
      select: {
        titleBn: true,
        titleEn: true,
        contentBn: true,
        contentEn: true,
        chapter: {
          select: {
            titleBn: true,
            titleEn: true,
            tutorial: { select: { titleBn: true, titleEn: true } },
          },
        },
      },
    })
    if (!ls) {
      return {
        title: locale === 'en' ? 'Not Found | DevSchool' : 'পাওয়া যায়নি | DevSchool',
        robots: { index: false, follow: false },
      }
    }
    const loc = locale as Locale
    const lessonTitle = pickText(loc, ls.titleBn, ls.titleEn)
    const chapterTitle = pickText(loc, ls.chapter.titleBn, ls.chapter.titleEn)
    const tutorialTitle = pickText(loc, ls.chapter.tutorial.titleBn, ls.chapter.tutorial.titleEn)
    if (!lessonTitle) {
      return { title: 'DevSchool' }
    }
    const parts = [lessonTitle, chapterTitle, tutorialTitle].filter(Boolean)
    const pageTitle = `${parts.join(' — ')} | DevSchool`
    const contentL = pickText(loc, ls.contentBn, ls.contentEn)
    const description = extractMetaDescription(
      contentL,
      loc === 'en'
        ? `${lessonTitle} tutorial with live TryIt examples and quizzes on DevSchool.`
        : `${lessonTitle} শিখুন লাইভ উদাহরণ ও কুইজসহ — DevSchool।`,
    )
    return {
      title: pageTitle,
      description,
      alternates: {
        canonical: `/${locale}/tutorials/${slug}/${chapter}/${lesson}`,
        languages: {
          bn: `/bn/tutorials/${slug}/${chapter}/${lesson}`,
          en: `/en/tutorials/${slug}/${chapter}/${lesson}`,
          'x-default': `/bn/tutorials/${slug}/${chapter}/${lesson}`,
        },
      },
      openGraph: {
        title: pageTitle,
        description,
        type: 'article',
        url: `/${locale}/tutorials/${slug}/${chapter}/${lesson}`,
        siteName: 'DevSchool',
        locale: loc === 'en' ? 'en_US' : 'bn_BD',
      },
      twitter: {
        card: 'summary_large_image',
        title: pageTitle,
        description,
      },
    }
  } catch {
    return { title: 'DevSchool' }
  }
}

export default async function LessonPage({ params }: PageProps) {
  const { locale, slug, chapter, lesson } = await params
  const loc = locale as Locale
  const t = TRYIT_TEXT[loc === 'bn' ? 'bn' : 'en']

  const tutorial = await prisma.tutorial
    .findUnique({
      where: { slug, isPublished: true },
      select: {
        id: true,
        slug: true,
        titleBn: true,
        titleEn: true,
      },
    })
    .catch(() => null)

  if (!tutorial) notFound()

  const tutorialTitle = pickText(loc, tutorial.titleBn, tutorial.titleEn)
  if (!tutorialTitle) notFound()

  const ch = await prisma.chapter.findFirst({
    where: { tutorialId: tutorial.id, slug: chapter },
    select: {
      id: true,
      slug: true,
      titleBn: true,
      titleEn: true,
      sortOrder: true,
      lessons: {
        orderBy: { sortOrder: 'asc' },
        select: {
          id: true,
          slug: true,
          titleBn: true,
          titleEn: true,
          contentBn: true,
          contentEn: true,
          codeExampleBn: true,
          codeExampleEn: true,
          sortOrder: true,
        },
      },
    },
  })

  if (!ch) notFound()

  // First lesson-এর canonical URL হলো chapter URL (D3/D4) — redirect (locale-aware)
  const firstLesson = ch.lessons[0]
  if (firstLesson && firstLesson.slug === lesson) {
    permanentRedirect(`/${locale}/tutorials/${slug}/${chapter}`)
  }

  const current = ch.lessons.find((l) => l.slug === lesson)
  if (!current) notFound()

  const nav = await getTutorialNav(tutorial.id, loc)
  const sortedChapters = [...nav.chapters].sort((a, b) => a.sortOrder - b.sortOrder)
  const chIdx = sortedChapters.findIndex((c) => c.id === ch.id)

  const chapterTitle = pickText(loc, ch.titleBn, ch.titleEn)
  const currentL = localizeLesson(loc, current)
  if (!currentL.title) notFound()

  // Prev / Next — lesson-এর ভেতরে, তারপর chapter bound হলে chapter-এ
  const lessonIdx = ch.lessons.findIndex((l) => l.id === current.id)
  const prevLesson = lessonIdx > 0 ? ch.lessons[lessonIdx - 1] : null
  const nextLesson =
    lessonIdx >= 0 && lessonIdx < ch.lessons.length - 1 ? ch.lessons[lessonIdx + 1] : null

  const firstLessonL = firstLesson ? localizeLesson(loc, firstLesson) : null
  const prevLessonL = prevLesson ? localizeLesson(loc, prevLesson) : null

  let prevHref: string
  let prevLabel: string
  if (prevLesson && prevLessonL?.title) {
    prevHref = localeHref(loc as Locale, `/tutorials/${slug}/${chapter}/${prevLesson.slug}`)
    prevLabel = '❮ ' + prevLessonL.title
  } else if (firstLessonL?.title) {
    prevHref = localeHref(loc as Locale, `/tutorials/${slug}/${chapter}`)
    prevLabel = '❮ ' + firstLessonL.title
  } else {
    prevHref = localeHref(loc as Locale, `/tutorials/${slug}`)
    prevLabel = t.home
  }

  let nextHref: string | null = null
  if (nextLesson) {
    nextHref = localeHref(loc as Locale, `/tutorials/${slug}/${chapter}/${nextLesson.slug}`)
  } else if (chIdx >= 0 && chIdx < sortedChapters.length - 1) {
    nextHref = localeHref(loc as Locale, `/tutorials/${slug}/${sortedChapters[chIdx + 1].slug}`)
  }

  const lessonPath = `${chapter}/${current.slug}`

  // server-side quiz fetch (localized, correct answer ছাড়া)
  const quizGroups = await getLessonQuiz(current.id, loc)

  const pageUrl = absoluteUrl(`/${locale}/tutorials/${tutorial.slug}/${chapter}/${current.slug}`)
  const description = extractMetaDescription(
    currentL.content,
    `${currentL.title} — ${tutorialTitle} | DevSchool`,
  )
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: currentL.title,
        description,
        url: pageUrl,
        inLanguage: loc === 'en' ? 'en' : 'bn',
        isPartOf: {
          '@type': 'Course',
          name: tutorialTitle,
          url: absoluteUrl(`/${locale}/tutorials/${tutorial.slug}`),
        },
        publisher: {
          '@type': 'Organization',
          name: 'DevSchool',
          url: absoluteUrl(`/${locale}`),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.homeCrumb, item: absoluteUrl(`/${locale}`) },
          { '@type': 'ListItem', position: 2, name: tutorialTitle, item: absoluteUrl(`/${locale}/tutorials/${tutorial.slug}`) },
          { '@type': 'ListItem', position: 3, name: chapterTitle ?? chapter, item: absoluteUrl(`/${locale}/tutorials/${tutorial.slug}/${chapter}`) },
          { '@type': 'ListItem', position: 4, name: currentL.title, item: pageUrl },
        ],
      },
    ],
  }

  return (
    <TutorialShell
      tutorialSlug={tutorial.slug}
      tutorialTitle={tutorialTitle}
      nav={nav}
      active={{ chapterSlug: chapter, lessonSlug: current.slug }}
      locale={loc === 'bn' ? 'bn' : 'en'}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <nav className="mb-6 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 flex-wrap">
        <Link href={localeHref(loc as Locale, "/")} className="hover:text-[#22C55E]">{t.homeCrumb}</Link>
        <span>/</span>
        <Link href={localeHref(loc as Locale, `/tutorials/${tutorial.slug}`)} className="hover:text-[#22C55E]">
          {tutorialTitle}
        </Link>
        <span>/</span>
        <Link
          href={localeHref(loc as Locale, `/tutorials/${tutorial.slug}/${chapter}`)}
          className="hover:text-[#22C55E]"
        >
          {chapterTitle}
        </Link>
        <span>/</span>
        <span className="text-slate-700 dark:text-slate-300">{currentL.title}</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-extrabold mb-6">{currentL.title}</h1>

      {currentL.content && (
        <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
          <LessonContent
            content={currentL.content}
            lessonPath={lessonPath}
            locale={loc}
            slug={tutorial.slug}
            quizGroups={quizGroups}
          />
        </div>
      )}

      {currentL.codeExample && (
        <TryIt
          code={currentL.codeExample}
          lessonPath={lessonPath}
          slug={tutorial.slug}
        />
      )}

      <div className="flex justify-between items-center gap-3 mt-10 pt-6 border-t border-emerald-200/60 dark:border-emerald-900/40">
        <Link
          href={prevHref}
          className="px-5 py-2.5 rounded-lg border border-emerald-300 dark:border-emerald-800 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-[#22C55E]/10 hover:border-[#22C55E] transition-colors"
        >
          {prevLabel}
        </Link>

        {nextHref ? (
          <Link
            href={nextHref}
            className="px-5 py-2.5 rounded-lg bg-[#22C55E] text-[#050806] text-sm font-bold hover:bg-[#4ADE80] transition-colors"
          >
            {t.next}
          </Link>
        ) : (
          <Link
            href={localeHref(loc as Locale, `/tutorials/${tutorial.slug}`)}
            className="px-5 py-2.5 rounded-lg bg-[#22C55E] text-[#050806] text-sm font-bold hover:bg-[#4ADE80] transition-colors"
          >
            {t.complete}
          </Link>
        )}
      </div>
    </TutorialShell>
  )
}
