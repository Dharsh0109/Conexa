import { AlertTriangle, Loader2 } from 'lucide-react'
import Modal from './Modal.jsx'

export default function ConfirmationDialog({
  open, onClose, onConfirm, title = 'Are you sure?',
  description, confirmLabel = 'Confirm', danger = false, loading = false,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <div className="flex flex-col gap-5">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
            ${danger ? 'bg-red-100' : 'bg-terracotta-100'}`}>
            <AlertTriangle size={18} className={danger ? 'text-red-500' : 'text-terracotta-500'} />
          </div>
          <p className="text-sm text-moss-600 leading-relaxed pt-1">{description}</p>
        </div>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="btn-outline" disabled={loading}>Cancel</button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
              text-white transition-colors disabled:opacity-50
              ${danger ? 'bg-red-500 hover:bg-red-600' : 'bg-terracotta-400 hover:bg-terracotta-500'}`}
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  )
}
