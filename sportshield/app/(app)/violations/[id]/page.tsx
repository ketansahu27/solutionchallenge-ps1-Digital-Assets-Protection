'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ViolationWithAsset } from '@/types'
import { EvidenceBundle } from '@/components/violations/EvidenceBundle'
import { ViolationBadge, StatusBadge } from '@/components/violations/ViolationBadge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, ExternalLink, Calendar, Eye, User, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'
import { formatDate } from '@/lib/utils'

export default function ViolationDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [violation, setViolation] = useState<ViolationWithAsset | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchViolation() {
      try {
        const res = await fetch(`/api/violations/${id}`)
        if (!res.ok) {
          if (res.status === 404) router.push('/violations')
          throw new Error('Failed to fetch violation details')
        }
        const data = await res.json()
        setViolation(data.violation)
      } catch (error: any) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchViolation()
  }, [id])

  if (loading || !violation) {
    return <div className="h-full flex items-center justify-center p-8 text-slate-500 animate-pulse">Loading violation details...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Violation Details</h1>
            <StatusBadge status={violation.status} />
          </div>
          <p className="text-sm text-slate-500">Review evidence and take action.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <div className="relative aspect-video bg-slate-100 flex items-center justify-center overflow-hidden rounded-t-xl border-b border-slate-100">
              {violation.screenshot_url ? (
                <img src={violation.screenshot_url} alt="Violation Screenshot" className="object-cover w-full h-full" />
              ) : (
                <AlertCircle className="w-12 h-12 text-slate-300" />
              )}
            </div>
            <CardContent className="p-6 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm text-slate-500 mb-1">Platform</div>
                  <div className="font-semibold text-lg">{violation.platform}</div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href={violation.violation_url} target="_blank" rel="noopener noreferrer">
                    Open Source <ExternalLink className="w-3 h-3 ml-2" />
                  </a>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-1">
                    <User className="w-4 h-4" /> Uploader
                  </div>
                  <div className="font-medium truncate" title={violation.uploader_handle || 'Unknown'}>
                    {violation.uploader_handle || 'Unknown'}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-1">
                    <Eye className="w-4 h-4" /> Est. Views
                  </div>
                  <div className="font-medium">{violation.estimated_views.toLocaleString()}</div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-1">
                    <AlertCircle className="w-4 h-4" /> Severity
                  </div>
                  <ViolationBadge severity={violation.severity} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-1">
                    <Calendar className="w-4 h-4" /> Detected
                  </div>
                  <div className="font-medium text-sm">{formatDate(violation.detected_at)}</div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="text-sm text-slate-500 mb-1">Original Asset</div>
                <div className="font-medium text-slate-900 truncate" title={violation.assets.title}>
                  {violation.assets.title}
                </div>
                <div className="text-xs text-slate-500 font-mono mt-1 break-all">
                  Hash: {violation.assets.fingerprint}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <EvidenceBundle violation={violation} isTakedownSent={violation.status === 'takedown_sent'} />
        </div>
      </div>
    </div>
  )
}
