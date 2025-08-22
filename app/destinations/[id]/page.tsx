import { getDestinationWithStats } from '@/lib/actions/destinations'
import { getAllGuides } from '@/lib/actions/guides'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ImageCarousel } from '@/components/media/image-carousel'
import { MapPin, Star, Clock, DollarSign, Calendar, Users } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface DestinationPageProps {
  params: Promise<{ id: string }>
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const { id } = await params

  // Fetch destination data
  const destinationResult = await getDestinationWithStats(id)
  if (!destinationResult.success) {
    notFound()
  }
  const destination = destinationResult.data

  // Fetch guides for this destination
  const guidesResult = await getAllGuides({
    destinationId: id,
    limit: 6,
  })
  const guides = guidesResult.success ? guidesResult.data : []

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex items-center space-x-4 mb-4">
            <Link href={`/countries/${destination.countryCode.toLowerCase()}`} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <span className="text-2xl">{destination.countryFlag}</span>
              <span>{destination.countryName}</span>
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{destination.name}</span>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{destination.name}</h1>
              <p className="text-gray-600 mb-6">{destination.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Guides</p>
                      <p className="font-medium">{destination.guideCount || 0}</p>
                    </div>
                  </div>
                </div>
                {destination.bestTimeToVisit && (
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Best Time</p>
                        <p className="font-medium">{destination.bestTimeToVisit}</p>
                      </div>
                    </div>
                  </div>
                )}
                {destination.averageCost && (
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Avg Cost</p>
                        <p className="font-medium">{destination.averageCost}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Rating</p>
                      <p className="font-medium">{destination.avgRating ? Number(destination.avgRating).toFixed(1) : 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-80">
              <Card>
                <CardHeader>
                  <CardTitle>Location Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{destination.countryName}</span>
                    </div>
                    {destination.latitude && destination.longitude && (
                      <div className="text-sm text-gray-600">
                        Coordinates: {destination.latitude}, {destination.longitude}
                      </div>
                    )}
                  </div>
                  <Button asChild className="w-full">
                    <Link href={`/destinations/${id}/guides`}>
                      View All Guides
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Images */}
        {destination.images && destination.images.length > 0 && (
          <div className="px-4 sm:px-0 mb-8">
            <ImageCarousel
              images={destination.images}
              title={`${destination.name} - Photos`}
              autoPlay={true}
              autoPlayInterval={5000}
            />
          </div>
        )}

        {/* Highlights */}
        {destination.highlights && destination.highlights.length > 0 && (
          <div className="px-4 sm:px-0 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Highlights</CardTitle>
                <CardDescription>
                  Must-see attractions and experiences in {destination.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {destination.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">{highlight}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Travel Guides */}
        <div className="px-4 sm:px-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Travel Guides</h2>
            <Button asChild>
              <Link href={`/destinations/${id}/guides`}>
                View All Guides
              </Link>
            </Button>
          </div>
          
          {guides.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-gray-600 mb-4">No guides available for this destination yet.</p>
                <Button asChild>
                  <Link href="/guides/create">
                    Create the First Guide
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide) => (
                <Card key={guide.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="relative aspect-video mb-3">
                      {guide.images && guide.images.length > 0 ? (
                        <ImageCarousel
                          images={guide.images}
                          title={guide.title}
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
                        <CardTitle className="text-lg line-clamp-2 mb-2">{guide.title}</CardTitle>
                        <CardDescription className="line-clamp-2 mb-3">
                          {guide.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <span className="text-gray-600">By {guide.authorName}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{guide.viewCount || 0}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {guide.duration && (
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-500">{guide.duration} days</span>
                          </div>
                        )}
                        {guide.difficulty && (
                          <Badge variant="secondary" className="text-xs">
                            {guide.difficulty}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Button asChild className="w-full">
                      <Link href={`/guides/${guide.id}`}>
                        Read Guide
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
