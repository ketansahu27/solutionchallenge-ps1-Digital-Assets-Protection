import { Asset } from '@/types'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import { Fingerprint, PlaySquare, ScanLine } from 'lucide-react'
import Link from 'next/link'

export function AssetCard({ asset, onScan }: { asset: Asset, onScan: (id: string) => void }) {
  return (
    <Card className="overflow-hidden flex flex-col transition-all hover:shadow-md">
      <div className="relative aspect-video bg-slate-100 border-b border-slate-100 flex items-center justify-center overflow-hidden">
        {asset.thumbnail_url ? (
          <img src={asset.thumbnail_url} alt={asset.title} className="object-cover w-full h-full" />
        ) : (
          <PlaySquare className="w-12 h-12 text-slate-300" />
        )}
        <div className="absolute top-2 right-2 flex gap-2">
          <Badge className="bg-slate-900/80 backdrop-blur border-none hover:bg-slate-900/80">{asset.asset_type.toUpperCase()}</Badge>
        </div>
      </div>
      <CardContent className="p-4 flex-1">
        <h3 className="font-semibold text-lg line-clamp-1 mb-2" title={asset.title}>{asset.title}</h3>
        <div className="space-y-2 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Fingerprint className="w-4 h-4" />
            <span className="font-mono text-xs truncate" title={asset.fingerprint || ''}>
              {asset.fingerprint?.substring(0, 16)}...
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Scans: {asset.scan_count}</span>
            {asset.last_scanned_at && (
              <span className="text-xs">Last: {formatDate(asset.last_scanned_at)}</span>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Link href={`/assets/${asset.id}`} className="flex-1">
          <Button variant="outline" className="w-full">View Details</Button>
        </Link>
        <Button onClick={() => onScan(asset.id)} className="flex-none bg-blue-600 hover:bg-blue-700" title="Run Scan">
          <ScanLine className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
