import { useState, useEffect } from 'react'
import Modal from '../components/Modal'
import axios from '../lib/axios'

export default function Classes() {
  const [classes, setClasses] = useState([])
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '', level: 'Primaire', capacity: 30, teacher_id: ''
  })

  const fetchData = async () => {
    try {
      const [clsRes, tchRes] = await Promise.all([
        axios.get('/api/classes'),
        axios.get('/api/teachers')
      ])
      setClasses(clsRes.data)
      setTeachers(tchRes.data)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const openCreateModal = () => {
    setEditingId(null)
    setFormData({ name: '', level: 'Primaire', capacity: 30, teacher_id: '' })
    setIsModalOpen(true)
  }

  const openEditModal = (c) => {
    setEditingId(c.id)
    setFormData({
      name: c.name, level: c.level, capacity: c.capacity, teacher_id: c.teacher_id || ''
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer cette classe ?")) {
      try {
        await axios.delete(`/api/classes/${id}`)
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
      if (!payload.teacher_id) payload.teacher_id = null;

      if (editingId) {
        await axios.put(`/api/classes/${editingId}`, payload)
      } else {
        await axios.post('/api/classes', payload)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (e) {
      console.error(e)
      alert(e.response?.data?.message || "Erreur serveur.")
    }
  }

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Chargement...</div>

  return (
    <div className="fade-up">
      <div className="card">
        <div className="card-header">
          <div className="card-title">Classes & Niveaux</div>
          <button className="btn btn-primary" onClick={openCreateModal}>+ Créer une classe</button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr><th>Classe</th><th>Niveau</th><th>Enseignant référent</th><th>Élèves</th><th>Occupation</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {classes.map(c => {
                const sCount = c.students?.length || 0;
                const pct = Math.round((sCount / c.capacity) * 100) || 0
                const color = pct >= 95 ? 'var(--danger)' : pct >= 80 ? 'var(--accent)' : 'var(--accent3)'
                return (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 700 }}>{c.name}</td>
                    <td>
                      <span style={{
                        background: 'var(--accent-bg)', color: 'var(--accent)',
                        padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                      }}>{c.level}</span>
                    </td>
                    <td>{c.teacher?.name || '—'}</td>
                    <td>{sCount} / {c.capacity}</td>
                    <td style={{ width: 160 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="progress-bar" style={{ flex: 1 }}>
                          <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color }}>{pct}%</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => openEditModal(c)}>✏️</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(c.id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {classes.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
                    Aucune classe trouvée
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? "Modifier la classe" : "Créer une classe"}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600 }}>Nom</label>
              <input required value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} style={inputStyle} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600 }}>Niveau</label>
              <select required value={formData.level} onChange={e=>setFormData({...formData, level: e.target.value})} style={inputStyle}>
                <option value="Préscolaire">Préscolaire</option>
                <option value="Primaire">Primaire</option>
                <option value="Collège">Collège</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Capacité</label>
            <input type="number" required value={formData.capacity} onChange={e=>setFormData({...formData, capacity: e.target.value})} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Enseignant Référent</label>
            <select value={formData.teacher_id} onChange={e=>setFormData({...formData, teacher_id: e.target.value})} style={inputStyle}>
              <option value="">Aucun</option>
              {teachers.map(t => <option key={t.id} value={t.user_id}>{t.user?.name || `Prof ID ${t.id}`}</option>)}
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
