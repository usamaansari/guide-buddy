import { NextRequest, NextResponse } from 'next/server'
import { getBookingById, updateBooking, cancelBooking } from '@/lib/actions/bookings'

interface BookingRouteProps {
  params: Promise<{ id: string }>
}

export async function GET(request: NextRequest, { params }: BookingRouteProps) {
  try {
    const { id } = await params
    
    const result = await getBookingById(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 404 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in booking GET route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: BookingRouteProps) {
  try {
    const { id } = await params
    const body = await request.json()
    
    const result = await updateBooking(id, body)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in booking PUT route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: BookingRouteProps) {
  try {
    const { id } = await params
    
    const result = await cancelBooking(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json({ message: 'Booking cancelled successfully' })
  } catch (error) {
    console.error('Error in booking DELETE route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
