import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleEscape)
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <>
      <style>{`
        .modal-overlay {
          position: fixed; inset: 0;
          background: rgba(10, 12, 16, 0.6);
          backdrop-filter: blur(4px);
          display: flex; align-items: center; justify-content: center;
          z-index: 99999;
          animation: modalFadeIn 0.2s ease forwards;
        }
        .modal-content {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          width: 100%; max-width: 500px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.2);
          animation: modalSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          display: flex; flex-direction: column;
          max-height: 90vh;
        }
        .modal-header {
          padding: 20px 24px;
          border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between;
        }
        .modal-title {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700; color: var(--text);
          margin: 0;
        }
        .modal-close {
          background: transparent; border: none; font-size: 20px;
          color: var(--muted); cursor: pointer; transition: color 0.15s;
          display: flex; align-items: center; justify-content: center;
          width: 32px; height: 32px; border-radius: 8px;
        }
        .modal-close:hover {
          color: var(--text); background: var(--surface2);
        }
        .modal-body {
          padding: 24px;
          overflow-y: auto;
          flex: 1;
          min-height: 0;
        }
        
        @keyframes modalFadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
      <div className="modal-overlay" onMouseDown={onClose}>
        <div className="modal-content" onMouseDown={e => e.stopPropagation()}>
          <div className="modal-header">
            <h3 className="modal-title">{title}</h3>
            <button className="modal-close" onClick={onClose}>&times;</button>
          </div>
          <div className="modal-body">
            {children}
          </div>
        </div>
      </div>
    </>,
    document.body
  )
}
