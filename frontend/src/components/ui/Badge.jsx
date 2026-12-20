const variants = {
  sage:       'badge-sage',
  terracotta: 'badge-terracotta',
  moss:       'badge-moss',
}

export default function Badge({ children, variant = 'sage', className = '' }) {
  return (
    <span className={`${variants[variant] || 'badge'} ${className}`}>
      {children}
    </span>
  )
}
