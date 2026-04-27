'use client'

import { useEffect, useState } from 'react'
import { Asset } from '@/types'
import { AssetCard } from '@/components/assets/AssetCard'
import { AssetUploadModal } from '@/components/assets/AssetUploadModal'
import { toast } from 'sonner'
import { Video } from 'lucide-react'

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [scanningId, setScanningId] = useState<string | null>(null)

  const fetchAssets = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/assets')
      if (!res.ok) throw new Error('Failed to fetch assets')
      const data = await res.json()
      setAssets(data.assets)
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAssets()
  }, [])

  const handleScan = async (id: string) => {
    if (scanningId) return
    setScanningId(id)
    toast.info('Initiating scan across platforms...')
    
    try {
      const res = await fetch(`/api/assets/${id}/scan`, { method: 'POST' })
      if (!res.ok) throw new Error('Scan failed')
      const data = await res.json()
      
      toast.success(`Scan complete! ${data.violationsFound} new violations found.`)
      // Refresh assets to update scan count and last scanned time
      fetchAssets()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setScanningId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Asset Library</h1>
          <p className="text-slate-500">Manage your protected digital assets and trigger scans.</p>
        </div>
        <AssetUploadModal onUploadSuccess={fetchAssets} />
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : assets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
            <Video className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-1">No assets found</h3>
          <p className="text-slate-500 mb-6 max-w-md">Upload your first media asset to generate a fingerprint and start protecting your content.</p>
          <AssetUploadModal onUploadSuccess={fetchAssets} />
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {assets.map((asset) => (
            <div key={asset.id} className="relative">
              {scanningId === asset.id && (
                <div className="absolute inset-0 z-10 bg-slate-900/10 backdrop-blur-[2px] rounded-xl flex items-center justify-center">
                  <div className="bg-white px-4 py-2 rounded-full shadow-lg text-sm font-medium flex items-center gap-2 animate-pulse">
                    Scanning...
                  </div>
                </div>
              )}
              <AssetCard asset={asset} onScan={handleScan} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
