'use client'

import { useEffect, useState } from 'react'
import { ViolationWithAsset } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import { toast } from 'sonner'

export function RecentViolations() {
  const [violations, setViolations] = useState<ViolationWithAsset[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchViolations() {
      try {
        const res = await fetch('/api/violations?limit=5')
        if (!res.ok) throw new Error('Failed to fetch recent violations')
        const data = await res.json()
        setViolations(data.violations)
      } catch (error: any) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchViolations()
  }, [])

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Violations</CardTitle>
        <Link href="/violations">
          <Button variant="outline" size="sm">View All</Button>
        </Link>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-[200px] flex items-center justify-center text-slate-500 animate-pulse">Loading...</div>
        ) : violations.length === 0 ? (
          <div className="h-[200px] flex items-center justify-center text-slate-500">No violations found. Your assets are secure!</div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Platform</TableHead>
                  <TableHead>Asset</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead className="text-right">Detected</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {violations.map((violation) => (
                  <TableRow key={violation.id}>
                    <TableCell className="font-medium">{violation.platform}</TableCell>
                    <TableCell className="max-w-[150px] truncate" title={violation.assets.title}>
                      {violation.assets.title}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={
                        violation.severity === 'critical' ? 'bg-red-50 text-red-700 border-red-200' :
                        violation.severity === 'high' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                        violation.severity === 'medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                        'bg-slate-50 text-slate-700 border-slate-200'
                      }>
                        {violation.severity.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-sm text-slate-500">
                      {formatDate(violation.detected_at)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
