'use client'

import { Bell, Menu, Search, UserCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { useRouter } from 'next/navigation'

export function TopBar({ setSidebarOpen }: { setSidebarOpen: (v: boolean) => void }) {
  const router = useRouter()

  const handleLogout = () => {
    // With mock data, we just redirect to login (which will bounce back to dashboard, but let's mock the action)
    router.push('/login')
  }

  return (
    <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
          <Menu className="w-5 h-5 text-slate-600" />
        </Button>
        <div className="relative hidden sm:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input 
            placeholder="Search assets, violations..." 
            className="w-64 pl-9 bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-slate-600">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </Button>

        <div className="flex items-center gap-2">
          <Button variant="ghost" className="flex items-center gap-2 pl-2 pr-4 text-slate-600 hover:bg-slate-50">
            <UserCircle className="w-6 h-6 text-slate-400" />
            <span className="text-sm font-medium hidden sm:block">SportShield Demo</span>
          </Button>
          <Button variant="outline" size="sm" onClick={handleLogout} className="text-slate-600">
            Log out
          </Button>
        </div>
      </div>
    </header>
  )
}
