'use client'

import { useEffect, useState } from 'react'
import { ViolationWithAsset } from '@/types'
import { ViolationBadge, StatusBadge } from '@/components/violations/ViolationBadge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { formatDate } from '@/lib/utils'
import { ExternalLink, FilterX } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'

export default function ViolationsPage() {
  const [violations, setViolations] = useState<ViolationWithAsset[]>([])
  const [loading, setLoading] = useState(true)
  const [platformFilter, setPlatformFilter] = useState<string>('all')
  const [severityFilter, setSeverityFilter] = useState<string>('all')

  const fetchViolations = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (platformFilter !== 'all') params.append('platform', platformFilter)
      if (severityFilter !== 'all') params.append('severity', severityFilter)

      const res = await fetch(`/api/violations?${params.toString()}`)
      if (!res.ok) throw new Error('Failed to fetch violations')
      const data = await res.json()
      setViolations(data.violations)
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchViolations()
  }, [platformFilter, severityFilter])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Violations</h1>
        <p className="text-slate-500">Monitor unauthorized usage across all platforms.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <Select value={platformFilter} onValueChange={setPlatformFilter}>
          <SelectTrigger className="w-[180px] bg-white">
            <SelectValue placeholder="All Platforms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Platforms</SelectItem>
            <SelectItem value="YouTube">YouTube</SelectItem>
            <SelectItem value="Instagram">Instagram</SelectItem>
            <SelectItem value="TikTok">TikTok</SelectItem>
            <SelectItem value="X">X</SelectItem>
          </SelectContent>
        </Select>

        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-[180px] bg-white">
            <SelectValue placeholder="All Severities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>

        {(platformFilter !== 'all' || severityFilter !== 'all') && (
          <Button variant="ghost" onClick={() => { setPlatformFilter('all'); setSeverityFilter('all'); }} className="text-slate-500">
            <FilterX className="w-4 h-4 mr-2" /> Clear
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="h-[400px] flex items-center justify-center text-slate-500 animate-pulse">Loading violations...</div>
          ) : violations.length === 0 ? (
            <div className="h-[400px] flex flex-col items-center justify-center text-slate-500 p-8 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <FilterX className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900">No violations found</h3>
              <p>Try adjusting your filters or run a new scan from the Assets library.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead>Asset Name</TableHead>
                    <TableHead>Platform</TableHead>
                    <TableHead>Est. Views</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Detected At</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {violations.map((v) => (
                    <TableRow key={v.id} className="hover:bg-slate-50/50">
                      <TableCell className="font-medium truncate max-w-[200px]" title={v.assets.title}>
                        <Link href={`/assets/${v.assets.id}`} className="hover:underline text-blue-600">
                          {v.assets.title}
                        </Link>
                      </TableCell>
                      <TableCell>{v.platform}</TableCell>
                      <TableCell>{v.estimated_views.toLocaleString()}</TableCell>
                      <TableCell><ViolationBadge severity={v.severity} /></TableCell>
                      <TableCell><StatusBadge status={v.status} /></TableCell>
                      <TableCell className="text-sm text-slate-500">{formatDate(v.detected_at)}</TableCell>
                      <TableCell className="text-right">
                        <Link href={`/violations/${v.id}`}>
                          <Button variant="outline" size="sm">
                            View <ExternalLink className="w-3 h-3 ml-2" />
                          </Button>
                        </Link>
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
