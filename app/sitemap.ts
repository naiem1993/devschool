import type { MetadataRoute } from 'next'
import prisma from '@/lib/prisma'
import { SITE_URL } from '@/lib/site-url'
import { DEV_TOOLS } from '@/lib/tools'

type ChangeFreq =
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never'

type EntryRest = {
  lastModified?: Date
  changeFrequency?: ChangeFreq
  priority?: number
}

function hasText(value: string | null | undefined): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

function withAlternates(
  bnPath: string,
  enPath: string,
  rest: EntryRest
): MetadataRoute.Sitemap {
  const languages = {
    bn: `${SITE_URL}${bnPath}`,
    en: `${SITE_URL}${enPath}`,
    'x-default': `${SITE_URL}${bnPath}`,
  }
  return [
    { url: `${SITE_URL}${bnPath}`, ...rest, alternates: { languages } },
    { url: `${SITE_URL}${enPath}`, ...rest, alternates: { languages } },
  ]
}

function localizedEntries(
  bnPath: string,
  enPath: string,
  includeEn: boolean,
  rest: EntryRest
): MetadataRoute.Sitemap {
  if (includeEn) return withAlternates(bnPath, enPath, rest)
  return [{ url: `${SITE_URL}${bnPath}`, ...rest }]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  // ─── 1. Static routes (both locales) ───
  const staticRoutes: MetadataRoute.Sitemap = [
    ...withAlternates('/bn', '/en', {
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    }),
    ...withAlternates('/bn/tutorials', '/en/tutorials', {
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    }),
    ...withAlternates('/bn/references', '/en/references', {
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }),
    ...withAlternates('/bn/challenges', '/en/challenges', {
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    }),
    ...withAlternates('/bn/tools', '/en/tools', {
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    }),
    ...DEV_TOOLS.filter((tool) => !tool.comingSoon).flatMap((tool) =>
      withAlternates(`/bn${tool.href}`, `/en${tool.href}`, {
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.6,
      })
    ),
    ...withAlternates('/bn/playground', '/en/playground', {
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    }),
    ...withAlternates('/bn/about', '/en/about', {
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    }),
    ...withAlternates('/bn/privacy', '/en/privacy', {
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    }),
    ...withAlternates('/bn/terms', '/en/terms', {
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    }),
    ...withAlternates('/bn/donate', '/en/donate', {
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    }),
    ...withAlternates('/bn/supporters', '/en/supporters', {
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    }),
  ]

  try {
    const [tutorials, references, challenges] = await Promise.all([
      prisma.tutorial.findMany({
        where: { isPublished: true },
        select: {
          slug: true,
          titleEn: true,
          updatedAt: true,
          chapters: {
            select: {
              slug: true,
              titleEn: true,
              lessons: {
                orderBy: { sortOrder: 'asc' },
                select: { slug: true, titleEn: true },
              },
            },
          },
        },
        take: 2000,
      }),
      prisma.reference.findMany({
        select: { slug: true, titleEn: true, updatedAt: true },
        take: 2000,
      }),
      prisma.codeChallenge.findMany({
        select: { id: true, titleEn: true, updatedAt: true },
        take: 2000,
      }),
    ])

    // ─── 2. Tutorial detail URLs ───
    const tutorialUrls: MetadataRoute.Sitemap = tutorials.flatMap((t) =>
      localizedEntries(
        `/bn/tutorials/${t.slug}`,
        `/en/tutorials/${t.slug}`,
        hasText(t.titleEn),
        {
          lastModified: t.updatedAt,
          changeFrequency: 'weekly',
          priority: 0.8,
        }
      )
    )

    // ─── 3. Chapter + lesson URLs ───
    const chapterUrls: MetadataRoute.Sitemap = tutorials.flatMap((t) => {
      const tutHasEn = hasText(t.titleEn)
      return [
        ...t.chapters.flatMap((c) =>
          localizedEntries(
            `/bn/tutorials/${t.slug}/${c.slug}`,
            `/en/tutorials/${t.slug}/${c.slug}`,
            tutHasEn && hasText(c.titleEn),
            {
              lastModified: t.updatedAt,
              changeFrequency: 'weekly',
              priority: 0.7,
            }
          )
        ),
        ...t.chapters.flatMap((c) => {
          const chapHasEn = tutHasEn && hasText(c.titleEn)
          return c.lessons.slice(1).flatMap((l) =>
            localizedEntries(
              `/bn/tutorials/${t.slug}/${c.slug}/${l.slug}`,
              `/en/tutorials/${t.slug}/${c.slug}/${l.slug}`,
              chapHasEn && hasText(l.titleEn),
              {
                lastModified: t.updatedAt,
                changeFrequency: 'weekly',
                priority: 0.6,
              }
            )
          )
        }),
      ]
    })

    // ─── 4. Reference detail URLs ───
    const referenceUrls: MetadataRoute.Sitemap = references.flatMap((r) =>
      localizedEntries(
        `/bn/references/${r.slug}`,
        `/en/references/${r.slug}`,
        hasText(r.titleEn),
        {
          lastModified: r.updatedAt,
          changeFrequency: 'weekly',
          priority: 0.6,
        }
      )
    )

    // ─── 5. Challenge detail URLs ───
    const challengeUrls: MetadataRoute.Sitemap = challenges.flatMap((c) =>
      localizedEntries(
        `/bn/challenges/${c.id}`,
        `/en/challenges/${c.id}`,
        hasText(c.titleEn),
        {
          lastModified: c.updatedAt,
          changeFrequency: 'weekly',
          priority: 0.5,
        }
      )
    )

    return [
      ...staticRoutes,
      ...tutorialUrls,
      ...chapterUrls,
      ...referenceUrls,
      ...challengeUrls,
    ]
  } catch {
    return staticRoutes
  }
}
