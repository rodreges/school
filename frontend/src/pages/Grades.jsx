import { useState, useEffect } from 'react'
import axios from '../lib/axios'

export default function Grades() {
  const [grades, setGrades] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedSubject, setSelectedSubject] = useState('Mathématiques')

  // Matrix of student grades for the subject: { [student_id]: score }
  const [gradeInputs, setGradeInputs] = useState({})

  const fetchData = async () => {
    try {
      const [grRes, stRes] = await Promise.all([
        axios.get('/api/grades'),
        axios.get('/api/students')
      ])
      setGrades(grRes.data)
      setStudents(stRes.data)
      
      // Initialize inputs from existing grades for the selected subject
      const init = {}
      stRes.data.forEach(s => {
        const existing = grRes.data.find(g => g.student_id === s.id && g.subject === selectedSubject)
        init[s.id] = existing ? existing.score : ''
      })
      setGradeInputs(init)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    // When subject changes, re-initialize inputs
    const init = {}
    students.forEach(s => {
      const existing = grades.find(g => g.student_id === s.id && g.subject === selectedSubject)
      init[s.id] = existing ? existing.score : ''
    })
    setGradeInputs(init)
  }, [selectedSubject, students, grades])

  const handleSaveAll = async () => {
    alert("Sauvegarde en cours...")
    try {
      // For each input that has a value, we need to create or update the grade
      const promises = []
      for (const [student_id, score] of Object.entries(gradeInputs)) {
        if (score === '' || score === null) continue;
        
        // Check if grade already exists to PUT, otherwise POST
        const existing = grades.find(g => g.student_id == student_id && g.subject === selectedSubject)
        if (existing) {
          if (existing.score != score) {
            promises.push(axios.put(`/api/grades/${existing.id}`, { score }))
          }
        } else {
          promises.push(axios.post('/api/grades', {
            student_id,
            subject: selectedSubject,
            score: score
          }))
        }
      }
      await Promise.all(promises)
      alert("Notes sauvegardées avec succès !")
      fetchData()
    } catch (e) {
      console.error(e)
      alert("Erreur lors de la sauvegarde.")
    }
  }

  // Calculate subject averages dynamically based on grades
  const subjects = ['Mathématiques', 'Français', 'Sciences', 'Histoire-Géo', 'Anglais']
  const subjectAverages = subjects.map(sub => {
    const subGrades = grades.filter(g => g.subject === sub)
    const avg = subGrades.length ? subGrades.reduce((a, b) => a + parseFloat(b.score), 0) / subGrades.length : 0
    return {
      subject: sub,
      avg: avg.toFixed(1),
      count: subGrades.length
    }
  })

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Chargement...</div>

  return (
    <div className="fade-up">
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div className="card-title">Moyennes par Matière Globale</div>
          <button className="btn btn-primary" onClick={() => alert('Génération PDF des bulletins...')}>📄 Générer Bulletins</button>
        </div>
        <div className="card-body">
          {subjectAverages.map((s) => (
            <div key={s.subject} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                <div>
                  <span style={{ fontWeight: 600 }}>{s.subject}</span>
                  <span style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 8 }}>{s.count} notes enregistrées</span>
                </div>
                <span style={{
                  fontWeight: 700,
                  color: s.avg >= 16 ? 'var(--accent3)' : s.avg >= 12 ? 'var(--accent)' : s.avg > 0 ? 'var(--danger)' : 'var(--muted)'
                }}>{s.avg > 0 ? s.avg : '--'} / 20</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{
                  width: `${(s.avg / 20) * 100}%`,
                  background: s.avg >= 16 ? 'var(--accent3)' : s.avg >= 12 ? 'var(--accent)' : 'var(--danger)'
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Saisie Rapide des Notes</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} style={{
              background: 'var(--surface2)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '6px 12px', fontSize: 13,
              color: 'var(--text)', outline: 'none', fontFamily: 'DM Sans, sans-serif',
              cursor: 'pointer',
            }}>
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button className="btn btn-primary" onClick={handleSaveAll}>💾 Sauvegarder</button>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
            {students.map(s => (
              <div key={s.id} className="surface-item" style={{ padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div className="avatar" style={{ background: 'rgba(79,142,247,0.15)', color: '#4f8ef7' }}>
                    {s.first_name[0]}{s.last_name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{s.first_name} {s.last_name}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>{s.school_class?.name || 'Sans classe'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>Note {selectedSubject}</span>
                  <input
                    type="number" min="0" max="20" step="0.25"
                    value={gradeInputs[s.id] !== undefined ? gradeInputs[s.id] : ''}
                    onChange={e => setGradeInputs({...gradeInputs, [s.id]: e.target.value})}
                    style={{
                      width: 70, background: 'var(--surface)', border: '1px solid var(--border)',
                      borderRadius: 6, padding: '4px 8px', fontSize: 14, fontWeight: 700,
                      color: 'var(--accent)', textAlign: 'center', outline: 'none',
                      fontFamily: 'Playfair Display, serif',
                    }}
                  />
                </div>
              </div>
            ))}
            {students.length === 0 && <div style={{color: 'var(--muted)'}}>Aucun élève à noter.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
