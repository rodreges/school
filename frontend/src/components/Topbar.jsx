import ThemeToggle from './ThemeToggle'

export default function Topbar({ title, subtitle, isDark, toggleTheme }) {
  return (
    <div className="topbar">
      <div>
        <div className="page-title">{title}</div>
        <div className="page-subtitle">{subtitle}</div>
      </div>
      <div className="topbar-actions">
        <div className="search-box">🔍 Rechercher...</div>
        <ThemeToggle isDark={isDark} toggle={toggleTheme} />
        <button className="btn btn-ghost" title="Notifications">🔔</button>
      </div>
    </div>
  )
}
