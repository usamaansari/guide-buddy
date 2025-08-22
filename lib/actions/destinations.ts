import { db } from '@/lib/db'
import { destinations, countries, guides } from '@/lib/db/schema'
import { eq, desc, count, and, like, sql, or, asc } from 'drizzle-orm'

export async function getAllDestinations(filters?: {
  countryId?: string
  search?: string
  limit?: number
  offset?: number
}) {
  try {
    let query = db
      .select({
        id: destinations.id,
        name: destinations.name,
        description: destinations.description,
        countryId: destinations.countryId,
        latitude: destinations.latitude,
        longitude: destinations.longitude,
        images: destinations.images,
        highlights: destinations.highlights,
        bestTimeToVisit: destinations.bestTimeToVisit,
        averageCost: destinations.averageCost,
        createdAt: destinations.createdAt,
        updatedAt: destinations.updatedAt,
        // Country info
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
      })
      .from(destinations)
      .innerJoin(countries, eq(destinations.countryId, countries.id))

    // Apply filters
    if (filters?.countryId) {
      query = query.where(eq(destinations.countryId, filters.countryId))
    }

    if (filters?.search) {
      query = query.where(
        or(
          like(destinations.name, `%${filters.search}%`),
          like(destinations.description, `%${filters.search}%`),
          like(countries.name, `%${filters.search}%`)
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

    const destinationsData = await query.orderBy(asc(destinations.name))

    return { success: true, data: destinationsData }
  } catch (error) {
    console.error('Error fetching destinations:', error)
    return { success: false, error: 'Failed to fetch destinations' }
  }
}

export async function getDestinationById(id: string) {
  try {
    const destinationData = await db
      .select({
        id: destinations.id,
        name: destinations.name,
        description: destinations.description,
        countryId: destinations.countryId,
        latitude: destinations.latitude,
        longitude: destinations.longitude,
        images: destinations.images,
        highlights: destinations.highlights,
        bestTimeToVisit: destinations.bestTimeToVisit,
        averageCost: destinations.averageCost,
        createdAt: destinations.createdAt,
        updatedAt: destinations.updatedAt,
        // Country info
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
        countryDescription: countries.description,
        countryCurrency: countries.currency,
        countryLanguage: countries.language,
        countryTimezone: countries.timezone,
      })
      .from(destinations)
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(destinations.id, id))
      .limit(1)

    if (destinationData.length === 0) {
      return { success: false, error: 'Destination not found' }
    }

    return { success: true, data: destinationData[0] }
  } catch (error) {
    console.error('Error fetching destination:', error)
    return { success: false, error: 'Failed to fetch destination' }
  }
}

export async function getDestinationWithStats(id: string) {
  try {
    const destinationData = await db
      .select({
        id: destinations.id,
        name: destinations.name,
        description: destinations.description,
        countryId: destinations.countryId,
        latitude: destinations.latitude,
        longitude: destinations.longitude,
        images: destinations.images,
        highlights: destinations.highlights,
        bestTimeToVisit: destinations.bestTimeToVisit,
        averageCost: destinations.averageCost,
        createdAt: destinations.createdAt,
        updatedAt: destinations.updatedAt,
        // Country info
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
      })
      .from(destinations)
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(destinations.id, id))
      .limit(1)

    if (destinationData.length === 0) {
      return { success: false, error: 'Destination not found' }
    }

    const destination = destinationData[0]

    // Get guide count
    const guideCount = await db
      .select({ count: count() })
      .from(guides)
      .where(eq(guides.destinationId, destination.id))

    // Get average rating
    const avgRating = await db
      .select({ avg: sql<number>`avg(${guides.viewCount})` })
      .from(guides)
      .where(eq(guides.destinationId, destination.id))

    return {
      success: true,
      data: {
        ...destination,
        guideCount: guideCount[0]?.count || 0,
        avgRating: avgRating[0]?.avg || 0,
      }
    }
  } catch (error) {
    console.error('Error fetching destination with stats:', error)
    return { success: false, error: 'Failed to fetch destination' }
  }
}

export async function searchDestinations(query: string) {
  try {
    const destinationsData = await db
      .select({
        id: destinations.id,
        name: destinations.name,
        description: destinations.description,
        images: destinations.images,
        // Country info
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
      })
      .from(destinations)
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(
        or(
          like(destinations.name, `%${query}%`),
          like(destinations.description, `%${query}%`),
          like(countries.name, `%${query}%`)
        )
      )
      .orderBy(asc(destinations.name))

    return { success: true, data: destinationsData }
  } catch (error) {
    console.error('Error searching destinations:', error)
    return { success: false, error: 'Failed to search destinations' }
  }
}

export async function getDestinationsByCountry(countryId: string) {
  try {
    const destinationsData = await db
      .select({
        id: destinations.id,
        name: destinations.name,
        description: destinations.description,
        images: destinations.images,
        highlights: destinations.highlights,
        bestTimeToVisit: destinations.bestTimeToVisit,
        averageCost: destinations.averageCost,
        createdAt: destinations.createdAt,
      })
      .from(destinations)
      .where(eq(destinations.countryId, countryId))
      .orderBy(asc(destinations.name))

    return { success: true, data: destinationsData }
  } catch (error) {
    console.error('Error fetching country destinations:', error)
    return { success: false, error: 'Failed to fetch destinations' }
  }
}

export async function getPopularDestinations(limit: number = 6) {
  try {
    const destinationsData = await db
      .select({
        id: destinations.id,
        name: destinations.name,
        description: destinations.description,
        images: destinations.images,
        // Country info
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
      })
      .from(destinations)
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .orderBy(desc(destinations.createdAt))
      .limit(limit)

    return { success: true, data: destinationsData }
  } catch (error) {
    console.error('Error fetching popular destinations:', error)
    return { success: false, error: 'Failed to fetch destinations' }
  }
}
