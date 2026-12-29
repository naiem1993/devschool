/**
 * Standardized error handling for API routes.
 *
 * Two problems this solves:
 *
 *   1. TypeScript: `catch (e: any)` defeats strict typing. We prefer
 *      `catch (e: unknown)` and then narrow the type safely.
 *
 *   2. Security: Raw `e.message` can leak internal details (SQL errors,
 *      stack traces, file paths) to the client. This helper logs the
 *      full error server-side and returns only a safe message.
 *
 * Usage:
 *
 *   import { serverError } from '@/lib/api-error'
 *
 *   try {
 *     // ...
 *   } catch (e: unknown) {
 *     return serverError(e, 'challenges-create')
 *   }
 */

import { NextResponse } from 'next/server'

/**
 * Extract a safe, human-readable message from an unknown thrown value.
 *
 * - `Error` instance → use its `.message`
 * - string → use as-is
 * - anything else → generic fallback
 *
 * Never throws. Never returns undefined.
 */
export function getErrorMessage(e: unknown): string {
  if (e instanceof Error) return e.message
  if (typeof e === 'string') return e
  if (e && typeof e === 'object' && 'message' in e && typeof (e as { message: unknown }).message === 'string') {
    return (e as { message: string }).message
  }
  return 'Unknown error'
}

/**
 * Extract a stable error code from an unknown thrown value.
 *
 * Used mainly to distinguish Prisma error codes (e.g. `P1001` = unreachable DB,
 * `P2021` = missing table) from other errors — without `: any` or unsafe casts.
 *
 * Returns `undefined` when the value has no string `code` property.
 */
export function getErrorCode(e: unknown): string | undefined {
  if (e && typeof e === 'object') {
    if ('code' in e) {
      const code = (e as { code: unknown }).code
      if (typeof code === 'string' && code.trim()) return code.trim()
    }
    if ('errorCode' in e) {
      const errorCode = (e as { errorCode: unknown }).errorCode
      if (typeof errorCode === 'string' && errorCode.trim()) return errorCode.trim()
    }
  }
  return undefined
}

const DB_CONNECTION_CODES = new Set([
  'P1000',
  'P1001',
  'P1002',
  'P1008',
  'P1012',
  'P1013',
  'P1017',
  'ECONNREFUSED',
  'ETIMEDOUT',
  'ENOTFOUND',
])

const DB_SCHEMA_CODES = new Set(['P2021', 'P2022', '42P01'])

const DB_CONNECTION_MSG_RE =
  /can't reach database server|authentication failed|password authentication failed|connection refused|timed out|timeout|server closed the connection|connection terminated|econnrefused|etimedout|enotfound|could not locate the query engine|max client connections|too many clients|ssl/i

const DB_SCHEMA_MSG_RE =
  /does not exist in the current database|relation .* does not exist|column .* does not exist|table .* does not exist/i

function getErrorName(e: unknown): string | undefined {
  if (e && typeof e === 'object' && 'name' in e) {
    const name = (e as { name: unknown }).name
    if (typeof name === 'string' && name.trim()) return name.trim()
  }
  return undefined
}

export function isDbConnectionError(e: unknown): boolean {
  const code = getErrorCode(e)
  if (code !== undefined && DB_CONNECTION_CODES.has(code)) return true
  if (getErrorName(e) === 'PrismaClientInitializationError') return true
  const msg = getErrorMessage(e)
  return DB_CONNECTION_MSG_RE.test(msg)
}

export function isDbSchemaError(e: unknown): boolean {
  const code = getErrorCode(e)
  if (code !== undefined && DB_SCHEMA_CODES.has(code)) return true
  const msg = getErrorMessage(e)
  return DB_SCHEMA_MSG_RE.test(msg)
}

/**
 * Safe, single-line summary for server logs (never leaks connection strings or secrets).
 */
export function getDbErrorSummary(e: unknown): string {
  const name = getErrorName(e) || 'Error'
  const code = getErrorCode(e)
  if (code) return `${name} (${code})`
  if (isDbConnectionError(e)) return `${name} (DB_UNREACHABLE)`
  if (isDbSchemaError(e)) return `${name} (DB_SCHEMA_ERROR)`
  return name
}

/**
 * Build a standardized 500 response for API routes.
 *
 * @param e       The thrown value (typed as `unknown` for strictness).
 * @param context A short label for the log line (e.g. 'challenges-create').
 *                Helps identify which route failed in the server logs.
 *
 * @returns NextResponse.json({ error }, { status: 500 })
 */
export function serverError(e: unknown, context?: string): NextResponse {
  const label = context ? `[API Error @ ${context}]` : '[API Error]'
  // Full error (incl. stack) goes to the server console, not the client.
  console.error(label, e)
  return NextResponse.json(
    { error: 'Internal server error' },
    { status: 500 }
  )
}
