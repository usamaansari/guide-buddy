import { config } from 'dotenv'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { countries, destinations, users, guides, reviews, itineraries, bookings } from './schema'

// Load environment variables from .env file
config()

// Create a fresh database connection for resetting
const connectionString = process.env.DATABASE_URL!
const client = postgres(connectionString, { prepare: false })
const db = drizzle(client, { schema: { countries, destinations, users, guides, reviews, itineraries, bookings } })

async function reset() {
  console.log('🔄 Resetting database...')

  try {
    // Delete all data in reverse order of dependencies
    console.log('🗑️  Clearing existing data...')
    
    await db.delete(bookings)
    await db.delete(reviews)
    await db.delete(itineraries)
    await db.delete(guides)
    await db.delete(destinations)
    await db.delete(countries)
    await db.delete(users)

    console.log('✅ Database cleared successfully!')
    console.log('🌱 Run "npm run db:seed" to populate with sample data')

  } catch (error) {
    console.error('❌ Error resetting database:', error)
    throw error
  }
}

// Run the reset function
reset()
  .then(() => {
    console.log('🔄 Reset completed!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ Reset failed:', error)
    process.exit(1)
  })
