import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Video, AlertOctagon, Scale, Shield, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Assets', href: '/assets', icon: Video },
  { name: 'Violations', href: '/violations', icon: AlertOctagon },
  { name: 'Takedowns', href: '/takedowns', icon: Scale },
]

export function Sidebar({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/80 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 text-slate-300 transition-transform duration-300 ease-in-out md:relative md:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-4 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-xl text-white">
            <Shield className="w-6 h-6 text-blue-500" />
            SportShield
          </div>
          <button className="md:hidden p-1 hover:text-white" onClick={() => setOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors",
                  isActive 
                    ? "bg-blue-600/10 text-blue-500 font-medium" 
                    : "hover:bg-slate-900 hover:text-white"
                )}
                onClick={() => setOpen(false)}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-blue-500" : "text-slate-500")} />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>
    </>
  )
}
