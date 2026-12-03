import { UserPlus, Search, Handshake, Star, ArrowRight } from 'lucide-react'

const institutionSteps = [
  { n: '01', icon: UserPlus,  title: 'Create your institution profile',  body: 'Register your college, add departments, and describe your technical needs and goals.' },
  { n: '02', icon: Search,    title: 'Browse & filter verified experts',  body: 'Search by domain, availability, budget, and past academic experience.' },
  { n: '03', icon: Handshake, title: 'Initiate a collaboration request',  body: 'Send a structured proposal — project scope, timeline, and deliverables included.' },
  { n: '04', icon: Star,      title: 'Deliver, review & repeat',          body: 'Track progress, release milestones, and rate the engagement for future reference.' },
]

const expertSteps = [
  { n: '01', icon: UserPlus,  title: 'Build your expert profile',         body: 'Showcase your skills, certifications, industry experience, and availability.' },
  { n: '02', icon: Search,    title: 'Discover open opportunities',       body: 'Browse projects, workshops, and mentoring requests from verified institutions.' },
  { n: '03', icon: Handshake, title: 'Accept & collaborate',              body: 'Agree on terms, sign digitally, and begin your engagement with full platform support.' },
  { n: '04', icon: Star,      title: 'Get paid & build your reputation',  body: 'Receive structured payments, earn reviews, and grow your academic impact score.' },
]

function StepCard({ n, icon: Icon, title, body, last }) {
  return (
    <div className="flex gap-4 relative">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-sage-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 z-10">
          {n}
        </div>
        {!last && <div className="w-px flex-1 bg-sage-200 mt-2" />}
      </div>
      <div className="pb-8">
        <div className="flex items-center gap-2 mb-1">
          <Icon size={15} className="text-sage-500" />
          <h4 className="text-sm font-semibold text-moss-800">{title}</h4>
        </div>
        <p className="text-sm text-moss-500 leading-relaxed">{body}</p>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="badge-moss mb-4 inline-block">How It Works</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-moss-800 mb-4">
            Simple steps to powerful collaborations
          </h2>
          <p className="text-moss-500 text-lg">
            Whether you're an institution seeking expertise or a professional ready to contribute,
            CONEXA makes the process structured and seamless.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Institutions */}
          <div className="card p-8 shadow-panel">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-lg bg-terracotta-100 flex items-center justify-center">
                <span className="text-terracotta-500 text-lg">🏛️</span>
              </div>
              <div>
                <p className="text-xs text-moss-400 font-medium uppercase tracking-wide">For Institutions</p>
                <h3 className="text-base font-bold text-moss-800">Find the right expert</h3>
              </div>
            </div>
            {institutionSteps.map((step, i) => (
              <StepCard key={step.n} {...step} last={i === institutionSteps.length - 1} />
            ))}
          </div>

          {/* Experts */}
          <div className="card p-8 shadow-panel">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-lg bg-sage-100 flex items-center justify-center">
                <span className="text-sage-600 text-lg">🧑‍💻</span>
              </div>
              <div>
                <p className="text-xs text-moss-400 font-medium uppercase tracking-wide">For Experts</p>
                <h3 className="text-base font-bold text-moss-800">Share your expertise</h3>
              </div>
            </div>
            {expertSteps.map((step, i) => (
              <StepCard key={step.n} {...step} last={i === expertSteps.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
