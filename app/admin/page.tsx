import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { AdminLogin } from '@/components/admin/admin-login'
import { AdminDashboard } from '@/components/admin/admin-dashboard'
import { SignOutButton } from '@/components/admin/sign-out-button'

export const metadata: Metadata = {
  title: 'Admin | Apna Bhikharighat Portal',
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return <AdminLogin />

  const { data: isAdmin } = await supabase.rpc('is_admin')

  if (!isAdmin) {
    return (
      <main className="flex min-h-svh items-center justify-center p-6">
        <div className="flex max-w-md flex-col gap-4 rounded-xl border border-border bg-card p-6 text-center">
          <h1 className="font-heading text-2xl font-bold">Access denied</h1>
          <p className="text-muted-foreground">
            This account does not have admin access, or its email has not been confirmed yet.
          </p>
          <SignOutButton />
        </div>
      </main>
    )
  }

  return <AdminDashboard email={user.email ?? ''} />
}
