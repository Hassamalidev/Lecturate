import { Link, useParams } from 'react-router'
import Icon from '../components/Icon'
import { NotFoundState } from '../components/States'
import { themes } from '../lib/data'
import { useTitle } from '../lib/hooks'

export default function ThemeDetail() {
  const { id = '' } = useParams()
  const index = themes.findIndex((t) => t.id === id.toUpperCase())
  const theme = index >= 0 ? themes[index] : null
  useTitle(theme?.title)

  if (!theme) return <NotFoundState what="theme bank" />

  const lists: { title: string; items: string[]; className?: string }[] = [
    { title: 'Causes', items: theme.causes },
    { title: 'Effects', items: theme.effects },
    { title: 'Solutions', items: theme.solutions, className: 'list-check' },
    { title: 'Key facts & examples', items: theme.keyFacts },
  ]
  const next = themes[(index + 1) % themes.length]

  return (
    <div className="container page narrow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/themes">Theme banks</Link>
        <span aria-hidden="true">/</span>
        <span>T{theme.num}</span>
      </nav>

      <header className="topic-head">
        <span className="badge badge-theme">T{theme.num}</span>
        <h1 className="topic-title">{theme.title}</h1>
      </header>

      <div className="stance">
        <span className="stance-label">Definition</span>
        <p>{theme.definition}</p>
      </div>

      <section className="block">
        <h2 className="block-title">Why it matters</h2>
        <p>{theme.whyItMatters}</p>
      </section>

      <div className="two-col">
        {lists.map((l) => (
          <section key={l.title} className="block card">
            <h2 className="block-title">{l.title}</h2>
            <ul className={`list ${l.className ?? ''}`}>
              {l.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="block">
        <h2 className="block-title">Use this bank for</h2>
        <div className="chips">
          {theme.linkedTopics.map((x) => (
            <span key={x} className="chip">
              {x}
            </span>
          ))}
        </div>
      </section>

      <section className="block">
        <h2 className="block-title">Memorable lines</h2>
        <div className="quotes">
          {theme.oneLiners.map((x) => (
            <blockquote key={x}>{x}</blockquote>
          ))}
        </div>
      </section>

      <nav className="pager" aria-label="More theme banks">
        <span />
        <Link to={`/themes/${next.id}`} className="pager-link pager-next">
          <span>
            <small>Next bank</small>
            {next.title}
          </span>
          <Icon name="arrowRight" size={18} />
        </Link>
      </nav>
    </div>
  )
}
