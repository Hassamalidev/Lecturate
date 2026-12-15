import { useEffect, useState } from 'react'
import type { GuideSection, Meta, Theme, Topic } from '../types'
import guideJson from '../data/guide.json'
import themesJson from '../data/themes.json'
import metaJson from '../data/meta.json'

// Small datasets ship in the JS bundle.
export const guide = guideJson as GuideSection[]
export const themes = themesJson as Theme[]
export const meta = metaJson as Meta

// The topic library (~750 KB) is a static file in /public/data, fetched once on demand
// and cached by the browser and Vercel's CDN, so the first page load stays light.
let topicsPromise: Promise<Topic[]> | null = null

export function loadTopics(): Promise<Topic[]> {
  if (!topicsPromise) {
    topicsPromise = fetch('/data/topics.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Could not load topics (HTTP ${res.status})`)
        return res.json() as Promise<Topic[]>
      })
      .catch((err: unknown) => {
        topicsPromise = null // allow a retry on the next call
        throw err
      })
  }
  return topicsPromise
}

interface TopicsState {
  topics: Topic[] | null
  error: string | null
}

export function useTopics(): TopicsState {
  const [state, setState] = useState<TopicsState>({ topics: null, error: null })

  useEffect(() => {
    let alive = true
    loadTopics().then(
      (topics) => alive && setState({ topics, error: null }),
      (err: unknown) =>
        alive && setState({ topics: null, error: err instanceof Error ? err.message : String(err) }),
    )
    return () => {
      alive = false
    }
  }, [])

  return state
}
