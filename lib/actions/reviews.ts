import { db } from '@/lib/db'
import { reviews, guides, users, destinations, countries } from '@/lib/db/schema'
import { eq, desc, count, and, like, sql, or, asc, avg } from 'drizzle-orm'
import { auth } from '@/lib/auth'

export async function getAllReviews(filters?: {
  guideId?: string
  userId?: string
  rating?: number
  isVerified?: boolean
  limit?: number
  offset?: number
}) {
  try {
    let query = db
      .select({
        id: reviews.id,
        userId: reviews.userId,
        guideId: reviews.guideId,
        rating: reviews.rating,
        title: reviews.title,
        comment: reviews.comment,
        images: reviews.images,
        isVerified: reviews.isVerified,
        createdAt: reviews.createdAt,
        updatedAt: reviews.updatedAt,
        // User info
        userName: users.name,
        userImage: users.image,
        // Guide info
        guideTitle: guides.title,
        // Destination info
        destinationName: destinations.name,
        countryName: countries.name,
        countryFlag: countries.flag,
      })
      .from(reviews)
      .innerJoin(users, eq(reviews.userId, users.id))
      .innerJoin(guides, eq(reviews.guideId, guides.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))

    // Apply filters
    if (filters?.guideId) {
      query = query.where(eq(reviews.guideId, filters.guideId))
    }

    if (filters?.userId) {
      query = query.where(eq(reviews.userId, filters.userId))
    }

    if (filters?.rating) {
      query = query.where(eq(reviews.rating, filters.rating))
    }

    if (filters?.isVerified !== undefined) {
      query = query.where(eq(reviews.isVerified, filters.isVerified))
    }

    // Apply pagination
    if (filters?.limit) {
      query = query.limit(filters.limit)
    }

    if (filters?.offset) {
      query = query.offset(filters.offset)
    }

    const reviewsData = await query.orderBy(desc(reviews.createdAt))

    return { success: true, data: reviewsData }
  } catch (error) {
    console.error('Error fetching reviews:', error)
    return { success: false, error: 'Failed to fetch reviews' }
  }
}

export async function getReviewById(id: string) {
  try {
    const reviewData = await db
      .select({
        id: reviews.id,
        userId: reviews.userId,
        guideId: reviews.guideId,
        rating: reviews.rating,
        title: reviews.title,
        comment: reviews.comment,
        images: reviews.images,
        isVerified: reviews.isVerified,
        createdAt: reviews.createdAt,
        updatedAt: reviews.updatedAt,
        // User info
        userName: users.name,
        userImage: users.image,
        userEmail: users.email,
        // Guide info
        guideTitle: guides.title,
        guideDescription: guides.description,
        // Destination info
        destinationName: destinations.name,
        countryName: countries.name,
        countryFlag: countries.flag,
      })
      .from(reviews)
      .innerJoin(users, eq(reviews.userId, users.id))
      .innerJoin(guides, eq(reviews.guideId, guides.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(reviews.id, id))
      .limit(1)

    if (reviewData.length === 0) {
      return { success: false, error: 'Review not found' }
    }

    return { success: true, data: reviewData[0] }
  } catch (error) {
    console.error('Error fetching review:', error)
    return { success: false, error: 'Failed to fetch review' }
  }
}

export async function createReview(data: {
  guideId: string
  rating: number
  title?: string
  comment?: string
  images?: string[]
}) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user has already reviewed this guide
    const existingReview = await db
      .select({ id: reviews.id })
      .from(reviews)
      .where(and(eq(reviews.guideId, data.guideId), eq(reviews.userId, session.user.id)))
      .limit(1)

    if (existingReview.length > 0) {
      return { success: false, error: 'You have already reviewed this guide' }
    }

    // Check if guide exists and is published
    const guide = await db
      .select({ isPublished: guides.isPublished })
      .from(guides)
      .where(eq(guides.id, data.guideId))
      .limit(1)

    if (guide.length === 0) {
      return { success: false, error: 'Guide not found' }
    }

    if (!guide[0].isPublished) {
      return { success: false, error: 'Cannot review unpublished guide' }
    }

    // Validate rating
    if (data.rating < 1 || data.rating > 5) {
      return { success: false, error: 'Rating must be between 1 and 5' }
    }

    const [review] = await db
      .insert(reviews)
      .values({
        ...data,
        userId: session.user.id,
        isVerified: false,
      })
      .returning()

    return { success: true, data: review }
  } catch (error) {
    console.error('Error creating review:', error)
    return { success: false, error: 'Failed to create review' }
  }
}

export async function updateReview(id: string, data: Partial<{
  rating: number
  title: string
  comment: string
  images: string[]
}>) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user owns the review or is admin
    const review = await db
      .select({ userId: reviews.userId })
      .from(reviews)
      .where(eq(reviews.id, id))
      .limit(1)

    if (review.length === 0) {
      return { success: false, error: 'Review not found' }
    }

    if (review[0].userId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    // Validate rating if provided
    if (data.rating && (data.rating < 1 || data.rating > 5)) {
      return { success: false, error: 'Rating must be between 1 and 5' }
    }

    const [updatedReview] = await db
      .update(reviews)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(reviews.id, id))
      .returning()

    return { success: true, data: updatedReview }
  } catch (error) {
    console.error('Error updating review:', error)
    return { success: false, error: 'Failed to update review' }
  }
}

export async function deleteReview(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user owns the review or is admin
    const review = await db
      .select({ userId: reviews.userId })
      .from(reviews)
      .where(eq(reviews.id, id))
      .limit(1)

    if (review.length === 0) {
      return { success: false, error: 'Review not found' }
    }

    if (review[0].userId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    await db.delete(reviews).where(eq(reviews.id, id))

    return { success: true }
  } catch (error) {
    console.error('Error deleting review:', error)
    return { success: false, error: 'Failed to delete review' }
  }
}

export async function getReviewsByGuide(guideId: string, limit?: number) {
  try {
    let query = db
      .select({
        id: reviews.id,
        userId: reviews.userId,
        rating: reviews.rating,
        title: reviews.title,
        comment: reviews.comment,
        images: reviews.images,
        isVerified: reviews.isVerified,
        createdAt: reviews.createdAt,
        // User info
        userName: users.name,
        userImage: users.image,
      })
      .from(reviews)
      .innerJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.guideId, guideId))

    if (limit) {
      query = query.limit(limit)
    }

    const reviewsData = await query.orderBy(desc(reviews.createdAt))

    return { success: true, data: reviewsData }
  } catch (error) {
    console.error('Error fetching guide reviews:', error)
    return { success: false, error: 'Failed to fetch reviews' }
  }
}

export async function getGuideRatingStats(guideId: string) {
  try {
    const ratingStats = await db
      .select({
        avgRating: avg(reviews.rating),
        totalReviews: count(),
        rating1: count(sql`CASE WHEN ${reviews.rating} = 1 THEN 1 END`),
        rating2: count(sql`CASE WHEN ${reviews.rating} = 2 THEN 1 END`),
        rating3: count(sql`CASE WHEN ${reviews.rating} = 3 THEN 1 END`),
        rating4: count(sql`CASE WHEN ${reviews.rating} = 4 THEN 1 END`),
        rating5: count(sql`CASE WHEN ${reviews.rating} = 5 THEN 1 END`),
      })
      .from(reviews)
      .where(eq(reviews.guideId, guideId))

    const stats = ratingStats[0]
    if (!stats) {
      return {
        success: true,
        data: {
          avgRating: 0,
          totalReviews: 0,
          ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
        }
      }
    }

    return {
      success: true,
      data: {
        avgRating: Number(stats.avgRating) || 0,
        totalReviews: stats.totalReviews || 0,
        ratingDistribution: {
          1: stats.rating1 || 0,
          2: stats.rating2 || 0,
          3: stats.rating3 || 0,
          4: stats.rating4 || 0,
          5: stats.rating5 || 0,
        }
      }
    }
  } catch (error) {
    console.error('Error fetching guide rating stats:', error)
    return { success: false, error: 'Failed to fetch rating stats' }
  }
}

export async function getUserReviews(userId: string) {
  try {
    const reviewsData = await db
      .select({
        id: reviews.id,
        guideId: reviews.guideId,
        rating: reviews.rating,
        title: reviews.title,
        comment: reviews.comment,
        isVerified: reviews.isVerified,
        createdAt: reviews.createdAt,
        // Guide info
        guideTitle: guides.title,
        // Destination info
        destinationName: destinations.name,
        countryName: countries.name,
        countryFlag: countries.flag,
      })
      .from(reviews)
      .innerJoin(guides, eq(reviews.guideId, guides.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(reviews.userId, userId))
      .orderBy(desc(reviews.createdAt))

    return { success: true, data: reviewsData }
  } catch (error) {
    console.error('Error fetching user reviews:', error)
    return { success: false, error: 'Failed to fetch reviews' }
  }
}

export async function verifyReview(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id || session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    const [updatedReview] = await db
      .update(reviews)
      .set({
        isVerified: true,
        updatedAt: new Date(),
      })
      .where(eq(reviews.id, id))
      .returning()

    return { success: true, data: updatedReview }
  } catch (error) {
    console.error('Error verifying review:', error)
    return { success: false, error: 'Failed to verify review' }
  }
}
