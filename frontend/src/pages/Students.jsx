import { useState, useEffect } from 'react'
import Badge, { statusBadge } from '../components/Badge'
import Modal from '../components/Modal'
import axios from '../lib/axios'

export default function Students() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', school_class_id: '', status: 'présent', enrollment_date: new Date().toISOString().split('T')[0]
  })

  const fetchData = async () => {
    try {
      const [stdRes, clsRes] = await Promise.all([
        axios.get('/api/students'),
        axios.get('/api/classes')
      ])
      setStudents(stdRes.data)
      setClasses(clsRes.data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filtered = students
    .filter(s => filter === 'all' || s.status === filter)
    .filter(s => 
      s.first_name.toLowerCase().includes(search.toLowerCase()) || 
      s.last_name.toLowerCase().includes(search.toLowerCase()) ||
      (s.school_class && s.school_class.name.toLowerCase().includes(search.toLowerCase()))
    )

  const openCreateModal = () => {
    setEditingId(null)
    setFormData({ first_name: '', last_name: '', school_class_id: classes[0]?.id || '', status: 'présent', enrollment_date: new Date().toISOString().split('T')[0] })
    setIsModalOpen(true)
  }

  const openEditModal = (s) => {
    setEditingId(s.id)
    setFormData({
      first_name: s.first_name, last_name: s.last_name, school_class_id: s.school_class_id || '', status: s.status, enrollment_date: s.enrollment_date || ''
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet élève ?")) {
      try {
        await axios.delete(`/api/students/${id}`)
        fetchData()
      } catch (e) {
        console.error(e)
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = { ...formData }
      if (!payload.school_class_id) payload.school_class_id = null;
      if (!payload.enrollment_date) payload.enrollment_date = null;

      if (editingId) {
        await axios.put(`/api/students/${editingId}`, payload)
      } else {
        await axios.post('/api/students', payload)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (e) {
      console.error(e)
      alert(e.response?.data?.message || "Erreur lors de l'enregistrement.")
    }
  }

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Chargement...</div>

  return (
    <div className="fade-up">
      {/* Stats row */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Total Élèves</div>
          <div className="stat-value">{students.length}</div>
          <div className="stat-delta up">↑ Actifs</div>
          <div className="stat-icon">🎓</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Présents aujourd'hui</div>
          <div className="stat-value">{students.filter(s=>s.status==='présent').length}</div>
          <div className="stat-delta up">✓</div>
          <div className="stat-icon">✓</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Absents / Retards</div>
          <div className="stat-value">{students.filter(s=>s.status!=='présent').length}</div>
          <div className="stat-delta down">⚠</div>
          <div className="stat-icon">⚠</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Liste des Élèves</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <input
              type="text"
              placeholder="🔍 Rechercher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                background: 'var(--surface2)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '6px 12px', fontSize: 13,
                color: 'var(--text)', outline: 'none', width: 180,
                fontFamily: 'DM Sans, sans-serif',
              }}
            />
            <div className="tabs">
              {[['all','Tous'],['présent','Présents'],['absent','Absents'],['retard','Retards']].map(([v,l]) => (
                <button key={v} className={`tab ${filter===v?'active':''}`} onClick={()=>setFilter(v)}>{l}</button>
              ))}
            </div>
            <button className="btn btn-primary" onClick={openCreateModal}>+ Inscrire</button>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Élève</th><th>Classe</th><th>Statut</th>
                <th>Inscrit le</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => {
                const fullName = `${s.first_name} ${s.last_name}`;
                return (
                  <tr key={s.id}>
                    <td>
                      <div className="flex-cell">
                        <div className="avatar" style={{ background: 'rgba(79,142,247,0.15)', color: '#4f8ef7' }}>
                          {s.first_name[0]}{s.last_name[0]}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{fullName}</div>
                          <div style={{ fontSize: 11, color: 'var(--muted)' }}>ID #{String(s.id).padStart(4,'0')}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: 'var(--muted)' }}>{s.school_class ? s.school_class.name : '—'}</td>
                    <td><Badge type={statusBadge(s.status)}>{s.status}</Badge></td>
                    <td style={{ color: 'var(--muted)', fontSize: 12 }}>{s.enrollment_date}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => openEditModal(s)}>✏️ Éditer</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(s.id)}>🗑️ Supprimer</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
                    Aucun élève trouvé
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? "Modifier l'élève" : "Inscrire un élève"}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600 }}>Prénom</label>
              <input required value={formData.first_name} onChange={e=>setFormData({...formData, first_name: e.target.value})} style={inputStyle} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600 }}>Nom</label>
              <input required value={formData.last_name} onChange={e=>setFormData({...formData, last_name: e.target.value})} style={inputStyle} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Classe</label>
            <select required value={formData.school_class_id} onChange={e=>setFormData({...formData, school_class_id: e.target.value})} style={inputStyle}>
              {classes.length === 0 && <option value="">Aucune classe</option>}
              {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Statut</label>
            <select value={formData.status} onChange={e=>setFormData({...formData, status: e.target.value})} style={inputStyle}>
              <option value="présent">Présent</option>
              <option value="absent">Absent</option>
              <option value="retard">Retard</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: 8 }}>Enregistrer</button>
        </form>
      </Modal>
    </div>
  )
}

const inputStyle = {
  background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', fontSize: 14, color: 'var(--text)', outline: 'none', fontFamily: 'DM Sans'
}
