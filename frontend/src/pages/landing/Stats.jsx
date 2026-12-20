import { useEffect, useRef, useState } from 'react'
import { TrendingUp, Users, Building2, BookOpen, Star, Globe } from 'lucide-react'

const stats = [
  { icon: Building2, value: 200,  suffix: '+',  label: 'Institutions',        sub: 'Across 18 states' },
  { icon: Users,     value: 1400, suffix: '+',  label: 'Verified Experts',    sub: 'In 60+ domains' },
  { icon: TrendingUp,value: 3800, suffix: '+',  label: 'Projects Completed',  sub: 'Since 2023' },
  { icon: BookOpen,  value: 520,  suffix: '+',  label: 'Workshops Delivered', sub: 'Live & async' },
  { icon: Star,      value: 4.9,  suffix: '★',  label: 'Average Rating',      sub: 'From 12,000+ reviews' },
  { icon: Globe,     value: 98,   suffix: '%',  label: 'Satisfaction Rate',   sub: 'Institution-reported' },
]

function CountUp({ target, suffix, duration = 1800 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const isDecimal = target % 1 !== 0
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="py-24 bg-olive-700 relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle, #faf7f0 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-sage-500/20 text-sage-300 text-xs font-semibold mb-4">
            Platform at a Glance
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-cream-100 mb-4">
            Numbers that speak for themselves
          </h2>
          <p className="text-cream-400 text-lg">
            CONEXA is growing fast — and so is the impact we're creating across Indian academia.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {stats.map(({ icon: Icon, value, suffix, label, sub }) => (
            <div
              key={label}
              className="bg-olive-800/60 border border-olive-600 rounded-2xl p-7 text-center hover:bg-olive-800 transition-colors duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-sage-500/20 flex items-center justify-center mx-auto mb-4">
                <Icon size={20} className="text-sage-400" />
              </div>
              <p className="text-3xl font-bold text-cream-100 mb-1">
                <CountUp target={value} suffix={suffix} />
              </p>
              <p className="text-sm font-medium text-cream-200 mb-1">{label}</p>
              <p className="text-xs text-cream-500">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
