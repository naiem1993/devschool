import { NextResponse } from 'next/server'
import prisma, { isDatabaseConfigured } from '@/lib/prisma'
import { getDbErrorSummary, isDbConnectionError, isDbSchemaError } from '@/lib/api-error'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!isDatabaseConfigured) {
    return NextResponse.json(
      { ok: false, reason: 'DB_NOT_CONFIGURED' },
      {
        status: 503,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    )
  }

  try {
    await prisma.$queryRaw`SELECT 1`
    return NextResponse.json(
      { ok: true },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    )
  } catch (error: unknown) {
    console.warn('[Health Check Error]', getDbErrorSummary(error))
    const reason = isDbConnectionError(error)
      ? 'DB_UNREACHABLE'
      : isDbSchemaError(error)
        ? 'DB_SCHEMA_ERROR'
        : 'DB_ERROR'
    return NextResponse.json(
      { ok: false, reason },
      {
        status: 503,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    )
  }
}
