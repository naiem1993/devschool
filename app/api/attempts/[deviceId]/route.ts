import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getClientIp, rateLimit } from '@/lib/auth'
import { pickText } from '@/lib/i18n/localize'
import type { Locale } from '@/lib/i18n/config'

const DEVICE_ID_RE = /^[A-Za-z0-9_-]{8,64}$/

/**
 * GET /api/attempts/[deviceId]?locale=bn|en
 *
 * Returns aggregated progress for the given anonymous device:
 *   {
 *     quiz:      { total, correct, accuracy },
 *     challenge: { attempted, passed, totalPoints },
 *     recent:    [ last 20 attempts across both types ]
 *   }
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  const ip = getClientIp(request)
  const rl = rateLimit(`attempt-get:${ip}`, 60, 60_000)
  if (!rl.ok) {
    return NextResponse.json({ error: 'too many requests' }, { status: 429 })
  }

  const { deviceId } = await params
  if (!deviceId || !DEVICE_ID_RE.test(deviceId)) {
    return NextResponse.json({ error: 'invalid device id' }, { status: 400 })
  }

  const rawLocale = request.nextUrl.searchParams.get('locale')
  const locale: Locale = rawLocale === 'en' ? 'en' : 'bn'

  try {
    const [quizTotal, quizCorrect, challengeAttempts, quizRecent, challengeRecent] =
      await Promise.all([
        prisma.quizAttempt.count({ where: { deviceId } }),
        prisma.quizAttempt.count({ where: { deviceId, isCorrect: true } }),
        prisma.challengeAttempt.findMany({
          where: { deviceId },
          select: { challengeId: true, passed: true, passedCount: true, challenge: { select: { points: true } } },
        }),
        prisma.quizAttempt.findMany({
          where: { deviceId },
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            question: {
              select: {
                id: true,
                questionBn: true,
                questionEn: true,
                tutorial: { select: { titleBn: true, titleEn: true, slug: true } },
              },
            },
          },
        }),
        prisma.challengeAttempt.findMany({
          where: { deviceId },
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            challenge: {
              select: { id: true, titleBn: true, titleEn: true, points: true, difficulty: true },
            },
          },
        }),
      ])

    const uniquePassed = new Map<string, number>()
    for (const attempt of challengeAttempts) {
      if (attempt.passed && !uniquePassed.has(attempt.challengeId)) {
        uniquePassed.set(attempt.challengeId, attempt.challenge.points || 0)
      }
    }
    const passedChallenges = uniquePassed.size
    const totalPoints = Array.from(uniquePassed.values()).reduce((sum, pts) => sum + pts, 0)

    const recent = [
      ...quizRecent.map((a) => ({
        kind: 'quiz' as const,
        id: a.id,
        at: a.createdAt,
        passed: a.isCorrect,
        title: pickText(locale, a.question.questionBn, a.question.questionEn) || a.question.questionBn,
        href: `/tutorials/${a.question.tutorial.slug}`,
      })),
      ...challengeRecent.map((a) => ({
        kind: 'challenge' as const,
        id: a.id,
        at: a.createdAt,
        passed: a.passed,
        title: pickText(locale, a.challenge.titleBn, a.challenge.titleEn) || a.challenge.titleBn,
        href: `/challenges/${a.challenge.id}`,
      })),
    ]
      .sort((a, b) => +new Date(b.at) - +new Date(a.at))
      .slice(0, 20)

    return NextResponse.json({
      deviceId,
      quiz: {
        total: quizTotal,
        correct: quizCorrect,
        accuracy: quizTotal > 0 ? Math.round((quizCorrect / quizTotal) * 100) : 0,
      },
      challenge: {
        attempted: challengeAttempts.length,
        passed: passedChallenges,
        totalPoints,
      },
      recent,
    })
  } catch (err) {
    console.error('[api/attempts GET] error:', err)
    return NextResponse.json({ error: 'failed to load progress' }, { status: 500 })
  }
}
