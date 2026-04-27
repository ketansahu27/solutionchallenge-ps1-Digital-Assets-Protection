import { NextResponse } from 'next/server'
import { db, MOCK_USER } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const platform = searchParams.get('platform')
    const severity = searchParams.get('severity')

    let violations = db.getViolations().filter(v => v.user_id === MOCK_USER.id)

    if (platform && platform !== 'all') {
      violations = violations.filter(v => v.platform === platform)
    }
    
    if (severity && severity !== 'all') {
      violations = violations.filter(v => v.severity === severity)
    }

    // Join with assets
    const violationsWithAssets = violations.map(v => {
      const asset = db.getAssetById(v.asset_id)
      return {
        ...v,
        assets: asset
      }
    })

    // Sort by detected_at descending
    violationsWithAssets.sort((a, b) => new Date(b.detected_at).getTime() - new Date(a.detected_at).getTime())

    return NextResponse.json({ violations: violationsWithAssets })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
