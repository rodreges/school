import { useState, useEffect } from 'react'
import Badge, { statusBadge } from '../components/Badge'
import Modal from '../components/Modal'
import axios from '../lib/axios'

export default function Finance() {
  const [payments, setPayments] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    student_id: '', amount: '', status: 'en attente', due_date: '', paid_at: ''
  })

  const fetchData = async () => {
    try {
      const [payRes, stdRes] = await Promise.all([
        axios.get('/api/payments'),
        axios.get('/api/students')
      ])
      setPayments(payRes.data)
      setStudents(stdRes.data)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const openCreateModal = () => {
    setEditingId(null)
    setFormData({ student_id: students[0]?.id || '', amount: '', status: 'en attente', due_date: '', paid_at: '' })
    setIsModalOpen(true)
  }

  const handlePay = async (p) => {
    if (window.confirm("Marquer ce paiement comme payé ?")) {
      try {
        await axios.put(`/api/payments/${p.id}`, {
          ...p,
          status: 'payé',
          paid_at: new Date().toISOString().split('T')[0]
        })
        fetchData()
      } catch (e) { console.error(e) }
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer cette facture ?")) {
      try {
        await axios.delete(`/api/payments/${id}`)
        fetchData()
      } catch(e) { console.error(e) }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await axios.put(`/api/payments/${editingId}`, formData)
      } else {
        await axios.post('/api/payments', formData)
      }
      setIsModalOpen(false)
      fetchData()
    } catch (e) {
      console.error(e)
      alert("Erreur")
    }
  }

  const totalCollected = payments.filter(p => p.status === 'payé').reduce((a,b) => a + parseFloat(b.amount), 0)
  const totalPending = payments.filter(p => p.status !== 'payé').reduce((a,b) => a + parseFloat(b.amount), 0)
  const totalInvoices = payments.length
  const recoveryRate = totalInvoices > 0 ? Math.round((payments.filter(p => p.status === 'payé').length / totalInvoices) * 100) : 0

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Chargement...</div>

  return (
    <div className="fade-up">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Recettes totales</div>
          <div className="stat-value" style={{ fontSize: 24, color: 'var(--accent3)' }}>{totalCollected} DH</div>
          <div className="stat-delta up">✓ Payés</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">En attente</div>
          <div className="stat-value" style={{ fontSize: 24, color: 'var(--accent)' }}>{totalPending} DH</div>
          <div className="stat-delta down">⚠ Factures impayées</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Taux de recouvrement</div>
          <div className="stat-value" style={{ fontSize: 24, color: 'var(--accent2)' }}>{recoveryRate}%</div>
          <div className="stat-delta up">Indicateur de santé</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Frais de Scolarité</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost" onClick={() => alert("Génération CSV...")}>📄 Exporter CSV</button>
            <button className="btn btn-primary" onClick={openCreateModal}>+ Enregistrer Paiement</button>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Élève</th><th>Montant</th>
                <th>Date d'échéance</th><th>Statut</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 600 }}>{p.student?.first_name} {p.student?.last_name}</td>
                  <td style={{ fontWeight: 700 }}>{p.amount} DH</td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>{p.due_date || '—'}</td>
                  <td><Badge type={statusBadge(p.status)}>{p.status}</Badge></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {p.status !== 'payé' && (
                        <button className="btn btn-ghost btn-sm" onClick={() => handlePay(p)}>💳 Payer</button>
                      )}
                      {p.status === 'payé' && (
                        <button className="btn btn-ghost btn-sm" onClick={() => alert("Impression du reçu...")}>📄 Reçu</button>
                      )}
                      <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(p.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>Aucun paiement trouvé</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Enregistrer une facture/paiement">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Élève</label>
            <select required value={formData.student_id} onChange={e=>setFormData({...formData, student_id: e.target.value})} style={inputStyle}>
              {students.length === 0 && <option value="">Aucun élève trouvé</option>}
              {students.map(s => <option key={s.id} value={s.id}>{s.first_name} {s.last_name}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Montant (DH)</label>
            <input type="number" required value={formData.amount} onChange={e=>setFormData({...formData, amount: e.target.value})} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Date d'échéance</label>
            <input type="date" value={formData.due_date} onChange={e=>setFormData({...formData, due_date: e.target.value})} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Statut</label>
            <select value={formData.status} onChange={e=>setFormData({...formData, status: e.target.value})} style={inputStyle}>
              <option value="en attente">En attente</option>
              <option value="payé">Payé</option>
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
