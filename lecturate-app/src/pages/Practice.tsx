import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import Icon from '../components/Icon'
import { ErrorState, Loader } from '../components/States'
import { useTopics } from '../lib/data'
import { detectFramework } from '../lib/frameworks'
import { formatTime, useStopwatch, useTitle } from '../lib/hooks'
import { primaryTitle, topicCode } from '../lib/topics'
import type { Lang } from '../types'

const PREP_SECONDS = 120
const TARGET_MIN = 180
const TARGET_MAX = 240

type Phase = 'ready' | 'prep' | 'speak' | 'done'
type Pool = 'all' | Lang

const PLAN = [
  'Decide your stand in one line',
  'Pick a hook: quote, question, fact or scene',
  'Write 3–4 headings, 2–3 keywords each',
  'Note one point for the other side',
  'Note 3 solutions for the way forward',
  'Write your last line',
]

function verdict(seconds: number): { tone: 'good' | 'warn' | 'bad'; text: string } {
  if (seconds < 120) return { tone: 'bad', text: 'Too short. Aim for at least 3 minutes: add a reason and an example to each point.' }
  if (seconds < TARGET_MIN) return { tone: 'warn', text: 'A little short. The target is 3 to 4 minutes; expand your points or add the other side.' }
  if (seconds <= TARGET_MAX) return { tone: 'good', text: 'Excellent timing. You finished inside the 3 to 4 minute window.' }
  if (seconds <= 270) return { tone: 'warn', text: 'Slightly over. Start your conclusion at about 3:30 next time.' }
  return { tone: 'bad', text: 'Over time. Cut down to 3 main points and watch the clock from 3:00.' }
}

export default function Practice() {
  useTitle('Practice')
  const { topics, error } = useTopics()
  const [params, setParams] = useSearchParams()
  const [pool, setPool] = useState<Pool>('all')
  const [phase, setPhase] = useState<Phase>('ready')
  const prep = useStopwatch()
  const speak = useStopwatch()

  const topicId = params.get('topic')
  const topic = topics?.find((t) => t.id === topicId) ?? null

  // A new topic (picked here, or via browser back/forward) always starts fresh.
  const { reset: resetPrep } = prep
  const { reset: resetSpeak } = speak
  useEffect(() => {
    resetPrep()
    resetSpeak()
    setPhase('ready')
  }, [topicId, resetPrep, resetSpeak])

  // When preparation time runs out, move straight to speaking (as in the real test).
  useEffect(() => {
    if (phase === 'prep' && prep.elapsed >= PREP_SECONDS) {
      prep.pause()
      setPhase('speak')
    }
  }, [phase, prep])

  const resetTimers = () => {
    prep.reset()
    speak.reset()
    setPhase('ready')
  }

  const pickRandom = () => {
    if (!topics) return
    const candidates = topics.filter((t) => (pool === 'all' || t.lang === pool) && t.id !== topicId)
    const next = candidates[Math.floor(Math.random() * candidates.length)]
    resetTimers()
    setParams({ topic: next.id }, { replace: false })
  }

  if (error) return <ErrorState message={error} />
  if (!topics) return <Loader label="Loading topics…" />

  const framework = topic ? detectFramework(topic) : null
  const prepLeft = PREP_SECONDS - prep.elapsed
  const spoke = speak.elapsed
  const speakTone = spoke < TARGET_MIN ? 'neutral' : spoke <= TARGET_MAX ? 'good' : 'bad'
  const progress = Math.min(spoke / (TARGET_MAX + 60), 1)

  return (
    <div className="container page narrow">
      <header className="page-head">
        <p className="eyebrow">Practice mode</p>
        <h1>Speak against the clock</h1>
        <p className="lead">
          Get a random topic, prepare for 2 minutes, then speak for 3 to 4 minutes. Practise out loud, ideally in front
          of a mirror or a friend.
        </p>
      </header>

      <div className="practice-controls">
        <div className="segmented" role="radiogroup" aria-label="Topic pool">
          {(['all', 'en', 'ur'] as Pool[]).map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={pool === p}
              className={pool === p ? 'is-active' : ''}
              onClick={() => setPool(p)}
            >
              {p === 'all' ? 'All topics' : p === 'en' ? 'English' : 'Urdu'}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-primary" onClick={pickRandom}>
          <Icon name="shuffle" size={18} /> {topic ? 'Another topic' : 'Pick a random topic'}
        </button>
      </div>

      {!topic ? (
        <div className="practice-empty">
          <span className="entry-icon big">
            <Icon name="mic" size={30} />
          </span>
          <h2>Ready when you are</h2>
          <p className="muted">
            Choose a topic pool and press <strong>Pick a random topic</strong>. You can also start from any topic page
            with “Practise this topic”.
          </p>
        </div>
      ) : (
        <section className="practice-card" aria-live="polite">
          <div className="practice-topic">
            <span className={`badge ${topic.lang === 'ur' ? 'badge-ur' : 'badge-en'}`}>{topicCode(topic)}</span>
            <h2>{primaryTitle(topic)}</h2>
            {topic.lang === 'ur' && <p className="muted">{topic.title}</p>}
          </div>

          {phase === 'ready' && (
            <div className="practice-stage">
              <p className="muted">You have 2 minutes to prepare. Jot down keywords, not sentences.</p>
              <div className="stage-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() => {
                    setPhase('prep')
                    prep.start()
                  }}
                >
                  <Icon name="play" size={18} /> Start 2-minute preparation
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setPhase('speak')
                  }}
                >
                  Skip to speaking
                </button>
              </div>
            </div>
          )}

          {phase === 'prep' && framework && (
            <div className="practice-stage">
              <div className="clock">
                <span className="clock-label">Preparation left</span>
                <span className={`clock-time ${prepLeft <= 20 ? 'tone-warn' : ''}`}>{formatTime(Math.ceil(prepLeft))}</span>
              </div>
              <div className="prep-grid">
                <div className="aside-card">
                  <h3>
                    <Icon name="split" size={16} /> Divide it: {framework.label}
                  </h3>
                  <ol className="mini-steps">
                    {framework.parts.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ol>
                </div>
                <div className="aside-card">
                  <h3>Your 2-minute plan</h3>
                  <ul className="list list-check compact">
                    {PLAN.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="stage-actions">
                <button type="button" className="btn btn-secondary" onClick={prep.running ? prep.pause : prep.start}>
                  <Icon name={prep.running ? 'pause' : 'play'} size={18} /> {prep.running ? 'Pause' : 'Resume'}
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    prep.pause()
                    setPhase('speak')
                  }}
                >
                  I'm ready to speak <Icon name="arrowRight" size={18} />
                </button>
              </div>
            </div>
          )}

          {phase === 'speak' && (
            <div className="practice-stage">
              <div className="clock">
                <span className="clock-label">
                  {!speak.running && spoke === 0
                    ? 'Press start when you begin speaking'
                    : spoke < TARGET_MIN
                      ? 'Keep going: aim for 3 to 4 minutes'
                      : spoke <= TARGET_MAX
                        ? 'Good zone: start concluding'
                        : 'Over time: conclude now'}
                </span>
                <span className={`clock-time tone-${speakTone}`}>{formatTime(spoke)}</span>
              </div>
              <div className="meter" aria-hidden="true">
                <div className={`meter-fill tone-${speakTone}`} style={{ width: `${progress * 100}%` }} />
                <span className="meter-mark" style={{ left: `${(TARGET_MIN / (TARGET_MAX + 60)) * 100}%` }}>
                  3:00
                </span>
                <span className="meter-mark" style={{ left: `${(TARGET_MAX / (TARGET_MAX + 60)) * 100}%` }}>
                  4:00
                </span>
              </div>
              <div className="stage-actions">
                <button
                  type="button"
                  className={`btn ${speak.running ? 'btn-secondary' : 'btn-primary'} btn-lg`}
                  onClick={speak.running ? speak.pause : speak.start}
                >
                  <Icon name={speak.running ? 'pause' : 'play'} size={18} />{' '}
                  {speak.running ? 'Pause' : spoke === 0 ? 'Start speaking' : 'Resume'}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  disabled={spoke === 0}
                  onClick={() => {
                    speak.pause()
                    setPhase('done')
                  }}
                >
                  <Icon name="check" size={18} /> Finish
                </button>
              </div>
            </div>
          )}

          {phase === 'done' && (
            <div className="practice-stage">
              <div className="clock">
                <span className="clock-label">You spoke for</span>
                <span className={`clock-time tone-${verdict(spoke).tone}`}>{formatTime(spoke)}</span>
              </div>
              <p className={`verdict tone-${verdict(spoke).tone}`}>{verdict(spoke).text}</p>
              <p className="muted center">
                Now compare your talk with the prepared content: did you have a stand, a hook, clear points and a
                conclusion?
              </p>
              <div className="stage-actions">
                <Link to={`/topics/${topic.id}`} className="btn btn-primary">
                  <Icon name="book" size={18} /> See the model content
                </Link>
                <button type="button" className="btn btn-secondary" onClick={resetTimers}>
                  <Icon name="reset" size={18} /> Try again
                </button>
                <button type="button" className="btn btn-ghost" onClick={pickRandom}>
                  <Icon name="shuffle" size={18} /> Next topic
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
