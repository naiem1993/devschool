import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { createTutorialSchema, validateBody } from '@/lib/validators'
import { revalidateTutorialListPaths } from '@/lib/revalidate-tutorial'
import { requireAdmin } from '@/lib/auth'
import { serverError } from '@/lib/api-error'

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req)
  if (denied) return denied

  try {
    const tutorials = await prisma.tutorial.findMany({
      include: {
        _count: { select: { chapters: true, quizzes: true, challenges: true } },
      },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(tutorials)
  } catch (e: unknown) {
    return serverError(e, 'tutorials-list')
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req)
  if (denied) return denied

  const body = await req.json().catch(() => ({}))
  const { data, error } = validateBody(createTutorialSchema, body)
  if (error) return NextResponse.json({ error }, { status: 400 })

  try {
    // Nested structure (v3): chapters/lessons আলাদা API থেকে যোগ হয়।
    const { contents: _contents, ...tutorialData } = data!
    void _contents
    const tutorial = await prisma.tutorial.create({
      data: tutorialData,
    })
    revalidateTutorialListPaths()
    return NextResponse.json(tutorial, { status: 201 })
  } catch (e: unknown) {
    return serverError(e, 'tutorials-create')
  }
}
