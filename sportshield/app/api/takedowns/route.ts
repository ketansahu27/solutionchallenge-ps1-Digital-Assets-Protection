import { NextResponse } from 'next/server'
import { db, MOCK_USER } from '@/lib/db'

export async function GET() {
  try {
    const takedowns = db.getTakedowns().filter(t => t.user_id === MOCK_USER.id)
    
    // Join with violations
    const takedownsWithDetails = takedowns.map(t => {
      const violation = db.getViolationById(t.violation_id)
      let assetTitle = 'Unknown'
      if (violation) {
        const asset = db.getAssetById(violation.asset_id)
        if (asset) assetTitle = asset.title
      }

      return {
        ...t,
        violations: violation ? {
          violation_url: violation.violation_url,
          assets: { title: assetTitle }
        } : null
      }
    })

    takedownsWithDetails.sort((a, b) => new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime())

    return NextResponse.json({ takedowns: takedownsWithDetails })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
