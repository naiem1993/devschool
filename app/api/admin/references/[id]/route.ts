import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { updateReferenceSchema, validateBody } from '@/lib/validators'
import { requireAdmin, getAdminId } from '@/lib/auth'
import { verifyPinToken } from '@/lib/pin'
import { revalidateReferencePaths } from '@/lib/revalidate-tutorial'
import { serverError } from '@/lib/api-error'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(req)
  if (denied) return denied

  const { id } = await params
  try {
    const ref = await prisma.reference.findUnique({ where: { id } })
    if (!ref) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(ref)
  } catch (e: unknown) {
    return serverError(e, 'references-get')
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(req)
  if (denied) return denied

  const { id } = await params
  const body = await req.json().catch(() => ({}))
  const { data, error } = validateBody(updateReferenceSchema, body)
  if (error) return NextResponse.json({ error }, { status: 400 })
  try {
    const ref = await prisma.reference.update({ where: { id }, data: data! })
    revalidateReferencePaths(ref.slug)
    return NextResponse.json(ref)
  } catch (e: unknown) {
    return serverError(e, 'references-update')
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(req)
  if (denied) return denied
  const adminId = await getAdminId(req)
  if (!adminId) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 })

  const token = req.headers.get('x-pin-token') || undefined
  if (!(await verifyPinToken(token, adminId))) {
    return NextResponse.json({ error: 'PIN_REQUIRED' }, { status: 403 })
  }

  const { id } = await params
  try {
    const existing = await prisma.reference.findUnique({ where: { id }, select: { slug: true } })
    await prisma.reference.delete({ where: { id } })
    revalidateReferencePaths(existing?.slug)
    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    return serverError(e, 'references-delete')
  }
}
