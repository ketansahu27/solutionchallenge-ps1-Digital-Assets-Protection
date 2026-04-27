import { NextResponse } from 'next/server'
import { db, MOCK_USER } from '@/lib/db'

export async function GET() {
  try {
    const assets = db.getAssets().filter(a => a.user_id === MOCK_USER.id)
    const violations = db.getViolations().filter(v => v.user_id === MOCK_USER.id)
    const takedowns = db.getTakedowns().filter(t => t.user_id === MOCK_USER.id)


    // Calculate platform breakdown
    const platforms: Record<string, number> = {}
    violations.forEach(v => {
      platforms[v.platform] = (platforms[v.platform] || 0) + 1
    })

    const platformBreakdown = Object.entries(platforms).map(([name, value]) => ({
      name,
      value
    }))

    return NextResponse.json({
      totalAssets: assets.length,
      activeViolations: violations.filter(v => v.status !== 'resolved').length,
      takedownsSentThisMonth: takedowns.length,
      estimatedViewsBlocked: violations
        .filter(v => v.status === 'resolved' || v.status === 'takedown_sent')
        .reduce((sum, v) => sum + (v.estimated_views || 0), 0),
      violationsByPlatform: platformBreakdown
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
