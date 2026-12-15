import type { Topic } from '../types'

export interface Framework {
  key: string
  label: string
  parts: string[]
}

const F = {
  hypothetical: { key: 'hypothetical', label: '“If I were…” topic', parts: ['Diagnose the top problems', 'Short-term actions', 'Long-term reforms', 'How to measure success'] },
  blessing: { key: 'blessing', label: 'Blessing or curse', parts: ['Blessings', 'Curses', 'Verdict: it depends on use'] },
  event: { key: 'event', label: 'Event / crisis', parts: ['Background', 'Causes', 'Effects (world and Pakistan)', 'Lessons and way forward'] },
  relations: { key: 'relations', label: 'Relations between countries', parts: ['History', 'Areas of cooperation', 'Irritants and challenges', 'Way forward'] },
  role: { key: 'role', label: '“Role of X”', parts: ['Who they are', 'Positive role', 'Shortcomings', 'How to improve the role'] },
  compare: { key: 'compare', label: 'A or B?', parts: ['Merits of A', 'Merits of B', 'Compare on 2–3 criteria', 'Verdict (often a balance)'] },
  yesno: { key: 'yesno', label: 'Yes / No question', parts: ['Arguments for', 'Arguments against', 'Balanced stand with conditions'] },
  proverb: { key: 'proverb', label: 'Proverb / saying', parts: ['Meaning', 'Examples (history, religion, daily life)', 'Exceptions or counter-view', 'Lesson'] },
  problem: { key: 'problem', label: 'Problem / issue', parts: ['Causes', 'Effects', 'Solutions'] },
} satisfies Record<string, Framework>

/**
 * Suggest how to divide a topic, using the same topic types as the guide (section 1.3).
 * Works on the English title, which every topic has.
 */
export function detectFramework(t: Pick<Topic, 'title' | 'category'>): Framework {
  const s = t.title.toLowerCase()
  if (/\bif (i|you) were\b|for a day|^if\b/.test(s)) return F.hypothetical
  if (/curse|blessing|disease or/.test(s)) return F.blessing
  if (/crisis|conflict|virus|peace deal|\bact\b|article \d|dispute|fatf|siachen/.test(s)) return F.event
  if (/relations?\b|ties\b|\bfriend\b|peace in/.test(s)) return F.relations
  if (/^role of|\brole\b/.test(s)) return F.role
  if (/\bvs\.?\b|versus|^which\b|\bor\b/.test(s)) return F.compare
  if (/^(should|is|are|can|does|do|did|has|have|was|will|why)\b/.test(s)) return F.yesno
  if (/character|ethics/i.test(t.category)) return F.proverb
  return F.problem
}
