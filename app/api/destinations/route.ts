import { NextRequest, NextResponse } from 'next/server'
import { getAllDestinations } from '@/lib/actions/destinations'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    const filters = {
      countryId: searchParams.get('countryId') || undefined,
      search: searchParams.get('search') || undefined,
      limit: searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined,
      offset: searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined,
    }

    const result = await getAllDestinations(filters)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in destinations GET route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
