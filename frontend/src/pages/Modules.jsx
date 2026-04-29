import { useNavigate } from 'react-router-dom'
import { modules } from '../data/mockData'

export default function Modules() {
  const navigate = useNavigate()
  return (
    <div className="fade-up">
      <div className="modules-grid">
        {modules.map(m => (
          <div key={m.name} className="module-card" onClick={() => navigate(m.route)}>
            <div className="module-emoji">{m.emoji}</div>
            <div className="module-name">{m.name}</div>
            <div className="module-desc">{m.desc}</div>
            <button className="btn btn-ghost" style={{ marginTop: 16, width: '100%' }}>
              Accéder →
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
