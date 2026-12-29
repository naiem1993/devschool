import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { searchSchema, validateQuery } from '@/lib/validators'
import { requireAdmin } from '@/lib/auth'
import { revalidateTutorialListPaths } from '@/lib/revalidate-tutorial'

import { pickText } from '@/lib/i18n/localize'
import { isLocale, DEFAULT_LOCALE } from '@/lib/i18n/config'

/**
 * GET /api/tutorials
 * Query params: page, limit, sort, order, q, difficulty, locale
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const rawLocale = searchParams.get('locale')
  const locale = rawLocale && isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const query = Object.fromEntries(searchParams.entries())

  const validated = validateQuery(searchSchema, query)
  if (validated.error) {
    return NextResponse.json(
      { error: 'ইনপুট ভ্যালিডেশন ব্যর্থ', details: validated.error },
      { status: 400 }
    )
  }

  const page = validated.data?.page ?? 1
  const limit = validated.data?.limit ?? 6
  const sort = validated.data?.sort ?? 'createdAt'
  const order = validated.data?.order ?? 'desc'
  const q = validated.data?.q
  const difficulty = validated.data?.difficulty

  const skip = (page - 1) * limit

  try {
    const where: Record<string, unknown> =
      locale === 'en'
        ? { isPublished: true, titleEn: { not: null } }
        : { isPublished: true }

    if (q) {
      where.AND = [
        locale === 'en'
          ? {
              OR: [
                { titleEn: { contains: q, mode: 'insensitive' } },
                { titleBn: { contains: q, mode: 'insensitive' } },
              ],
            }
          : { titleBn: { contains: q, mode: 'insensitive' } },
        ...(difficulty ? [{ difficulty: { equals: difficulty, mode: 'insensitive' } }] : []),
      ]
    } else {
      if (difficulty) where.difficulty = { equals: difficulty, mode: 'insensitive' }
    }

    const [rows, total] = await Promise.all([
      prisma.tutorial.findMany({
        where,
        select: {
          id: true,
          titleBn: true,
          titleEn: true,
          slug: true,
          difficulty: true,
          viewCount: true,
          duration: true,
          rating: true,
          createdAt: true,
        },
        orderBy: { [sort === 'title' ? (locale === 'en' ? 'titleEn' : 'titleBn') : sort]: order },
        skip,
        take: limit,
      }),
      prisma.tutorial.count({ where }),
    ])

    const tutorials = rows.map((t) => ({
      id: t.id,
      title: pickText(locale, t.titleBn, t.titleEn) ?? '',
      titleBn: t.titleBn,
      slug: t.slug,
      difficulty: t.difficulty,
      views: t.viewCount,
      viewCount: t.viewCount,
      duration: t.duration,
      rating: t.rating,
      createdAt: t.createdAt,
    }))

    const totalPages = Math.ceil(total / limit)

    return NextResponse.json({
      tutorials,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    console.error('Tutorial fetch error:', error)
    return NextResponse.json(
      { error: 'টিউটোরিয়াল লোড করতে সমস্যা হচ্ছে' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/tutorials - Create tutorial with Zod validation
 * Nested structure (v3): chapter/lesson আলাদা API থেকে তৈরি হয়।
 */
export async function POST(request: NextRequest) {
  const denied = await requireAdmin(request)
  if (denied) return denied

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const result = await import('@/lib/validators').then((m) =>
    m.createTutorialSchema.safeParse(body)
  )

  if (!result.success) {
    return NextResponse.json(
      {
        error: 'ইনপুট ভ্যালিডেশন ব্যর্থ',
        details: result.error.issues.map((e) => e.message).join(', '),
      },
      { status: 400 }
    )
  }

  try {
    // contents deprecated — chapter/lesson আলাদা API থেকে যোগ হয়
    const { contents: _contents, ...tutorialData } = result.data
    void _contents

    const tutorial = await prisma.tutorial.create({
      data: tutorialData,
    })

    revalidateTutorialListPaths()
    return NextResponse.json(tutorial, { status: 201 })
  } catch (error) {
    console.error('Tutorial create error:', error)
    return NextResponse.json(
      { error: 'টিউটোরিয়াল তৈরি করতে সমস্যা হচ্ছে' },
      { status: 500 }
    )
  }
}
