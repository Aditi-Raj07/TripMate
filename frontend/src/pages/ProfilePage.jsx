import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Save, LogOut, Heart, Wallet, Palmtree, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

const inputCls =
  'w-full rounded-xl border border-navy/10 bg-card px-4 py-3 text-sm text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20 transition'

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    budget: 'Mid-range',
    pace: 'Balanced',
    interests: ['Beaches', 'Food', 'Culture'],
  })
  const [saved, setSaved] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const toggleInterest = (i) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(i) ? f.interests.filter((x) => x !== i) : [...f.interests, i],
    }))

  const save = (e) => {
    e.preventDefault()
    updateProfile({ name: form.name, email: form.email, preferences: { budget: form.budget, pace: form.pace, interests: form.interests } })
    setSaved(true)
    toast.success('Profile updated')
    setTimeout(() => setSaved(false), 2000)
  }

  const ALL_INTERESTS = ['Beaches', 'Mountains', 'Food', 'Culture', 'Nightlife', 'Wellness', 'Photography', 'Adventure']

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-4xl font-semibold text-navy">Profile & Settings</h1>
        <p className="mt-2 text-navy/60">Your details and travel preferences.</p>
      </div>

      {/* Avatar card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-5 rounded-3xl bg-gradient-to-br from-ink to-forest p-7 text-white"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-ai/30 font-display text-3xl font-bold text-ai-soft">
          {user?.name?.[0]?.toUpperCase() ?? 'T'}
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">{user?.name}</h2>
          <p className="text-sm text-white/60">{user?.email}</p>
          <p className="mt-1 text-xs text-teal">Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</p>
        </div>
      </motion.div>

      <form onSubmit={save} className="space-y-6">
        {/* Personal details */}
        <section className="rounded-3xl border border-navy/10 bg-card p-6">
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-navy">
            <User size={17} className="text-teal-dark" /> Personal details
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/50">Full name</label>
              <input className={inputCls} value={form.name} onChange={set('name')} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/50">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35" />
                <input type="email" className={`${inputCls} pl-10`} value={form.email} onChange={set('email')} />
              </div>
            </div>
          </div>
        </section>

        {/* Travel preferences */}
        <section className="rounded-3xl border border-navy/10 bg-card p-6">
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-navy">
            <Heart size={17} className="text-navy/50" /> Travel preferences
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/50">
                <Wallet size={13} /> Preferred budget
              </label>
              <select className={inputCls} value={form.budget} onChange={set('budget')}>
                {['Budget', 'Mid-range', 'Comfort', 'Luxury'].map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/50">
                <Palmtree size={13} /> Travel pace
              </label>
              <select className={inputCls} value={form.pace} onChange={set('pace')}>
                {['Relaxed', 'Balanced', 'Packed'].map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-5">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-navy/50">Interests</p>
            <div className="flex flex-wrap gap-2">
              {ALL_INTERESTS.map((i) => {
                const active = form.interests.includes(i)
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleInterest(i)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active ? 'bg-teal text-bg' : 'bg-bg text-navy/55 ring-1 ring-navy/10 hover:ring-teal'
                    }`}
                  >
                    {i}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-bg transition-colors hover:bg-navy-soft"
          >
            {saved ? <Check size={15} /> : <Save size={15} />} {saved ? 'Saved' : 'Save changes'}
          </button>
          <button
            type="button"
            onClick={() => { logout(); navigate('/') }}
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy/60 transition-colors hover:bg-card"
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </form>
    </div>
  )
}
