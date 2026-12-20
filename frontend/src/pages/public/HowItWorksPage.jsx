import HowItWorks   from '../landing/HowItWorks.jsx'
import Verification from '../landing/Verification.jsx'
import CTABanner    from '../landing/CTABanner.jsx'

export default function HowItWorksPage() {
  return (
    <>
      {/* Page hero */}
      <section className="pt-32 pb-16 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge-moss mb-5 inline-block">How It Works</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-moss-800 mb-4">
            From sign-up to collaboration in days
          </h1>
          <p className="text-xl text-moss-500 max-w-2xl mx-auto">
            CONEXA is designed to make academic–industry collaboration fast, structured,
            and completely transparent for both sides.
          </p>
        </div>
      </section>

      <HowItWorks />
      <Verification />
      <CTABanner />
    </>
  )
}
