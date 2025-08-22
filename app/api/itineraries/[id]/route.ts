import { NextRequest, NextResponse } from 'next/server'
import { getItineraryById, updateItinerary, deleteItinerary } from '@/lib/actions/itineraries'

interface ItineraryRouteProps {
  params: Promise<{ id: string }>
}

export async function GET(request: NextRequest, { params }: ItineraryRouteProps) {
  try {
    const { id } = await params
    
    const result = await getItineraryById(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 404 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in itinerary GET route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: ItineraryRouteProps) {
  try {
    const { id } = await params
    const body = await request.json()
    
    const result = await updateItinerary(id, body)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in itinerary PUT route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: ItineraryRouteProps) {
  try {
    const { id } = await params
    
    const result = await deleteItinerary(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json({ message: 'Itinerary deleted successfully' })
  } catch (error) {
    console.error('Error in itinerary DELETE route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
