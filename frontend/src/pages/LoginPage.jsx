import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import AuthLayout from '../components/auth/AuthLayout'
import { useAuth } from '../context/AuthContext'

const inputCls =
  'w-full rounded-xl border border-navy/10 bg-card px-4 py-3 pl-11 text-sm text-navy placeholder:text-navy/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20 transition'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address.'
    if (!form.password) errs.password = 'Password is required.'
    setErrors(errs)
    if (Object.keys(errs).length) return

    setLoading(true)
    // Simulated latency so the UX feels real
    setTimeout(() => {
      const res = login(form)
      setLoading(false)
      if (!res.ok) {
        toast.error(res.error)
        return
      }
      toast.success(`Welcome back, ${res.user.name.split(' ')[0]}!`)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    }, 600)
  }

  return (
    <AuthLayout
      title="Welcome Back, Traveller."
      subtitle="Your next adventure is just one step away."
      footer={
        <>
          New to TripMate?{' '}
          <Link to="/signup" className="font-semibold text-teal-dark hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4" noValidate>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <label className="relative block">
            <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
            <input
              type="email"
              className={inputCls}
              placeholder="Email address"
              value={form.email}
              onChange={set('email')}
              autoComplete="email"
            />
          </label>
          {errors.email && <p className="mt-1.5 text-xs text-navy/60">{errors.email}</p>}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <label className="relative block">
            <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
            <input
              type={showPw ? 'text' : 'password'}
              className={`${inputCls} pr-11`}
              placeholder="Password"
              value={form.password}
              onChange={set('password')}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy/35 hover:text-navy"
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </label>
          {errors.password && <p className="mt-1.5 text-xs text-navy/60">{errors.password}</p>}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between text-sm"
        >
          <label className="flex items-center gap-2 text-navy/60">
            <input type="checkbox" className="h-4 w-4 rounded border-navy/20 accent-navy" />
            Remember me
          </label>
          <button type="button" className="text-teal-dark hover:underline" onClick={() => toast('Password reset requires backend auth — coming soon.', { icon: 'ℹ️' })}>
            Forgot password?
          </button>
        </motion.div>

        <motion.button
          type="submit"
          disabled={loading}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-xl bg-gradient-to-r from-brand to-orchid py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-all hover:brightness-110 hover:shadow-brand/50 disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </motion.button>
      </form>
    </AuthLayout>
  )
}
