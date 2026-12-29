import { z } from 'zod'

// ─── Tutorial Validators ───────────────────────────────────────────────────────

export const createTutorialSchema = z.object({
  titleBn: z.string().min(2).max(255),
  titleEn: z.string().min(2).max(255).optional(),
  slug: z.string().min(2).max(255).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be URL-safe'),
  descriptionBn: z.string().optional(),
  descriptionEn: z.string().optional(),
  /** কার্ডে দেখানোর জন্য emoji/short icon (যেমন 🌐, 🎨, 🟨) — ঐচ্ছিক */
  icon: z.string().trim().max(20).optional().nullable(),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Beginner'),
  isActive: z.boolean().default(true),
  isPublished: z.boolean().default(false),
  /** @deprecated nested structure (v3) — chapter/lesson আলাদা API থেকে তৈরি হয় */
  contents: z.array(z.any()).optional(),
})

export const updateTutorialSchema = z.object({
  titleBn: z.string().min(2).max(255).optional(),
  titleEn: z.string().min(2).max(255).optional(),
  slug: z.string().min(2).max(255).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be URL-safe').optional(),
  descriptionBn: z.string().optional(),
  descriptionEn: z.string().optional(),
  /** কার্ডে দেখানোর জন্য emoji/short icon (যেমন 🌐, 🎨, 🟨) — ঐচ্ছিক */
  icon: z.string().trim().max(20).optional().nullable(),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional(),
  isActive: z.boolean().optional(),
  isPublished: z.boolean().optional(),
})

// ─── Nested Structure Validators (v3) ──────────────────────────────────────────

export const createGroupSchema = z.object({
  titleBn: z.string().min(1),
  titleEn: z.string().nullable().optional(),
})

export const updateGroupSchema = z.object({
  titleBn: z.string().min(1),
  titleEn: z.string().nullable().optional(),
})

export const reorderGroupsSchema = z.object({
  order: z.array(z.string().min(1)),
})

export const createChapterSchema = z.object({
  titleBn: z.string().min(1),
  titleEn: z.string().min(1),
  slug: z.string().min(1),
  groupId: z.string().nullable().optional(),
  contentBn: z.string().nullable().optional(),
  contentEn: z.string().nullable().optional(),
  codeExampleBn: z.string().nullable().optional(),
  codeExampleEn: z.string().nullable().optional(),
})

export const updateChapterSchema = z.object({
  titleBn: z.string().min(1).optional(),
  titleEn: z.string().nullable().optional(),
  slug: z.string().min(1).optional(),
  groupId: z.string().nullable().optional(),
  contentBn: z.string().nullable().optional(),
  contentEn: z.string().nullable().optional(),
  codeExampleBn: z.string().nullable().optional(),
  codeExampleEn: z.string().nullable().optional(),
})

export const reorderChaptersSchema = z.object({
  order: z.array(z.string().min(1)),
})

export const createLessonSchema = z.object({
  titleBn: z.string().min(1),
  titleEn: z.string().min(1),
  slug: z.string().min(1),
  contentBn: z.string().min(1),
  contentEn: z.string().min(1),
  codeExampleBn: z.string().nullable().optional(),
  codeExampleEn: z.string().nullable().optional(),
})

export const updateLessonSchema = z.object({
  titleBn: z.string().min(1).optional(),
  titleEn: z.string().nullable().optional(),
  slug: z.string().min(1).optional(),
  contentBn: z.string().min(1).optional(),
  contentEn: z.string().nullable().optional(),
  codeExampleBn: z.string().nullable().optional(),
  codeExampleEn: z.string().nullable().optional(),
})

export const reorderLessonsSchema = z.object({
  order: z.array(z.string().min(1)),
})

// ─── Quiz Question Validators ──────────────────────────────────────────────────

const quizOptionInputSchema = z.object({
  textBn: z.string(),
  textEn: z.string().min(1),
  isCorrect: z.boolean().optional(),
})

export const createQuizQuestionSchema = z.object({
  tutorialId: z.string().cuid({ message: 'Valid tutorialId is required' }),
  lessonId: z.string().nullable().optional(),
  chapterId: z.string().nullable().optional(),
  questionBn: z.string().min(1),
  questionEn: z.string().min(1),
  explanationBn: z.string().optional(),
  explanationEn: z.string().optional(),
  orderIndex: z.coerce.number().int().nonnegative().optional(),
  options: z.array(quizOptionInputSchema).min(2).optional(),
})

export const updateQuizQuestionSchema = z.object({
  tutorialId: z.string().optional(),
  lessonId: z.string().nullable().optional(),
  chapterId: z.string().nullable().optional(),
  questionBn: z.string().min(1),
  questionEn: z.string().min(1),
  explanationBn: z.string().optional(),
  explanationEn: z.string().optional(),
  orderIndex: z.coerce.number().int().nonnegative().optional(),
  options: z.array(quizOptionInputSchema),
})

export const createQuizOptionSchema = z.object({
  questionId: z.string().cuid({ message: 'Valid questionId is required' }),
  textBn: z.string().min(1).max(255),
  textEn: z.string().min(1).max(255).optional(),
  isCorrect: z.boolean().default(false),
})

// ─── Reference Validators ──────────────────────────────────────────────────────

export const createReferenceSchema = z.object({
  tutorialId: z.string().cuid({ message: 'Valid tutorialId is required' }),
  titleBn: z.string().min(2).max(255),
  titleEn: z.string().min(2).max(255),
  slug: z.string().min(2).max(255),
  descriptionBn: z.string().optional(),
  descriptionEn: z.string().optional(),
  syntaxBn: z.string().optional(),
  syntaxEn: z.string().optional(),
  exampleBn: z.string().optional(),
  exampleEn: z.string().optional(),
  language: z.string().trim().max(50).optional().nullable(),
  tags: z.array(z.string()).default([]),
})

export const updateReferenceSchema = z.object({
  titleBn: z.string().min(2).max(255).optional(),
  titleEn: z.string().min(2).max(255).optional(),
  slug: z.string().min(2).max(255).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be URL-safe').optional(),
  descriptionBn: z.string().optional(),
  descriptionEn: z.string().optional(),
  syntaxBn: z.string().optional(),
  syntaxEn: z.string().optional(),
  exampleBn: z.string().optional(),
  exampleEn: z.string().optional(),
  tags: z.array(z.string()).optional(),
  language: z.string().trim().max(50).optional().nullable(),
})

// ─── Code Challenge Validators ─────────────────────────────────────────────────

export const createChallengeSchema = z.object({
  tutorialId: z.string().cuid({ message: 'Valid tutorialId is required' }),
  titleBn: z.string().min(1),
  titleEn: z.string().min(1),
  descriptionBn: z.string().min(1),
  descriptionEn: z.string().min(1),
  starterCodeBn: z.string().nullable().optional(),
  starterCodeEn: z.string().nullable().optional(),
  solutionBn: z.string().nullable().optional(),
  solutionEn: z.string().nullable().optional(),
  language: z.string().optional(),
  difficulty: z.string().optional(),
  points: z.coerce.number().optional(),
  testCases: z
    .array(
      z.object({
        input: z.string(),
        expectedOutput: z.string(),
        isHidden: z.boolean().optional(),
      })
    )
    .optional(),
})

export const createTestCaseSchema = z.object({
  challengeId: z.string().cuid({ message: 'Valid challengeId is required' }),
  input: z.string().min(1),
  expectedOutput: z.string().min(1),
  isHidden: z.boolean().default(false),
})

// ─── Donation Validators ───────────────────────────────────────────────────────

export const createDonationSchema = z.object({
  donorName: z.string().trim().max(150).optional().or(z.literal('')),
  donorEmail: z.string().trim().email('Invalid email').max(200).optional().or(z.literal('')),
  amount: z.coerce.number().positive({ message: 'Amount must be positive' }),
  currency: z.string().length(3).default('BDT'),
  transactionId: z.string().trim().max(150).optional().or(z.literal('')),
  status: z.enum(['pending', 'completed', 'failed']).default('completed'),
  message: z.string().trim().max(500).optional().or(z.literal('')),
  isPublic: z.boolean().default(false),
})

export const updateDonationSchema = createDonationSchema.partial()

// ─── Review Validators ─────────────────────────────────────────────────────────

/** Public review submit — honeypot ফিল্ড `website` খালি থাকতে হবে (bot trap) */
export const createReviewSchema = z.object({
  name: z.string().trim().min(2).max(80),
  role: z.string().trim().max(80).optional().nullable(),
  stars: z.number().int().min(1).max(5).default(5),
  text: z.string().trim().min(5).max(600),
  website: z.string().max(0, 'spam detected').optional().nullable(),
})

/** Admin moderation — approve / unapprove */
export const reviewModerationSchema = z.object({
  status: z.enum(['pending', 'approved']),
})

// ─── Query Parameter Validators ────────────────────────────────────────────────

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(10).optional(),
  sort: z.enum(['createdAt', 'title', 'viewCount', 'updatedAt']).default('createdAt').optional(),
  order: z.enum(['asc', 'desc']).default('desc').optional(),
})

export const searchSchema = z.object({
  q: z.string().min(2).max(100).optional(),
  difficulty: z
    .enum(['Beginner', 'Intermediate', 'Advanced', 'beginner', 'intermediate', 'advanced'])
    .optional(),
  ...paginationSchema.shape,
})

export const slugParamSchema = z.object({
  slug: z.string().min(1),
})

export const idParamSchema = z.object({
  id: z.string().cuid({ message: 'Valid ID format required' }),
})

// ─── Site Settings Validators ─────────────────────────────────────────────────

/** Hero section content — SiteSettings key='hero' */
export const heroSettingsSchema = z.object({
  badge: z.string().min(1).max(200),
  heading: z.string().min(1).max(200),
  headingHighlight: z.string().min(1).max(200),
  subtitle: z.string().min(1).max(600),
  searchPlaceholder: z.string().min(1).max(200),
  cta1Label: z.string().min(1).max(100),
  cta1Href: z.string().min(1).max(200),
  cta2Label: z.string().min(1).max(100),
  cta2Href: z.string().min(1).max(200),
  statLabels: z.array(z.string().min(1).max(100)).length(4),
})

/** Footer content — SiteSettings key='footer' */
export const footerSettingsSchema = z.object({
  copyright: z.string().min(1).max(300),
  /** Social icon list — empty array দিলে icon block hide হবে */
  socialLinks: z
    .array(
      z.object({
        platform: z.enum([
          'github',
          'twitter',
          'x',
          'youtube',
          'discord',
          'linkedin',
          'facebook',
          'instagram',
          'tiktok',
          'telegram',
        ]),
        url: z.string().url().max(500),
      }),
    )
    .max(12)
    .optional(),
  /** "Made with 💚 {creditText}" — empty হলে শুধু heart দেখাবে */
  creditText: z.string().max(80).optional(),
  donatePrompt: z.string().min(1).max(200),
  donateLinkLabel: z.string().min(1).max(100),
  donateLinkHref: z.string().min(1).max(200),
})

// ─── Helper Functions ──────────────────────────────────────────────────────────

/**
 * Validate request body with Zod schema
 * @returns {data, error} - Returns validated data or error object
 */
/** Reviews section toggle — SiteSettings key='reviews' */
export const reviewsSettingsSchema = z.object({
  enabled: z.boolean(),
})

/** Donation section settings — SiteSettings key='donation' */
export const donationSettingsSchema = z.object({
  enabled: z.boolean(),
  bkashNumber: z.string().trim().max(40).optional(),
  nagadNumber: z.string().trim().max(40).optional(),
  rocketNumber: z.string().trim().max(40).optional(),
  contactInfo: z.string().trim().max(120).optional(),
})

/** Shop section toggle — SiteSettings key='shop' */
export const shopSettingsSchema = z.object({
  enabled: z.boolean(),
})

/** FAQ section content — SiteSettings key='faq' (PART 9j — bn+en paired) */
export const faqSettingsSchema = z.object({
  items: z
    .array(
      z.object({
        // বাংলা required
        q: z.string().trim().min(1).max(300),
        a: z.string().trim().min(1).max(2000),
        // ইংরেজি — admin form required, তবু schema-তে optional (পুরনো data tolerate করার জন্য)
        qEn: z.string().trim().max(300).optional().nullable(),
        aEn: z.string().trim().max(2000).optional().nullable(),
      }),
    )
    .max(50),
})

export function validateBody<T>(schema: z.ZodType<T>, body: unknown): { data: T | null; error: string | null } {
  const result = schema.safeParse(body)
  if (result.success) {
    return { data: result.data, error: null }
  }
  return { data: null, error: result.error.issues.map((e) => e.message).join(', ') }
}

/**
 * Validate request query params with Zod schema
 * @returns {data, error} - Returns validated params or error object
 */
export function validateQuery<T>(schema: z.ZodType<T>, query: Record<string, string | undefined>): { data: T | null; error: string | null } {
  const result = schema.safeParse(query)
  if (result.success) {
    return { data: result.data, error: null }
  }
  return { data: null, error: result.error.issues.map((e) => e.message).join(', ') }
}

/**
 * Get pagination metadata for API responses
 */
export function getPaginationMetadata(page: number, limit: number, total: number) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  }
}

// ─── Sponsor Validators ─────────────────────────────────────────────────────────

export const SPONSOR_TIERS = ['gold', 'silver', 'bronze', 'partner'] as const

const urlOrPath = z
  .string()
  .trim()
  .refine(
    (v) => v === '' || v.startsWith('/') || /^https?:\/\//i.test(v),
    'Must be an http(s) URL or an internal path'
  )

export const createSponsorSchema = z.object({
  name: z.string().min(1).max(150),
  logoUrl: urlOrPath.optional(),
  imageId: z.string().cuid().nullable().optional(),
  websiteUrl: z.string().trim().url('Must be a valid URL').max(500).optional().or(z.literal('')),
  description: z.string().max(500).optional(),
  tier: z.enum(SPONSOR_TIERS).default('partner'),
  priority: z.number().int().min(0).max(999).default(0),
  isActive: z.boolean().default(true),
  startDate: z.string().datetime().nullable().optional(),
  endDate: z.string().datetime().nullable().optional(),
})

export const updateSponsorSchema = createSponsorSchema.partial()

export const trackClickSchema = z.object({
  sponsorId: z.string().cuid(),
})

// ─── Affiliate Link Validators ─────────────────────────────────────────────────

export const AFFILIATE_CATEGORIES = ['hosting', 'course', 'tools', 'book', 'other'] as const

/** Affiliate URL — শুধু http(s) allow (internal path নয়, কারণ এগুলো external product) */
const affiliateUrl = z
  .string()
  .trim()
  .url('Must be a valid URL')
  .max(1000)
  .refine((v) => /^https?:\/\//i.test(v), 'Only http(s) URLs are allowed')

/** imageUrl — external URL বা internal path ('' = none) */
const affiliateImageUrl = z
  .string()
  .trim()
  .max(1000)
  .refine(
    (v) => v === '' || v.startsWith('/') || /^https?:\/\//i.test(v),
    'Must be an http(s) URL or an internal path'
  )
  .optional()

export const createAffiliateLinkSchema = z.object({
  titleBn: z.string().trim().min(2).max(200),
  titleEn: z.string().trim().max(200).optional().or(z.literal('')),
  descriptionBn: z.string().trim().max(600).optional().or(z.literal('')),
  descriptionEn: z.string().trim().max(600).optional().or(z.literal('')),
  url: affiliateUrl,
  imageUrl: affiliateImageUrl,
  category: z.string().trim().min(1).max(50).default('other'),
  priceLabel: z.string().trim().max(60).optional().or(z.literal('')),
  badge: z.string().trim().max(40).optional().or(z.literal('')),
  isActive: z.boolean().default(true),
  priority: z.number().int().min(0).max(999).default(0),
})

export const updateAffiliateLinkSchema = createAffiliateLinkSchema.partial()

export const affiliateClickSchema = z.object({
  id: z.string().cuid(),
})

// ─── Affiliate Category Validators ─────────────────────────────────────────────

const categorySlug = z
  .string()
  .trim()
  .min(2)
  .max(50)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be URL-safe (lowercase, dash-separated)')

export const createAffiliateCategorySchema = z.object({
  slug: categorySlug,
  nameBn: z.string().trim().min(1).max(80),
  nameEn: z.string().trim().max(80).optional().or(z.literal('')),
  icon: z.string().trim().max(20).optional().or(z.literal('')),
  description: z.string().trim().max(300).optional().or(z.literal('')),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isActive: z.boolean().default(true),
})

export const updateAffiliateCategorySchema = createAffiliateCategorySchema.partial()

export const reorderAffiliateCategoriesSchema = z.object({
  order: z.array(z.string().cuid()),
})
