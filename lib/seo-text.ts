/**
 * Helpers for extracting clean search-snippet descriptions from lesson Markdown
 * and serializing XSS-safe JSON-LD blocks.
 */

export function extractMetaDescription(
  markdown?: string | null,
  fallback = '',
  maxLen = 158,
): string {
  if (!markdown) return fallback

  // Remove fenced code blocks, custom callout/quiz blocks, and markdown tables
  let clean = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[\[\s*(?:tryit|note|warn|tip|important|solution)\s*\]\][\s\S]*?\[\[\s*\/\s*(?:tryit|note|warn|tip|important|solution)\s*\]\]/gi, ' ')
    .replace(/\[\[\s*(?:quiz|link:[^\]]+)\s*\]\]/gi, ' ')
    .replace(/^\|.*\|$/gm, ' ')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/^>\s?/gm, ' ')
    .replace(/^[-*+]\s+/gm, ' ')
    .replace(/^\d+\.\s+/gm, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (!clean) clean = fallback.trim()
  if (clean.length <= maxLen) return clean

  const sliced = clean.slice(0, maxLen)
  const lastSpace = sliced.lastIndexOf(' ')
  const cut = lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced
  return `${cut.replace(/[.,;:—–\s]+$/u, '')}...`
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
