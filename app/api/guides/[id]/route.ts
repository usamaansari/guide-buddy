import { NextRequest, NextResponse } from 'next/server'
import { getGuideById, updateGuide, deleteGuide } from '@/lib/actions/guides'

interface GuideRouteProps {
  params: Promise<{ id: string }>
}

export async function GET(request: NextRequest, { params }: GuideRouteProps) {
  try {
    const { id } = await params
    
    const result = await getGuideById(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 404 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in guide GET route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: GuideRouteProps) {
  try {
    const { id } = await params
    const body = await request.json()
    
    const result = await updateGuide(id, body)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error in guide PUT route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: GuideRouteProps) {
  try {
    const { id } = await params
    
    const result = await deleteGuide(id)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json({ message: 'Guide deleted successfully' })
  } catch (error) {
    console.error('Error in guide DELETE route:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
