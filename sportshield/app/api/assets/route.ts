import { NextResponse } from 'next/server'
import { db, MOCK_USER } from '@/lib/db'

export async function GET() {
  try {
    const assets = db.getAssets().filter(a => a.user_id === MOCK_USER.id)
    return NextResponse.json({ assets })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const newAsset = {
      ...body,
      id: crypto.randomUUID(),
      user_id: MOCK_USER.id,
      created_at: new Date().toISOString(),
      scan_count: 0
    }

    db.addAsset(newAsset)
    return NextResponse.json({ asset: newAsset })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
