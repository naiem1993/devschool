import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { idParamSchema } from '@/lib/validators'
import { getClientIp, rateLimit } from '@/lib/auth'
import { isRemoteLanguage, runInJudge0, type SupportedLanguage } from '@/lib/judge0-api'

const MAX_CODE_BYTES = 50 * 1024

/**
 * POST /api/challenges/[id]/check
 *
 * Server-side verifier for HIDDEN test cases on remote-executed languages.
 * Never returns hidden inputs, expected outputs, or solution code.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const ip = getClientIp(req)
  const rl = rateLimit(`challenge-check:${ip}`, 15, 60_000)
  if (!rl.ok) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const { id } = await params
  if (!idParamSchema.safeParse({ id }).success) {
    return NextResponse.json({ error: 'Invalid challenge ID' }, { status: 400 })
  }

  let body: { code?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const code = typeof body.code === 'string' ? body.code : ''
  if (!code.trim()) {
    return NextResponse.json({ error: 'Code is required' }, { status: 400 })
  }
  if (new TextEncoder().encode(code).length > MAX_CODE_BYTES) {
    return NextResponse.json({ error: 'Code too large (max 50KB)' }, { status: 413 })
  }

  try {
    const challenge = await prisma.codeChallenge.findUnique({
      where: { id },
      select: {
        id: true,
        language: true,
        testCases: {
          where: { isHidden: true },
          orderBy: { testCaseOrder: 'asc' },
          select: { id: true, input: true, expectedOutput: true },
        },
      },
    })

    if (!challenge) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 })
    }

    const lang = (challenge.language || 'js').toLowerCase()
    if (!isRemoteLanguage(lang)) {
      return NextResponse.json(
        { supported: false, results: [], message: 'Browser-evaluated language' },
        { status: 200 }
      )
    }

    const results: Array<{ id: string; passed: boolean; error?: string }> = []
    for (const tc of challenge.testCases) {
      const r = await runInJudge0(lang as SupportedLanguage, code, tc.input, 4000)
      const passed = !r.error && r.output.trim() === tc.expectedOutput.trim()
      results.push({ id: tc.id, passed, error: r.error ? 'Execution failed' : undefined })
    }

    const passedCount = results.filter((r) => r.passed).length
    return NextResponse.json({
      supported: true,
      results,
      passedCount,
      totalCount: results.length,
    })
  } catch (err) {
    console.error('[api/challenges/check] error:', err)
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}
