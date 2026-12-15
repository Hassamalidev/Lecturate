import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import Icon from '../components/Icon'
import { guide } from '../lib/data'
import { useTitle } from '../lib/hooks'
import type { GuideBlock } from '../types'

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case 'heading':
      return <h3 className="guide-h3">{block.text}</h3>
    case 'para':
      return <p>{block.text}</p>
    case 'tip':
      return (
        <aside className="callout callout-tip">
          <strong>Tip</strong>
          <p>{block.text}</p>
        </aside>
      )
    case 'bullets':
      return (
        <ul className="list">
          {block.items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )
    case 'steps':
      return (
        <ol className="steps">
          {block.items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      )
    case 'script':
      return (
        <div className="script">
          {block.items.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
      )
    case 'table':
      return (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                {block.header.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={i}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

export default function Guide() {
  useTitle('How to Speak on Any Topic')
  const { hash } = useLocation()

  // Lazy-loaded page: scroll to the anchor once the content exists.
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash])

  return (
    <div className="container page">
      <header className="page-head">
        <p className="eyebrow">Part 1</p>
        <h1>How to speak on any topic</h1>
        <p className="lead">
          The structure, the frameworks for dividing a topic, and what to do when you know a lot, or nothing at all.
        </p>
      </header>

      <div className="with-sidebar">
        <nav className="sidebar" aria-label="Guide sections">
          <p className="sidebar-title">On this page</p>
          <ol>
            {guide.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className="muted">{s.num}</span> {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="prose">
          {guide.map((s) => (
            <section key={s.id} id={s.id} className="guide-section">
              <h2>
                <span className="section-num">{s.num}</span> {s.title}
              </h2>
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </section>
          ))}

          <div className="next-card">
            <div>
              <h2>Ready to apply it?</h2>
              <p className="muted">Pick a topic and see the structure in action, or test yourself against the clock.</p>
            </div>
            <div className="next-actions">
              <Link to="/topics" className="btn btn-primary">
                Browse topics <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/practice" className="btn btn-secondary">
                <Icon name="mic" size={18} /> Practise
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
