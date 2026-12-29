import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getClientIp, rateLimit } from '@/lib/auth'

const DEVICE_ID_RE = /^[A-Za-z0-9_-]{8,64}$/

/**
 * POST /api/attempts
 *
 * Body:
 *   { type: 'quiz',      questionId, selectedId, timeTakenSec? }
 *   { type: 'challenge', challengeId, passed, passedCount, totalCount, codeSubmitted?, timeTakenSec? }
 *
 * The device id is read from the `x-device-id` header (set client-side
 * from localStorage). No auth required — this is intentionally anonymous.
 */
export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const rl = rateLimit(`attempt-post:${ip}`, 60, 60_000)
  if (!rl.ok) {
    return NextResponse.json({ error: 'too many requests' }, { status: 429 })
  }

  const rawDeviceId = (request.headers.get('x-device-id') || '').trim()
  if (!DEVICE_ID_RE.test(rawDeviceId)) {
    return NextResponse.json({ error: 'invalid device id' }, { status: 400 })
  }
  const deviceId = rawDeviceId

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 })
  }

  try {
    if (body.type === 'quiz') {
      const { questionId, selectedId, timeTakenSec } = body
      if (
        typeof questionId !== 'string' ||
        !questionId.trim() ||
        questionId.length > 100 ||
        typeof selectedId !== 'string' ||
        !selectedId.trim() ||
        selectedId.length > 100
      ) {
        return NextResponse.json(
          { error: 'questionId & selectedId required' },
          { status: 400 }
        )
      }
      const safeQuestionId = questionId.trim()
      const safeSelectedId = selectedId.trim()
      const opt = await prisma.quizOption.findUnique({
        where: { id: safeSelectedId },
        select: { questionId: true, isCorrect: true },
      })
      if (!opt || opt.questionId !== safeQuestionId) {
        return NextResponse.json({ error: 'invalid quiz option' }, { status: 400 })
      }
      const safeTime = Number.isFinite(timeTakenSec) ? Math.max(0, Math.round(Number(timeTakenSec))) : null
      const attempt = await prisma.quizAttempt.create({
        data: {
          deviceId,
          questionId: safeQuestionId,
          selectedId: safeSelectedId,
          isCorrect: opt.isCorrect,
          timeTakenSec: safeTime,
        },
      })
      return NextResponse.json({ ok: true, attemptId: attempt.id, isCorrect: opt.isCorrect })
    }

    if (body.type === 'challenge') {
      const { challengeId, passed, passedCount, totalCount, codeSubmitted, timeTakenSec } = body
      if (
        typeof challengeId !== 'string' ||
        !challengeId.trim() ||
        challengeId.length > 100 ||
        typeof passed !== 'boolean'
      ) {
        return NextResponse.json({ error: 'challengeId & passed required' }, { status: 400 })
      }
      const rawTotal = Number.isFinite(totalCount) ? Math.max(0, Math.round(Number(totalCount))) : 0
      const safeTotalCount = Math.min(rawTotal, 200)
      const rawPassed = Number.isFinite(passedCount) ? Math.max(0, Math.round(Number(passedCount))) : 0
      const safePassedCount = Math.min(rawPassed, safeTotalCount)
      const safePassed = safeTotalCount > 0 ? passed && safePassedCount === safeTotalCount : passed
      const safeTime = Number.isFinite(timeTakenSec) ? Math.max(0, Math.round(Number(timeTakenSec))) : null
      const attempt = await prisma.challengeAttempt.create({
        data: {
          deviceId,
          challengeId: challengeId.trim(),
          passed: safePassed,
          passedCount: safePassedCount,
          totalCount: safeTotalCount,
          codeSubmitted: typeof codeSubmitted === 'string' ? codeSubmitted.slice(0, 20000) : null,
          timeTakenSec: safeTime,
        },
      })
      return NextResponse.json({ ok: true, attemptId: attempt.id })
    }

    return NextResponse.json({ error: 'unknown type' }, { status: 400 })
  } catch (err) {
    console.error('[api/attempts POST] error:', err)
    return NextResponse.json({ error: 'failed to save attempt' }, { status: 500 })
  }
}
