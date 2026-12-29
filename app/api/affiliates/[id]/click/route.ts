import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * GET /api/affiliates/[id]/click
 * Public click tracker — click বাড়িয়ে original affiliate URL-এ 302 redirect।
 * Counter fail হলেও redirect কাজ করবে (fire-and-forget)।
 */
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

  try {
    const link = await prisma.affiliateLink.findUnique({
      where: { id },
      select: { url: true, isActive: true },
    })

    if (!link || !link.isActive || !isSafeHttpUrl(link.url)) {
      return NextResponse.redirect(new URL('/', req.url), 302)
    }

    // Await click counter before returning redirect so serverless runtimes don't drop it
    await prisma.affiliateLink
      .update({ where: { id }, data: { clicks: { increment: 1 } } })
      .catch(() => {})

    return NextResponse.redirect(link.url, 302)
  } catch {
    return NextResponse.redirect(new URL('/', req.url), 302)
  }
}
