import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getClientIp, rateLimit } from '@/lib/auth'

/**
 * POST /api/sponsors/[id]/click — public click/impression tracking
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!id || id.length > 100) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  const isImpression = req.nextUrl.searchParams.get('impression') === '1'
  const ip = getClientIp(req)
  const rl = rateLimit(
    `sponsor:${isImpression ? 'imp' : 'clk'}:${ip}:${id}`,
    isImpression ? 30 : 10,
    60_000
  )
  if (!rl.ok) {
    return NextResponse.json({ ok: true })
  }
  try {
    await prisma.sponsor.update({
      where: { id },
      data: isImpression ? { impressions: { increment: 1 } } : { clicks: { increment: 1 } },
    })
  } catch (e) {
    console.error(`[api/sponsors/${id}/click] tracking failed:`, e)
  }
  return NextResponse.json({ ok: true })
}
