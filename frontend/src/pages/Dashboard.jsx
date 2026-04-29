import { useState } from 'react'
import StatCard from '../components/StatCard'
import DonutChart from '../components/DonutChart'
import BarChart from '../components/BarChart'
import TransportMap from '../components/TransportMap'
import Badge, { statusBadge } from '../components/Badge'
import { students, activities, payments } from '../data/mockData'

const CAPACITY = [
  { label: '3ème A', pct: 88, color: '#6ee7b7' },
  { label: '5ème B', pct: 72, color: '#4f8ef7' },
  { label: '6ème A', pct: 95, color: '#f0c040' },
]

export default function Dashboard({ isDark }) {
  const [tab, setTab] = useState('all')

  const filtered = tab === 'all'
    ? students
    : students.filter(s => s.status === tab)

  return (
    <>
      {/* ── Stats ── */}
      <div className="stats-grid fade-up">
        <StatCard label="Élèves Inscrits" value="684"       delta="+12 ce mois"         dir="up"   icon="🎓" />
        <StatCard label="Enseignants"     value="47"         delta="+2 nouveaux"          dir="up"   icon="👩‍🏫" />
        <StatCard label="Taux Présence"   value="91%"        delta="+3% vs mois dernier"  dir="up"   icon="✓" />
        <StatCard label="Impayés"         value="38 400 DH"  delta="8 élèves en retard"   dir="down" icon="⚠" />
      </div>

      {/* ── Table + Donut ── */}
      <div className="grid-3 fade-up-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Présences ce mois</div>
            <div className="tabs">
              {[['all','Tous'],['présent','Présents'],['absent','Absents']].map(([v,l]) => (
                <button key={v} className={`tab ${tab===v?'active':''}`} onClick={() => setTab(v)}>{l}</button>
              ))}
            </div>
          </div>
          <div className="card-body" style={{ padding: '0 0 4px' }}>
            <table className="table">
              <thead>
                <tr><th>Élève</th><th>Classe</th><th>Statut</th><th>Moy.</th></tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div className="flex-cell">
                        <div className="avatar" style={{ background: s.color + '22', color: s.color }}>
                          {s.name.split(' ').map(w => w[0]).join('')}
                        </div>
                        {s.name}
                      </div>
                    </td>
                    <td style={{ color: 'var(--muted)' }}>{s.class}</td>
                    <td><Badge type={statusBadge(s.status)}>{s.status}</Badge></td>
                    <td style={{ fontWeight: 700 }}>{s.avg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Répartition</div></div>
          <div className="card-body"><DonutChart /></div>
        </div>
      </div>

      {/* ── Payments + Bar Chart ── */}
      <div className="grid-2 fade-up-3">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Paiements Récents</div>
            <button className="btn btn-ghost btn-sm">Voir tout</button>
          </div>
          <div className="card-body">
            {payments.map((p, i) => (
              <div key={i} className="finance-row">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{p.student}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{p.date}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontWeight: 700 }}>{p.amount}</span>
                  <Badge type={statusBadge(p.status)}>{p.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Inscriptions par Mois</div></div>
          <div className="card-body">
            <BarChart isDark={isDark} />
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>Capacité occupée</div>
              {CAPACITY.map(c => (
                <div key={c.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span>{c.label}</span>
                    <span style={{ color: c.color, fontWeight: 700 }}>{c.pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${c.pct}%`, background: c.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Transport + Activity ── */}
      <div className="grid-3 fade-up-4">
        <div className="card">
          <div className="card-header">
            <div className="card-title">🚌 Transport en Direct</div>
            <div style={{ display: 'flex', alignItems: 'center', fontSize: 12, color: 'var(--accent3)', gap: 4 }}>
              <span className="live-dot" />Live
            </div>
          </div>
          <div className="card-body"><TransportMap /></div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Activité Récente</div></div>
          <div className="card-body">
            {activities.map((a, i) => (
              <div key={i} className="activity-item">
                <div className="activity-dot" style={{ background: a.color }} />
                <div>
                  <div className="activity-text">{a.text}</div>
                  <div className="activity-time">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
