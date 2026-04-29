export default function ThemeToggle({ isDark, toggle }) {
  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      aria-label="Changer le thème"
    >
      <div className="theme-toggle__labels">
        <span className="theme-toggle__label">🌙</span>
        <span className="theme-toggle__label">☀️</span>
      </div>
      <div className={`theme-toggle__thumb ${isDark ? '' : 'light'}`}>
        {isDark ? '🌙' : '☀️'}
      </div>
    </button>
  )
}
