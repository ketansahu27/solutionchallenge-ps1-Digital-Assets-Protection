import { NextResponse } from 'next/server'
import { db, MOCK_USER } from '@/lib/db'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const violation = db.getViolationById(params.id)

    if (!violation || violation.user_id !== MOCK_USER.id) {
      return NextResponse.json({ error: 'Violation not found' }, { status: 404 })
    }

    // Check if takedown already exists
    const existing = db.getTakedownByViolationId(violation.id)
    if (existing) {
      return NextResponse.json({ error: 'Takedown already submitted for this violation' }, { status: 400 })
    }

    // Create takedown record
    const referenceNumber = `DMCA-${new Date().getFullYear()}-${Math.floor(Math.random() * 100000)}`
    
    const newTakedown = {
      id: crypto.randomUUID(),
      violation_id: violation.id,
      user_id: MOCK_USER.id,
      platform: violation.platform,
      status: 'submitted',
      reference_number: referenceNumber,
      submitted_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    db.addTakedown(newTakedown as any)

    // Update violation status
    db.updateViolation(violation.id, { status: 'takedown_sent' })

    return NextResponse.json({ 
      success: true, 
      referenceNumber 
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
