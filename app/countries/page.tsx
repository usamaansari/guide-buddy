import { getAllCountries } from '@/lib/actions/countries'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, MapPin, Globe, Clock } from 'lucide-react'
import Link from 'next/link'

export default async function CountriesPage() {
  // Fetch countries from database
  const countriesResult = await getAllCountries()
  const countries = countriesResult.success ? countriesResult.data : []

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Explore Countries</h1>
              <p className="mt-1 text-sm text-gray-600">
                Discover amazing destinations around the world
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
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search countries..."
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Globe className="mr-2 h-4 w-4" />
                  All Regions
                </Button>
                <Button variant="outline" size="sm">
                  <Clock className="mr-2 h-4 w-4" />
                  Best Time
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Countries Grid */}
        <div className="px-4 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((country) => (
              <Card key={country.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{country.flag}</span>
                      <div>
                        <CardTitle className="text-lg">{country.name}</CardTitle>
                        <CardDescription className="text-sm">
                          {country.code}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {country.code}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {country.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Currency:</span>
                      <p className="font-medium">{country.currency || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Language:</span>
                      <p className="font-medium">{country.language || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Timezone:</span>
                      <p className="font-medium">{country.timezone || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Code:</span>
                      <p className="font-medium">{country.code}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <Link href={`/countries/${country.code.toLowerCase()}`}>
                        <MapPin className="mr-2 h-4 w-4" />
                        Explore
                      </Link>
                    </Button>
                    <Button asChild size="sm" className="flex-1">
                      <Link href={`/countries/${country.code.toLowerCase()}/guides`}>
                        View Guides
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
