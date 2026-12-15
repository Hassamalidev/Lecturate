import { Link } from 'react-router'

export function Loader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="state state-error" role="alert">
      <p>
        <strong>Something went wrong.</strong> {message}
      </p>
      <button type="button" className="btn btn-secondary" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  )
}

export function NotFoundState({ what = 'page' }: { what?: string }) {
  return (
    <div className="container page">
      <div className="state">
        <h1>Not found</h1>
        <p className="muted">That {what} does not exist.</p>
        <Link to="/topics" className="btn btn-primary">
          Browse topics
        </Link>
      </div>
    </div>
  )
}
