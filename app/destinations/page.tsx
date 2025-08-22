import { getAllDestinations } from '@/lib/actions/destinations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, MapPin, Star, Clock, DollarSign } from 'lucide-react'
import Link from 'next/link'
import { ImageCarousel } from '@/components/media/image-carousel'

interface DestinationsPageProps {
  searchParams: Promise<{
    search?: string
    country?: string
  }>
}

export default async function DestinationsPage({ searchParams }: DestinationsPageProps) {
  const params = await searchParams
  
  // Fetch destinations from database
  const destinationsResult = await getAllDestinations({
    search: params.search,
    countryId: params.country,
    limit: 20,
  })
  
  const destinations = destinationsResult.success ? destinationsResult.data : []

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Destinations</h1>
              <p className="mt-1 text-sm text-gray-600">
                Explore amazing places around the world
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Button asChild>
                <Link href="/guides/create">
                  Create Guide
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="px-4 sm:px-0 mb-6">
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <form className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    name="search"
                    placeholder="Search destinations..."
                    className="pl-10"
                    defaultValue={params.search}
                  />
                </div>
              </div>
              <Button type="submit" variant="outline">
                Search
              </Button>
            </form>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="px-4 sm:px-0">
          {destinations.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">No destinations found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.map((destination) => (
                <Card key={destination.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="relative aspect-video mb-3">
                      {destination.images && destination.images.length > 0 ? (
                        <ImageCarousel
                          images={destination.images}
                          title={destination.name}
                          showControls={false}
                          showIndicators={false}
                          autoPlay={false}
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
                          <MapPin className="h-8 w-8 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{destination.name}</CardTitle>
                        <CardDescription className="line-clamp-2 mb-3">
                          {destination.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <span className="text-gray-500">{destination.countryFlag}</span>
                        <span className="text-gray-600">{destination.countryName}</span>
                      </div>
                      {destination.highlights && destination.highlights.length > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          {destination.highlights.length} highlights
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      {destination.bestTimeToVisit && (
                        <div>
                          <span className="text-gray-500">Best Time:</span>
                          <p className="font-medium">{destination.bestTimeToVisit}</p>
                        </div>
                      )}
                      {destination.averageCost && (
                        <div>
                          <span className="text-gray-500">Avg Cost:</span>
                          <p className="font-medium">{destination.averageCost}</p>
                        </div>
                      )}
                    </div>

                    <Button asChild className="w-full">
                      <Link href={`/destinations/${destination.id}`}>
                        Explore Destination
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
