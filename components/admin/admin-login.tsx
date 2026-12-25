'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Loader2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'

const ADMIN_EMAIL = 'kumarprashntkhg498@gmail.com'

export function AdminLogin() {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState(ADMIN_EMAIL)
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setInfo(null)
    setLoading(true)
    const supabase = createClient()
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
          if (error.code === 'email_not_confirmed') setError('Please confirm your email first — check your inbox.')
          else if (error.status === 429) setError('Too many attempts. Please wait a moment and try again.')
          else if (error.code === 'invalid_credentials') setError('Invalid email or password.')
          else setError('Something went wrong. Please try again.')
          return
        }
        router.refresh()
      } else {
        if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
          setError('Only the portal admin can create an account here.')
          return
        }
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`,
          },
        })
        if (error) {
          if (error.code === 'weak_password') setError('Password is too weak. Use at least 8 characters.')
          else if (error.status === 429) setError('Too many attempts. Please wait a moment and try again.')
          else setError('Could not create the account. Please try again.')
          return
        }
        setInfo('Account created. Check your email and click the confirmation link, then log in.')
        setMode('login')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-secondary/50 p-6">
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <ShieldCheck className="size-6" aria-hidden="true" />
          </span>
          <h1 className="font-heading text-2xl font-bold">{mode === 'login' ? 'Admin Login' : 'Create Admin Account'}</h1>
          <p className="text-sm text-muted-foreground">Apna Bhikharighat Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              minLength={8}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          {info && (
            <p role="status" className="text-sm text-primary">
              {info}
            </p>
          )}
          <Button type="submit" disabled={loading}>
            {loading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {mode === 'login' ? 'Log in' : 'Create account'}
          </Button>
        </form>

        <div className="flex flex-col items-center gap-2 text-sm">
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login')
              setError(null)
            }}
            className="text-primary underline-offset-4 hover:underline"
          >
            {mode === 'login' ? 'First time? Create the admin account' : 'Already have an account? Log in'}
          </button>
          <Link href="/" className="text-muted-foreground underline-offset-4 hover:underline">
            Back to portal
          </Link>
        </div>
      </div>
    </main>
  )
}
