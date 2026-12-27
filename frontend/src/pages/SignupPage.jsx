import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Lock, Mail, User, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import AuthLayout from '../components/auth/AuthLayout'
import { useAuth } from '../context/AuthContext'

const inputCls =
  'w-full rounded-xl border border-navy/10 bg-card px-4 py-3 pl-11 text-sm text-navy placeholder:text-navy/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20 transition'

function passwordScore(pw) {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
  if (/\d/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score
}

const STRENGTH = [
  { label: 'Too weak', color: 'bg-navy/15' },
  { label: 'Weak', color: 'bg-navy/30' },
  { label: 'Fair', color: 'bg-navy/50' },
  { label: 'Good', color: 'bg-navy/75' },
  { label: 'Strong', color: 'bg-navy' },
]

export default function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', terms: false })
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const score = useMemo(() => passwordScore(form.password), [form.password])

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address.'
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.'
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match.'
    if (!form.terms) errs.terms = 'Please accept the terms to continue.'
    setErrors(errs)
    if (Object.keys(errs).length) return

    setLoading(true)
    setTimeout(() => {
      const res = signup({ name: form.name, email: form.email, password: form.password })
      setLoading(false)
      if (!res.ok) {
        toast.error(res.error)
        return
      }
      toast.success(`Welcome aboard, ${res.user.name.split(' ')[0]}!`)
      navigate('/dashboard', { replace: true })
    }, 600)
  }

  const stagger = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <AuthLayout
      title="Your Next Adventure Starts Here."
      subtitle="Create your account and let your AI travel team plan something unforgettable."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-teal-dark hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4" noValidate>
        <motion.div {...stagger(0.35)}>
          <label className="relative block">
            <User size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
            <input className={inputCls} placeholder="Full name" value={form.name} onChange={set('name')} autoComplete="name" />
          </label>
          {errors.name && <p className="mt-1.5 text-xs text-navy/60">{errors.name}</p>}
        </motion.div>

        <motion.div {...stagger(0.45)}>
          <label className="relative block">
            <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
            <input type="email" className={inputCls} placeholder="Email address" value={form.email} onChange={set('email')} autoComplete="email" />
          </label>
          {errors.email && <p className="mt-1.5 text-xs text-navy/60">{errors.email}</p>}
        </motion.div>

        <motion.div {...stagger(0.55)}>
          <label className="relative block">
            <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
            <input
              type={showPw ? 'text' : 'password'}
              className={`${inputCls} pr-11`}
              placeholder="Password"
              value={form.password}
              onChange={set('password')}
              autoComplete="new-password"
            />
            <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy/35 hover:text-navy" aria-label="Toggle password visibility">
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </label>
          {form.password && (
            <div className="mt-2">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${i < score ? STRENGTH[score].color : 'bg-navy/10'}`}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-navy/50">
                Strength: <span className="font-medium">{STRENGTH[score].label}</span>
              </p>
            </div>
          )}
          {errors.password && <p className="mt-1.5 text-xs text-navy/60">{errors.password}</p>}
        </motion.div>

        <motion.div {...stagger(0.65)}>
          <label className="relative block">
            <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
            <input
              type={showPw ? 'text' : 'password'}
              className={inputCls}
              placeholder="Confirm password"
              value={form.confirm}
              onChange={set('confirm')}
              autoComplete="new-password"
            />
          </label>
          {form.confirm && form.password === form.confirm && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-navy">
              <Check size={12} /> Passwords match
            </p>
          )}
          {errors.confirm && <p className="mt-1.5 text-xs text-navy/60">{errors.confirm}</p>}
        </motion.div>

        <motion.div {...stagger(0.75)}>
        <label className="flex items-start gap-2.5 text-sm text-navy/60">
          <input type="checkbox" checked={form.terms} onChange={set('terms')} className="mt-0.5 h-4 w-4 rounded border-navy/20 accent-navy" />
          <span>
            I agree to the <span className="font-medium text-navy">Terms of Service</span> and{' '}
            <span className="font-medium text-navy">Privacy Policy</span>.
          </span>
        </label>
        {errors.terms && <p className="-mt-2 text-xs text-navy/60">{errors.terms}</p>}
        </motion.div>

        <motion.button
          type="submit"
          disabled={loading}
          {...stagger(0.85)}
          className="w-full rounded-xl bg-gradient-to-r from-brand to-orchid py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-all hover:brightness-110 hover:shadow-brand/50 disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Create Account'}
        </motion.button>

        <p className="text-center text-xs text-navy/40">
          Demo note: accounts are stored locally in this browser until backend auth is added.
        </p>
      </form>
    </AuthLayout>
  )
}
