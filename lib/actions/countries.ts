import { db } from '@/lib/db'
import { countries, destinations, guides } from '@/lib/db/schema'
import { eq, desc, count, and, like, sql, or } from 'drizzle-orm'

export async function getAllCountries() {
  try {
    const countriesData = await db
      .select({
        id: countries.id,
        name: countries.name,
        code: countries.code,
        flag: countries.flag,
        description: countries.description,
        currency: countries.currency,
        language: countries.language,
        timezone: countries.timezone,
        createdAt: countries.createdAt,
        updatedAt: countries.updatedAt,
      })
      .from(countries)
      .orderBy(countries.name)

    return { success: true, data: countriesData }
  } catch (error) {
    console.error('Error fetching countries:', error)
    return { success: false, error: 'Failed to fetch countries' }
  }
}

export async function getCountryByCode(code: string) {
  try {
    const countryData = await db
      .select({
        id: countries.id,
        name: countries.name,
        code: countries.code,
        flag: countries.flag,
        description: countries.description,
        currency: countries.currency,
        language: countries.language,
        timezone: countries.timezone,
        createdAt: countries.createdAt,
        updatedAt: countries.updatedAt,
      })
      .from(countries)
      .where(eq(countries.code, code.toUpperCase()))
      .limit(1)

    if (countryData.length === 0) {
      return { success: false, error: 'Country not found' }
    }

    return { success: true, data: countryData[0] }
  } catch (error) {
    console.error('Error fetching country:', error)
    return { success: false, error: 'Failed to fetch country' }
  }
}

export async function getCountryWithStats(code: string) {
  try {
    const countryData = await db
      .select({
        id: countries.id,
        name: countries.name,
        code: countries.code,
        flag: countries.flag,
        description: countries.description,
        currency: countries.currency,
        language: countries.language,
        timezone: countries.timezone,
        createdAt: countries.createdAt,
        updatedAt: countries.updatedAt,
      })
      .from(countries)
      .where(eq(countries.code, code.toUpperCase()))
      .limit(1)

    if (countryData.length === 0) {
      return { success: false, error: 'Country not found' }
    }

    const country = countryData[0]

    // Get destination count
    const destinationCount = await db
      .select({ count: count() })
      .from(destinations)
      .where(eq(destinations.countryId, country.id))

    // Get guide count
    const guideCount = await db
      .select({ count: count() })
      .from(guides)
      .innerJoin(destinations, eq(guides.destinationId, destinations.id))
      .where(eq(destinations.countryId, country.id))

    return {
      success: true,
      data: {
        ...country,
        destinationCount: destinationCount[0]?.count || 0,
        guideCount: guideCount[0]?.count || 0,
      }
    }
  } catch (error) {
    console.error('Error fetching country with stats:', error)
    return { success: false, error: 'Failed to fetch country' }
  }
}

export async function searchCountries(query: string) {
  try {
    const countriesData = await db
      .select({
        id: countries.id,
        name: countries.name,
        code: countries.code,
        flag: countries.flag,
        description: countries.description,
        currency: countries.currency,
        language: countries.language,
        timezone: countries.timezone,
      })
      .from(countries)
      .where(
        or(
          like(countries.name, `%${query}%`),
          like(countries.description, `%${query}%`)
        )
      )
      .orderBy(countries.name)

    return { success: true, data: countriesData }
  } catch (error) {
    console.error('Error searching countries:', error)
    return { success: false, error: 'Failed to search countries' }
  }
}
