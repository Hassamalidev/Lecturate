import { Link } from 'react-router'
import Icon from '../components/Icon'
import { themes } from '../lib/data'
import { useTitle } from '../lib/hooks'

export default function Themes() {
  useTitle('Theme Banks')

  return (
    <div className="container page">
      <header className="page-head">
        <p className="eyebrow">Part 4</p>
        <h1>Theme banks</h1>
        <p className="lead">
          Many topics are built on the same few themes. Learn each bank once and reuse its causes, effects, solutions
          and lines across dozens of topics, especially when you get a topic you have not prepared.
        </p>
      </header>

      <div className="theme-grid">
        {themes.map((t) => (
          <Link key={t.id} to={`/themes/${t.id}`} className="theme-card">
            <span className="badge badge-theme">T{t.num}</span>
            <h2>{t.title}</h2>
            <p>{t.definition}</p>
            <span className="entry-more">
              Open bank <Icon name="arrowRight" size={16} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
