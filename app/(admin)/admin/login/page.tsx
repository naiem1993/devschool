'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (res.ok) {
        router.push('/admin/dashboard')
        return
      }

      if (res.status === 429) {
        setError('অনেকবার ভুল চেষ্টা করা হয়েছে। অনুগ্রহ করে ১ মিনিট পর আবার চেষ্টা করুন।')
      } else if (res.status === 401) {
        setError('ইমেইল বা পাসওয়ার্ড সঠিক নয়।')
      } else if (res.status === 400) {
        setError('সঠিক ইমেইল ও পাসওয়ার্ড দিন।')
      } else {
        setError('সার্ভারে সাময়িক সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।')
      }
      setPassword('')
    } catch {
      setError('নেটওয়ার্ক সমস্যা হয়েছে। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050806] px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-xl bg-emerald-500 text-[#04140a] flex items-center justify-center font-black text-lg">
              D
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              DevSchool <span className="text-emerald-400 font-medium text-sm">Admin</span>
            </span>
          </Link>
          <p className="mt-3 text-sm text-slate-400">
            সাইন ইন করে কনটেন্ট ও সাইট সেটিংস পরিচালনা করুন।
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-800 bg-[#0b1015] p-6 sm:p-8 shadow-2xl space-y-5"
        >
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@devschool.local"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050806] border border-slate-800 text-slate-100 placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050806] border border-slate-800 text-slate-100 placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <div
              role="alert"
              className="text-xs text-red-300 border border-red-500/30 bg-red-500/10 rounded-xl px-3.5 py-2.5 leading-relaxed"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#04140a] text-sm font-bold transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'যাচাই করা হচ্ছে...' : 'Sign In'}
          </button>

          <p className="text-[11px] text-slate-500 text-center">
            Secured with HMAC-SHA256 httpOnly session &amp; bcrypt
          </p>
        </form>
      </div>
    </div>
  )
}
