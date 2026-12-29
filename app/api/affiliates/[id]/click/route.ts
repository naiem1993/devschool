import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getClientIp, rateLimit } from '@/lib/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function isSafeHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!id || id.length > 100) {
    return NextResponse.redirect(new URL('/', req.url), 302)
  }

  try {
    const link = await prisma.affiliateLink.findUnique({
      where: { id },
      select: { url: true, isActive: true },
    })

    if (!link || !link.isActive || !isSafeHttpUrl(link.url)) {
      return NextResponse.redirect(new URL('/', req.url), 302)
    }

    const ip = getClientIp(req)
    const rl = rateLimit(`affiliate:clk:${ip}:${id}`, 10, 60_000)
    if (rl.ok) {
      await prisma.affiliateLink
        .update({ where: { id }, data: { clicks: { increment: 1 } } })
        .catch(() => {})
    }

    return NextResponse.redirect(link.url, 302)
  } catch {
    return NextResponse.redirect(new URL('/', req.url), 302)
  }
}
