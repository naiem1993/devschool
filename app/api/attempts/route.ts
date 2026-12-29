import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

/**
 * POST /api/attempts
 *
 * Body:
 *   { type: 'quiz',      questionId, selectedId?, isCorrect, timeTakenSec? }
 *   { type: 'challenge', challengeId, passed, passedCount, totalCount, codeSubmitted?, timeTakenSec? }
 *
 * The device id is read from the `x-device-id` header (set client-side
 * from localStorage). No auth required — this is intentionally anonymous.
 */
export async function POST(request: NextRequest) {
  const deviceId = request.headers.get('x-device-id')
  if (!deviceId || deviceId.length < 8) {
    return NextResponse.json({ error: 'missing device id' }, { status: 400 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 })
  }

  try {
    // SECURITY (audit #8): `isCorrect` / `passed` below are trusted from the
    // client. A tampered client can inflate progress stats. This is accepted
    // for the anonymous MVP, but MUST be replaced by server-side scoring using
    // the DB answer key (quiz) / a sandboxed executor (challenge) before any
    // feature depends on these values for gating or rewards.
    if (body.type === 'quiz') {
      const { questionId, selectedId, isCorrect, timeTakenSec } = body
      if (!questionId || typeof isCorrect !== 'boolean') {
        return NextResponse.json({ error: 'questionId & isCorrect required' }, { status: 400 })
      }
      const safeSelectedId = typeof selectedId === 'string' && selectedId.trim() ? selectedId.trim() : null
      let verifiedIsCorrect = isCorrect
      if (safeSelectedId) {
        const opt = await prisma.quizOption.findUnique({
          where: { id: safeSelectedId },
          select: { questionId: true, isCorrect: true },
        })
        if (opt && opt.questionId === String(questionId)) {
          verifiedIsCorrect = opt.isCorrect
        }
      }
      const safeTime = Number.isFinite(timeTakenSec) ? Math.max(0, Math.round(Number(timeTakenSec))) : null
      const attempt = await prisma.quizAttempt.create({
        data: {
          deviceId,
          questionId: String(questionId),
          selectedId: safeSelectedId,
          isCorrect: verifiedIsCorrect,
          timeTakenSec: safeTime,
        },
      })
      return NextResponse.json({ ok: true, attemptId: attempt.id })
    }

    if (body.type === 'challenge') {
      const { challengeId, passed, passedCount, totalCount, codeSubmitted, timeTakenSec } = body
      if (!challengeId || typeof passed !== 'boolean') {
        return NextResponse.json({ error: 'challengeId & passed required' }, { status: 400 })
      }
      const safePassedCount = Number.isFinite(passedCount) ? Math.max(0, Math.round(Number(passedCount))) : 0
      const safeTotalCount = Number.isFinite(totalCount) ? Math.max(0, Math.round(Number(totalCount))) : 0
      const safeTime = Number.isFinite(timeTakenSec) ? Math.max(0, Math.round(Number(timeTakenSec))) : null
      const attempt = await prisma.challengeAttempt.create({
        data: {
          deviceId,
          challengeId: String(challengeId),
          passed,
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
