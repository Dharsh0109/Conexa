import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Users } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-olive-700 overflow-hidden relative">

          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-sage-500/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-terracotta-400/10 blur-3xl" />
          </div>

          <div className="relative px-8 py-16 lg:px-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-cream-100 mb-4">
              Ready to bridge the gap?
            </h2>
            <p className="text-cream-300 text-lg max-w-xl mx-auto mb-10">
              Join 200+ institutions and 1,400+ experts already building the future of
              academic–industry collaboration on CONEXA.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="btn-cta px-7 py-3 text-base rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <Building2 size={18} />
                Get started as an Institution
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-base font-medium
                           border border-cream-300/30 text-cream-200 hover:bg-white/10 transition-colors"
              >
                <Users size={18} />
                Join as an Expert
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
