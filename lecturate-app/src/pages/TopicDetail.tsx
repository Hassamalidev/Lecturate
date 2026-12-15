import { Link, useParams } from 'react-router'
import Icon from '../components/Icon'
import { ErrorState, Loader, NotFoundState } from '../components/States'
import { useTopics } from '../lib/data'
import { detectFramework } from '../lib/frameworks'
import { useSaved, useTitle } from '../lib/hooks'
import { LANG_LABEL, primaryTitle, splitCategory, topicCode } from '../lib/topics'

export default function TopicDetail() {
  const { id = '' } = useParams()
  const { topics, error } = useTopics()
  const saved = useSaved()

  const index = topics ? topics.findIndex((t) => t.id === id.toUpperCase()) : -1
  const topic = index >= 0 && topics ? topics[index] : null
  useTitle(topic ? primaryTitle(topic) : undefined)

  if (error) return <ErrorState message={error} />
  if (!topics) return <Loader />
  if (!topic) return <NotFoundState what="topic" />

  // Previous / next within the same language list.
  const prev = index > 0 && topics[index - 1].lang === topic.lang ? topics[index - 1] : null
  const next = index < topics.length - 1 && topics[index + 1].lang === topic.lang ? topics[index + 1] : null
  const framework = detectFramework(topic)
  const isUrdu = topic.lang === 'ur'
  const isSaved = saved.isSaved(topic.id)
  const cat = splitCategory(topic.category)

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/topics">Topics</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/topics?lang=${topic.lang}`}>{LANG_LABEL[topic.lang]}</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/topics?lang=${topic.lang}&cat=${encodeURIComponent(topic.category)}`}>{cat.main}</Link>
      </nav>

      <header className="topic-head">
        <div className="topic-meta">
          <span className={`badge ${isUrdu ? 'badge-ur' : 'badge-en'}`}>{topicCode(topic)}</span>
          <span className="pill">{LANG_LABEL[topic.lang]}</span>
          <span className="pill">{cat.sub ?? cat.main}</span>
        </div>
        <h1 className="topic-title">{primaryTitle(topic)}</h1>
        {isUrdu && (
          <p className="topic-translation">
            <span className="muted">English:</span> {topic.title}
          </p>
        )}
        {topic.alsoAskedAs.length > 0 && (
          <p className="also-asked">
            <span>Also asked as:</span> {topic.alsoAskedAs.join(' · ')}
          </p>
        )}
        <div className="topic-actions">
          <button
            type="button"
            className={`btn btn-secondary ${isSaved ? 'is-saved' : ''}`}
            onClick={() => saved.toggle(topic.id)}
            aria-pressed={isSaved}
          >
            <Icon name="star" size={18} filled={isSaved} /> {isSaved ? 'Saved' : 'Save'}
          </button>
          <Link to={`/practice?topic=${topic.id}`} className="btn btn-primary">
            <Icon name="mic" size={18} /> Practise this topic
          </Link>
          <button type="button" className="btn btn-ghost" onClick={() => window.print()}>
            <Icon name="printer" size={18} /> Print
          </button>
        </div>
      </header>

      <div className="topic-layout">
        <article className="topic-body">
          <div className="stance">
            <span className="stance-label">Suggested stand</span>
            <p>{topic.stance}</p>
          </div>

          {topic.quote && (
            <figure className="quote">
              <span className="quote-label">Quote to use</span>
              <blockquote lang={topic.quote.translation ? 'ur-Latn' : undefined}>
                {/* Couplets are stored as "line one / line two"; show each line separately. */}
                <p>
                  {topic.quote.text.split(' / ').map((line, i) => (
                    <span key={i} className="quote-line">
                      {line}
                    </span>
                  ))}
                </p>
              </blockquote>
              {topic.quote.translation && <p className="quote-translation">“{topic.quote.translation}”</p>}
              <figcaption>— {topic.quote.author}</figcaption>
            </figure>
          )}

          <section className="block">
            <h2 className="block-title">Opening</h2>
            <p>{topic.opening}</p>
          </section>

          <section className="block">
            <h2 className="block-title">Main points</h2>
            <ol className="points">
              {topic.points.map((p, i) => (
                <li key={p.heading}>
                  <span className="point-num">{i + 1}</span>
                  <div>
                    <h3>{p.heading}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="block">
            <h2 className="block-title">The other side</h2>
            <p>{topic.otherSide}</p>
          </section>

          <section className="block">
            <h2 className="block-title">Facts &amp; examples</h2>
            <ul className="list">
              {topic.examples.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          <section className="block">
            <h2 className="block-title">Way forward</h2>
            <ul className="list list-check">
              {topic.wayForward.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          <section className="block">
            <h2 className="block-title">Conclusion</h2>
            <p>{topic.conclusion}</p>
          </section>

          {topic.urdu && (
            <section className="urdu-box" lang="ur-Latn">
              <h2>Urdu mein bolne ke liye</h2>
              <p className="muted small">Ready lines to speak in Urdu (Roman Urdu)</p>
              <h3>Aaghaz (opening)</h3>
              <p>{topic.urdu.opening}</p>
              <h3>Nukaat (points)</h3>
              <ol>
                {topic.urdu.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
              <h3>Ikhtitaam (conclusion)</h3>
              <p>{topic.urdu.conclusion}</p>
            </section>
          )}

          <nav className="pager" aria-label="More topics">
            {prev ? (
              <Link to={`/topics/${prev.id}`} className="pager-link">
                <Icon name="arrowLeft" size={18} />
                <span>
                  <small>Previous</small>
                  {primaryTitle(prev)}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`/topics/${next.id}`} className="pager-link pager-next">
                <span>
                  <small>Next</small>
                  {primaryTitle(next)}
                </span>
                <Icon name="arrowRight" size={18} />
              </Link>
            )}
          </nav>
        </article>

        <aside className="topic-aside">
          <div className="aside-card">
            <h2>
              <Icon name="split" size={18} /> How to divide it
            </h2>
            <p className="muted small">Topic type: {framework.label}</p>
            <ol className="mini-steps">
              {framework.parts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
            <Link to="/guide#s1-3" className="text-link small">
              All frameworks <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <div className="aside-card">
            <h2>Speaking outline</h2>
            <ol className="outline">
              <li>Greeting &amp; topic</li>
              <li>Opening hook</li>
              {topic.points.map((p) => (
                <li key={p.heading}>{p.heading}</li>
              ))}
              <li>The other side</li>
              <li>Way forward</li>
              <li>Conclusion &amp; thank you</li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  )
}
