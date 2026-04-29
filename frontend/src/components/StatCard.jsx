export default function StatCard({ label, value, delta, dir = 'up', icon }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className={`stat-delta ${dir}`}>
        {dir === 'up' ? '↑' : '↓'} {delta}
      </div>
      <div className="stat-icon">{icon}</div>
    </div>
  )
}
