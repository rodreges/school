import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import { useAuth } from './hooks/useAuth'
import Sidebar    from './components/Sidebar'
import Topbar     from './components/Topbar'
import Login      from './pages/Login'

import Dashboard  from './pages/Dashboard'
import Students   from './pages/Students'
import Teachers   from './pages/Teachers'
import Classes    from './pages/Classes'
import Grades     from './pages/Grades'
import Finance    from './pages/Finance'
import Transport  from './pages/Transport'
import Modules    from './pages/Modules'
import ComingSoon from './pages/ComingSoon'

const PAGE_META = {
  '/':          { title: 'Tableau de Bord',   sub: 'Bienvenue — Année 2024/2025' },
  '/modules':   { title: 'Modules du Système', sub: 'Accédez à tous les modules de gestion' },
  '/students':  { title: 'Gestion des Élèves', sub: 'Inscriptions, absences et dossiers scolaires' },
  '/teachers':  { title: 'Corps Enseignant',   sub: 'Fiches, matières et affectations' },
  '/classes':   { title: 'Classes & Niveaux', sub: 'Emplois du temps et organisation' },
  '/grades':    { title: 'Notes & Pédagogie', sub: 'Saisie des notes et bulletins scolaires' },
  '/finance':   { title: 'Gestion Financière', sub: 'Frais de scolarité, paiements et reçus' },
  '/transport': { title: 'Transport Scolaire', sub: 'Suivi GPS en temps réel' },
  '/comms':     { title: 'Communication',      sub: 'Notifications, messages et alertes' },
}

function Layout({ isDark, toggleTheme, user, onLogout }) {
  const location = useLocation()
  const meta = PAGE_META[location.pathname] || PAGE_META['/']

  // Personalize dashboard greeting
  const title = location.pathname === '/'
    ? `Bonjour, ${user?.name?.split(' ').pop()} 👋`
    : meta.title

  return (
    <div className="app">
      <Sidebar user={user} onLogout={onLogout} />
      <div className="main">
        <Topbar
          title={title}
          subtitle={meta.sub}
          isDark={isDark}
          toggleTheme={toggleTheme}
        />
        <div className="content">
          <Routes>
            <Route path="/"          element={<Dashboard isDark={isDark} />} />
            <Route path="/modules"   element={<Modules />} />
            <Route path="/students"  element={<Students />} />
            <Route path="/teachers"  element={<Teachers />} />
            <Route path="/classes"   element={<Classes />} />
            <Route path="/grades"    element={<Grades />} />
            <Route path="/finance"   element={<Finance />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/comms"     element={<ComingSoon title="Communication" />} />
            <Route path="*"          element={<ComingSoon title="Page introuvable" />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const { isDark, toggle } = useTheme()
  const { user, login, logout, error, loading } = useAuth()

  // Show login if not authenticated
  if (!user) {
    return <Login onLogin={login} loading={loading} error={error} />
  }

  return (
    <BrowserRouter>
      <Layout
        isDark={isDark}
        toggleTheme={toggle}
        user={user}
        onLogout={logout}
      />
    </BrowserRouter>
  )
}
