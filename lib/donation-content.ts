// Donation section-এর settings shape + default value।
// এই file-টা pure (কোনো prisma import নেই) — তাই client component-এও safely import করা যায়।

export interface DonationSettings {
  /** true হলে donate page-এ donation section (bKash/Nagad/Rocket) দেখাবে, false হলে লুকাবে। */
  enabled: boolean
  /** Admin থেকে এডিটযোগ্য পেমেন্ট নম্বর (ফাঁকা থাকলে UI-তে সেই মেথড লুকানো হবে) */
  bkashNumber?: string
  nagadNumber?: string
  rocketNumber?: string
  /** Transaction ID জানানোর ইমেইল বা কন্ট্যাক্ট URL (ফাঁকা থাকলে নোটে শুধু সাধারণ বার্তা) */
  contactInfo?: string
}

export const DONATION_SETTINGS_KEY = 'donation'

/** DB-তে কিছু না থাকলে ডিফল্টভাবে donation সেকশন চালু থাকবে এবং কোনো ভুয়া নম্বর দেখাবে না। */
export const DEFAULT_DONATION: DonationSettings = {
  enabled: true,
  bkashNumber: '',
  nagadNumber: '',
  rocketNumber: '',
  contactInfo: '',
}

const cleanStr = (v: unknown): string =>
  typeof v === 'string' ? v.trim().slice(0, 120) : ''

/**
 * DB থেকে আসা partial value-কে safe ভাবে DonationSettings-এ রূপ দেয়।
 * ভুল/মিসিং হলে default-এ fallback করবে — তাই কখনো crash হবে না।
 */
export function mergeDonation(raw: unknown): DonationSettings {
  if (!raw || typeof raw !== 'object') return DEFAULT_DONATION
  const r = raw as Record<string, unknown>
  return {
    enabled: typeof r.enabled === 'boolean' ? r.enabled : DEFAULT_DONATION.enabled,
    bkashNumber: cleanStr(r.bkashNumber),
    nagadNumber: cleanStr(r.nagadNumber),
    rocketNumber: cleanStr(r.rocketNumber),
    contactInfo: cleanStr(r.contactInfo),
  }
}
