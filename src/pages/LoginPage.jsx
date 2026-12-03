import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, Link } from 'react-router-dom'
import { Building2, UserCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'

const schema = z.object({
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

const ROLES = [
  {
    id:     'institution',
    label:  'Institution',
    icon:   Building2,
    desc:   'Colleges & universities',
    dest:   '/college',
    accent: 'border-sage-500 bg-sage-50 text-sage-700',
    mockUser: { name: 'Amrita University', email: '', role: 'institution' },
  },
  {
    id:     'expert',
    label:  'Expert',
    icon:   UserCircle,
    desc:   'Technical professionals',
    dest:   '/expert/profile',
    accent: 'border-terracotta-400 bg-terracotta-50 text-terracotta-600',
    mockUser: { name: 'Rohan Mehta', email: '', role: 'expert' },
  },
]

export default function LoginPage() {
  const [role, setRole] = useState('institution')
  const { login } = useAuth()
  const navigate   = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 600))

    const selected = ROLES.find((r) => r.id === role)
    const user = { ...selected.mockUser, email: data.email }

    login(user, 'mock-jwt-token')
    navigate(selected.dest, { replace: true })
  }

  const activeRole = ROLES.find((r) => r.id === role)

  return (
    <>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-moss-700">Welcome back</h2>
        <p className="text-sm text-moss-400 mt-1">Sign in to your CONEXA account</p>
      </div>

      {/* Role selector */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {ROLES.map(({ id, label, icon: Icon, desc, accent }) => (
          <button
            key={id}
            type="button"
            onClick={() => setRole(id)}
            className={`flex flex-col items-start gap-1.5 p-4 rounded-xl border-2 text-left
                        transition-all duration-150
                        ${role === id ? accent : 'border-sand-200 bg-white text-moss-500 hover:bg-sand-50'}`}
          >
            <Icon size={18} />
            <span className="text-sm font-semibold leading-none">{label}</span>
            <span className="text-xs opacity-70">{desc}</span>
          </button>
        ))}
      </div>

      {/* Divider label */}
      <p className="text-xs text-moss-400 mb-4">
        Signing in as{' '}
        <span className="font-semibold text-moss-700">{activeRole.label}</span>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          placeholder={role === 'institution' ? 'admin@college.edu' : 'you@example.com'}
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-moss-500 cursor-pointer">
            <input type="checkbox" className="rounded border-sand-300 text-sage-500" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sage-600 hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full justify-center" loading={isSubmitting}>
          Sign in as {activeRole.label}
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-moss-400">
        Don't have an account?{' '}
        <Link to="/register" className="text-sage-600 font-medium hover:underline">
          Create one
        </Link>
      </p>
    </>
  )
}
