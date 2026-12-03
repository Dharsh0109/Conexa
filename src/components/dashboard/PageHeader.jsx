import Breadcrumbs from './Breadcrumbs.jsx'

export default function PageHeader({ title, description, breadcrumbs = [], actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
      <div className="space-y-1">
        {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
        <h2 className="text-xl font-bold text-moss-700">{title}</h2>
        {description && <p className="text-sm text-moss-400">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
    </div>
  )
}
