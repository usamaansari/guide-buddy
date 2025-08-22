'use client'

import { UploadZone } from '@/components/media/upload-zone'
import { ImageGallery } from '@/components/media/image-gallery'
import { ImageCarousel } from '@/components/media/image-carousel'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Sample images for demonstration
const sampleImages = [
  'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
  'https://images.unsplash.com/photo-1502602898534-47d9c0b0b0b0?w=800',
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
  'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
  'https://images.unsplash.com/photo-1508009603885-50cf7c079365?w=800',
  'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800',
]

export default function MediaPage() {

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900">Media Management</h1>
          <p className="mt-1 text-sm text-gray-600">
            Upload, organize, and display your travel photos and media
          </p>
        </div>

        {/* Content */}
        <div className="px-4 sm:px-0">
          <Tabs defaultValue="upload" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upload">Upload Media</TabsTrigger>
              <TabsTrigger value="gallery">Image Gallery</TabsTrigger>
              <TabsTrigger value="carousel">Image Carousel</TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upload Media Files</CardTitle>
                  <CardDescription>
                    Drag and drop files or click to select. Supports images, videos, and documents.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <UploadZone
                    onUploadComplete={(urls) => {
                      console.log('Uploaded URLs:', urls)
                    }}
                    maxFiles={10}
                    maxSize={8 * 1024 * 1024} // 8MB
                    acceptedTypes={['image/*', 'video/*', 'application/pdf']}
                  />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Image Upload</CardTitle>
                    <CardDescription>
                      Upload images with automatic optimization
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <UploadZone
                      onUploadComplete={(urls) => {
                        console.log('Image URLs:', urls)
                      }}
                      maxFiles={5}
                      maxSize={4 * 1024 * 1024} // 4MB
                      acceptedTypes={['image/*']}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Document Upload</CardTitle>
                    <CardDescription>
                      Upload PDFs and other documents
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <UploadZone
                      onUploadComplete={(urls) => {
                        console.log('Document URLs:', urls)
                      }}
                      maxFiles={3}
                      maxSize={10 * 1024 * 1024} // 10MB
                      acceptedTypes={['application/pdf', 'text/*']}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="gallery" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Image Gallery</CardTitle>
                  <CardDescription>
                    Browse and manage your uploaded images with lightbox functionality
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ImageGallery
                    images={sampleImages}
                    title="Travel Photos"
                    showDownload={true}
                  />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Destination Photos</CardTitle>
                    <CardDescription>
                      Gallery for specific destination images
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ImageGallery
                      images={sampleImages.slice(0, 3)}
                      title="Rome, Italy"
                      showDownload={false}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>User Photos</CardTitle>
                    <CardDescription>
                      Personal travel photos collection
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ImageGallery
                      images={sampleImages.slice(2, 5)}
                      title="My Travels"
                      showDownload={true}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="carousel" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Image Carousel</CardTitle>
                  <CardDescription>
                    Auto-playing carousel with navigation controls and thumbnails
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ImageCarousel
                    images={sampleImages}
                    title="Featured Destinations"
                    autoPlay={true}
                    autoPlayInterval={4000}
                    showControls={true}
                    showIndicators={true}
                  />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Manual Carousel</CardTitle>
                    <CardDescription>
                      Carousel with manual controls only
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ImageCarousel
                      images={sampleImages.slice(0, 4)}
                      title="Manual Navigation"
                      autoPlay={false}
                      showControls={true}
                      showIndicators={true}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Auto-Play Carousel</CardTitle>
                    <CardDescription>
                      Fast auto-playing carousel
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ImageCarousel
                      images={sampleImages.slice(1, 4)}
                      title="Quick Preview"
                      autoPlay={true}
                      autoPlayInterval={2000}
                      showControls={false}
                      showIndicators={true}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
