import { db } from '@/lib/db'
import { itineraries, guides, users, destinations, countries } from '@/lib/db/schema'
import { eq, desc, count, and, like, sql, or, asc } from 'drizzle-orm'
import { auth } from '@/lib/auth'

export async function getAllItineraries(filters?: {
  guideId?: string
  search?: string
  limit?: number
  offset?: number
}) {
  try {
    let query = db
      .select({
        id: itineraries.id,
        title: itineraries.title,
        description: itineraries.description,
        guideId: itineraries.guideId,
        days: itineraries.days,
        totalCost: itineraries.totalCost,
        createdAt: itineraries.createdAt,
        updatedAt: itineraries.updatedAt,
        // Guide info
        guideTitle: guides.title,
        guideDescription: guides.description,
        guideImages: guides.images,
        guideDifficulty: guides.difficulty,
        guideDuration: guides.duration,
        // Destination info
        destinationName: destinations.name,
        countryName: countries.name,
        countryFlag: countries.flag,
      })
      .from(itineraries)
      .innerJoin(guides, eq(itineraries.guideId, guides.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))

    // Apply filters
    if (filters?.guideId) {
      query = query.where(eq(itineraries.guideId, filters.guideId))
    }

    if (filters?.search) {
      query = query.where(
        or(
          like(itineraries.title, `%${filters.search}%`),
          like(itineraries.description, `%${filters.search}%`),
          like(guides.title, `%${filters.search}%`),
          like(destinations.name, `%${filters.search}%`)
        )
      )
    }

    // Apply pagination
    if (filters?.limit) {
      query = query.limit(filters.limit)
    }

    if (filters?.offset) {
      query = query.offset(filters.offset)
    }

    const itinerariesData = await query.orderBy(desc(itineraries.createdAt))

    return { success: true, data: itinerariesData }
  } catch (error) {
    console.error('Error fetching itineraries:', error)
    return { success: false, error: 'Failed to fetch itineraries' }
  }
}

export async function getItineraryById(id: string) {
  try {
    const itineraryData = await db
      .select({
        id: itineraries.id,
        title: itineraries.title,
        description: itineraries.description,
        guideId: itineraries.guideId,
        days: itineraries.days,
        totalCost: itineraries.totalCost,
        createdAt: itineraries.createdAt,
        updatedAt: itineraries.updatedAt,
        // Guide info
        guideTitle: guides.title,
        guideDescription: guides.description,
        guideImages: guides.images,
        guideDifficulty: guides.difficulty,
        guideDuration: guides.duration,
        guideCost: guides.cost,
        // Destination info
        destinationName: destinations.name,
        destinationDescription: destinations.description,
        destinationImages: destinations.images,
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
      })
      .from(itineraries)
      .innerJoin(guides, eq(itineraries.guideId, guides.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(itineraries.id, id))
      .limit(1)

    if (itineraryData.length === 0) {
      return { success: false, error: 'Itinerary not found' }
    }

    return { success: true, data: itineraryData[0] }
  } catch (error) {
    console.error('Error fetching itinerary:', error)
    return { success: false, error: 'Failed to fetch itinerary' }
  }
}

export async function createItinerary(data: {
  title: string
  description?: string
  guideId: string
  days: Array<{
    day: number
    activities: Array<{
      time: string
      activity: string
      location: string
      description: string
    }>
  }>
  totalCost?: number
}) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if guide exists and user owns it or is admin
    const guide = await db
      .select({ authorId: guides.authorId, isPublished: guides.isPublished })
      .from(guides)
      .where(eq(guides.id, data.guideId))
      .limit(1)

    if (guide.length === 0) {
      return { success: false, error: 'Guide not found' }
    }

    if (guide[0].authorId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    const [itinerary] = await db
      .insert(itineraries)
      .values(data)
      .returning()

    return { success: true, data: itinerary }
  } catch (error) {
    console.error('Error creating itinerary:', error)
    return { success: false, error: 'Failed to create itinerary' }
  }
}

export async function updateItinerary(id: string, data: Partial<{
  title: string
  description: string
  days: Array<{
    day: number
    activities: Array<{
      time: string
      activity: string
      location: string
      description: string
    }>
  }>
  totalCost: number
}>) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user owns the itinerary or is admin
    const itinerary = await db
      .select({ guideId: itineraries.guideId })
      .from(itineraries)
      .where(eq(itineraries.id, id))
      .limit(1)

    if (itinerary.length === 0) {
      return { success: false, error: 'Itinerary not found' }
    }

    const guide = await db
      .select({ authorId: guides.authorId })
      .from(guides)
      .where(eq(guides.id, itinerary[0].guideId))
      .limit(1)

    if (guide[0].authorId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    const [updatedItinerary] = await db
      .update(itineraries)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(itineraries.id, id))
      .returning()

    return { success: true, data: updatedItinerary }
  } catch (error) {
    console.error('Error updating itinerary:', error)
    return { success: false, error: 'Failed to update itinerary' }
  }
}

export async function deleteItinerary(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user owns the itinerary or is admin
    const itinerary = await db
      .select({ guideId: itineraries.guideId })
      .from(itineraries)
      .where(eq(itineraries.id, id))
      .limit(1)

    if (itinerary.length === 0) {
      return { success: false, error: 'Itinerary not found' }
    }

    const guide = await db
      .select({ authorId: guides.authorId })
      .from(guides)
      .where(eq(guides.id, itinerary[0].guideId))
      .limit(1)

    if (guide[0].authorId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    await db.delete(itineraries).where(eq(itineraries.id, id))

    return { success: true }
  } catch (error) {
    console.error('Error deleting itinerary:', error)
    return { success: false, error: 'Failed to delete itinerary' }
  }
}

export async function getItinerariesByGuide(guideId: string) {
  try {
    const itinerariesData = await db
      .select({
        id: itineraries.id,
        title: itineraries.title,
        description: itineraries.description,
        days: itineraries.days,
        totalCost: itineraries.totalCost,
        createdAt: itineraries.createdAt,
      })
      .from(itineraries)
      .where(eq(itineraries.guideId, guideId))
      .orderBy(asc(itineraries.createdAt))

    return { success: true, data: itinerariesData }
  } catch (error) {
    console.error('Error fetching guide itineraries:', error)
    return { success: false, error: 'Failed to fetch itineraries' }
  }
}

export async function getItineraryStats() {
  try {
    const session = await auth()
    if (!session?.user?.id || session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    const totalItineraries = await db
      .select({ count: count() })
      .from(itineraries)

    const avgCost = await db
      .select({ avg: sql<number>`avg(${itineraries.totalCost})` })
      .from(itineraries)

    const avgDays = await db
      .select({ avg: sql<number>`avg(jsonb_array_length(${itineraries.days}))` })
      .from(itineraries)

    return {
      success: true,
      data: {
        totalItineraries: totalItineraries[0]?.count || 0,
        avgCost: avgCost[0]?.avg || 0,
        avgDays: avgDays[0]?.avg || 0,
      }
    }
  } catch (error) {
    console.error('Error fetching itinerary stats:', error)
    return { success: false, error: 'Failed to fetch itinerary stats' }
  }
}
