'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { generateFingerprint } from '@/lib/fingerprint'

export function AssetUploadModal({ onUploadSuccess }: { onUploadSuccess: () => void }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formData = new FormData(e.currentTarget)
      const title = formData.get('title') as string
      const asset_type = formData.get('asset_type') as string
      const file = formData.get('file') as File

      if (!file || file.size === 0) {
        throw new Error('Please select a file')
      }

      // 1. Simulate fingerprint generation
      const fingerprint = generateFingerprint(file.name, file.size)

      // 2. We're skipping actual Supabase Storage upload for MVP simplicity 
      // as requested "simulated perceptual hash generation", but we will save the DB record.
      const storage_path = `uploads/${Date.now()}_${file.name}`
      const thumbnail_url = asset_type === 'image' 
        ? URL.createObjectURL(file) 
        : 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop' // placeholder for video/highlights

      const res = await fetch('/api/assets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          asset_type,
          storage_path,
          thumbnail_url,
          fingerprint
        })
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to create asset')
      }

      toast.success('Asset uploaded successfully')
      setOpen(false)
      onUploadSuccess()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Upload Asset
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload New Asset</DialogTitle>
          <DialogDescription>
            Add an official media asset to generate its perceptual fingerprint and begin monitoring.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="title">Asset Title</Label>
            <Input id="title" name="title" placeholder="e.g. Champions League Final Highlights" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="asset_type">Asset Type</Label>
            <Select name="asset_type" defaultValue="video">
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="video">Full Match Video</SelectItem>
                <SelectItem value="highlight">Highlight Clip</SelectItem>
                <SelectItem value="image">Official Image/Photo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="file">Media File</Label>
            <Input id="file" name="file" type="file" accept="video/*,image/*" required />
            <p className="text-xs text-slate-500">Video or Image files only. Max 500MB.</p>
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Upload & Fingerprint
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
