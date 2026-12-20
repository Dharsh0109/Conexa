import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, Link } from 'react-router-dom'
import { GraduationCap, Wrench } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'

const schema = z.object({
  name:     z.string().min(2, 'Name is required'),
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Minimum 6 characters'),
  confirm:  z.string(),
}).refine((d) => d.password === d.confirm, {
  message: 'Passwords do not match',
  path: ['confirm'],
})

const roles = [
  { id: 'institution', label: 'Institution', icon: GraduationCap, desc: 'Universities, colleges & schools', dest: '/college' },
  { id: 'expert',      label: 'Expert',       icon: Wrench,        desc: 'Technical professionals & mentors', dest: '/expert/profile' },
]

export default function RegisterPage() {
  const [role, setRole] = useState('institution')
  const { login } = useAuth()
  const navigate   = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    // TODO: replace with real API call → api.post('/auth/register', { ...data, role })
    await new Promise((r) => setTimeout(r, 600))

    const selected = roles.find((r) => r.id === role)

    // Log the new user in immediately with their actual name + email
    login(
      { name: data.name, email: data.email, role: selected.id },
      'mock-jwt-token'
    )

    navigate(selected.dest, { replace: true })
  }

  return (
    <>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-moss-700">Create your account</h2>
        <p className="text-sm text-moss-400 mt-1">Join the CONEXA network</p>
      </div>

      {/* Role selector */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {roles.map(({ id, label, icon: Icon, desc }) => (
          <button
            key={id}
            type="button"
            onClick={() => setRole(id)}
            className={`flex flex-col items-start gap-1 p-3 rounded-lg border text-left transition-colors
              ${role === id
                ? 'border-sage-500 bg-sage-50 text-sage-700'
                : 'border-sand-200 bg-white text-moss-500 hover:bg-sand-50'
              }`}
          >
            <Icon size={16} />
            <span className="text-sm font-medium">{label}</span>
            <span className="text-xs opacity-70">{desc}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Full name"        placeholder="Jane Smith"       error={errors.name?.message}     {...register('name')} />
        <Input label="Email address"    type="email" placeholder="you@example.com" error={errors.email?.message}    {...register('email')} />
        <Input label="Password"         type="password" placeholder="••••••••"     error={errors.password?.message} {...register('password')} />
        <Input label="Confirm password" type="password" placeholder="••••••••"     error={errors.confirm?.message}  {...register('confirm')} />

        <Button type="submit" className="w-full justify-center" loading={isSubmitting}>
          Create account
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-moss-400">
        Already have an account?{' '}
        <Link to="/login" className="text-sage-600 font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </>
  )
}
