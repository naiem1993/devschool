import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

function createMockPrisma(): PrismaClient {
  console.warn('[AI Studio] Database not connected — using in-memory mock')

  const noOpModel = {
    findMany: async () => [],
    findFirst: async () => null,
    findFirstOrThrow: async () => null,
    findUnique: async () => null,
    findUniqueOrThrow: async () => null,
    count: async () => 0,
    aggregate: async (args?: { _count?: unknown }) => ({
      _count: args?._count === true ? 0 : { _all: 0 },
      _avg: { stars: 0 },
      _sum: { amount: 0 },
      _min: {},
      _max: {},
    }),
    groupBy: async () => [],
    create: async (args?: { data?: Record<string, unknown> }) => ({
      id: 'mock-id',
      ...(args?.data ?? {}),
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
    createMany: async () => ({ count: 0 }),
    update: async (args?: { data?: Record<string, unknown> }) => ({
      id: 'mock-id',
      ...(args?.data ?? {}),
      updatedAt: new Date(),
    }),
    updateMany: async () => ({ count: 0 }),
    upsert: async (args?: {
      create?: Record<string, unknown>
      update?: Record<string, unknown>
    }) => ({
      id: 'mock-id',
      ...(args?.create ?? args?.update ?? {}),
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
    delete: async () => ({}),
    deleteMany: async () => ({ count: 0 }),
  }

  const proxyClient: PrismaClient = new Proxy(
    {},
    {
      get(_, prop) {
        if (prop === '$transaction') {
          return async (arg: unknown) => {
            if (Array.isArray(arg)) return Promise.all(arg)
            if (typeof arg === 'function') return arg(proxyClient)
            return []
          }
        }
        if (prop === '$queryRaw' || prop === '$queryRawUnsafe') {
          return async () => []
        }
        if (prop === '$executeRaw' || prop === '$executeRawUnsafe') {
          return async () => 0
        }
        if (prop === '$connect' || prop === '$disconnect') {
          return async () => undefined
        }
        if (prop === 'then') return undefined
        return noOpModel
      },
    }
  ) as PrismaClient

  return proxyClient
}

function normalizeDatabaseUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined
  let url = raw.trim()
  if (
    (url.startsWith('"') && url.endsWith('"')) ||
    (url.startsWith("'") && url.endsWith("'"))
  ) {
    url = url.slice(1, -1).trim()
  }
  if (!url) return undefined

  try {
    const parsed = new URL(url)
    const isPooler =
      parsed.port === '6543' || parsed.hostname.includes('pooler.supabase.com')
    if (isPooler && !parsed.searchParams.has('pgbouncer')) {
      parsed.searchParams.set('pgbouncer', 'true')
    }
    if (process.env.VERCEL && !parsed.searchParams.has('connection_limit')) {
      parsed.searchParams.set('connection_limit', '2')
    }
    return parsed.toString()
  } catch {
    if (
      (url.includes(':6543') || url.includes('pooler.supabase.com')) &&
      !url.includes('pgbouncer=')
    ) {
      url += (url.includes('?') ? '&' : '?') + 'pgbouncer=true'
    }
    return url
  }
}

function initPrisma(): PrismaClient {
  const databaseUrl = normalizeDatabaseUrl(process.env.DATABASE_URL)
  if (!databaseUrl) {
    return createMockPrisma()
  }
  try {
    return new PrismaClient({
      datasources: {
        db: {
          url: databaseUrl,
        },
      },
    })
  } catch {
    return createMockPrisma()
  }
}

export const prisma = globalForPrisma.prisma || initPrisma()

globalForPrisma.prisma = prisma

export default prisma
