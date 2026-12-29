import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { isLocale, DEFAULT_LOCALE } from '@/lib/i18n/config'
import { pickText } from '@/lib/i18n/localize'

/**
 * GET /api/references
 * Direct Prisma query (replaces legacy external backend proxy).
 */
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams
  const rawLocale = sp.get('locale')
  const locale = rawLocale && isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const q = (sp.get('q') || '').trim()
  const language = (sp.get('language') || '').trim()
  const page = Math.max(Number(sp.get('page') || 1) || 1, 1)
  const limit = Math.min(Math.max(Number(sp.get('limit') || 50) || 50, 1), 100)
  const skip = (page - 1) * limit

  try {
    const where: Record<string, unknown> = {
      ...(locale === 'en' ? { titleEn: { not: null } } : {}),
      ...(language ? { language } : {}),
      ...(q
        ? {
            OR: [
              { titleBn: { contains: q, mode: 'insensitive' } },
              { titleEn: { contains: q, mode: 'insensitive' } },
              { descriptionBn: { contains: q, mode: 'insensitive' } },
              { descriptionEn: { contains: q, mode: 'insensitive' } },
            ],
          }
        : {}),
    }

    const [rows, total] = await Promise.all([
      prisma.reference.findMany({
        where,
        select: {
          id: true,
          titleBn: true,
          titleEn: true,
          slug: true,
          descriptionBn: true,
          descriptionEn: true,
          syntaxBn: true,
          syntaxEn: true,
          exampleBn: true,
          exampleEn: true,
          tags: true,
          language: true,
          createdAt: true,
        },
        orderBy: locale === 'en' ? { titleEn: 'asc' } : { titleBn: 'asc' },
        skip,
        take: limit,
      }),
      prisma.reference.count({ where }),
    ])

    const references = rows.map((r) => ({
      id: r.id,
      title: pickText(locale, r.titleBn, r.titleEn) ?? '',
      slug: r.slug,
      description: pickText(locale, r.descriptionBn, r.descriptionEn),
      syntax: pickText(locale, r.syntaxBn, r.syntaxEn),
      example: pickText(locale, r.exampleBn, r.exampleEn),
      tags: r.tags,
      language: r.language,
      createdAt: r.createdAt,
    }))

    return NextResponse.json({ references, total, page, limit })
  } catch (error) {
    console.error('Error fetching references:', error)
    return NextResponse.json(
      { error: 'Failed to fetch references' },
      { status: 500 }
    )
  }
}
