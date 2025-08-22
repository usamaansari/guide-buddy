import { NextRequest, NextResponse } from 'next/server'
import { getDestinationById, getDestinationWithStats } from '@/lib/actions/destinations'

interface DestinationRouteProps {
  params: Promise<{ id: string }>
}

export async function GET(request: NextRequest, { params }: DestinationRouteProps) {
  try {
    const { id } = await params
    const { searchParams } = new URL(request.url)
    const withStats = searchParams.get('withStats') === 'true'
    
    const result = withStats 
      ? await getDestinationWithStats(id)
      : await getDestinationById(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 404 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in destination GET route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
