import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { requireAdmin, getAdminId, rateLimit } from '@/lib/auth'
import { verifyPinToken } from '@/lib/pin'
import { syncAngularW3Course } from '@/lib/seed/sync-angular-w3'
import { markCourseSynced } from '@/lib/seed/sync-registry'
import { revalidateTutorialPaths, revalidateTutorialListPaths } from '@/lib/revalidate-tutorial'
import { serverError } from '@/lib/api-error'

export const maxDuration = 60

const bodySchema = z.object({
  clean: z.boolean().optional().default(false),
  offset: z.number().int().min(0).optional(),
  limit: z.number().int().min(1).max(100).optional(),
  revalidate: z.boolean().optional().default(true),
})

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req)
  if (denied) return denied

  const adminId = await getAdminId(req)
  if (!adminId) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 })

  const rl = rateLimit(`sync-angular:${adminId}`, 30, 60_000)
  if (!rl.ok) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 })
  }

  const rawBody: unknown = await req.json().catch(() => ({}))
  const parsed = bodySchema.safeParse(rawBody && typeof rawBody === 'object' ? rawBody : {})
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { clean, offset, limit, revalidate } = parsed.data

  if (clean) {
    const token = req.headers.get('x-pin-token') || undefined
    if (!(await verifyPinToken(token, adminId))) {
      return NextResponse.json({ error: 'PIN_REQUIRED' }, { status: 403 })
    }
  }

  try {
    const result = await syncAngularW3Course({ clean, offset, limit })
    if (revalidate) {
      await markCourseSynced('angular')
      await revalidateTutorialPaths(result.tutorialId)
      revalidateTutorialListPaths()
    }
    return NextResponse.json({ ok: true, ...result })
  } catch (e: unknown) {
    return serverError(e, 'tutorials-sync-angular')
  }
}
