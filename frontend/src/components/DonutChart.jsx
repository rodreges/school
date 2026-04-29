const DATA = [
  { label: 'Présents', val: 74, color: '#6ee7b7' },
  { label: 'Absents',  val: 14, color: '#f87171' },
  { label: 'Retards',  val: 12, color: '#f0c040' },
]

export default function DonutChart() {
  const total = DATA.reduce((s, d) => s + d.val, 0)
  const r = 40, cx = 60, cy = 60
  let cum = 0

  const slices = DATA.map(d => {
    const start = (cum / total) * 2 * Math.PI
    const end   = ((cum + d.val) / total) * 2 * Math.PI
    cum += d.val
    return { ...d, start, end }
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 16px' }}>
        <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
          {slices.map((sl, i) => {
            const x1 = cx + r * Math.cos(sl.start)
            const y1 = cy + r * Math.sin(sl.start)
            const x2 = cx + r * Math.cos(sl.end)
            const y2 = cy + r * Math.sin(sl.end)
            const large = sl.val / total > 0.5 ? 1 : 0
            return (
              <path
                key={i}
                d={`M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${large} 1 ${x2} ${y2}Z`}
                fill={sl.color}
                opacity="0.85"
              />
            )
          })}
          <circle cx={cx} cy={cy} r={26} fill="var(--surface)" />
          <text
            x={cx} y={cy - 3} textAnchor="middle" fill="var(--text)"
            style={{ fontSize: '11px', fontWeight: 700, transform: 'rotate(90deg)', transformOrigin: `${cx}px ${cy}px` }}
          >{total}</text>
          <text
            x={cx} y={cy + 10} textAnchor="middle" fill="var(--muted)"
            style={{ fontSize: '8px', transform: 'rotate(90deg)', transformOrigin: `${cx}px ${cy}px` }}
          >élèves</text>
        </svg>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {DATA.map(d => (
          <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
            <span style={{ color: 'var(--muted)', flex: 1 }}>{d.label}</span>
            <span style={{ fontWeight: 700, color: 'var(--text)' }}>{d.val}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
