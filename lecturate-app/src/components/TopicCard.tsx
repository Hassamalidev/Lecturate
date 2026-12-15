import { Link } from 'react-router'
import Icon from './Icon'
import type { Topic } from '../types'
import { primaryTitle, topicCode } from '../lib/topics'

interface Props {
  topic: Topic
  saved: boolean
  onToggleSave: (id: string) => void
}

export default function TopicCard({ topic, saved, onToggleSave }: Props) {
  const isUrdu = topic.lang === 'ur'
  return (
    <article className="topic-card">
      <div className="topic-card-top">
        <span className={`badge ${isUrdu ? 'badge-ur' : 'badge-en'}`}>{topicCode(topic)}</span>
        <button
          type="button"
          className={`save-btn ${saved ? 'is-saved' : ''}`}
          onClick={() => onToggleSave(topic.id)}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved' : 'Save topic'}
          title={saved ? 'Saved' : 'Save'}
        >
          <Icon name="star" size={18} filled={saved} />
        </button>
      </div>
      <h3 className="topic-card-title">
        <Link to={`/topics/${topic.id}`} className="stretched-link">
          {primaryTitle(topic)}
        </Link>
      </h3>
      {isUrdu && <p className="topic-card-sub">{topic.title}</p>}
      <p className="topic-card-stance">{topic.stance}</p>
    </article>
  )
}
