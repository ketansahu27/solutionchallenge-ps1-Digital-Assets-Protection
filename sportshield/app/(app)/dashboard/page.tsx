'use client'

import { useEffect, useState } from 'react'
import { DashboardStats } from '@/types'
import { StatCard } from '@/components/dashboard/StatCard'
import { PlatformBreakdownChart } from '@/components/dashboard/PlatformBreakdownChart'
import { RecentViolations } from '@/components/dashboard/RecentViolations'
import { Video, AlertOctagon, Scale, Eye } from 'lucide-react'
import { toast } from 'sonner'

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/dashboard/stats')
        if (!res.ok) throw new Error('Failed to fetch dashboard stats')
        const data = await res.json()
        setStats(data)
      } catch (error: any) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading || !stats) {
    return <div className="h-full flex items-center justify-center p-8 text-slate-500 animate-pulse">Loading dashboard...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Monitor your digital assets and takedown progress.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Assets Protected" 
          value={stats.totalAssets.toString()} 
          icon={<Video className="w-4 h-4 text-slate-500" />} 
        />
        <StatCard 
          title="Active Violations" 
          value={stats.activeViolations.toString()} 
          icon={<AlertOctagon className="w-4 h-4 text-amber-500" />} 
        />
        <StatCard 
          title="Takedowns Sent (MTD)" 
          value={stats.takedownsSentThisMonth.toString()} 
          icon={<Scale className="w-4 h-4 text-blue-500" />} 
        />
        <StatCard 
          title="Est. Views Blocked" 
          value={stats.estimatedViewsBlocked.toLocaleString()} 
          icon={<Eye className="w-4 h-4 text-emerald-500" />} 
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <PlatformBreakdownChart data={stats.violationsByPlatform} />
        </div>
        <div className="md:col-span-2">
          <RecentViolations />
        </div>
      </div>
    </div>
  )
}
