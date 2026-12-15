import { Link } from 'react-router'
import Icon, { type IconName } from '../components/Icon'
import { meta, themes } from '../lib/data'
import { useTitle } from '../lib/hooks'
import { splitCategory } from '../lib/topics'
import type { Lang } from '../types'

const STEPS = [
  { name: 'Greeting & topic', time: '10s' },
  { name: 'Opening hook', time: '30s' },
  { name: 'Define & frame', time: '15s' },
  { name: '3–4 main points', time: '2 min' },
  { name: 'The other side', time: '20s' },
  { name: 'Way forward', time: '30s' },
  { name: 'Conclusion', time: '20s' },
]

const ENTRY: { to: string; icon: IconName; title: string; text: string }[] = [
  { to: '/guide', icon: 'book', title: 'How to speak on any topic', text: 'The 3–4 minute structure, how to divide any topic, and what to do when you know nothing.' },
  { to: '/topics?lang=en', icon: 'globe', title: `${meta.counts.en} English topics`, text: 'Politics, economy, foreign policy, society, youth, technology and more.' },
  { to: '/topics?lang=ur', icon: 'layers', title: `${meta.counts.ur} Urdu topics`, text: 'Roman Urdu topics with English translation and ready lines to speak in Urdu.' },
  { to: '/practice', icon: 'mic', title: 'Timed practice', text: 'Get a random topic, prepare for 2 minutes, then speak against the clock.' },
]

export default function Home() {
  useTitle()

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">Lecturette &amp; Group Discussion</p>
          <h1 className="hero-title">
            Speak with confidence on <span className="accent">any topic</span> in 3 minutes.
          </h1>
          <p className="hero-lead">
            A complete preparation guide: learn the structure once, then use {meta.counts.en + meta.counts.ur}{' '}
            prepared topics in English and Urdu to practise until it becomes natural.
          </p>
          <div className="hero-actions">
            <Link to="/guide" className="btn btn-primary btn-lg">
              Start with the guide <Icon name="arrowRight" size={18} />
            </Link>
            <Link to="/practice" className="btn btn-secondary btn-lg">
              <Icon name="shuffle" size={18} /> Random topic
            </Link>
          </div>
          <dl className="stats">
            <div>
              <dt>English topics</dt>
              <dd>{meta.counts.en}</dd>
            </div>
            <div>
              <dt>Urdu topics</dt>
              <dd>{meta.counts.ur}</dd>
            </div>
            <div>
              <dt>Theme banks</dt>
              <dd>{themes.length}</dd>
            </div>
            <div>
              <dt>Minutes to speak</dt>
              <dd>3–4</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="container section">
        <div className="entry-grid">
          {ENTRY.map((e) => (
            <Link key={e.to} to={e.to} className="entry-card">
              <span className="entry-icon">
                <Icon name={e.icon} size={22} />
              </span>
              <h2>{e.title}</h2>
              <p>{e.text}</p>
              <span className="entry-more">
                Open <Icon name="arrowRight" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>The golden structure</h2>
          <p className="muted">Use the same skeleton for every topic. Only the content changes.</p>
        </div>
        <ol className="timeline">
          {STEPS.map((s, i) => (
            <li key={s.name}>
              <span className="timeline-num">{i + 1}</span>
              <span className="timeline-name">{s.name}</span>
              <span className="timeline-time">{s.time}</span>
            </li>
          ))}
        </ol>
        <p className="center">
          <Link to="/guide#s1-2" className="text-link">
            See the full plan with examples <Icon name="arrowRight" size={16} />
          </Link>
        </p>
      </section>

      {(['en', 'ur'] as Lang[]).map((lang) => (
        <section key={lang} className="container section">
          <div className="section-head">
            <h2>{lang === 'en' ? 'English topics' : 'Urdu topics'} by category</h2>
          </div>
          <div className="category-grid">
            {meta.categories[lang].map((c) => {
              const { main, sub } = splitCategory(c.name)
              return (
                <Link
                  key={c.name}
                  to={`/topics?lang=${lang}&cat=${encodeURIComponent(c.name)}`}
                  className="category-card"
                >
                  <span className="category-name">{main}</span>
                  {sub && <span className="category-sub">{sub}</span>}
                  <span className="category-count">{c.count} topics</span>
                </Link>
              )
            })}
          </div>
        </section>
      ))}
    </>
  )
}
