'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Calendar, Users, DollarSign, CalendarDays, Clock, MapPin } from 'lucide-react'
import Link from 'next/link'

interface BookingPageProps {
  params: Promise<{ id: string }>
}

interface Guide {
  id: string
  title: string
  description: string
  cost: string
  duration: number
  destinationName: string
  countryName: string
  countryFlag: string
}

export default function BookingPage({ params }: BookingPageProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [guide, setGuide] = useState<Guide | null>(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    numberOfPeople: 1,
    specialRequests: '',
  })

  useEffect(() => {
    const fetchGuide = async () => {
      try {
        const { id } = await params
        const response = await fetch(`/api/guides/${id}`)
        if (response.ok) {
          const guideData = await response.json()
          setGuide(guideData)
        } else {
          console.error('Failed to fetch guide')
        }
      } catch (error) {
        console.error('Error fetching guide:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchGuide()
  }, [params])

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const calculateTotal = () => {
    if (!guide) return 0
    
    const days = formData.startDate && formData.endDate 
      ? Math.ceil((new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1000 * 60 * 60 * 24))
      : guide.duration
    
    // Extract numeric value from cost string (e.g., "$150-300 per day" -> 150)
    const costMatch = guide.cost?.match(/\$(\d+)/)
    const baseCost = costMatch ? parseInt(costMatch[1]) : 150
    
    return baseCost * formData.numberOfPeople * days
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!guide) return
    
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log('Booking data:', {
        guideId: guide.id,
        ...formData,
        totalAmount: calculateTotal(),
      })
      
      // Redirect to payment or confirmation
      router.push(`/bookings/confirmation`)
    } catch (error) {
      console.error('Error creating booking:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading guide information...</p>
        </div>
      </div>
    )
  }

  if (!guide) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Guide Not Found</h1>
          <p className="text-gray-600 mb-4">The guide you're looking for doesn't exist.</p>
          <Button asChild>
            <Link href="/guides">Back to Guides</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Book Your Trip</h1>
              <p className="mt-1 text-sm text-gray-600">
                Reserve your spot for an amazing travel experience
              </p>
            </div>
            <Button variant="outline" onClick={() => router.back()}>
              Back to Guide
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Booking Details</CardTitle>
                <CardDescription>
                  Fill in your travel details to complete your booking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Guide Info */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-medium mb-2">{guide.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{guide.description}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{guide.destinationName}, {guide.countryName}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <CalendarDays className="h-4 w-4 text-gray-400" />
                        <span>{guide.duration} days</span>
                      </div>
                    </div>
                  </div>

                  {/* Date Selection */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Start Date *</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => handleInputChange('startDate', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="endDate">End Date *</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => handleInputChange('endDate', e.target.value)}
                        min={formData.startDate || new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                  </div>

                  {/* Number of People */}
                  <div>
                    <Label htmlFor="numberOfPeople">Number of People *</Label>
                    <div className="flex items-center space-x-2 mt-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleInputChange('numberOfPeople', Math.max(1, formData.numberOfPeople - 1))}
                      >
                        -
                      </Button>
                      <Input
                        id="numberOfPeople"
                        type="number"
                        min="1"
                        max="20"
                        value={formData.numberOfPeople}
                        onChange={(e) => handleInputChange('numberOfPeople', parseInt(e.target.value))}
                        className="w-20 text-center"
                        required
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleInputChange('numberOfPeople', Math.min(20, formData.numberOfPeople + 1))}
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <Label htmlFor="specialRequests">Special Requests</Label>
                    <Textarea
                      id="specialRequests"
                      value={formData.specialRequests}
                      onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                      placeholder="Any special requirements or requests..."
                      rows={3}
                    />
                  </div>

                  {/* Submit */}
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      'Continue to Payment'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Guide Cost</span>
                    <span>{guide.cost}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Number of People</span>
                    <span>{formData.numberOfPeople}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span>
                      {formData.startDate && formData.endDate 
                        ? Math.ceil((new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1000 * 60 * 60 * 24))
                        : guide.duration
                      } days
                    </span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex items-center justify-between font-medium">
                      <span>Total Amount</span>
                      <span>${calculateTotal()}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">What's Included</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Professional travel guide</li>
                    <li>• Detailed itinerary</li>
                    <li>• Local insights and tips</li>
                    <li>• 24/7 support during trip</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-medium text-yellow-900 mb-2">Important Notes</h4>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>• Booking is confirmed upon payment</li>
                    <li>• Free cancellation up to 7 days before</li>
                    <li>• Weather-dependent activities may be rescheduled</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
