import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { requireAdmin, getAdminId, rateLimit } from '@/lib/auth'
import { verifyPinToken } from '@/lib/pin'
import { syncHtmlW3Course } from '@/lib/seed/sync-html-w3'
import { revalidateTutorialPaths, revalidateTutorialListPaths } from '@/lib/revalidate-tutorial'
import { serverError } from '@/lib/api-error'

export const maxDuration = 60

const bodySchema = z.object({
  clean: z.boolean().optional().default(false),
})

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req)
  if (denied) return denied

  const adminId = await getAdminId(req)
  if (!adminId) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 })

  const rl = rateLimit(`sync-html:${adminId}`, 10, 60_000)
  if (!rl.ok) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 })
  }

  const rawBody: unknown = await req.json().catch(() => ({}))
  const parsed = bodySchema.safeParse(rawBody && typeof rawBody === 'object' ? rawBody : {})
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { clean } = parsed.data

  if (clean) {
    const token = req.headers.get('x-pin-token') || undefined
    if (!(await verifyPinToken(token, adminId))) {
      return NextResponse.json({ error: 'PIN_REQUIRED' }, { status: 403 })
    }
  }

  try {
    const result = await syncHtmlW3Course({ clean })
    await revalidateTutorialPaths(result.tutorialId)
    revalidateTutorialListPaths()
    return NextResponse.json({ ok: true, ...result })
  } catch (e: unknown) {
    return serverError(e, 'tutorials-sync-html')
  }
}
