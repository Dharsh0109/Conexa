import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'
import Input from '../../components/ui/Input.jsx'
import Button from '../../components/ui/Button.jsx'

const schema = z.object({
  name:    z.string().min(2, 'Name is required'),
  email:   z.string().email('Enter a valid email'),
  org:     z.string().min(2, 'Organisation is required'),
  type:    z.string().min(1, 'Please select a type'),
  message: z.string().min(20, 'Please write at least 20 characters'),
})

const contactInfo = [
  { icon: Mail,    label: 'Email us',      value: 'hello@conexa.in',        sub: 'We reply within 24 hours' },
  { icon: Phone,   label: 'Call us',       value: '+91 98765 43210',         sub: 'Mon–Fri, 9am–6pm IST' },
  { icon: MapPin,  label: 'Visit us',      value: 'Bangalore, Karnataka',    sub: 'India' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800))
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge-sage mb-5 inline-block">Contact</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-moss-800 mb-4">Get in touch</h1>
          <p className="text-xl text-moss-500 max-w-xl mx-auto">
            Whether you're an institution, an expert, or just curious — we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Contact info */}
            <div className="space-y-5">
              {contactInfo.map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="card p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sage-50 text-sage-500 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-moss-400 font-medium mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-moss-800">{value}</p>
                    <p className="text-xs text-moss-400">{sub}</p>
                  </div>
                </div>
              ))}

              <div className="card-alt p-5 rounded-xl border border-sand-200">
                <p className="text-sm font-semibold text-moss-800 mb-2">Looking for partnerships?</p>
                <p className="text-xs text-moss-500 leading-relaxed">
                  For institutional partnerships, bulk onboarding, or enterprise pricing,
                  email us at{' '}
                  <a href="mailto:partnerships@conexa.in" className="text-sage-600 hover:underline">
                    partnerships@conexa.in
                  </a>
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 card p-8 shadow-panel">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-sage-100 flex items-center justify-center">
                    <CheckCircle2 size={28} className="text-sage-500" />
                  </div>
                  <h3 className="text-xl font-bold text-moss-800">Message sent!</h3>
                  <p className="text-moss-500 text-sm max-w-sm">
                    Thanks for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline mt-2">
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-moss-800 mb-6">Send us a message</h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input label="Full name" placeholder="Jane Smith" error={errors.name?.message} {...register('name')} />
                      <Input label="Email address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
                    </div>
                    <Input label="Organisation" placeholder="Your college or company" error={errors.org?.message} {...register('org')} />

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-moss-700">I am a…</label>
                      <select
                        className="input-base"
                        {...register('type')}
                      >
                        <option value="">Select one</option>
                        <option value="institution">Institution / College</option>
                        <option value="expert">Technical Expert</option>
                        <option value="partner">Partner / Investor</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.type && <p className="text-xs text-terracotta-500">{errors.type.message}</p>}
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-moss-700">Message</label>
                      <textarea
                        rows={5}
                        placeholder="Tell us how we can help…"
                        className={`input-base resize-none ${errors.message ? 'border-terracotta-400' : ''}`}
                        {...register('message')}
                      />
                      {errors.message && <p className="text-xs text-terracotta-500">{errors.message.message}</p>}
                    </div>

                    <Button type="submit" className="w-full justify-center" loading={isSubmitting}>
                      Send message
                    </Button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
