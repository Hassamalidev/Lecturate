export type Lang = 'en' | 'ur'

export interface Point {
  heading: string
  text: string
}

export interface Quote {
  text: string
  author: string
  /** English meaning, when the quote is in Urdu / Arabic. */
  translation?: string
}

export interface Topic {
  id: string
  num: number
  lang: Lang
  category: string
  /** English title (for Urdu topics: the English translation). */
  title: string
  /** Roman Urdu title, only for Urdu topics. */
  urduTitle?: string
  /** Other wordings of the same topic in the original list. */
  alsoAskedAs: string[]
  stance: string
  /** A quote to open or close the talk with. */
  quote?: Quote
  opening: string
  points: Point[]
  otherSide: string
  examples: string[]
  wayForward: string[]
  conclusion: string
  /** Ready Roman Urdu lines, only for Urdu topics. */
  urdu?: {
    opening: string
    points: string[]
    conclusion: string
  }
}

export interface Theme {
  id: string
  num: number
  title: string
  definition: string
  whyItMatters: string
  causes: string[]
  effects: string[]
  solutions: string[]
  keyFacts: string[]
  linkedTopics: string[]
  oneLiners: string[]
}

export type GuideBlock =
  | { type: 'heading' | 'para' | 'tip'; text: string }
  | { type: 'bullets' | 'steps' | 'script'; items: string[] }
  | { type: 'table'; header: string[]; rows: string[][] }

export interface GuideSection {
  id: string
  num: string
  title: string
  blocks: GuideBlock[]
}

export interface Meta {
  counts: Record<Lang, number>
  categories: Record<Lang, { name: string; count: number }[]>
}
