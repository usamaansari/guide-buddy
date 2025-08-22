import { db } from '@/lib/db'
import { bookings, guides, users, destinations, countries } from '@/lib/db/schema'
import { eq, desc, count, and, like, sql, or, gte, lte, asc } from 'drizzle-orm'
import { auth } from '@/lib/auth'

export async function getAllBookings(filters?: {
  userId?: string
  guideId?: string
  status?: string
  startDate?: Date
  endDate?: Date
  limit?: number
  offset?: number
}) {
  try {
    let query = db
      .select({
        id: bookings.id,
        userId: bookings.userId,
        guideId: bookings.guideId,
        status: bookings.status,
        startDate: bookings.startDate,
        endDate: bookings.endDate,
        numberOfPeople: bookings.numberOfPeople,
        totalAmount: bookings.totalAmount,
        paymentStatus: bookings.paymentStatus,
        specialRequests: bookings.specialRequests,
        createdAt: bookings.createdAt,
        updatedAt: bookings.updatedAt,
        // User info
        userName: users.name,
        userEmail: users.email,
        userImage: users.image,
        // Guide info
        guideTitle: guides.title,
        guideDescription: guides.description,
        guideImages: guides.images,
        // Destination info
        destinationName: destinations.name,
        countryName: countries.name,
        countryFlag: countries.flag,
      })
      .from(bookings)
      .innerJoin(users, eq(bookings.userId, users.id))
      .innerJoin(guides, eq(bookings.guideId, guides.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))

    // Apply filters
    if (filters?.userId) {
      query = query.where(eq(bookings.userId, filters.userId))
    }

    if (filters?.guideId) {
      query = query.where(eq(bookings.guideId, filters.guideId))
    }

    if (filters?.status) {
      query = query.where(eq(bookings.status, filters.status))
    }

    if (filters?.startDate) {
      query = query.where(gte(bookings.startDate, filters.startDate))
    }

    if (filters?.endDate) {
      query = query.where(lte(bookings.endDate, filters.endDate))
    }

    // Apply pagination
    if (filters?.limit) {
      query = query.limit(filters.limit)
    }

    if (filters?.offset) {
      query = query.offset(filters.offset)
    }

    const bookingsData = await query.orderBy(desc(bookings.createdAt))

    return { success: true, data: bookingsData }
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return { success: false, error: 'Failed to fetch bookings' }
  }
}

export async function getBookingById(id: string) {
  try {
    const bookingData = await db
      .select({
        id: bookings.id,
        userId: bookings.userId,
        guideId: bookings.guideId,
        status: bookings.status,
        startDate: bookings.startDate,
        endDate: bookings.endDate,
        numberOfPeople: bookings.numberOfPeople,
        totalAmount: bookings.totalAmount,
        paymentStatus: bookings.paymentStatus,
        specialRequests: bookings.specialRequests,
        createdAt: bookings.createdAt,
        updatedAt: bookings.updatedAt,
        // User info
        userName: users.name,
        userEmail: users.email,
        userImage: users.image,
        // Guide info
        guideTitle: guides.title,
        guideDescription: guides.description,
        guideImages: guides.images,
        guideDuration: guides.duration,
        guideDifficulty: guides.difficulty,
        // Destination info
        destinationName: destinations.name,
        destinationDescription: destinations.description,
        countryName: countries.name,
        countryCode: countries.code,
        countryFlag: countries.flag,
      })
      .from(bookings)
      .innerJoin(users, eq(bookings.userId, users.id))
      .innerJoin(guides, eq(bookings.guideId, guides.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(bookings.id, id))
      .limit(1)

    if (bookingData.length === 0) {
      return { success: false, error: 'Booking not found' }
    }

    return { success: true, data: bookingData[0] }
  } catch (error) {
    console.error('Error fetching booking:', error)
    return { success: false, error: 'Failed to fetch booking' }
  }
}

export async function createBooking(data: {
  guideId: string
  startDate: Date
  endDate: Date
  numberOfPeople: number
  totalAmount: number
  specialRequests?: string
}) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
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
      return { success: false, error: 'Guide is not available for booking' }
    }

    // Check for date conflicts
    const conflictingBookings = await db
      .select({ id: bookings.id })
      .from(bookings)
      .where(
        and(
          eq(bookings.guideId, data.guideId),
          eq(bookings.status, 'confirmed'),
          or(
            and(
              gte(bookings.startDate, data.startDate),
              lte(bookings.startDate, data.endDate)
            ),
            and(
              gte(bookings.endDate, data.startDate),
              lte(bookings.endDate, data.endDate)
            ),
            and(
              lte(bookings.startDate, data.startDate),
              gte(bookings.endDate, data.endDate)
            )
          )
        )
      )

    if (conflictingBookings.length > 0) {
      return { success: false, error: 'Selected dates are not available' }
    }

    const [booking] = await db
      .insert(bookings)
      .values({
        ...data,
        userId: session.user.id,
        status: 'pending',
        paymentStatus: 'pending',
      })
      .returning()

    return { success: true, data: booking }
  } catch (error) {
    console.error('Error creating booking:', error)
    return { success: false, error: 'Failed to create booking' }
  }
}

export async function updateBooking(id: string, data: Partial<{
  status: string
  paymentStatus: string
  specialRequests: string
}>) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user owns the booking or is admin
    const booking = await db
      .select({ userId: bookings.userId })
      .from(bookings)
      .where(eq(bookings.id, id))
      .limit(1)

    if (booking.length === 0) {
      return { success: false, error: 'Booking not found' }
    }

    if (booking[0].userId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    const [updatedBooking] = await db
      .update(bookings)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(bookings.id, id))
      .returning()

    return { success: true, data: updatedBooking }
  } catch (error) {
    console.error('Error updating booking:', error)
    return { success: false, error: 'Failed to update booking' }
  }
}

export async function cancelBooking(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    // Check if user owns the booking or is admin
    const booking = await db
      .select({ userId: bookings.userId, status: bookings.status })
      .from(bookings)
      .where(eq(bookings.id, id))
      .limit(1)

    if (booking.length === 0) {
      return { success: false, error: 'Booking not found' }
    }

    if (booking[0].userId !== session.user.id && session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    if (booking[0].status === 'cancelled') {
      return { success: false, error: 'Booking is already cancelled' }
    }

    if (booking[0].status === 'completed') {
      return { success: false, error: 'Cannot cancel completed booking' }
    }

    const [updatedBooking] = await db
      .update(bookings)
      .set({
        status: 'cancelled',
        updatedAt: new Date(),
      })
      .where(eq(bookings.id, id))
      .returning()

    return { success: true, data: updatedBooking }
  } catch (error) {
    console.error('Error cancelling booking:', error)
    return { success: false, error: 'Failed to cancel booking' }
  }
}

export async function getUserBookings(userId: string) {
  try {
    const bookingsData = await db
      .select({
        id: bookings.id,
        guideId: bookings.guideId,
        status: bookings.status,
        startDate: bookings.startDate,
        endDate: bookings.endDate,
        numberOfPeople: bookings.numberOfPeople,
        totalAmount: bookings.totalAmount,
        paymentStatus: bookings.paymentStatus,
        createdAt: bookings.createdAt,
        // Guide info
        guideTitle: guides.title,
        guideImages: guides.images,
        // Destination info
        destinationName: destinations.name,
        countryName: countries.name,
        countryFlag: countries.flag,
      })
      .from(bookings)
      .innerJoin(guides, eq(bookings.guideId, guides.id))
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .innerJoin(countries, eq(destinations.countryId, countries.id))
      .where(eq(bookings.userId, userId))
      .orderBy(desc(bookings.createdAt))

    return { success: true, data: bookingsData }
  } catch (error) {
    console.error('Error fetching user bookings:', error)
    return { success: false, error: 'Failed to fetch bookings' }
  }
}

export async function getBookingStats() {
  try {
    const session = await auth()
    if (!session?.user?.id || session.user.role !== 'admin') {
      return { success: false, error: 'Unauthorized' }
    }

    const totalBookings = await db
      .select({ count: count() })
      .from(bookings)

    const pendingBookings = await db
      .select({ count: count() })
      .from(bookings)
      .where(eq(bookings.status, 'pending'))

    const confirmedBookings = await db
      .select({ count: count() })
      .from(bookings)
      .where(eq(bookings.status, 'confirmed'))

    const totalRevenue = await db
      .select({ sum: sql<number>`sum(${bookings.totalAmount})` })
      .from(bookings)
      .where(eq(bookings.paymentStatus, 'paid'))

    return {
      success: true,
      data: {
        totalBookings: totalBookings[0]?.count || 0,
        pendingBookings: pendingBookings[0]?.count || 0,
        confirmedBookings: confirmedBookings[0]?.count || 0,
        totalRevenue: totalRevenue[0]?.sum || 0,
      }
    }
  } catch (error) {
    console.error('Error fetching booking stats:', error)
    return { success: false, error: 'Failed to fetch booking stats' }
  }
}
