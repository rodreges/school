import { barData } from '../data/mockData'

export default function BarChart({ isDark }) {
  const max = Math.max(...barData.map(d => d.val))

  return (
    <div className="chart-bars">
      {barData.map((d, i) => {
        const isLast = i === barData.length - 1
        return (
          <div key={d.label} className="bar-wrap">
            <div
              className="bar"
              style={{
                height: `${(d.val / max) * 80}px`,
                background: isLast
                  ? 'linear-gradient(180deg, var(--accent), #d97706)'
                  : 'linear-gradient(180deg, var(--accent2), #1e40af)',
                opacity: isLast ? 1 : 0.55,
              }}
            />
            <div className="bar-label">{d.label}</div>
          </div>
        )
      })}
    </div>
  )
}
