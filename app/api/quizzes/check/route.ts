import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { pickText } from '@/lib/i18n/localize'
import type { Locale } from '@/lib/i18n/config'
import { getClientIp, rateLimit } from '@/lib/auth'

const DEVICE_ID_RE = /^[A-Za-z0-9_-]{8,64}$/

/**
 * POST /api/quizzes/check
 *
 * Body: { questionId: string, selectedId: string, locale?: 'bn' | 'en' }
 *
 * Returns: {
 *   isCorrect: boolean,
 *   correctOptionId: string,
 *   explanation: string | null
 * }
 *
 * Correct answer is never pre-sent to the client — verified server-side here.
 */

type Body = {
  questionId?: string
  selectedId?: string
  locale?: string
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = rateLimit(`quiz-check:${ip}`, 40, 60_000)
  if (!rl.ok) {
    return NextResponse.json({ error: 'too many requests' }, { status: 429 })
  }

  // ── Parse + validate body ────────────────────────────────
  let body: Body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 })
  }

  // ── Locale detect (prefer explicit body.locale, fallback Accept-Language) ──
  const accept = (req.headers.get('accept-language') || '').toLowerCase()
  const locale: Locale =
    body.locale === 'en' || body.locale === 'bn'
      ? body.locale
      : accept.startsWith('en')
        ? 'en'
        : 'bn'

  const { questionId, selectedId } = body
  if (!questionId || typeof questionId !== 'string' || questionId.length > 100) {
    return NextResponse.json({ error: 'questionId required' }, { status: 400 })
  }
  if (!selectedId || typeof selectedId !== 'string' || selectedId.length > 100) {
    return NextResponse.json({ error: 'selectedId required' }, { status: 400 })
  }

  try {
    // ── Fetch question + options (server-side) ─────────────
    const question = await prisma.quizQuestion.findUnique({
      where: { id: questionId },
      select: {
        id: true,
        explanationBn: true,
        explanationEn: true,
        options: {
          select: {
            id: true,
            isCorrect: true,
          },
        },
      },
    })

    if (!question) {
      return NextResponse.json({ error: 'question not found' }, { status: 404 })
    }

    // ── Verify ────────────────────────────────────────────
    const selectedOption = question.options.find((o) => o.id === selectedId)
    const correctOption = question.options.find((o) => o.isCorrect)

    if (!selectedOption) {
      return NextResponse.json({ error: 'selected option invalid' }, { status: 400 })
    }
    if (!correctOption) {
      // Defense: corrupted question (no correct option set)
      return NextResponse.json(
        { error: 'question has no correct option' },
        { status: 500 }
      )
    }

    const isCorrect = selectedOption.isCorrect
    const explanation =
      pickText(locale, question.explanationBn, question.explanationEn) || null

    // ── Attempt save (awaited safely so serverless doesn't drop it) ──
    const rawDeviceId = (req.headers.get('x-device-id') || '').trim()
    const deviceId = DEVICE_ID_RE.test(rawDeviceId) ? rawDeviceId : ''
    if (deviceId) {
      await prisma.quizAttempt
        .create({
          data: {
            deviceId,
            questionId: question.id,
            selectedId: selectedOption.id,
            isCorrect,
          },
        })
        .catch((err) => {
          console.error('[api/quizzes/check] attempt save failed:', err)
        })
    }

    return NextResponse.json({
      isCorrect,
      correctOptionId: correctOption.id,
      explanation,
    })
  } catch (err) {
    console.error('[api/quizzes/check] error:', err)
    return NextResponse.json({ error: 'check failed' }, { status: 500 })
  }
}
