import { useState, useEffect } from 'react'
import Badge from '../components/Badge'
import Modal from '../components/Modal'
import axios from '../lib/axios'

export default function Teachers() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [users, setUsers] = useState([]) // For selecting a user to make a teacher
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', subject: '', work_hours: 32
  })

  // We need users or at least a way to select a user for a teacher. For simplicity, we fetch all users, assuming an admin endpoint exists or just typing an ID. Let's assume we can fetch users? Wait, we didn't expose GET /api/users. So we can just use a generic user_id input for now.
  // Actually, let's just make it a number input. 

  const fetchData = async () => {
    try {
      const res = await axios.get('/api/teachers')
      setTeachers(res.data)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const openCreateModal = () => {
    setEditingId(null)
    setFormData({ name: '', email: '', password: '', phone: '', subject: '', work_hours: 32 })
    setIsModalOpen(true)
  }

  const openEditModal = (t) => {
    setEditingId(t.id)
    setFormData({
      name: t.user?.name || '', email: t.user?.email || '', phone: t.phone || '', subject: t.subject, work_hours: t.work_hours
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer cet enseignant ?")) {
      try {
        await axios.delete(`/api/teachers/${id}`)
        fetchData()
      } catch (e) {
        console.error(e)
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await axios.put(`/api/teachers/${editingId}`, formData)
      } else {
        await axios.post('/api/teachers', formData)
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
          <div className="card-title">Corps Enseignant ({teachers.length})</div>
          <button className="btn btn-primary" onClick={openCreateModal}>+ Ajouter un enseignant</button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Enseignant</th><th>Matière</th><th>Contact</th>
                <th>Heures / sem.</th><th>Statut</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map(t => (
                <tr key={t.id}>
                  <td>
                    <div className="flex-cell">
                      <div className="avatar" style={{ background: 'rgba(79,142,247,0.15)', color: 'var(--accent2)' }}>
                        {t.user?.name ? t.user.name.split(' ').pop().slice(0, 2).toUpperCase() : 'P'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{t.user?.name || `User ID ${t.user_id}`}</div>
                        <div style={{ fontSize: 11, color: 'var(--muted)' }}>{t.user?.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{
                      background: 'var(--accent-bg)', color: 'var(--accent)',
                      padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                    }}>{t.subject}</span>
                  </td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>{t.phone || '—'}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className="progress-fill" style={{ width: `${(t.work_hours/40)*100}%`, background: 'var(--accent2)' }} />
                      </div>
                      <span style={{ fontWeight: 600 }}>{t.work_hours}h</span>
                    </div>
                  </td>
                  <td><Badge type="success">Actif</Badge></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => openEditModal(t)}>✏️</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(t.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? "Modifier l'enseignant" : "Ajouter un enseignant"}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {!editingId && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600 }}>Nom Complet</label>
                <input required value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600 }}>Email de connexion</label>
                <input type="email" required value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600 }}>Mot de passe initial</label>
                <input type="text" required value={formData.password} onChange={e=>setFormData({...formData, password: e.target.value})} style={inputStyle} />
              </div>
            </>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Téléphone</label>
            <input value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Matière</label>
            <input required value={formData.subject} onChange={e=>setFormData({...formData, subject: e.target.value})} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Heures de travail</label>
            <input type="number" required value={formData.work_hours} onChange={e=>setFormData({...formData, work_hours: e.target.value})} style={inputStyle} />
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
