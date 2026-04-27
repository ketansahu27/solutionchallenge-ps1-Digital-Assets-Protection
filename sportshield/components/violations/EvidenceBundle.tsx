'use client'

import { useState } from 'react'
import { ViolationWithAsset } from '@/types'
import { generateEvidenceText } from '@/lib/evidence'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, FileText, Send, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

export function EvidenceBundle({ violation, isTakedownSent }: { violation: ViolationWithAsset, isTakedownSent: boolean }) {
  const [sending, setSending] = useState(false)
  const router = useRouter()
  
  const evidenceText = generateEvidenceText(violation)

  const handleDownload = () => {
    const blob = new Blob([evidenceText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `evidence_${violation.id}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Evidence downloaded successfully')
  }

  const handleSendTakedown = async () => {
    setSending(true)
    try {
      const res = await fetch(`/api/violations/${violation.id}/takedown`, { method: 'POST' })
      if (!res.ok) throw new Error('Failed to send takedown')
      const data = await res.json()
      toast.success(`Takedown sent! Ref: ${data.referenceNumber}`)
      router.refresh() // To pick up new status if server component, but we'll navigate or refresh
      setTimeout(() => {
         window.location.reload()
      }, 1000)
    } catch (error: any) {
      toast.error(error.message)
      setSending(false)
    }
  }

  return (
    <Card className="border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
      <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="w-5 h-5 text-blue-600" />
          DMCA Evidence Bundle
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-hidden flex flex-col">
        <div className="bg-slate-900 text-slate-300 font-mono text-xs p-4 overflow-y-auto whitespace-pre-wrap flex-1 max-h-[400px]">
          {evidenceText}
        </div>
      </CardContent>
      <CardFooter className="bg-slate-50 border-t border-slate-100 p-4 gap-3">
        <Button variant="outline" className="flex-1" onClick={handleDownload}>
          <Download className="w-4 h-4 mr-2" />
          Download .TXT
        </Button>
        {isTakedownSent ? (
          <Button className="flex-1 bg-green-600 hover:bg-green-700" disabled>
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Takedown Sent
          </Button>
        ) : (
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={handleSendTakedown} disabled={sending}>
            <Send className="w-4 h-4 mr-2" />
            {sending ? 'Sending...' : 'Send Takedown'}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
