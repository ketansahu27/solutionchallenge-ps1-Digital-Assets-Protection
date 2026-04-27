import { Badge } from '@/components/ui/badge'

export function ViolationBadge({ severity }: { severity: string }) {
  const colorClass = 
    severity === 'critical' ? 'bg-red-50 text-red-700 border-red-200' :
    severity === 'high' ? 'bg-amber-50 text-amber-700 border-amber-200' :
    severity === 'medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
    'bg-slate-50 text-slate-700 border-slate-200'

  return (
    <Badge variant="outline" className={colorClass}>
      {severity.toUpperCase()}
    </Badge>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const colorClass = 
    status === 'new' ? 'bg-blue-50 text-blue-700 border-blue-200' :
    status === 'reviewing' ? 'bg-amber-50 text-amber-700 border-amber-200' :
    status === 'takedown_sent' ? 'bg-purple-50 text-purple-700 border-purple-200' :
    status === 'resolved' || status === 'licensed' ? 'bg-green-50 text-green-700 border-green-200' :
    'bg-slate-50 text-slate-700 border-slate-200'

  return (
    <Badge variant="outline" className={colorClass}>
      {status.replace('_', ' ').toUpperCase()}
    </Badge>
  )
}
