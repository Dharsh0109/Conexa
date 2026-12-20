export default function Card({ children, className = '', alt = false, ...props }) {
  return (
    <div className={`${alt ? 'card-alt' : 'card'} ${className}`} {...props}>
      {children}
    </div>
  )
}
