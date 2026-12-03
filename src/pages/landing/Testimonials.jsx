import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Dr. Ananya Krishnan',
    role: 'Dean of Engineering',
    org: 'Amrita University, Coimbatore',
    avatar: 'AK',
    rating: 5,
    type: 'institution',
    quote:
      'CONEXA transformed how we run our final-year projects. We connected with three industry experts within a week — all verified, all professional. The quality of student outcomes improved dramatically.',
  },
  {
    name: 'Rohan Mehta',
    role: 'Senior ML Engineer',
    org: 'Ex-Google, Independent Expert',
    avatar: 'RM',
    rating: 5,
    type: 'expert',
    quote:
      'I\'ve mentored students before, but CONEXA made it structured and rewarding. The milestone payments are reliable, the institutions are serious, and the platform handles all the admin. I just focus on teaching.',
  },
  {
    name: 'Prof. Suresh Babu',
    role: 'Head of Computer Science',
    org: 'NIT Trichy',
    avatar: 'SB',
    rating: 5,
    type: 'institution',
    quote:
      'We ran a 3-day cloud architecture workshop for 200 students through CONEXA. The expert was exceptional, the logistics were seamless, and the feedback from students was the best we\'ve ever received.',
  },
  {
    name: 'Priya Nair',
    role: 'Full-Stack Developer & Educator',
    org: 'Freelance Expert, Bangalore',
    avatar: 'PN',
    rating: 5,
    type: 'expert',
    quote:
      'The verification process was thorough but fair. Once I got my badge, opportunities started coming in consistently. I now work with four institutions simultaneously — all through CONEXA.',
  },
  {
    name: 'Dr. Vikram Iyer',
    role: 'Director of Innovation',
    org: 'VIT Vellore',
    avatar: 'VI',
    rating: 5,
    type: 'institution',
    quote:
      'CONEXA\'s contract and payment infrastructure is what sets it apart. We\'ve had zero disputes in 18 months. The escrow system gives our finance team complete confidence.',
  },
  {
    name: 'Kavitha Rajan',
    role: 'DevOps Architect',
    org: 'Independent Consultant, Chennai',
    avatar: 'KR',
    rating: 5,
    type: 'expert',
    quote:
      'I was skeptical at first, but the quality of institutions on CONEXA is genuinely impressive. These are serious academic programs looking for real expertise — not just someone to fill a slot.',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} className="text-terracotta-400 fill-terracotta-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="badge-terracotta mb-4 inline-block">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-moss-800 mb-4">
            Trusted by institutions and experts alike
          </h2>
          <p className="text-moss-500 text-lg">
            Real stories from the people building the future of academic–industry collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map(({ name, role, org, avatar, rating, type, quote }) => (
            <div
              key={name}
              className="card p-6 flex flex-col gap-4 hover:shadow-panel hover:-translate-y-0.5 transition-all duration-200"
            >
              {/* Quote icon */}
              <Quote size={20} className="text-sage-300" />

              {/* Quote text */}
              <p className="text-sm text-moss-600 leading-relaxed flex-1">"{quote}"</p>

              {/* Rating */}
              <Stars count={rating} />

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-sand-100">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0
                  ${type === 'institution' ? 'bg-sage-500' : 'bg-terracotta-400'}`}>
                  {avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-moss-800">{name}</p>
                  <p className="text-xs text-moss-400">{role} · {org}</p>
                </div>
                <span className={`ml-auto badge text-2xs ${type === 'institution' ? 'badge-sage' : 'badge-terracotta'}`}>
                  {type === 'institution' ? 'Institution' : 'Expert'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
