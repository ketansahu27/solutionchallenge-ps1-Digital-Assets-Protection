import { NextResponse } from 'next/server'
import { db, MOCK_USER } from '@/lib/db'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const violation = db.getViolationById(params.id)

    if (!violation || violation.user_id !== MOCK_USER.id) {
      return NextResponse.json({ error: 'Violation not found' }, { status: 404 })
    }

    const asset = db.getAssetById(violation.asset_id)
    const takedown = db.getTakedownByViolationId(violation.id)

    return NextResponse.json({ 
      violation: { ...violation, assets: asset },
      takedown 
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
