'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/dashboard')
  }, [])

  return (
    <div className="h-full flex items-center justify-center p-8 text-slate-500">
      Redirecting to Demo...
    </div>
  )
}
