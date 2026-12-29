import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { idParamSchema } from '@/lib/validators'
import { getClientIp, rateLimit } from '@/lib/auth'
import { pickText } from '@/lib/i18n/localize'
import { isLocale, DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'

/**
 * POST /api/challenges/[id]/solution
 * Fetches solution on demand when a learner explicitly clicks "Show solution",
 * keeping solutions out of SSR HTML/RSC props and public GET responses.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const ip = getClientIp(req)
  const rl = rateLimit(`challenge-solution:${ip}`, 10, 60_000)
  if (!rl.ok) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const { id } = await params
  if (!idParamSchema.safeParse({ id }).success) {
    return NextResponse.json({ error: 'Invalid challenge ID' }, { status: 400 })
  }

  const body = await req.json().catch(() => ({}))
  const locale: Locale = isLocale(body?.locale) ? body.locale : DEFAULT_LOCALE

  try {
    const challenge = await prisma.codeChallenge.findUnique({
      where: { id },
      select: { solutionBn: true, solutionEn: true },
    })
    if (!challenge) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 })
    }
    const solution = pickText(locale, challenge.solutionBn, challenge.solutionEn) || null
    return NextResponse.json({ solution })
  } catch (err) {
    console.error('[api/challenges/solution] error:', err)
    return NextResponse.json({ error: 'Failed to load solution' }, { status: 500 })
  }
}
