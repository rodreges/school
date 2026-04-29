import { NavLink } from 'react-router-dom'

const NAV = [
  { to: '/',         icon: '⬡', label: 'Tableau de bord' },
]

const ADMIN = [
  { to: '/students',  icon: '🎓', label: 'Élèves',        badge: 3, required_permission: 'view_students' },
  { to: '/teachers',  icon: '👩‍🏫', label: 'Enseignants', required_permission: 'view_teachers' },
  { to: '/classes',   icon: '📚', label: 'Classes',     required_permission: 'view_classes' },
  { to: '/salles',    icon: '🏢', label: 'Salles',      required_permission: 'manage_classes' },
  { to: '/seances',   icon: '📅', label: 'Séances',     required_permission: 'view_classes' },
  { to: '/grades',    icon: '📊', label: 'Notes',       required_permission: 'view_grades' },
  { to: '/presences', icon: '⏱️', label: 'Présences',   required_permission: 'view_students' },
]
const SERVICES = [
  { to: '/finance',   icon: '💰', label: 'Finance',     required_permission: 'manage_finances' },
  { to: '/transport', icon: '🚌', label: 'Transport',   required_permission: 'view_transport' },
]

function NavItem({ to, icon, label, badge }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
    >
      <span className="nav-icon">{icon}</span>
      {label}
      {badge && <span className="notif-badge">{badge}</span>}
    </NavLink>
  )
}

export default function Sidebar({ user, onLogout }) {
  const permissions = user?.permissions || []

  const hasPerm = (required) => {
    if (!required) return true
    return permissions.includes(required) || user?.role === 'directeur' // Admin override just in case
  }

  const filteredAdmin = ADMIN.filter(item => hasPerm(item.required_permission))
  const filteredServices = SERVICES.filter(item => hasPerm(item.required_permission))

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">🏫</div>
        <div className="brand-name">École Al-Nour</div>
        <div className="brand-sub">Gestion Scolaire</div>
      </div>

      <nav className="sidebar-nav">
        {NAV.map(item => <NavItem key={item.to} {...item} />)}

        {filteredAdmin.length > 0 && (
          <>
            <div className="nav-section-label">Administration</div>
            {filteredAdmin.map(item => <NavItem key={item.to} {...item} />)}
          </>
        )}

        {filteredServices.length > 0 && (
          <>
            <div className="nav-section-label">Finance & Services</div>
            {filteredServices.map(item => <NavItem key={item.to} {...item} />)}
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card" style={{ marginBottom: 8 }}>
          <div className="user-avatar">{user?.avatar || 'U'}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="user-name" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name || 'Utilisateur'}
            </div>
            <div className="user-role">{user?.role || ''}</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          style={{
            width: '100%', padding: '8px 12px', border: '1px solid var(--border)',
            borderRadius: 8, background: 'transparent', color: 'var(--muted)',
            fontSize: 13, fontWeight: 500, cursor: 'pointer',
            fontFamily: 'DM Sans, sans-serif', transition: 'all 0.18s',
            display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center',
          }}
          onMouseEnter={e => { e.target.style.background = 'rgba(248,113,113,0.08)'; e.target.style.borderColor = '#f87171'; e.target.style.color = '#f87171'; }}
          onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--muted)'; }}
        >
          🚪 Se déconnecter
        </button>
      </div>
    </div>
  )
}
