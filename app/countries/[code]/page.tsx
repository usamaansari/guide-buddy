import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ImageCarousel } from '@/components/media/image-carousel'
import { MapPin, Calendar, DollarSign, Users, Star, Clock } from 'lucide-react'
import Link from 'next/link'

interface CountryPageProps {
  params: Promise<{ code: string }>
}

export default async function CountryPage({ params }: CountryPageProps) {
  const { code } = await params

  // Sample country data (in real app, fetch from database)
  const countryData = {
    it: {
      name: 'Italy',
      flag: '🇮🇹',
      description: 'A country in Southern Europe known for its rich history, art, and cuisine.',
      currency: 'EUR',
      language: 'Italian',
      timezone: 'Europe/Rome',
      images: [
        'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
        'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=800',
        'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=800',
      ],
      destinations: [
        {
          id: '1',
          name: 'Rome',
          description: 'The eternal city with ancient ruins and Renaissance art.',
          image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
          guideCount: 8,
          rating: 4.8,
        },
        {
          id: '2',
          name: 'Florence',
          description: 'Birthplace of the Renaissance with world-class art and architecture.',
          image: 'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=800',
          guideCount: 5,
          rating: 4.7,
        },
        {
          id: '3',
          name: 'Venice',
          description: 'The floating city with romantic canals and historic architecture.',
          image: 'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=800',
          guideCount: 6,
          rating: 4.9,
        },
      ],
      guides: [
        {
          id: '1',
          title: 'Ultimate Rome Travel Guide: 3 Days in the Eternal City',
          author: 'Marco Rossi',
          rating: 4.9,
          duration: '3 days',
          difficulty: 'Easy',
          image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
        },
        {
          id: '2',
          title: 'Florence Art & Culture: A Complete Guide',
          author: 'Sophie Martin',
          rating: 4.8,
          duration: '2 days',
          difficulty: 'Moderate',
          image: 'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=800',
        },
      ],
    },
    fr: {
      name: 'France',
      flag: '🇫🇷',
      description: 'A country in Western Europe famous for its culture, fashion, and cuisine.',
      currency: 'EUR',
      language: 'French',
      timezone: 'Europe/Paris',
      images: [
        'https://images.unsplash.com/photo-1502602898534-47d9c0b0b0b0?w=800',
        'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800',
        'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800',
      ],
      destinations: [
        {
          id: '1',
          name: 'Paris',
          description: 'The city of light with iconic landmarks and world-class museums.',
          image: 'https://images.unsplash.com/photo-1502602898534-47d9c0b0b0b0?w=800',
          guideCount: 12,
          rating: 4.9,
        },
        {
          id: '2',
          name: 'Lyon',
          description: 'France\'s gastronomic capital with rich history and culture.',
          image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800',
          guideCount: 4,
          rating: 4.6,
        },
      ],
      guides: [
        {
          id: '1',
          title: 'Paris in 4 Days: A Complete Travel Guide',
          author: 'Sophie Martin',
          rating: 4.9,
          duration: '4 days',
          difficulty: 'Easy',
          image: 'https://images.unsplash.com/photo-1502602898534-47d9c0b0b0b0?w=800',
        },
      ],
    },
  }

  const country = countryData[code as keyof typeof countryData]

  if (!country) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Country Not Found</h1>
          <p className="text-gray-600 mb-4">The country you're looking for doesn't exist.</p>
          <Button asChild>
            <Link href="/countries">Back to Countries</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-4xl">{country.flag}</span>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{country.name}</h1>
              <p className="text-gray-600">{country.description}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Currency</p>
                  <p className="font-medium">{country.currency}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Language</p>
                  <p className="font-medium">{country.language}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Timezone</p>
                  <p className="font-medium">{country.timezone}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Destinations</p>
                  <p className="font-medium">{country.destinations.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Carousel */}
        <div className="px-4 sm:px-0 mb-8">
          <ImageCarousel
            images={country.images}
            title={`${country.name} Highlights`}
            autoPlay={true}
            autoPlayInterval={5000}
          />
        </div>

        {/* Destinations */}
        <div className="px-4 sm:px-0 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Popular Destinations</h2>
            <Button variant="outline" asChild>
              <Link href={`/countries/${code}/destinations`}>
                View All
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {country.destinations.map((destination) => (
              <Card key={destination.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="relative aspect-video mb-3">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="object-cover rounded-lg w-full h-full"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{destination.name}</CardTitle>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{destination.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {destination.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {destination.guideCount} guides
                    </span>
                    <Button asChild size="sm">
                      <Link href={`/destinations/${destination.id}`}>
                        Explore
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Travel Guides */}
        <div className="px-4 sm:px-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Travel Guides</h2>
            <Button asChild>
              <Link href={`/countries/${code}/guides`}>
                View All Guides
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {country.guides.map((guide) => (
              <Card key={guide.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex space-x-4">
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <img
                        src={guide.image}
                        alt={guide.title}
                        className="object-cover rounded-lg w-full h-full"
                      />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2">{guide.title}</CardTitle>
                      <CardDescription className="mt-1">
                        By {guide.author}
                      </CardDescription>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium">{guide.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-500">{guide.duration}</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {guide.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={`/guides/${guide.id}`}>
                      Read Guide
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
