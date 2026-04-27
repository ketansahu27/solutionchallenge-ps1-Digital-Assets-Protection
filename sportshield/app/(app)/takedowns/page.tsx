'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import { toast } from 'sonner'
import { ExternalLink, Loader2, RefreshCw } from 'lucide-react'

export default function TakedownsPage() {
  const [takedowns, setTakedowns] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [simulating, setSimulating] = useState<string | null>(null)

  const fetchTakedowns = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/takedowns')
      if (!res.ok) throw new Error('Failed to fetch takedowns')
      const data = await res.json()
      setTakedowns(data.takedowns || [])
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTakedowns()
  }, [])

  const simulateUpdate = async (takedownId: string, currentStatus: string, violationId: string) => {
    setSimulating(takedownId)
    
    // Status progression: submitted -> acknowledged -> removed
    let nextStatus = 'acknowledged'
    if (currentStatus === 'acknowledged') nextStatus = 'removed'
    if (currentStatus === 'removed' || currentStatus === 'rejected') {
      setSimulating(null)
      toast.info('Takedown process already completed.')
      return
    }

    try {
      const res = await fetch(`/api/takedowns/${takedownId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus, violation_id: violationId })
      })

      if (!res.ok) throw new Error('Failed to update status')

      toast.success(`Takedown status updated to ${nextStatus.toUpperCase()}`)
      fetchTakedowns()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setSimulating(null)
    }
  }

  const renderStatus = (status: string) => {
    const colorClass = 
      status === 'submitted' ? 'bg-blue-50 text-blue-700 border-blue-200' :
      status === 'acknowledged' ? 'bg-amber-50 text-amber-700 border-amber-200' :
      status === 'removed' ? 'bg-green-50 text-green-700 border-green-200' :
      'bg-red-50 text-red-700 border-red-200'

    return (
      <Badge variant="outline" className={colorClass}>
        {status.toUpperCase()}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Takedown Queue</h1>
        <p className="text-slate-500">Track the status of your submitted DMCA notices.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>Active Submissions</CardTitle>
          <Button variant="outline" size="sm" onClick={fetchTakedowns}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
             <div className="h-[300px] flex items-center justify-center text-slate-500 animate-pulse">Loading takedown queue...</div>
          ) : takedowns.length === 0 ? (
             <div className="h-[300px] flex flex-col items-center justify-center text-slate-500 p-8 text-center">
              <h3 className="text-lg font-medium text-slate-900 mb-1">No takedowns found</h3>
              <p>You haven&apos;t submitted any takedown requests yet. Head to Violations to take action.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead>Reference #</TableHead>
                    <TableHead>Platform</TableHead>
                    <TableHead>Target URL</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="text-right">Action (Simulate)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {takedowns.map((t: any) => (
                    <TableRow key={t.id}>
                      <TableCell className="font-mono text-xs">{t.reference_number}</TableCell>
                      <TableCell className="font-medium">{t.platform}</TableCell>
                      <TableCell className="max-w-[150px] truncate">
                        <a href={t.violations?.violation_url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                          Link <ExternalLink className="w-3 h-3" />
                        </a>
                      </TableCell>
                      <TableCell>{renderStatus(t.status)}</TableCell>
                      <TableCell className="text-sm text-slate-500">{formatDate(t.submitted_at)}</TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="outline" 
                          size="sm"
                          disabled={t.status === 'removed' || t.status === 'rejected' || simulating === t.id}
                          onClick={() => simulateUpdate(t.id, t.status, t.violation_id)}
                        >
                          {simulating === t.id ? (
                             <Loader2 className="w-4 h-4 animate-spin" />
                          ) : t.status === 'removed' ? (
                             'Resolved'
                          ) : (
                             'Cycle Status'
                          )}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
