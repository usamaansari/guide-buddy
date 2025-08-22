import { db } from '@/lib/db'
import { guides, destinations, countries, users, reviews, itineraries } from '@/lib/db/schema'
import { eq, desc, count, and, like, sql, or, gte, lte, asc } from 'drizzle-orm'
import { auth } from '@/lib/auth'

export async function getAllGuides(filters?: {
  destinationId?: string
  countryId?: string
  difficulty?: string
  duration?: number
  search?: string
  limit?: number
  offset?: number
}) {
  try {
    let query = db
      .select({
        id: guides.id,
        title: guides.title,
        description: guides.description,
        content: guides.content,
        authorId: guides.authorId,
        destinationId: guides.destinationId,
        images: guides.images,
        tags: guides.tags,
        difficulty: guides.difficulty,
        duration: guides.duration,
        cost: guides.cost,
        isPublished: guides.isPublished,
        isFeatured: guides.isFeatured,
        viewCount: guides.viewCount,
        createdAt: guides.createdAt,
        updatedAt: guides.updatedAt,
        // Author info
        authorName: users.name,
        authorImage: users.image,
        // Destination info
        destinationName: destinations.name,
        destinationDescription: destinations.description,
        destinationImages: destinations.images,
        // Country info
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
      })
      .from(guides)
      .innerJoin(users, eq(guides.authorId, users.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(guides.isPublished, true))

    // Apply filters
    if (filters?.destinationId) {
      query = query.where(eq(guides.destinationId, filters.destinationId))
    }

    if (filters?.countryId) {
      query = query.where(eq(destinations.countryId, filters.countryId))
    }

    if (filters?.difficulty && filters.difficulty !== 'all') {
      query = query.where(eq(guides.difficulty, filters.difficulty))
    }

    if (filters?.duration) {
      query = query.where(gte(guides.duration, filters.duration))
    }

    if (filters?.search) {
      query = query.where(
        or(
          like(guides.title, `%${filters.search}%`),
          like(guides.description, `%${filters.search}%`),
          like(guides.content, `%${filters.search}%`),
          like(destinations.name, `%${filters.search}%`),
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

    const guidesData = await query.orderBy(desc(guides.createdAt))

    return { success: true, data: guidesData }
  } catch (error) {
    console.error('Error fetching guides:', error)
    return { success: false, error: 'Failed to fetch guides' }
  }
}

export async function getGuideById(id: string) {
  try {
    const guideData = await db
      .select({
        id: guides.id,
        title: guides.title,
        description: guides.description,
        content: guides.content,
        authorId: guides.authorId,
        destinationId: guides.destinationId,
        images: guides.images,
        tags: guides.tags,
        difficulty: guides.difficulty,
        duration: guides.duration,
        cost: guides.cost,
        isPublished: guides.isPublished,
        isFeatured: guides.isFeatured,
        viewCount: guides.viewCount,
        createdAt: guides.createdAt,
        updatedAt: guides.updatedAt,
        // Author info
        authorName: users.name,
        authorImage: users.image,
        authorEmail: users.email,
        // Destination info
        destinationName: destinations.name,
        destinationDescription: destinations.description,
        destinationImages: destinations.images,
        destinationLatitude: destinations.latitude,
        destinationLongitude: destinations.longitude,
        // Country info
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
      })
      .from(guides)
      .innerJoin(users, eq(guides.authorId, users.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(guides.id, id))
      .limit(1)

    if (guideData.length === 0) {
      return { success: false, error: 'Guide not found' }
    }

    // Increment view count
    await db
      .update(guides)
      .set({ viewCount: sql`${guides.viewCount} + 1` })
      .where(eq(guides.id, id))

    return { success: true, data: guideData[0] }
  } catch (error) {
    console.error('Error fetching guide:', error)
    return { success: false, error: 'Failed to fetch guide' }
  }
}

export async function createGuide(data: {
  title: string
  description: string
  content: string
  destinationId: string
  images?: string[]
  tags?: string[]
  difficulty?: string
  duration?: number
  cost?: string
}) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    const [guide] = await db
      .insert(guides)
      .values({
        ...data,
        authorId: session.user.id,
        isPublished: false,
        viewCount: 0,
      })
      .returning()

    return { success: true, data: guide }
  } catch (error) {
    console.error('Error creating guide:', error)
    return { success: false, error: 'Failed to create guide' }
  }
}

export async function updateGuide(id: string, data: Partial<{
  title: string
  description: string
  content: string
  destinationId: string
  images: string[]
  tags: string[]
  difficulty: string
  duration: number
  cost: string
  isPublished: boolean
}>) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user owns the guide or is admin
    const guide = await db
      .select({ authorId: guides.authorId })
      .from(guides)
      .where(eq(guides.id, id))
      .limit(1)

    if (guide.length === 0) {
      return { success: false, error: 'Guide not found' }
    }

    if (guide[0].authorId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    const [updatedGuide] = await db
      .update(guides)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(guides.id, id))
      .returning()

    return { success: true, data: updatedGuide }
  } catch (error) {
    console.error('Error updating guide:', error)
    return { success: false, error: 'Failed to update guide' }
  }
}

export async function deleteGuide(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user owns the guide or is admin
    const guide = await db
      .select({ authorId: guides.authorId })
      .from(guides)
      .where(eq(guides.id, id))
      .limit(1)

    if (guide.length === 0) {
      return { success: false, error: 'Guide not found' }
    }

    if (guide[0].authorId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    await db.delete(guides).where(eq(guides.id, id))

    return { success: true }
  } catch (error) {
    console.error('Error deleting guide:', error)
    return { success: false, error: 'Failed to delete guide' }
  }
}

export async function getGuidesByAuthor(authorId: string) {
  try {
    const guidesData = await db
      .select({
        id: guides.id,
        title: guides.title,
        description: guides.description,
        images: guides.images,
        difficulty: guides.difficulty,
        duration: guides.duration,
        isPublished: guides.isPublished,
        viewCount: guides.viewCount,
        createdAt: guides.createdAt,
        // Destination info
        destinationName: destinations.name,
        countryName: countries.name,
        countryFlag: countries.flag,
      })
      .from(guides)
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(guides.authorId, authorId))
      .orderBy(desc(guides.createdAt))

    return { success: true, data: guidesData }
  } catch (error) {
    console.error('Error fetching author guides:', error)
    return { success: false, error: 'Failed to fetch guides' }
  }
}

export async function getFeaturedGuides(limit: number = 6) {
  try {
    const guidesData = await db
      .select({
        id: guides.id,
        title: guides.title,
        description: guides.description,
        images: guides.images,
        difficulty: guides.difficulty,
        duration: guides.duration,
        viewCount: guides.viewCount,
        createdAt: guides.createdAt,
        // Author info
        authorName: users.name,
        authorImage: users.image,
        // Destination info
        destinationName: destinations.name,
        countryName: countries.name,
        countryFlag: countries.flag,
      })
      .from(guides)
      .innerJoin(users, eq(guides.authorId, users.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(and(eq(guides.isPublished, true), eq(guides.isFeatured, true)))
      .orderBy(desc(guides.viewCount))
      .limit(limit)

    return { success: true, data: guidesData }
  } catch (error) {
    console.error('Error fetching featured guides:', error)
    return { success: false, error: 'Failed to fetch featured guides' }
  }
}
