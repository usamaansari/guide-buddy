import { config } from 'dotenv'
import { db } from './index'

// Load environment variables from .env file
config()

async function testConnection() {
  try {
    console.log('🔍 Testing database connection...')
    console.log('📡 DATABASE_URL:', process.env.DATABASE_URL ? 'Set (hidden for security)' : 'Not set')
    
    // Try a simple query to test the connection
    const result = await db.execute('SELECT NOW() as current_time')
    console.log('✅ Database connection successful!')
    console.log('Current time from database:', result[0])
    
  } catch (error) {
    console.error('❌ Database connection failed:', error)
    
    // Check if DATABASE_URL is set
    if (!process.env.DATABASE_URL) {
      console.error('❌ DATABASE_URL environment variable is not set')
      console.log('💡 Please check your .env file and ensure DATABASE_URL is configured')
    } else {
      console.error('❌ DATABASE_URL is set but connection failed')
      console.log('💡 Please check your database credentials and connection string')
      console.log('🔍 Connection string preview:', process.env.DATABASE_URL?.substring(0, 50) + '...')
    }
  }
}

testConnection()
  .then(() => {
    console.log('🏁 Connection test completed')
    process.exit(0)
  })
  .catch((error) => {
    console.error('💥 Connection test failed:', error)
    process.exit(1)
  })
