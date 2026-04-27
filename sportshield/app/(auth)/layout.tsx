import { Shield } from 'lucide-react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden border border-slate-100">
        <div className="p-8 text-center bg-slate-900">
          <Shield className="w-12 h-12 text-blue-500 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-white mb-1">SportShield</h1>
          <p className="text-slate-400 text-sm">Digital Asset Protection Platform</p>
        </div>
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  )
}
