export default function ComingSoon({ title = 'Module en développement' }) {
  return (
    <div className="card fade-up">
      <div className="card-body empty-state">
        <div className="empty-state-icon">🚧</div>
        <div className="empty-state-title">{title}</div>
        <div className="empty-state-desc">Ce module sera disponible prochainement.</div>
      </div>
    </div>
  )
}
