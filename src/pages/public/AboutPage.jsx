import About    from '../landing/About.jsx'
import Stats    from '../landing/Stats.jsx'
import CTABanner from '../landing/CTABanner.jsx'

const team = [
  { name: 'Arjun Sharma',   role: 'Co-Founder & CEO',      bg: 'bg-sage-500',       initials: 'AS', bio: 'Former VP Engineering at EdTech unicorn. IIT Bombay alumnus.' },
  { name: 'Deepa Menon',    role: 'Co-Founder & CPO',      bg: 'bg-terracotta-400', initials: 'DM', bio: 'Ex-product lead at Coursera India. BITS Pilani, MBA IIM-A.' },
  { name: 'Karthik Nair',   role: 'CTO',                   bg: 'bg-moss-600',       initials: 'KN', bio: '15 years in distributed systems. Ex-Amazon, Ex-Flipkart.' },
  { name: 'Sneha Iyer',     role: 'Head of Partnerships',  bg: 'bg-olive-600',      initials: 'SI', bio: 'Built academic partnerships at 50+ institutions across South India.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge-sage mb-5 inline-block">About CONEXA</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-moss-800 mb-4">
            We're building the infrastructure for academic–industry collaboration
          </h1>
          <p className="text-xl text-moss-500 max-w-2xl mx-auto">
            Founded in 2023, CONEXA is on a mission to make every educational institution
            in India capable of delivering industry-grade learning experiences.
          </p>
        </div>
      </section>

      <About />
      <Stats />

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="badge-terracotta mb-4 inline-block">Our Team</span>
            <h2 className="text-3xl font-bold text-moss-800 mb-3">The people behind CONEXA</h2>
            <p className="text-moss-500">A team of educators, engineers, and operators who've lived the problem firsthand.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, bg, initials, bio }) => (
              <div key={name} className="card p-6 text-center hover:shadow-panel transition-shadow">
                <div className={`w-16 h-16 rounded-2xl ${bg} flex items-center justify-center text-white text-xl font-bold mx-auto mb-4`}>
                  {initials}
                </div>
                <h3 className="text-sm font-bold text-moss-800">{name}</h3>
                <p className="text-xs text-sage-600 font-medium mt-0.5 mb-3">{role}</p>
                <p className="text-xs text-moss-500 leading-relaxed">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
