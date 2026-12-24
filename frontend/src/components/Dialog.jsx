import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Dialog({ title, children, error, onClose, busy }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} aria-labelledby="dialog-title"
      onCancel={e => { e.preventDefault(); onClose() }}
      onClick={e => { if (e.target === ref.current) onClose() }}>
      <div className="dialog-content">
        <div className="between">
          <h2 id="dialog-title">{title}</h2>
          <button className="icon-button" aria-label="Close" onClick={onClose} disabled={busy}><X /></button>
        </div>
        {children}
        {error && <p role="alert">{error}</p>}
      </div>
    </dialog>
  )
}
