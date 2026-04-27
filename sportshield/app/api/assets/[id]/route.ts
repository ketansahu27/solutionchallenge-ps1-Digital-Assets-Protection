import { NextResponse } from 'next/server'
import { db, MOCK_USER } from '@/lib/db'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const asset = db.getAssetById(params.id)
    
    if (!asset || asset.user_id !== MOCK_USER.id) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 })
    }

    const violations = db.getViolationsByAssetId(asset.id)
    return NextResponse.json({ asset, violations })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
