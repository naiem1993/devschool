import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { idParamSchema } from '@/lib/validators'
import { getClientIp, rateLimit } from '@/lib/auth'

/** Client-submitted quiz answer. */
type AnswerInput = {
  questionId: string
  optionId: string
}

/**
 * GET /api/quizzes/[id]
 * Fetches quiz questions for a tutorial
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  
  // ─── Validate ID format ────────────────────────────────────────────────────
  const validation = idParamSchema.safeParse({ id })
  if (!validation.success) {
    return NextResponse.json(
      { error: 'অবৈধ টিউটোরিয়াল ID' },
      { status: 400 }
    )
  }
  
  try {
    // ─── Query optimization: Select only quiz-related fields ─────────────────
    const quizQuestions = await prisma.quizQuestion.findMany({
      where: { tutorialId: id },
      select: {
        id: true,
        questionBn: true,
        explanationBn: true,
        options: {
          select: {
            id: true,
            textBn: true,
            // Don't expose isCorrect to client — simply omit it from select
          },
          orderBy: { id: 'asc' },
        },
      },
      orderBy: { id: 'asc' },
    })
    
    return NextResponse.json({
      questions: quizQuestions,
      total: quizQuestions.length,
    })
  } catch (error) {
    console.error('Quiz fetch error:', error)
    return NextResponse.json(
      { error: 'কুইজ লোড করতে সমস্যা হচ্ছে' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/quizzes/[id]/submit
 * Submits quiz answers
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  
  // Validate ID
  const validation = idParamSchema.safeParse({ id })
  if (!validation.success) {
    return NextResponse.json(
      { error: 'অবৈধ টিউটোরিয়াল ID' },
      { status: 400 }
    )
  }
  
  const ip = getClientIp(request)
  const rl = rateLimit(`quiz-submit:${ip}`, 30, 60_000)
  if (!rl.ok) {
    return NextResponse.json({ error: 'too many requests' }, { status: 429 })
  }

  try {
    const body = await request.json()
    
    // ─── Validate answers format & cap array size ───────────────────────────
    if (!body.answers || !Array.isArray(body.answers) || body.answers.length > 100) {
      return NextResponse.json(
        { error: 'উত্তর প্রদান করুন' },
        { status: 400 }
      )
    }
    const safeAnswers: AnswerInput[] = body.answers.filter(
      (a: unknown): a is AnswerInput =>
        typeof a === 'object' &&
        a !== null &&
        typeof (a as Record<string, unknown>).questionId === 'string' &&
        typeof (a as Record<string, unknown>).optionId === 'string'
    )
    
    // ─── Fetch questions with correct answers (server-side only) ─────────────
    const questions = await prisma.quizQuestion.findMany({
      where: { tutorialId: id },
      include: {
        options: {
          select: {
            id: true,
            textBn: true,
            isCorrect: true,
          },
        },
      },
    })
    
    // ─── Calculate score ─────────────────────────────────────────────────────
    let score = 0
    const results = questions.map((q) => {
      const userAnswer = safeAnswers.find((a) => a.questionId === q.id)
      const correctOption = q.options.find((o) => o.isCorrect)
      const isCorrect = userAnswer?.optionId === correctOption?.id
      
      if (isCorrect) score++
      
      return {
        questionId: q.id,
        isCorrect,
        // Never leak the answer for an unanswered question — it lets a client
        // harvest the answer key by submitting an empty answer set.
        ...(userAnswer ? { correctAnswer: correctOption?.textBn } : {}),
      }
    })
    
    return NextResponse.json({
      score,
      total: questions.length,
      percentage: questions.length > 0 ? Math.round((score / questions.length) * 100) : 0,
      results,
    })
  } catch (error) {
    console.error('Quiz submit error:', error)
    return NextResponse.json(
      { error: 'কুইজ সাবমিট করতে সমস্যা হচ্ছে' },
      { status: 500 }
    )
  }
}
