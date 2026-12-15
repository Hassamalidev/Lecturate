import { useDeferredValue, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import Icon from '../components/Icon'
import TopicCard from '../components/TopicCard'
import { ErrorState, Loader } from '../components/States'
import { meta, useTopics } from '../lib/data'
import { useSaved, useTitle } from '../lib/hooks'
import { groupByCategory, matchesQuery, splitCategory } from '../lib/topics'

type Filter = 'all' | 'en' | 'ur' | 'saved'
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'en', label: 'English' },
  { key: 'ur', label: 'Urdu' },
  { key: 'saved', label: 'Saved' },
]

export default function Topics() {
  useTitle('Topics')
  const { topics, error } = useTopics()
  const saved = useSaved()
  const [params, setParams] = useSearchParams()

  const filterParam = params.get('lang')
  const filter: Filter = filterParam === 'en' || filterParam === 'ur' || filterParam === 'saved' ? filterParam : 'all'
  const cat = params.get('cat') ?? ''
  const q = params.get('q') ?? ''
  const deferredQ = useDeferredValue(q)

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    setParams(next, { replace: true })
  }

  const categoryOptions = useMemo(() => {
    if (filter === 'en' || filter === 'ur') return meta.categories[filter].map((c) => c.name)
    return [...meta.categories.en, ...meta.categories.ur].map((c) => c.name)
  }, [filter])

  const results = useMemo(() => {
    if (!topics) return []
    return topics.filter(
      (t) =>
        (filter === 'all' || filter === 'saved' || t.lang === filter) &&
        (filter !== 'saved' || saved.ids.includes(t.id)) &&
        (!cat || t.category === cat) &&
        matchesQuery(t, deferredQ),
    )
  }, [topics, filter, cat, deferredQ, saved.ids])

  const groups = useMemo(() => groupByCategory(results), [results])

  return (
    <div className="container page">
      <header className="page-head">
        <p className="eyebrow">Parts 2 &amp; 3</p>
        <h1>Topics</h1>
        <p className="lead">
          Every topic has a suggested stand, an opening, four main points, the other side, facts, a way forward and a
          conclusion. Urdu topics also have ready Roman Urdu lines.
        </p>
      </header>

      <div className="toolbar" role="search">
        <label className="search">
          <Icon name="search" size={18} />
          <span className="sr-only">Search topics</span>
          <input
            type="search"
            placeholder="Search topics, e.g. Kashmir, mehngai, social media…"
            value={q}
            onChange={(e) => update({ q: e.target.value || null })}
          />
        </label>

        <div className="segmented" role="tablist" aria-label="Language">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              className={filter === f.key ? 'is-active' : ''}
              onClick={() =>
                update({
                  lang: f.key === 'all' ? null : f.key,
                  // keep the category only if it still belongs to the chosen language
                  cat: f.key === 'en' || f.key === 'ur' ? (meta.categories[f.key].some((c) => c.name === cat) ? cat : null) : cat || null,
                })
              }
            >
              {f.key === 'saved' && <Icon name="star" size={14} filled={filter === 'saved'} />}
              {f.label}
              {f.key === 'saved' && saved.ids.length > 0 && <span className="count">{saved.ids.length}</span>}
            </button>
          ))}
        </div>

        <label className="select">
          <span className="sr-only">Category</span>
          <select value={cat} onChange={(e) => update({ cat: e.target.value || null })}>
            <option value="">All categories</option>
            {categoryOptions.map((c) => (
              <option key={c} value={c}>
                {splitCategory(c).main}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error ? (
        <ErrorState message={error} />
      ) : !topics ? (
        <Loader label="Loading topics…" />
      ) : (
        <>
          <p className="result-count" aria-live="polite">
            {results.length} {results.length === 1 ? 'topic' : 'topics'}
            {(q || cat || filter !== 'all') && (
              <button type="button" className="text-btn" onClick={() => setParams({}, { replace: true })}>
                Clear filters
              </button>
            )}
          </p>

          {results.length === 0 ? (
            <div className="state">
              <p>
                {filter === 'saved' && !saved.ids.length
                  ? 'No saved topics yet. Tap the star on any topic to save it here.'
                  : 'No topics match. Try another word: both English and Roman Urdu spellings are searched.'}
              </p>
            </div>
          ) : (
            groups.map((g) => {
              const { main, sub } = splitCategory(g.category)
              return (
                <section key={g.category} className="topic-group">
                  <h2 className="group-title">
                    {main} {sub && <span className="muted">· {sub}</span>}
                    <span className="group-count">{g.topics.length}</span>
                  </h2>
                  <div className="topic-grid">
                    {g.topics.map((t) => (
                      <TopicCard key={t.id} topic={t} saved={saved.isSaved(t.id)} onToggleSave={saved.toggle} />
                    ))}
                  </div>
                </section>
              )
            })
          )}
        </>
      )}
    </div>
  )
}
