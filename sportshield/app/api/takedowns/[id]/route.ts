import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { status, violation_id } = body
    
    const takedown = db.updateTakedown(params.id, { 
      status, 
      updated_at: new Date().toISOString() 
    })

    if (!takedown) {
      return NextResponse.json({ error: 'Takedown not found' }, { status: 404 })
    }

    if (status === 'removed' && violation_id) {
      db.updateViolation(violation_id, { status: 'resolved' })
    }

    return NextResponse.json({ success: true, takedown })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
