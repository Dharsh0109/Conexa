import { Loader2 } from 'lucide-react'

export default function LoadingState({ message = 'Loading…', fullPage = false }) {
  if (fullPage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-cream-100/80 backdrop-blur-sm z-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-sage-500" />
          <p className="text-sm text-moss-500">{message}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-14 gap-3">
      <Loader2 size={24} className="animate-spin text-sage-500" />
      <p className="text-sm text-moss-400">{message}</p>
    </div>
  )
}
