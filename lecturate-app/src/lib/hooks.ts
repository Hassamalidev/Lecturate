import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'

/* ---------- Page title ---------- */

const SITE = 'Lecturate'

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} · Lecturette & Group Discussion Prep`
  }, [title])
}

/* ---------- Saved topics (localStorage, synced across components and tabs) ---------- */

const SAVED_KEY = 'lecturate:saved'
const listeners = new Set<() => void>()

function readSaved(): string {
  try {
    return localStorage.getItem(SAVED_KEY) ?? '[]'
  } catch {
    return '[]'
  }
}

function subscribeSaved(cb: () => void) {
  listeners.add(cb)
  const onStorage = (e: StorageEvent) => e.key === SAVED_KEY && cb()
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

export function useSaved() {
  const raw = useSyncExternalStore(subscribeSaved, readSaved, () => '[]')
  const ids = useMemo<string[]>(() => {
    try {
      const v: unknown = JSON.parse(raw)
      return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
    } catch {
      return []
    }
  }, [raw])

  const toggle = useCallback(
    (id: string) => {
      const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next))
      } catch {
        /* storage unavailable (private mode): ignore */
      }
      listeners.forEach((l) => l())
    },
    [ids],
  )

  return { ids, isSaved: (id: string) => ids.includes(id), toggle }
}

/* ---------- Colour theme ---------- */

type ColorTheme = 'light' | 'dark'
const THEME_KEY = 'lecturate:theme'

export function useColorTheme() {
  const [theme, setTheme] = useState<ColorTheme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])
  return { theme, toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }
}

/* ---------- Stopwatch (seconds, accurate across tab throttling) ---------- */

export function useStopwatch() {
  const [base, setBase] = useState(0)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [now, setNow] = useState(0)

  useEffect(() => {
    if (startedAt === null) return
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [startedAt])

  const elapsed = base + (startedAt !== null ? Math.max(0, now - startedAt) / 1000 : 0)

  // Mirror of startedAt so the handlers stay pure (no setState inside updaters).
  const startedRef = useRef<number | null>(null)

  const start = useCallback(() => {
    if (startedRef.current !== null) return
    const t = Date.now()
    startedRef.current = t
    setStartedAt(t)
    setNow(t)
  }, [])

  const pause = useCallback(() => {
    const s = startedRef.current
    if (s === null) return
    const delta = (Date.now() - s) / 1000
    startedRef.current = null
    setBase((b) => b + delta)
    setStartedAt(null)
  }, [])

  const reset = useCallback(() => {
    startedRef.current = null
    setStartedAt(null)
    setBase(0)
    setNow(0)
  }, [])

  return { elapsed, running: startedAt !== null, start, pause, reset }
}

export function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
