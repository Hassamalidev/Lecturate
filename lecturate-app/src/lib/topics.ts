import type { Lang, Topic } from '../types'

export const LANG_LABEL: Record<Lang, string> = { en: 'English', ur: 'Urdu' }

/** Display code used in the guide document: E1…E109, U1…U123. */
export const topicCode = (t: Pick<Topic, 'lang' | 'num'>) => `${t.lang === 'en' ? 'E' : 'U'}${t.num}`

/** The title as it appeared in the list (Roman Urdu for Urdu topics). */
export const primaryTitle = (t: Topic) => (t.lang === 'ur' && t.urduTitle ? t.urduTitle : t.title)

/** "Siyasat aur Qanoon (Politics & Law)" -> { main: "Siyasat aur Qanoon", sub: "Politics & Law" } */
export function splitCategory(name: string): { main: string; sub?: string } {
  const m = name.match(/^(.*?)\s*\(([^()]*)\)\s*$/)
  return m ? { main: m[1], sub: m[2] } : { main: name }
}

const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')

/** Every word of the query must appear in the topic's titles, other wordings or category. */
export function matchesQuery(t: Topic, query: string): boolean {
  const words = normalise(query).split(/\s+/).filter(Boolean)
  if (!words.length) return true
  const hay = normalise([t.title, t.urduTitle ?? '', t.category, ...t.alsoAskedAs].join(' '))
  return words.every((w) => hay.includes(w))
}

export function groupByCategory(topics: Topic[]): { category: string; topics: Topic[] }[] {
  const groups: { category: string; topics: Topic[] }[] = []
  for (const t of topics) {
    const last = groups[groups.length - 1]
    if (last && last.category === t.category) last.topics.push(t)
    else groups.push({ category: t.category, topics: [t] })
  }
  return groups
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
