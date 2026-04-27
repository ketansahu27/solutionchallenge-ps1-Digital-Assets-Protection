'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Asset, Violation } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PropagationGraph } from '@/components/assets/PropagationGraph'
import { formatDate } from '@/lib/utils'
import { ArrowLeft, Fingerprint, ScanLine, PlaySquare } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

export default function AssetDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [asset, setAsset] = useState<Asset | null>(null)
  const [violations, setViolations] = useState<Violation[]>([])
  const [loading, setLoading] = useState(true)
  const [scanning, setScanning] = useState(false)

  const fetchAssetDetails = async () => {
    try {
      const res = await fetch(`/api/assets/${id}`)
      if (!res.ok) {
        if (res.status === 404) router.push('/assets')
        throw new Error('Failed to fetch asset details')
      }
      const data = await res.json()
      setAsset(data.asset)
      setViolations(data.violations)
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAssetDetails()
  }, [id])

  const handleScan = async () => {
    if (scanning) return
    setScanning(true)
    toast.info('Initiating scan across platforms...')
    
    try {
      const res = await fetch(`/api/assets/${id}/scan`, { method: 'POST' })
      if (!res.ok) throw new Error('Scan failed')
      const data = await res.json()
      
      toast.success(`Scan complete! ${data.violationsFound} new violations found.`)
      fetchAssetDetails()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setScanning(false)
    }
  }

  if (loading || !asset) {
    return <div className="h-full flex items-center justify-center p-8 text-slate-500 animate-pulse">Loading asset details...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{asset.title}</h1>
          <p className="text-sm text-slate-500">Asset details and propagation history.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-6">
          <Card>
            <div className="relative aspect-video bg-slate-100 flex items-center justify-center overflow-hidden rounded-t-xl">
              {asset.thumbnail_url ? (
                <img src={asset.thumbnail_url} alt={asset.title} className="object-cover w-full h-full" />
              ) : (
                <PlaySquare className="w-12 h-12 text-slate-300" />
              )}
            </div>
            <CardContent className="p-4 space-y-4">
              <div>
                <div className="text-sm text-slate-500 mb-1">Asset Type</div>
                <Badge variant="secondary" className="capitalize">{asset.asset_type}</Badge>
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Perceptual Fingerprint</div>
                <div className="flex items-center gap-2 p-2 bg-slate-50 rounded text-xs font-mono break-all text-slate-600 border border-slate-100">
                  <Fingerprint className="w-4 h-4 flex-none" />
                  {asset.fingerprint}
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Uploaded</span>
                <span className="font-medium text-slate-700">{formatDate(asset.created_at)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Last Scanned</span>
                <span className="font-medium text-slate-700">{asset.last_scanned_at ? formatDate(asset.last_scanned_at) : 'Never'}</span>
              </div>
              <Button onClick={handleScan} disabled={scanning} className="w-full bg-blue-600 hover:bg-blue-700">
                <ScanLine className="w-4 h-4 mr-2" />
                {scanning ? 'Scanning...' : 'Run Scan Now'}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <PropagationGraph violations={violations} />
          
          <Card>
            <CardHeader>
              <CardTitle>Violations ({violations.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {violations.length === 0 ? (
                <div className="py-8 text-center text-slate-500">No violations found yet.</div>
              ) : (
                <div className="space-y-4">
                  {violations.map((v) => (
                    <div key={v.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition-colors">
                      <div>
                        <div className="font-medium text-slate-900">{v.platform} <span className="text-slate-400 font-normal ml-2">({v.estimated_views.toLocaleString()} views)</span></div>
                        <div className="text-sm text-slate-500 mt-1">Detected {formatDate(v.detected_at)}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className={
                          v.severity === 'critical' ? 'bg-red-50 text-red-700 border-red-200' :
                          v.severity === 'high' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          v.severity === 'medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                          'bg-slate-50 text-slate-700 border-slate-200'
                        }>
                          {v.severity.toUpperCase()}
                        </Badge>
                        <Link href={`/violations/${v.id}`}>
                          <Button variant="outline" size="sm">Details</Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
