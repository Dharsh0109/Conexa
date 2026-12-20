import { Target, Eye, Heart } from 'lucide-react'

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    body: 'To democratize access to technical expertise for educational institutions, enabling every college to deliver industry-grade learning experiences regardless of geography or budget.',
    color: 'bg-sage-50 border-sage-200 text-sage-600',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    body: 'A world where the boundary between academia and industry dissolves — where students learn from practitioners, and institutions evolve alongside technology.',
    color: 'bg-terracotta-50 border-terracotta-200 text-terracotta-500',
  },
  {
    icon: Heart,
    title: 'Our Values',
    body: 'Trust, transparency, and impact. Every connection on CONEXA is built on verified credentials, clear expectations, and measurable outcomes for both sides.',
    color: 'bg-moss-50 border-moss-200 text-moss-600',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="badge-sage mb-4 inline-block">About CONEXA</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-moss-800 mb-4">
            Built for the gap between academia and industry
          </h2>
          <p className="text-moss-500 text-lg leading-relaxed">
            CONEXA was founded to solve a persistent problem — institutions struggling to find
            qualified technical experts, and professionals unable to contribute meaningfully to
            academic growth.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {pillars.map(({ icon: Icon, title, body, color }) => (
            <div key={title} className={`card border ${color.split(' ')[1]} p-7 hover:shadow-panel transition-shadow duration-300`}>
              <div className={`w-11 h-11 rounded-xl border ${color} flex items-center justify-center mb-5`}>
                <Icon size={20} />
              </div>
              <h3 className="text-lg font-semibold text-moss-800 mb-3">{title}</h3>
              <p className="text-moss-500 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        {/* Story strip */}
        <div className="rounded-2xl bg-olive-700 p-10 lg:p-14 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-cream-100 mb-4">
              Why CONEXA exists
            </h3>
            <p className="text-cream-300 leading-relaxed mb-4">
              In 2023, our founders noticed that hundreds of engineering colleges were running
              outdated curricula while thousands of senior engineers had no structured way to
              give back to academia.
            </p>
            <p className="text-cream-300 leading-relaxed">
              CONEXA was built to be the trusted bridge — a verified, structured, and scalable
              platform that makes every collaboration professional, measurable, and impactful.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '2023', label: 'Founded' },
              { value: '18+', label: 'States covered' },
              { value: '98%', label: 'Satisfaction rate' },
              { value: '4.9★', label: 'Average rating' },
            ].map(({ value, label }) => (
              <div key={label} className="bg-olive-800/60 rounded-xl p-5 border border-olive-600">
                <p className="text-2xl font-bold text-cream-100 mb-1">{value}</p>
                <p className="text-xs text-cream-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
