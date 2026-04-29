import { useState } from 'react'

export default function Login({ onLogin, loading, error }) {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [touched, setTouched]   = useState({ email: false, password: false })

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (email && password) onLogin(email, password)
  }

  const fillDemo = (role) => {
    const map = {
      directeur:  { e: 'directeur@ecole.ma',  p: 'admin123'  },
      enseignant: { e: 'enseignant@ecole.ma', p: 'prof123'   },
      comptable:  { e: 'comptable@ecole.ma',  p: 'compta123' },
    }
    setEmail(map[role].e)
    setPassword(map[role].p)
    setTouched({ email: false, password: false })
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { font-family: 'DM Sans', sans-serif; }

        .login-root {
          display: flex;
          min-height: 100vh;
          background: #0a0c10;
          overflow: hidden;
        }

        /* ── LEFT PANEL ── */
        .login-left {
          flex: 1.1;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px;
          overflow: hidden;
          background: #0d0f14;
        }

        /* Animated orbs */
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.25;
          animation: orbFloat 8s ease-in-out infinite alternate;
        }
        .orb-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, #f0c040, #e07b20);
          top: -120px; left: -80px;
          animation-delay: 0s;
        }
        .orb-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, #4f8ef7, #1e40af);
          bottom: -80px; right: -60px;
          animation-delay: 3s;
        }
        .orb-3 {
          width: 250px; height: 250px;
          background: radial-gradient(circle, #6ee7b7, #059669);
          top: 50%; left: 50%;
          animation-delay: 1.5s;
        }

        /* Grid overlay */
        .login-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }

        /* Grain overlay */
        .login-grain {
          position: absolute; inset: 0;
          opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 200px 200px;
          pointer-events: none;
        }

        .login-left-content {
          position: relative; z-index: 2;
        }

        .left-brand {
          display: flex; align-items: center; gap: 14px;
        }
        .left-brand-icon {
          width: 52px; height: 52px; border-radius: 14px;
          background: linear-gradient(135deg, #f0c040, #e07b20);
          display: flex; align-items: center; justify-content: center;
          font-size: 24px;
          box-shadow: 0 8px 32px rgba(240,192,64,0.3);
        }
        .left-brand-text .name {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700; color: #e8eaf0;
          line-height: 1.2;
        }
        .left-brand-text .sub {
          font-size: 11px; color: #6b7280;
          letter-spacing: 1.5px; text-transform: uppercase; margin-top: 2px;
        }

        .left-hero {
          position: relative; z-index: 2;
          flex: 1;
          display: flex; flex-direction: column; justify-content: center;
          padding: 48px 0 32px;
        }
        .left-tag {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(240,192,64,0.12); border: 1px solid rgba(240,192,64,0.25);
          border-radius: 20px; padding: 6px 14px;
          font-size: 12px; color: #f0c040; font-weight: 600;
          letter-spacing: 0.5px; margin-bottom: 28px;
          width: fit-content;
          animation: fadeSlideUp 0.6s ease both;
        }
        .left-tag-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #f0c040; animation: pulse 2s infinite;
        }

        .left-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 4vw, 52px);
          font-weight: 700; color: #e8eaf0;
          line-height: 1.15; margin-bottom: 20px;
          animation: fadeSlideUp 0.6s 0.1s ease both;
        }
        .left-headline em {
          font-style: italic; color: #f0c040;
        }

        .left-desc {
          font-size: 16px; color: #6b7280; line-height: 1.7;
          max-width: 400px;
          animation: fadeSlideUp 0.6s 0.2s ease both;
        }

        .left-features {
          display: flex; flex-direction: column; gap: 12px;
          margin-top: 36px;
          animation: fadeSlideUp 0.6s 0.3s ease both;
        }
        .left-feature {
          display: flex; align-items: center; gap: 12px;
          font-size: 14px; color: #9ca3af;
        }
        .feature-check {
          width: 22px; height: 22px; border-radius: 6px;
          background: rgba(110,231,183,0.12);
          border: 1px solid rgba(110,231,183,0.25);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; color: #6ee7b7; flex-shrink: 0;
        }

        .left-footer {
          position: relative; z-index: 2;
          font-size: 12px; color: #374151;
        }

        /* ── RIGHT PANEL ── */
        .login-right {
          flex: 0.9;
          display: flex; align-items: center; justify-content: center;
          background: #f5f1ea;
          position: relative;
          padding: 48px 40px;
        }

        /* Subtle pattern on right */
        .login-right::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            radial-gradient(circle at 80% 20%, rgba(240,192,64,0.08) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(79,142,247,0.06) 0%, transparent 50%);
          pointer-events: none;
        }

        .login-form-wrap {
          width: 100%; max-width: 420px;
          position: relative; z-index: 1;
          animation: fadeSlideUp 0.5s 0.15s ease both;
        }

        .form-eyebrow {
          font-size: 11px; color: #7a7163;
          letter-spacing: 2px; text-transform: uppercase;
          margin-bottom: 10px; font-weight: 600;
        }
        .form-title {
          font-family: 'Playfair Display', serif;
          font-size: 32px; font-weight: 700; color: #1c1813;
          margin-bottom: 6px; line-height: 1.2;
        }
        .form-subtitle {
          font-size: 14px; color: #7a7163; margin-bottom: 36px;
        }

        /* Demo role pills */
        .demo-pills {
          display: flex; gap: 8px; margin-bottom: 28px; flex-wrap: wrap;
        }
        .demo-pill {
          padding: 5px 12px; border-radius: 20px;
          font-size: 11px; font-weight: 600; cursor: pointer;
          border: 1.5px solid #ddd8cc;
          background: #fff; color: #7a7163;
          transition: all 0.18s;
          font-family: 'DM Sans', sans-serif;
        }
        .demo-pill:hover {
          border-color: #b07d10; color: #b07d10;
          background: rgba(176,125,16,0.05);
        }
        .demo-label {
          font-size: 11px; color: #7a7163; margin-bottom: 8px;
          display: flex; align-items: center; gap: 6px;
        }
        .demo-label::before, .demo-label::after {
          content: ''; flex: 1; height: 1px; background: #ddd8cc;
        }

        /* Form fields */
        .field { margin-bottom: 18px; }
        .field label {
          display: block; font-size: 13px; font-weight: 600;
          color: #3a342c; margin-bottom: 7px;
        }
        .field-wrap { position: relative; }
        .field-icon {
          position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
          font-size: 15px; pointer-events: none;
        }
        .field input {
          width: 100%;
          background: #fff;
          border: 1.5px solid #ddd8cc;
          border-radius: 10px;
          padding: 12px 14px 12px 42px;
          font-size: 14px; color: #1c1813;
          outline: none;
          transition: border-color 0.18s, box-shadow 0.18s;
          font-family: 'DM Sans', sans-serif;
        }
        .field input:focus {
          border-color: #b07d10;
          box-shadow: 0 0 0 3px rgba(176,125,16,0.12);
        }
        .field input.error { border-color: #dc2626; }
        .field input.error:focus { box-shadow: 0 0 0 3px rgba(220,38,38,0.1); }

        .field-pass-toggle {
          position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          font-size: 15px; color: #7a7163; padding: 2px;
          transition: color 0.15s;
        }
        .field-pass-toggle:hover { color: #1c1813; }

        /* Error message */
        .error-banner {
          background: rgba(220,38,38,0.08);
          border: 1px solid rgba(220,38,38,0.2);
          border-radius: 10px; padding: 12px 14px;
          font-size: 13px; color: #dc2626;
          margin-bottom: 18px;
          display: flex; align-items: center; gap: 8px;
          animation: shake 0.4s ease;
        }

        /* Submit button */
        .btn-login {
          width: 100%; padding: 14px;
          background: linear-gradient(135deg, #b07d10, #d97706);
          color: #fff; border: none; border-radius: 10px;
          font-size: 15px; font-weight: 700;
          cursor: pointer; font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
          position: relative; overflow: hidden;
          margin-top: 4px;
          box-shadow: 0 4px 16px rgba(176,125,16,0.35);
          letter-spacing: 0.3px;
        }
        .btn-login:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(176,125,16,0.45);
        }
        .btn-login:active:not(:disabled) { transform: translateY(0); }
        .btn-login:disabled {
          opacity: 0.75; cursor: not-allowed;
        }
        .btn-login-inner {
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }

        /* Spinner */
        .spinner {
          width: 18px; height: 18px; border-radius: 50%;
          border: 2.5px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          animation: spin 0.7s linear infinite;
        }

        .form-footer {
          text-align: center; margin-top: 20px;
          font-size: 12px; color: #7a7163;
        }

        /* ── KEYFRAMES ── */
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes orbFloat {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(30px, -20px) scale(1.08); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-6px); }
          40%       { transform: translateX(6px); }
          60%       { transform: translateX(-4px); }
          80%       { transform: translateX(4px); }
        }

        @media (max-width: 768px) {
          .login-left { display: none; }
          .login-right { flex: 1; }
        }
      `}</style>

      <div className="login-root">
        {/* ── LEFT: Branding panel ── */}
        <div className="login-left">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
          <div className="login-grid" />
          <div className="login-grain" />

          {/* Brand */}
          <div className="login-left-content">
            <div className="left-brand">
              <div className="left-brand-icon">🏫</div>
              <div className="left-brand-text">
                <div className="name">École Al-Nour</div>
                <div className="sub">Gestion Scolaire</div>
              </div>
            </div>
          </div>

          {/* Hero */}
          <div className="left-hero">
            <div className="left-tag">
              <span className="left-tag-dot" />
              Système Intégré 2024/2025
            </div>

            <h1 className="left-headline">
              Gérez votre école<br />
              avec <em>intelligence</em>
            </h1>

            <p className="left-desc">
              Une plateforme centralisée pour administrer élèves, enseignants,
              finances et transport scolaire — en toute sécurité.
            </p>

            <div className="left-features">
              {[
                'Gestion complète des élèves & classes',
                'Suivi GPS du transport en temps réel',
                'Tableaux de bord financiers avancés',
                'Notes, bulletins & communication parents',
              ].map(f => (
                <div key={f} className="left-feature">
                  <div className="feature-check">✓</div>
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="login-left-content">
            <div className="left-footer">
              © 2025 École Al-Nour · Tous droits réservés
            </div>
          </div>
        </div>

        {/* ── RIGHT: Login form ── */}
        <div className="login-right">
          <div className="login-form-wrap">
            <div className="form-eyebrow">Accès Sécurisé</div>
            <h2 className="form-title">Connexion</h2>
            <p className="form-subtitle">Entrez vos identifiants pour accéder au tableau de bord.</p>

            {/* Demo quick-fill */}
            <div className="demo-label">Comptes de démo</div>
            <div className="demo-pills">
              <button className="demo-pill" onClick={() => fillDemo('directeur')}>👤 Directeur</button>
              <button className="demo-pill" onClick={() => fillDemo('enseignant')}>👩‍🏫 Enseignant</button>
              <button className="demo-pill" onClick={() => fillDemo('comptable')}>💰 Comptable</button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Error banner */}
              {error && (
                <div className="error-banner">
                  ⚠️ {error}
                </div>
              )}

              {/* Email */}
              <div className="field">
                <label htmlFor="email">Adresse e-mail</label>
                <div className="field-wrap">
                  <span className="field-icon">✉️</span>
                  <input
                    id="email"
                    type="email"
                    placeholder="votre@email.ma"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={touched.email && !email ? 'error' : ''}
                    autoComplete="email"
                    autoFocus
                  />
                </div>
              </div>

              {/* Password */}
              <div className="field">
                <label htmlFor="password">Mot de passe</label>
                <div className="field-wrap">
                  <span className="field-icon">🔒</span>
                  <input
                    id="password"
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className={touched.password && !password ? 'error' : ''}
                    autoComplete="current-password"
                    style={{ paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    className="field-pass-toggle"
                    onClick={() => setShowPass(v => !v)}
                    tabIndex={-1}
                  >
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-login"
                disabled={loading}
              >
                <div className="btn-login-inner">
                  {loading
                    ? <><div className="spinner" /> Connexion en cours...</>
                    : <>🚀 Se connecter</>
                  }
                </div>
              </button>
            </form>

            <div className="form-footer">
              Mot de passe oublié ? <span style={{ color: '#b07d10', cursor: 'pointer', fontWeight: 600 }}>Contacter l'admin</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
