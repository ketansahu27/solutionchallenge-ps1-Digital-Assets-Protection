import { NextResponse } from 'next/server'
import { db, MOCK_USER } from '@/lib/db'
import { runSimulatedScan } from '@/lib/scanner'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const asset = db.getAssetById(params.id)
    
    if (!asset || asset.user_id !== MOCK_USER.id) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 })
    }

    // Run simulation
    const newViolations = runSimulatedScan(asset.id)
    
    // Assign IDs and User ID to violations
    const violationsToInsert = newViolations.map(v => ({
      ...v,
      id: crypto.randomUUID(),
      user_id: MOCK_USER.id,
      asset_id: asset.id,
      detected_at: new Date().toISOString()
    }))

    // Insert violations
    if (violationsToInsert.length > 0) {
      db.addViolations(violationsToInsert as any)
    }

    // Update asset scan count and time
    db.updateAsset(asset.id, {
      scan_count: (asset.scan_count || 0) + 1,
      last_scanned_at: new Date().toISOString()
    })

    return NextResponse.json({ 
      success: true, 
      violationsFound: violationsToInsert.length 
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
