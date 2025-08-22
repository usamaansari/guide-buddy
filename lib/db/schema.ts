import { pgTable, text, timestamp, uuid, integer, boolean, jsonb, decimal, index } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

// Users table
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  image: text('image'),
  password: text('password'),
  role: text('role', { enum: ['admin', 'traveler', 'guide'] }).default('traveler').notNull(),
  emailVerified: timestamp('email_verified', { mode: 'date' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  emailIdx: index('email_idx').on(table.email),
  roleIdx: index('role_idx').on(table.role),
}))

// Countries table
export const countries = pgTable('countries', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  code: text('code').notNull().unique(),
  flag: text('flag'),
  description: text('description'),
  currency: text('currency'),
  language: text('language'),
  timezone: text('timezone'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  nameIdx: index('country_name_idx').on(table.name),
  codeIdx: index('country_code_idx').on(table.code),
}))

// Destinations table
export const destinations = pgTable('destinations', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description'),
  countryId: uuid('country_id').references(() => countries.id, { onDelete: 'cascade' }).notNull(),
  latitude: decimal('latitude', { precision: 10, scale: 8 }),
  longitude: decimal('longitude', { precision: 11, scale: 8 }),
  images: jsonb('images').$type<string[]>(),
  highlights: jsonb('highlights').$type<string[]>(),
  bestTimeToVisit: text('best_time_to_visit'),
  averageCost: text('average_cost'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  nameIdx: index('destination_name_idx').on(table.name),
  countryIdx: index('destination_country_idx').on(table.countryId),
}))

// Travel guides table
export const guides = pgTable('guides', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  description: text('description'),
  content: text('content').notNull(),
  authorId: uuid('author_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  destinationId: uuid('destination_id').references(() => destinations.id, { onDelete: 'cascade' }).notNull(),
  images: jsonb('images').$type<string[]>(),
  tags: jsonb('tags').$type<string[]>(),
  difficulty: text('difficulty', { enum: ['easy', 'moderate', 'hard'] }).default('moderate'),
  duration: integer('duration'), // in days
  cost: text('cost'),
  isPublished: boolean('is_published').default(false).notNull(),
  isFeatured: boolean('is_featured').default(false).notNull(),
  viewCount: integer('view_count').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  titleIdx: index('guide_title_idx').on(table.title),
  authorIdx: index('guide_author_idx').on(table.authorId),
  destinationIdx: index('guide_destination_idx').on(table.destinationId),
  publishedIdx: index('guide_published_idx').on(table.isPublished),
}))

// Itineraries table
export const itineraries = pgTable('itineraries', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  description: text('description'),
  guideId: uuid('guide_id').references(() => guides.id, { onDelete: 'cascade' }).notNull(),
  days: jsonb('days').$type<Array<{
    day: number
    activities: Array<{
      time: string
      activity: string
      location: string
      description: string
    }>
  }>>(),
  totalCost: decimal('total_cost', { precision: 10, scale: 2 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  titleIdx: index('itinerary_title_idx').on(table.title),
  guideIdx: index('itinerary_guide_idx').on(table.guideId),
}))

// Bookings table
export const bookings = pgTable('bookings', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  guideId: uuid('guide_id').references(() => guides.id, { onDelete: 'cascade' }).notNull(),
  status: text('status', { enum: ['pending', 'confirmed', 'cancelled', 'completed'] }).default('pending').notNull(),
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date').notNull(),
  numberOfPeople: integer('number_of_people').default(1).notNull(),
  totalAmount: decimal('total_amount', { precision: 10, scale: 2 }).notNull(),
  paymentStatus: text('payment_status', { enum: ['pending', 'paid', 'refunded'] }).default('pending').notNull(),
  specialRequests: text('special_requests'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  userIdx: index('booking_user_idx').on(table.userId),
  guideIdx: index('booking_guide_idx').on(table.guideId),
  statusIdx: index('booking_status_idx').on(table.status),
  dateIdx: index('booking_date_idx').on(table.startDate),
}))

// Reviews table
export const reviews = pgTable('reviews', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  guideId: uuid('guide_id').references(() => guides.id, { onDelete: 'cascade' }).notNull(),
  rating: integer('rating').notNull(), // 1-5 stars
  title: text('title'),
  comment: text('comment'),
  images: jsonb('images').$type<string[]>(),
  isVerified: boolean('is_verified').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  userIdx: index('review_user_idx').on(table.userId),
  guideIdx: index('review_guide_idx').on(table.guideId),
  ratingIdx: index('review_rating_idx').on(table.rating),
}))

// Media uploads table
export const media = pgTable('media', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  fileName: text('file_name').notNull(),
  fileUrl: text('file_url').notNull(),
  fileType: text('file_type').notNull(),
  fileSize: integer('file_size').notNull(),
  mimeType: text('mime_type').notNull(),
  uploadedAt: timestamp('uploaded_at').defaultNow().notNull(),
}, (table) => ({
  userIdx: index('media_user_idx').on(table.userId),
  fileTypeIdx: index('media_file_type_idx').on(table.fileType),
}))

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  guides: many(guides),
  bookings: many(bookings),
  reviews: many(reviews),
  media: many(media),
}))

export const countriesRelations = relations(countries, ({ many }) => ({
  destinations: many(destinations),
}))

export const destinationsRelations = relations(destinations, ({ one, many }) => ({
  country: one(countries, {
    fields: [destinations.countryId],
    references: [countries.id],
  }),
  guides: many(guides),
}))

export const guidesRelations = relations(guides, ({ one, many }) => ({
  author: one(users, {
    fields: [guides.authorId],
    references: [users.id],
  }),
  destination: one(destinations, {
    fields: [guides.destinationId],
    references: [destinations.id],
  }),
  itineraries: many(itineraries),
  bookings: many(bookings),
  reviews: many(reviews),
}))

export const itinerariesRelations = relations(itineraries, ({ one }) => ({
  guide: one(guides, {
    fields: [itineraries.guideId],
    references: [guides.id],
  }),
}))

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, {
    fields: [bookings.userId],
    references: [users.id],
  }),
  guide: one(guides, {
    fields: [bookings.guideId],
    references: [guides.id],
  }),
}))

export const reviewsRelations = relations(reviews, ({ one }) => ({
  user: one(users, {
    fields: [reviews.userId],
    references: [users.id],
  }),
  guide: one(guides, {
    fields: [reviews.guideId],
    references: [guides.id],
  }),
}))

export const mediaRelations = relations(media, ({ one }) => ({
  user: one(users, {
    fields: [media.userId],
    references: [users.id],
  }),
}))
