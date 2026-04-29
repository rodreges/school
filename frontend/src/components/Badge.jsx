export default function Badge({ type = 'info', children }) {
  return (
    <span className={`badge badge-${type}`}>
      {children}
    </span>
  )
}

export function statusBadge(status) {
  const map = {
    'présent':    'success',
    'payé':       'success',
    'actif':      'success',
    'arrivé':     'success',
    'absent':     'danger',
    'en retard':  'danger',
    'retard':     'warning',
    'partiel':    'warning',
    'en route':   'info',
  }
  return map[status] || 'info'
}
