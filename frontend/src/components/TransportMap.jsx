import Badge, { statusBadge } from './Badge'
import { buses } from '../data/mockData'

export default function TransportMap() {
  return (
    <div>
      {/* Animated Map */}
      <div className="map-placeholder" style={{ marginBottom: 16 }}>
        <div className="map-grid" />
        <div className="map-route" />
        {[15, 40, 65, 85].map(l => (
          <div key={l} className="map-stop" style={{ left: `${l}%` }} />
        ))}
        <div className="map-bus" style={{ top: 'calc(50% - 16px)' }}>🚌</div>
        <div className="live-badge">
          <span className="live-dot" />
          Suivi en direct — Bus B2
        </div>
      </div>

      {/* Bus Cards */}
      <div className="grid-3-eq">
        {buses.map(b => (
          <div key={b.id} className="surface-item" style={{ padding: 14 }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>🚌</div>
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>{b.id}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 8 }}>{b.route}</div>
            <Badge type={statusBadge(b.status)}>{b.status}</Badge>
            <div style={{ marginTop: 8, fontSize: 11, color: 'var(--muted)' }}>
              ETA: <span style={{ color: 'var(--text)', fontWeight: 600 }}>{b.eta}</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>{b.students} élèves</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Chauffeur: {b.driver}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
