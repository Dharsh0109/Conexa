import Hero         from './landing/Hero.jsx'
import Features     from './landing/Features.jsx'
import Benefits     from './landing/Benefits.jsx'
import Verification from './landing/Verification.jsx'
import Stats        from './landing/Stats.jsx'
import Testimonials from './landing/Testimonials.jsx'
import FAQ          from './landing/FAQ.jsx'
import CTABanner    from './landing/CTABanner.jsx'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Features />
      <Benefits />
      <Verification />
      <Stats />
      <Testimonials />
      <FAQ />
      <CTABanner />
    </>
  )
}
