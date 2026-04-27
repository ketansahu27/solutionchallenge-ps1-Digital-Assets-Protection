'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Violation } from '@/types'
import { format, subDays } from 'date-fns'

export function PropagationGraph({ violations }: { violations: Violation[] }) {
  // Generate last 14 days data
  const data = Array.from({ length: 14 }).map((_, i) => {
    const date = subDays(new Date(), 13 - i)
    return {
      date: format(date, 'MMM dd'),
      rawDate: date,
      YouTube: 0,
      Instagram: 0,
      X: 0,
      TikTok: 0,
    }
  })

  // Populate data based on violations (mocking historical progression based on detected_at and estimated views)
  violations.forEach((v) => {
    const detectedDate = new Date(v.detected_at)
    
    // Distribute views back in time to simulate propagation curve
    let currentViews = v.estimated_views
    for (let i = 13; i >= 0; i--) {
      if (data[i].rawDate >= detectedDate) {
        if (v.platform === 'YouTube' || v.platform === 'Instagram' || v.platform === 'X' || v.platform === 'TikTok') {
           data[i][v.platform] += currentViews
        }
      } else {
        // taper off backwards
        currentViews = Math.floor(currentViews * 0.7)
        if (v.platform === 'YouTube' || v.platform === 'Instagram' || v.platform === 'X' || v.platform === 'TikTok') {
          data[i][v.platform] += currentViews
       }
      }
    }
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Violation Propagation (Est. Views)</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorYt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff0000" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ff0000" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorIg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E1306C" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#E1306C" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(value) => value > 1000 ? `${(value/1000).toFixed(0)}k` : value} />
            <CartesianGrid vertical={false} stroke="#e2e8f0" />
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            <Area type="monotone" dataKey="YouTube" stroke="#ff0000" fillOpacity={1} fill="url(#colorYt)" />
            <Area type="monotone" dataKey="Instagram" stroke="#E1306C" fillOpacity={1} fill="url(#colorIg)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
