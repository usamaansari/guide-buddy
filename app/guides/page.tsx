import { getAllGuides } from '@/lib/actions/guides'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, MapPin, Calendar, Star, Clock, User } from 'lucide-react'
import Link from 'next/link'
import { ImageCarousel } from '@/components/media/image-carousel'

interface GuidesPageProps {
  searchParams: Promise<{
    search?: string
    difficulty?: string
    duration?: string
    country?: string
  }>
}

export default async function GuidesPage({ searchParams }: GuidesPageProps) {
  const params = await searchParams
  
  // Fetch guides from database
  const guidesResult = await getAllGuides({
    search: params.search,
    difficulty: params.difficulty === 'all' ? undefined : params.difficulty,
    duration: params.duration && params.duration !== 'all' ? parseInt(params.duration) : undefined,
    limit: 20,
  })
  
  const guides = guidesResult.success ? guidesResult.data : []

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Travel Guides</h1>
              <p className="mt-1 text-sm text-gray-600">
                Discover amazing travel experiences from around the world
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

        {/* Search and Filters */}
        <div className="px-4 sm:px-0 mb-6">
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <form className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    name="search"
                    placeholder="Search guides, destinations, or countries..."
                    className="pl-10"
                    defaultValue={params.search}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select name="difficulty" defaultValue={params.difficulty}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
                <Select name="duration" defaultValue={params.duration}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="1">1 day</SelectItem>
                    <SelectItem value="3">3 days</SelectItem>
                    <SelectItem value="7">1 week</SelectItem>
                    <SelectItem value="14">2 weeks</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="submit" variant="outline">
                  Filter
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Guides Grid */}
        <div className="px-4 sm:px-0">
          {guides.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">No guides found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search criteria or create a new guide.</p>
              <Button asChild>
                <Link href="/guides/create">
                  Create Your First Guide
                </Link>
              </Button>
            </div>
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
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{guide.authorName}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{guide.destinationName}</span>
                        </div>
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
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-500">{guide.duration} days</span>
                          </div>
                        )}
                        {guide.difficulty && (
                          <Badge variant="secondary" className="text-xs">
                            {guide.difficulty}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-sm text-gray-500">{guide.countryFlag}</span>
                        <span className="text-sm text-gray-500">{guide.countryName}</span>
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
