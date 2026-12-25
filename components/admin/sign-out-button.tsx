'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

export function SignOutButton() {
  const router = useRouter()
  return (
    <Button
      variant="outline"
      onClick={async () => {
        await createClient().auth.signOut()
        router.refresh()
      }}
    >
      <LogOut className="size-4" aria-hidden="true" />
      Sign out
    </Button>
  )
}
