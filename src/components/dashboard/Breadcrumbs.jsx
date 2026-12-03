import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-moss-400">
      <Link to="/dashboard" className="flex items-center gap-1 hover:text-moss-600 transition-colors">
        <Home size={12} />
        <span>Home</span>
      </Link>
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <span key={i} className="flex items-center gap-1">
            <ChevronRight size={12} className="text-moss-300" />
            {isLast || !item.to ? (
              <span className={isLast ? 'text-moss-600 font-medium' : ''}>{item.label}</span>
            ) : (
              <Link to={item.to} className="hover:text-moss-600 transition-colors">{item.label}</Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
