// Hero section-এর content shape + default values।
// এই file-টা pure (কোনো prisma import নেই) — তাই client component-এও safely import করা যায়।

export interface HeroContent {
  badge: string
  heading: string
  headingHighlight: string
  subtitle: string
  /** search box-এর ভেতরের placeholder */
  searchPlaceholder: string
  cta1Label: string
  cta1Href: string
  cta2Label: string
  cta2Href: string
  /** ঠিক ৪টা item — stats card-এর ৪টা label */
  statLabels: string[]
}

/** বাংলা hero-র DB key (পুরনো, অপরিবর্তিত)। */
export const HERO_SETTINGS_KEY = 'hero'

/** ইংরেজি hero-র DB key (নতুন, PART 7.5b)। */
export const HERO_EN_SETTINGS_KEY = 'hero_en'

/** বাংলা ডিফল্ট hero — DB-তে কিছু না থাকলে bn পেজে এটাই দেখাবে। */
export const DEFAULT_HERO_BN: HeroContent = {
  badge: 'শূন্য থেকে প্রো কোডার হওয়ার দারুণ জায়গা',
  heading: 'কোডিং শেখো নিজের মতো করে,',
  headingHighlight: 'সহজ বাংলায়, কোনো প্যাঁচ ছাড়া',
  subtitle:
    'ভারী থিওরি বাদ দিয়ে হাতে-কলমে কোড লিখে প্রজেক্ট বানাও। সাথে আছে লাইভ ট্রাই-ইট এডিটর, প্র্যাকটিস চ্যালেঞ্জ আর কুইজ।',
  searchPlaceholder: 'কী শিখতে চাও? (যেমন: HTML, JavaScript, React...)',
  cta1Label: 'টিউটোরিয়াল শুরু করো',
  cta1Href: '/tutorials',
  cta2Label: 'কোড চ্যালেঞ্জে নামো',
  cta2Href: '/challenges',
  statLabels: [
    'জনপ্রিয় ভাষা ও টেকনোলজি',
    'সহজ ও গোছানো লেসন',
    'মজার ইন্টারেক্টিভ কুইজ',
    'হাতে-কলমে প্র্যাকটিস চ্যালেঞ্জ',
  ],
}

/**
 * ইংরেজি ডিফল্ট hero — DB-তে 'hero_en' না থাকলে /en পেজে এটাই দেখাবে।
 */
export const DEFAULT_HERO_EN: HeroContent = {
  badge: 'Built by devs, for future devs',
  heading: 'Learn to code hands-on,',
  headingHighlight: 'at your own comfortable pace',
  subtitle:
    'Skip the boring textbook fluff. Build real projects, test your skills with live TryIt editors, and master clean code step by step.',
  searchPlaceholder:
    'What do you want to learn? (e.g. JavaScript, Python, React...)',
  cta1Label: 'Start learning',
  cta1Href: '/tutorials',
  cta2Label: 'Try code challenges',
  cta2Href: '/challenges',
  statLabels: [
    'Languages & modern tech',
    'Structured lessons',
    'Interactive quizzes',
    'Hands-on challenges',
  ],
}

/**
 * backward-compat alias — পুরনো code যেখানে `DEFAULT_HERO` import করে,
 * সেটা যাতে না ভাঙে। এখন থেকে bn-এর ডিফল্ট = DEFAULT_HERO_BN।
 */
export const DEFAULT_HERO = DEFAULT_HERO_BN

/**
 * DB থেকে আসা partial value-কে safe ভাবে পূর্ণ HeroContent-এ রূপ দেয়।
 * যেকোনো missing/invalid field দিলে `fallback`-এ যাবে — তাই কখনো crash হবে না।
 *
 * @param raw — DB থেকে আসা কাঁচা value (unknown)
 * @param fallback — কোন ভাষার ডিফল্ট (DEFAULT_HERO_BN বা DEFAULT_HERO_EN)
 */
export function mergeHero(
  raw: unknown,
  fallback: HeroContent = DEFAULT_HERO_BN
): HeroContent {
  if (!raw || typeof raw !== 'object') return fallback
  const r = raw as Record<string, unknown>
  const str = (key: keyof HeroContent, fb: string) =>
    typeof r[key] === 'string' && (r[key] as string).length > 0
      ? (r[key] as string)
      : fb

  const labels = Array.isArray(r.statLabels) ? (r.statLabels as unknown[]) : null
  const statLabels = labels
    ? [0, 1, 2, 3].map((i) =>
        typeof labels[i] === 'string' && (labels[i] as string).length > 0
          ? (labels[i] as string)
          : fallback.statLabels[i]
      )
    : fallback.statLabels

  return {
    badge: str('badge', fallback.badge),
    heading: str('heading', fallback.heading),
    headingHighlight: str('headingHighlight', fallback.headingHighlight),
    subtitle: str('subtitle', fallback.subtitle),
    searchPlaceholder: str('searchPlaceholder', fallback.searchPlaceholder),
    cta1Label: str('cta1Label', fallback.cta1Label),
    cta1Href: str('cta1Href', fallback.cta1Href),
    cta2Label: str('cta2Label', fallback.cta2Label),
    cta2Href: str('cta2Href', fallback.cta2Href),
    statLabels,
  }
}
