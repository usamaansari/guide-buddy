import { NextRequest, NextResponse } from 'next/server'
import { getReviewById, updateReview, deleteReview, verifyReview } from '@/lib/actions/reviews'

interface ReviewRouteProps {
  params: Promise<{ id: string }>
}

export async function GET(request: NextRequest, { params }: ReviewRouteProps) {
  try {
    const { id } = await params
    
    const result = await getReviewById(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 404 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in review GET route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: ReviewRouteProps) {
  try {
    const { id } = await params
    const body = await request.json()
    
    const result = await updateReview(id, body)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in review PUT route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: ReviewRouteProps) {
  try {
    const { id } = await params
    
    const result = await deleteReview(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json({ message: 'Review deleted successfully' })
  } catch (error) {
    console.error('Error in review DELETE route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: ReviewRouteProps) {
  try {
    const { id } = await params
    const body = await request.json()
    
    if (body.action === 'verify') {
      const result = await verifyReview(id)
      
      if (!result.success) {
        return NextResponse.json({ error: result.error }, { status: 400 })
      }
      
      return NextResponse.json(result.data)
    }
    
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error('Error in review PATCH route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
