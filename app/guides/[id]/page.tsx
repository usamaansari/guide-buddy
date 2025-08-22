import { getGuideById } from '@/lib/actions/guides'
import { getReviewsByGuide, getGuideRatingStats } from '@/lib/actions/reviews'
import { getItinerariesByGuide } from '@/lib/actions/itineraries'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ImageCarousel } from '@/components/media/image-carousel'
import { MapPin, Calendar, Star, Clock, User, DollarSign, Tag, Eye } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface GuidePageProps {
  params: Promise<{ id: string }>
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { id } = await params

  // Fetch guide data
  const guideResult = await getGuideById(id)
  if (!guideResult.success) {
    notFound()
  }
  const guide = guideResult.data

  // Fetch reviews
  const reviewsResult = await getReviewsByGuide(id, 5)
  const reviews = reviewsResult.success ? reviewsResult.data : []

  // Fetch rating stats
  const ratingStatsResult = await getGuideRatingStats(id)
  const ratingStats = ratingStatsResult.success ? ratingStatsResult.data : { avgRating: 0, totalReviews: 0, ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } }

  // Fetch itineraries
  const itinerariesResult = await getItinerariesByGuide(id)
  const itineraries = itinerariesResult.success ? itinerariesResult.data : []

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex items-center space-x-4 mb-4">
            <Link href={`/countries/${guide.countryCode.toLowerCase()}`} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <span className="text-2xl">{guide.countryFlag}</span>
              <span>{guide.countryName}</span>
            </Link>
            <span className="text-gray-400">/</span>
            <Link href={`/destinations/${guide.destinationId}`} className="text-gray-600 hover:text-gray-900">
              {guide.destinationName}
            </Link>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{guide.title}</h1>
              <p className="text-gray-600 mb-4">{guide.description}</p>
              
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={guide.authorImage || ''} />
                    <AvatarFallback>{guide.authorName?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-gray-600">By {guide.authorName}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{guide.viewCount} views</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{ratingStats.avgRating.toFixed(1)}</span>
                  <span className="text-sm text-gray-600">({ratingStats.totalReviews} reviews)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {guide.duration && (
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Duration</p>
                        <p className="font-medium">{guide.duration} days</p>
                      </div>
                    </div>
                  </div>
                )}
                {guide.difficulty && (
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Difficulty</p>
                        <p className="font-medium capitalize">{guide.difficulty}</p>
                      </div>
                    </div>
                  </div>
                )}
                {guide.cost && (
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Cost</p>
                        <p className="font-medium">{guide.cost}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium">{guide.destinationName}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-80">
              <Card>
                <CardHeader>
                  <CardTitle>Book This Guide</CardTitle>
                  <CardDescription>
                    Reserve your spot for this amazing travel experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">${guide.cost || 'Contact'}</p>
                    <p className="text-sm text-gray-600">per person</p>
                  </div>
                  <Button asChild className="w-full">
                    <Link href={`/guides/${id}/book`}>
                      Book Now
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full">
                    <Link href={`/guides/${id}/contact`}>
                      Contact Guide
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Images */}
        {guide.images && guide.images.length > 0 && (
          <div className="px-4 sm:px-0 mb-8">
            <ImageCarousel
              images={guide.images}
              title={`${guide.title} - Photos`}
              autoPlay={true}
              autoPlayInterval={5000}
            />
          </div>
        )}

        {/* Content */}
        <div className="px-4 sm:px-0 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Guide Content</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <div dangerouslySetInnerHTML={{ __html: guide.content.replace(/\n/g, '<br>') }} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tags */}
        {guide.tags && guide.tags.length > 0 && (
          <div className="px-4 sm:px-0 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Tag className="h-5 w-5" />
                  <span>Tags</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {guide.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Itineraries */}
        {itineraries.length > 0 && (
          <div className="px-4 sm:px-0 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Itineraries</h2>
              <Button variant="outline" asChild>
                <Link href={`/guides/${id}/itineraries`}>
                  View All
                </Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {itineraries.slice(0, 2).map((itinerary) => (
                <Card key={itinerary.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{itinerary.title}</CardTitle>
                    <CardDescription>{itinerary.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Days:</span>
                        <span className="font-medium">{itinerary.days?.length || 0}</span>
                      </div>
                      {itinerary.totalCost && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Total Cost:</span>
                          <span className="font-medium">${itinerary.totalCost}</span>
                        </div>
                      )}
                    </div>
                    <Button asChild className="w-full mt-4">
                      <Link href={`/itineraries/${itinerary.id}`}>
                        View Itinerary
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Reviews */}
        <div className="px-4 sm:px-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Reviews</h2>
            <Button variant="outline" asChild>
              <Link href={`/guides/${id}/reviews`}>
                View All Reviews
              </Link>
            </Button>
          </div>
          
          {reviews.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-gray-600 mb-4">No reviews yet. Be the first to review this guide!</p>
                <Button asChild>
                  <Link href={`/guides/${id}/review`}>
                    Write a Review
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarImage src={review.userImage || ''} />
                        <AvatarFallback>{review.userName?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-medium">{review.userName}</h4>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="text-sm text-gray-500">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                        {review.title && (
                          <h5 className="font-medium mb-2">{review.title}</h5>
                        )}
                        {review.comment && (
                          <p className="text-gray-600">{review.comment}</p>
                        )}
                      </div>
                    </div>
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
