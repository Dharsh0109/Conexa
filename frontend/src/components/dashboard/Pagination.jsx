import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const pages = []
  const delta = 1
  const left = page - delta
  const right = page + delta

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= left && i <= right)) pages.push(i)
    else if (i === left - 1 || i === right + 1) pages.push('…')
  }

  // dedupe consecutive ellipses
  const deduped = pages.filter((p, i) => !(p === '…' && pages[i - 1] === '…'))

  return (
    <div className="flex items-center justify-between px-1 py-3">
      <p className="text-xs text-moss-400">Page {page} of {totalPages}</p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          className="p-1.5 rounded-lg border border-sand-200 text-moss-500 hover:bg-sand-100
                     disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft size={14} />
        </button>

        {deduped.map((p, i) =>
          p === '…' ? (
            <span key={`ellipsis-${i}`} className="px-2 text-moss-300 text-sm">…</span>
          ) : (
            <button
              key={p}
              onClick={() => onChange(p)}
              className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors
                ${page === p
                  ? 'bg-sage-500 text-white'
                  : 'border border-sand-200 text-moss-500 hover:bg-sand-100'
                }`}
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
          className="p-1.5 rounded-lg border border-sand-200 text-moss-500 hover:bg-sand-100
                     disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}
