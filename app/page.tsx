import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Globe, 
  MapPin, 
  BookOpen, 
  Users, 
  Share2, 
  Search, 
  Home as HomeIcon, 
  Train, 
  Wine, 
  Bot, 
  Calendar, 
  Target, 
  Star, 
  Instagram, 
  Youtube, 
  Facebook, 
  Linkedin,
  Smartphone,
  Download,
  Plane,
  Mountain,
  Camera,
  Heart,
  Compass,
  Navigation,
  FileText,
  Settings,
  MessageCircle,
  Mail,
  Phone,
  Route,
  Car,
  Tent,
  Utensils,
  Hotel,
  Fuel,
  ShoppingBag,
  Eye,
  Map,
  Zap,
  ArrowRight,
  Play,
  CheckCircle,
  Clock,
  DollarSign,
  Gift,
  Shield,
  Wifi,
  Coffee,
  Music,
  Palette,
  Gamepad2,
  Sparkles
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-400 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">GuideBuddy</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/countries" className="text-gray-600 hover:text-gray-900 transition-colors">
              Destinations
            </Link>
            <Link href="/guides" className="text-gray-600 hover:text-gray-900 transition-colors">
              Guides
            </Link>
            <Link href="/blog" className="text-gray-600 hover:text-gray-900 transition-colors">
              Blog
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Link href="/signin" className="text-gray-600 hover:text-gray-900 transition-colors">
              Login
            </Link>
            <Link href="/signup">
              <Button className="bg-emerald-400 hover:bg-emerald-500 text-white">
                Sign up free
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section - Stippl.io Style */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            One travel app to replace them all.
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline every aspect of your trip - from itinerary planning and travel budgeting to packing and wanderlust sharing.
          </p>
          <Button size="lg" className="bg-emerald-400 hover:bg-emerald-500 text-white text-lg px-8 py-4 rounded-full">
            Get started. It's FREE
          </Button>
          
          {/* Hero Illustrations - Stippl.io Style */}
          <div className="mt-16 relative">
            <div className="flex justify-center items-center space-x-8">
              <div className="hidden lg:block">
                <div className="w-64 h-64 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                  <Plane className="w-16 h-16 text-pink-600" />
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="w-64 h-64 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-full flex items-center justify-center">
                  <Mountain className="w-16 h-16 text-emerald-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Screenshots & Features - Stippl.io Style */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              From planning, to tracking, to reliving.
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Plan and share your trips with friends and connect with others. Explore content by travel bloggers and like-minded travelers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Card className="bg-emerald-50 border-emerald-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Keep everything in one place
                  </h3>
                  <p className="text-gray-600">
                    All your travel plans, bookings, and memories organized in one beautiful app.
                  </p>
                </CardContent>
              </Card>
              
              <div className="space-y-4">
                <Button variant="outline" className="w-full justify-start text-left h-auto p-4">
                  <Users className="w-5 h-5 mr-3 text-emerald-600" />
                  <span className="text-emerald-600 font-medium">Supercharge group travel planning</span>
                </Button>
                <Button variant="outline" className="w-full justify-start text-left h-auto p-4">
                  <Share2 className="w-5 h-5 mr-3 text-emerald-600" />
                  <span className="text-emerald-600 font-medium">Share your adventures with friends & family</span>
                </Button>
                <Button variant="outline" className="w-full justify-start text-left h-auto p-4">
                  <Search className="w-5 h-5 mr-3 text-emerald-600" />
                  <span className="text-emerald-600 font-medium">Discover expert travel tips and itineraries</span>
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <HomeIcon className="w-8 h-8 text-emerald-600 mb-2" />
                <div className="text-sm font-medium text-gray-900">Casa Mirabilia</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <Train className="w-8 h-8 text-blue-600 mb-2" />
                <div className="text-sm font-medium text-gray-900">Train ticket</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <MapPin className="w-8 h-8 text-red-600 mb-2" />
                <div className="text-sm font-medium text-gray-900">Rome</div>
                <div className="text-xs text-gray-500">3 days</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <Wine className="w-8 h-8 text-purple-600 mb-2" />
                <div className="text-sm font-medium text-gray-900">Torvanello</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Planner Section - Stippl.io Style */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Your AI travel planner.
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Generate tailored itineraries in a matter of minutes. Use and personalize them to your needs. Generate day-by-day notes for each destination.
          </p>
          <Button variant="outline" size="lg" className="border-purple-300 text-purple-600 hover:bg-purple-50">
            Learn more
          </Button>
          
          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Planning</h3>
                <p className="text-gray-600 text-sm">Get personalized itineraries based on your preferences</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-emerald-50 to-blue-50 border-emerald-200">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">📅</div>
                <h3 className="font-semibold text-gray-900 mb-2">Day-by-Day Plans</h3>
                <p className="text-gray-600 text-sm">Detailed schedules for each destination</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="font-semibold text-gray-900 mb-2">Customizable</h3>
                <p className="text-gray-600 text-sm">Edit and personalize any generated plan</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Route Planning Section - Roadtrippers Style */}
      <section className="py-16 px-4 bg-gradient-to-br from-emerald-50 to-blue-50">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Turn your road trip into an adventure
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Find all the best stops at your destination and along the way. Plan epic journeys with AI-powered recommendations.
          </p>
          
          {/* Route Planning Form - Roadtrippers Style */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 mb-12">
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Starting Point</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input 
                    placeholder="Enter starting location" 
                    className="pl-10 h-12 border-gray-300 focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input 
                    placeholder="Enter destination" 
                    className="pl-10 h-12 border-gray-300 focus:border-emerald-500"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <Button className="w-full h-12 bg-emerald-400 hover:bg-emerald-500 text-white">
                  <Route className="w-5 h-5 mr-2" />
                  Plan Route
                </Button>
              </div>
            </div>
            
            {/* Quick Filters - Roadtrippers Style */}
            <div className="flex flex-wrap gap-3 justify-center">
              <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-emerald-50">
                <Mountain className="w-4 h-4 mr-2" />
                Outdoors & Adventures
              </Badge>
              <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-emerald-50">
                <Tent className="w-4 h-4 mr-2" />
                RV-Friendly
              </Badge>
              <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-emerald-50">
                <Utensils className="w-4 h-4 mr-2" />
                Quick Bites
              </Badge>
              <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-emerald-50">
                <Users className="w-4 h-4 mr-2" />
                Family Friendly
              </Badge>
              <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-emerald-50">
                <Eye className="w-4 h-4 mr-2" />
                Art & Culture
              </Badge>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-400 hover:bg-emerald-500 text-white text-lg px-8 py-4 rounded-full">
              <Map className="w-5 h-5 mr-2" />
              Explore Map
            </Button>
            <Button size="lg" variant="outline" className="border-emerald-300 text-emerald-600 hover:bg-emerald-50 text-lg px-8 py-4 rounded-full">
              <Bot className="w-5 h-5 mr-2" />
              AI Auto-Plan
            </Button>
          </div>
        </div>
      </section>

      {/* Extraordinary Places Section - Roadtrippers Style */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              You're always a short detour from an
            </h2>
            <h3 className="text-5xl font-bold text-emerald-600 mb-4">
              Extraordinary Place
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the most incredible places and experiences worth the detour. Epic natural wonders, weird roadside attractions, and deeply meaningful monuments.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Monument Valley", 
                location: "Oljato-Monument Valley, AZ", 
                icon: <Mountain className="w-12 h-12 text-orange-600" />,
                color: "from-orange-100 to-red-100"
              },
              { 
                title: "Salvation Mountain", 
                location: "Niland, CA", 
                icon: <Heart className="w-12 h-12 text-pink-600" />,
                color: "from-pink-100 to-purple-100"
              },
              { 
                title: "Kenai Fjords", 
                location: "Seward, AK", 
                icon: <Mountain className="w-12 h-12 text-blue-600" />,
                color: "from-blue-100 to-cyan-100"
              },
              { 
                title: "White Sands", 
                location: "Alamogordo, NM", 
                icon: <Eye className="w-12 h-12 text-white" />,
                color: "from-gray-100 to-white"
              }
            ].map((place, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <CardContent className="p-0">
                  <div className={`h-48 bg-gradient-to-br ${place.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    {place.icon}
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-gray-900 mb-2">{place.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{place.location}</p>
                    <Button variant="outline" size="sm" className="w-full">
                      Start Trip Here
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Autopilot Section - Stippl.io Style */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Plan your road trip faster with Autopilot
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Answer a few questions and let GuideBuddy Autopilot™ plan an itinerary for you.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <CardContent className="p-6 text-center">
                <Bot className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Planning</h3>
                <p className="text-gray-600 text-sm">Get personalized itineraries based on your preferences</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-emerald-50 to-blue-50 border-emerald-200">
              <CardContent className="p-6 text-center">
                <Calendar className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Day-by-Day Plans</h3>
                <p className="text-gray-600 text-sm">Detailed schedules for each destination</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
              <CardContent className="p-6 text-center">
                <Target className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Customizable</h3>
                <p className="text-gray-600 text-sm">Edit and personalize any generated plan</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-8">
            <Button size="lg" className="bg-emerald-400 hover:bg-emerald-500 text-white">
              <Zap className="w-5 h-5 mr-2" />
              Start planning faster with Autopilot
            </Button>
          </div>
        </div>
      </section>

      {/* Route Discovery Section - Roadtrippers Style */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Find everything you need along your route
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Route from A to B to discover what you love in between, explore places within a set distance from your route.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Mountain className="w-8 h-8" />, title: "The Great Outdoors", color: "text-green-600" },
              { icon: <Eye className="w-8 h-8" />, title: "Activities & Experiences", color: "text-blue-600" },
              { icon: <Utensils className="w-8 h-8" />, title: "Bars & Restaurants", color: "text-orange-600" },
              { icon: <Tent className="w-8 h-8" />, title: "Places to Camp", color: "text-emerald-600" },
              { icon: <Fuel className="w-8 h-8" />, title: "Fuel & Rest Stops", color: "text-red-600" },
              { icon: <Hotel className="w-8 h-8" />, title: "Hotels & Unique Stays", color: "text-purple-600" },
              { icon: <ShoppingBag className="w-8 h-8" />, title: "Shopping", color: "text-pink-600" },
              { icon: <Camera className="w-8 h-8" />, title: "Sights & Attractions", color: "text-indigo-600" }
            ].map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className={`${category.color} mb-4 group-hover:scale-110 transition-transform`}>
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900">{category.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Device Sync Section - Stippl.io Style */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                On all your devices
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Any trips you've saved or places you love will sync automatically across devices.
              </p>
              <div className="flex space-x-4">
                <Badge variant="outline" className="px-6 py-3 text-lg cursor-pointer hover:bg-white">
                  <Download className="w-4 h-4 mr-2" />
                  App Store
                </Badge>
                <Badge variant="outline" className="px-6 py-3 text-lg cursor-pointer hover:bg-white">
                  <Download className="w-4 h-4 mr-2" />
                  Google Play
                </Badge>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-96 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-2xl shadow-lg flex items-center justify-center">
                  <Smartphone className="w-16 h-16 text-emerald-600" />
                </div>
                <div className="absolute -top-4 -right-4 w-48 h-72 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl shadow-lg flex items-center justify-center">
                  <Globe className="w-12 h-12 text-purple-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Trips from Travel Experts - Stippl.io Style */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">
            Featured trips from travel experts.
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Keep up with your friends' adventures and follow people who live and breathe all things travel. Discover and engage with their travel content while creating your own.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Ultimate Argentina Itinerary for 2 Weeks", author: "TravelExpert", icon: <Compass className="w-16 h-16 text-blue-600" /> },
              { title: "North of Morocco 7-Day Itinerary", author: "Wanderlust", icon: <Mountain className="w-16 h-16 text-orange-600" /> },
              { title: "3 Week Vietnam from North to South", author: "AsiaExplorer", icon: <Navigation className="w-16 h-16 text-green-600" /> },
              { title: "10 days in Norway - A beginners itinerary", author: "NordicTravel", icon: <Mountain className="w-16 h-16 text-blue-600" /> },
              { title: "10-Day Puglia Itinerary - The Perfect Italy Road Trip", author: "ItalyLover", icon: <Heart className="w-16 h-16 text-red-600" /> },
              { title: "Japan Cherry Blossom Season Guide", author: "SakuraTravel", icon: <Camera className="w-16 h-16 text-pink-600" /> }
            ].map((trip, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    {trip.icon}
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-2">{trip.title}</h3>
                    <p className="text-gray-500 text-sm">{trip.author}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Join over half a million travelers on their journey to easy trip planning.
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Sarah M.", rating: 5, title: "Amazing App!", review: "This app completely changed how I plan my trips. Everything is so organized and easy to use!" },
              { name: "Mike R.", rating: 5, title: "Perfect for Group Travel", review: "Planning trips with friends has never been easier. Love the collaboration features." },
              { name: "Emma L.", rating: 5, title: "AI Planning is Incredible", review: "The AI suggestions are spot-on. Saved me hours of research time." },
              { name: "David K.", rating: 5, title: "Beautiful Interface", review: "The design is so clean and intuitive. Makes travel planning actually enjoyable." },
              { name: "Lisa P.", rating: 5, title: "Great for Budgeting", review: "The budget tracking feature helps me stay on track with my travel expenses." },
              { name: "Tom W.", rating: 5, title: "Excellent Support", review: "Customer support is fantastic. They helped me with every question I had." }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-6">
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{testimonial.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{testimonial.review}</p>
                  <p className="text-gray-500 text-sm font-medium">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 bg-emerald-50">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Ready to start your adventure?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" className="bg-emerald-400 hover:bg-emerald-500 text-white text-lg px-8 py-4 rounded-full">
              <Map className="w-5 h-5 mr-2" />
              Plan your trip using our map
            </Button>
            <Button size="lg" variant="outline" className="border-emerald-300 text-emerald-600 hover:bg-emerald-50 text-lg px-8 py-4 rounded-full">
              <Bot className="w-5 h-5 mr-2" />
              Let Autopilot plan your trip
            </Button>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-600 font-medium">Keep exploring with the GuideBuddy mobile apps.</p>
            <p className="text-gray-500 text-sm">Anything you plan or save automagically syncs with the apps, ready for you when you hit the road!</p>
            <div className="flex justify-center space-x-4">
              <Badge variant="outline" className="px-6 py-3 text-lg cursor-pointer hover:bg-white">
                <Download className="w-4 h-4 mr-2" />
                App Store
              </Badge>
              <Badge variant="outline" className="px-6 py-3 text-lg cursor-pointer hover:bg-white">
                <Download className="w-4 h-4 mr-2" />
                Google Play
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-emerald-400 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">GuideBuddy</span>
              </div>
              <p className="text-gray-400 mb-4">Plan your journey, find amazing places, and take fascinating detours with our app.</p>
              <div className="flex space-x-4">
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Plan Your Trip</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/trip-planner" className="hover:text-white flex items-center"><Navigation className="w-4 h-4 mr-2" />Trip Planner</Link></li>
                <li><Link href="/guides" className="hover:text-white flex items-center"><BookOpen className="w-4 h-4 mr-2" />Trip Guides</Link></li>
                <li><Link href="/map" className="hover:text-white flex items-center"><Map className="w-4 h-4 mr-2" />Explore Map</Link></li>
                <li><Link href="/autopilot" className="hover:text-white flex items-center"><Bot className="w-4 h-4 mr-2" />Autopilot</Link></li>
                <li><Link href="/destinations" className="hover:text-white flex items-center"><MapPin className="w-4 h-4 mr-2" />Destinations</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Discover</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/outdoors" className="hover:text-white flex items-center"><Mountain className="w-4 h-4 mr-2" />Outdoors & Adventures</Link></li>
                <li><Link href="/rv-friendly" className="hover:text-white flex items-center"><Tent className="w-4 h-4 mr-2" />RV-Friendly</Link></li>
                <li><Link href="/restaurants" className="hover:text-white flex items-center"><Utensils className="w-4 h-4 mr-2" />Bars & Restaurants</Link></li>
                <li><Link href="/hotels" className="hover:text-white flex items-center"><Hotel className="w-4 h-4 mr-2" />Hotels & Stays</Link></li>
                <li><Link href="/attractions" className="hover:text-white flex items-center"><Camera className="w-4 h-4 mr-2" />Sights & Attractions</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white flex items-center"><MessageCircle className="w-4 h-4 mr-2" />Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-white flex items-center"><Mail className="w-4 h-4 mr-2" />Contact Us</Link></li>
                <li><Link href="/feedback" className="hover:text-white flex items-center"><MessageCircle className="w-4 h-4 mr-2" />Give Feedback</Link></li>
                <li><Link href="/about" className="hover:text-white flex items-center"><Users className="w-4 h-4 mr-2" />About Us</Link></li>
                <li><Link href="/blog" className="hover:text-white flex items-center"><FileText className="w-4 h-4 mr-2" />Blog</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              Copyright © 2024 GuideBuddy. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm">Terms & conditions</Link>
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm">Privacy</Link>
              <Link href="/disclaimer" className="text-gray-400 hover:text-white text-sm">Disclaimer</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
