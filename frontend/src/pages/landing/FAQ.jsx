import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What is CONEXA and who is it for?',
    a: 'CONEXA is a B2B SaaS platform that connects educational institutions (colleges, universities, research labs) with verified technical experts for projects, workshops, mentoring, and industry collaboration. It\'s designed for both institutions seeking expertise and professionals wanting to contribute to academia.',
  },
  {
    q: 'How does the expert verification process work?',
    a: 'Every expert goes through a 5-stage process: document submission, professional background check, live technical interview, reference verification, and final badge award. The process takes 5–7 business days and fewer than 30% of applicants receive the CONEXA Verified badge.',
  },
  {
    q: 'How are payments handled on the platform?',
    a: 'CONEXA uses a milestone-based escrow system. Institutions fund milestones upfront, and payments are released to experts only upon milestone approval. This protects both parties and ensures accountability throughout the engagement.',
  },
  {
    q: 'Can institutions post projects for free?',
    a: 'Yes — institutions can create a profile and post projects at no cost. CONEXA charges a platform fee only when a collaboration is successfully initiated. Pricing is transparent and available on our pricing page.',
  },
  {
    q: 'What types of engagements are supported?',
    a: 'CONEXA supports a wide range of engagement types: semester-long projects, one-off workshops, guest lectures, technical mentoring, curriculum design, hackathon facilitation, and ongoing industry advisory roles.',
  },
  {
    q: 'Is CONEXA available outside India?',
    a: 'Currently, CONEXA operates across 18+ states in India. International expansion is on our roadmap for 2025. Institutions and experts outside India can join the waitlist for early access.',
  },
  {
    q: 'How quickly can an institution get started?',
    a: 'Institutions can complete onboarding in under 48 hours. Once your profile is verified, you can immediately browse experts, post projects, and initiate collaborations.',
  },
  {
    q: 'What support does CONEXA provide during a collaboration?',
    a: 'CONEXA provides integrated messaging, milestone tracking, contract management, and dispute resolution. Tier-1 institutions also receive a dedicated account manager for hands-on support.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`border rounded-xl transition-colors duration-200 ${open ? 'border-sage-300 bg-sage-50' : 'border-sand-200 bg-white'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left gap-4"
      >
        <span className="text-sm font-semibold text-moss-800">{q}</span>
        <ChevronDown
          size={16}
          className={`text-moss-400 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-6 pb-5">
          <p className="text-sm text-moss-500 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="badge-sage mb-4 inline-block">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-moss-800 mb-4">
            Frequently asked questions
          </h2>
          <p className="text-moss-500 text-lg">
            Everything you need to know about CONEXA. Can't find your answer?{' '}
            <a href="/contact" className="text-sage-600 hover:underline font-medium">Contact us.</a>
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((item) => (
            <FAQItem key={item.q} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
