import { useState, useEffect } from 'react'
import TransportMap from '../components/TransportMap'
import Badge, { statusBadge } from '../components/Badge'
import Modal from '../components/Modal'
import axios from '../lib/axios'

export default function Transport() {
  const [buses, setBuses] = useState([])
  const [loading, setLoading] = useState(true)

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    route_name: '', driver_name: '', capacity: 40, status: 'en service'
  })

  const fetchData = async () => {
    try {
      const res = await axios.get('/api/buses')
      setBuses(res.data)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const openCreateModal = () => {
    setEditingId(null)
    setFormData({ route_name: '', driver_name: '', capacity: 40, status: 'en service' })
    setIsModalOpen(true)
  }

  const openEditModal = (b) => {
    setEditingId(b.id)
    setFormData({
      route_name: b.route_name, driver_name: b.driver_name, capacity: b.capacity, status: b.status
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer ce bus ?")) {
      try {
        await axios.delete(`/api/buses/${id}`)
        fetchData()
      } catch (e) { console.error(e) }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await axios.put(`/api/buses/${editingId}`, formData)
      } else {
        await axios.post('/api/buses', formData)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (e) {
      console.error(e)
      alert("Erreur")
    }
  }

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Chargement...</div>

  return (
    <div className="fade-up">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Véhicules de la Flotte</div>
          <div className="stat-value">{buses.length}</div>
          <div className="stat-delta up">🚌 Enregistrés</div>
          <div className="stat-icon">🚌</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">En service</div>
          <div className="stat-value">{buses.filter(b=>b.status==='en service').length}</div>
          <div className="stat-delta up">✓ Opérationnels</div>
          <div className="stat-icon">✅</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Hors service</div>
          <div className="stat-value">{buses.filter(b=>b.status!=='en service').length}</div>
          <div className="stat-delta down">⚠ Maintenance</div>
          <div className="stat-icon">⚠</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div className="card-title">🚌 Suivi GPS en Temps Réel</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--accent3)' }}>
            <span className="live-dot" />Données live simulées
          </div>
        </div>
        <div className="card-body">
          <TransportMap />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Détail des Véhicules</div>
          <button className="btn btn-primary" onClick={openCreateModal}>+ Ajouter un véhicule</button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr><th>Bus ID</th><th>Route</th><th>Chauffeur</th><th>Capacité</th><th>Statut</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {buses.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 700 }}>🚌 #{b.id}</td>
                  <td>{b.route_name}</td>
                  <td style={{ color: 'var(--muted)' }}>{b.driver_name}</td>
                  <td>{b.capacity} places</td>
                  <td><Badge type={statusBadge(b.status)}>{b.status}</Badge></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => openEditModal(b)}>✏️</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(b.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {buses.length === 0 && (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>Aucun bus trouvé</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? "Modifier le bus" : "Ajouter un bus"}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Nom de la route</label>
            <input required value={formData.route_name} onChange={e=>setFormData({...formData, route_name: e.target.value})} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Nom du chauffeur</label>
            <input required value={formData.driver_name} onChange={e=>setFormData({...formData, driver_name: e.target.value})} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600 }}>Capacité</label>
              <input type="number" required value={formData.capacity} onChange={e=>setFormData({...formData, capacity: e.target.value})} style={inputStyle} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600 }}>Statut</label>
              <select value={formData.status} onChange={e=>setFormData({...formData, status: e.target.value})} style={inputStyle}>
                <option value="en service">En service</option>
                <option value="maintenance">Maintenance</option>
                <option value="hors service">Hors service</option>
              </select>
            </div>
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
