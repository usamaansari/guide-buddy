import { config } from 'dotenv'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { countries, destinations, users, guides, reviews, itineraries } from './schema'

// Load environment variables from .env file
config()

// Create a fresh database connection for seeding
const connectionString = process.env.DATABASE_URL!
const client = postgres(connectionString, { prepare: false })
const db = drizzle(client, { schema: { countries, destinations, users, guides, reviews } })

async function seed() {
  console.log('🌱 Seeding database...')

  try {
    // Insert countries
    const [italy, france, japan, thailand, usa] = await db.insert(countries).values([
      {
        name: 'Italy',
        code: 'IT',
        flag: '🇮🇹',
        description: 'A country in Southern Europe known for its rich history, art, and cuisine.',
        currency: 'EUR',
        language: 'Italian',
        timezone: 'Europe/Rome',
      },
      {
        name: 'France',
        code: 'FR',
        flag: '🇫🇷',
        description: 'A country in Western Europe famous for its culture, fashion, and cuisine.',
        currency: 'EUR',
        language: 'French',
        timezone: 'Europe/Paris',
      },
      {
        name: 'Japan',
        code: 'JP',
        flag: '🇯🇵',
        description: 'An island country in East Asia known for its technology and traditional culture.',
        currency: 'JPY',
        language: 'Japanese',
        timezone: 'Asia/Tokyo',
      },
      {
        name: 'Thailand',
        code: 'TH',
        flag: '🇹🇭',
        description: 'A Southeast Asian country known for its beaches, temples, and street food.',
        currency: 'THB',
        language: 'Thai',
        timezone: 'Asia/Bangkok',
      },
      {
        name: 'United States',
        code: 'US',
        flag: '🇺🇸',
        description: 'A country in North America known for its diverse landscapes and culture.',
        currency: 'USD',
        language: 'English',
        timezone: 'America/New_York',
      },
    ]).returning()

    // Insert destinations
    const destinationsData = [
      {
        name: 'Rome',
        description: 'The eternal city with ancient ruins and Renaissance art.',
        countryId: italy.id,
        latitude: '41.9028',
        longitude: '12.4964',
        images: ['https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800'],
        highlights: ['Colosseum', 'Vatican City', 'Trevi Fountain', 'Roman Forum'],
        bestTimeToVisit: 'April to June, September to October',
        averageCost: '$150-300 per day',
      },
      {
        name: 'Paris',
        description: 'The city of light with iconic landmarks and world-class museums.',
        countryId: france.id,
        latitude: '48.8566',
        longitude: '2.3522',
        images: ['https://images.unsplash.com/photo-1502602898534-47d9c0b0b0b0?w=800'],
        highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame', 'Arc de Triomphe'],
        bestTimeToVisit: 'April to June, September to October',
        averageCost: '$200-400 per day',
      },
      {
        name: 'Tokyo',
        description: 'A modern metropolis that seamlessly blends tradition with innovation.',
        countryId: japan.id,
        latitude: '35.6762',
        longitude: '139.6503',
        images: ['https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800'],
        highlights: ['Shibuya Crossing', 'Senso-ji Temple', 'Tokyo Skytree', 'Tsukiji Market'],
        bestTimeToVisit: 'March to May, September to November',
        averageCost: '$100-250 per day',
      },
      {
        name: 'Bangkok',
        description: 'A vibrant city with ornate temples, bustling markets, and delicious street food.',
        countryId: thailand.id,
        latitude: '13.7563',
        longitude: '100.5018',
        images: ['https://images.unsplash.com/photo-1508009603885-50cf7c079365?w=800'],
        highlights: ['Grand Palace', 'Wat Phra Kaew', 'Chatuchak Market', 'Khao San Road'],
        bestTimeToVisit: 'November to February',
        averageCost: '$50-150 per day',
      },
      {
        name: 'New York City',
        description: 'The city that never sleeps with iconic landmarks and diverse culture.',
        countryId: usa.id,
        latitude: '40.7128',
        longitude: '-74.0060',
        images: ['https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800'],
        highlights: ['Times Square', 'Central Park', 'Statue of Liberty', 'Empire State Building'],
        bestTimeToVisit: 'April to June, September to November',
        averageCost: '$200-500 per day',
      },
    ]

    const [rome, paris, tokyo, bangkok, nyc] = await db.insert(destinations).values(destinationsData).returning()

    // Insert users
    const [admin, traveler1, traveler2, guide1, guide2] = await db.insert(users).values([
      {
        email: 'admin@guidebuddy.com',
        name: 'Admin User',
        role: 'admin',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      },
      {
        email: 'john@example.com',
        name: 'John Smith',
        role: 'traveler',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      },
      {
        email: 'sarah@example.com',
        name: 'Sarah Johnson',
        role: 'traveler',
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      },
      {
        email: 'marco@example.com',
        name: 'Marco Rossi',
        role: 'guide',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      },
      {
        email: 'sophie@example.com',
        name: 'Sophie Martin',
        role: 'guide',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      },
    ]).returning()

    // Insert guides
    const [romeGuide, parisGuide, tokyoGuide] = await db.insert(guides).values([
      {
        title: 'Ultimate Rome Travel Guide: 3 Days in the Eternal City',
        description: 'Discover the best of Rome in just 3 days with this comprehensive guide covering ancient ruins, Renaissance art, and authentic Italian cuisine.',
        content: `
# Ultimate Rome Travel Guide: 3 Days in the Eternal City

Rome, the eternal city, is a treasure trove of history, art, and culture. This 3-day itinerary will help you experience the best of what Rome has to offer.

## Day 1: Ancient Rome

### Morning
- **Colosseum** (8:30 AM): Start your day early to avoid crowds
- **Roman Forum**: Explore the heart of ancient Rome
- **Palatine Hill**: Enjoy panoramic views of the city

### Afternoon
- **Lunch**: Traditional Roman pasta at a local trattoria
- **Capitoline Museums**: World-class art and artifacts
- **Piazza Venezia**: Admire the Altar of the Fatherland

### Evening
- **Dinner**: Authentic Roman cuisine in Trastevere
- **Evening stroll**: Walk along the Tiber River

## Day 2: Vatican City & Renaissance Rome

### Morning
- **Vatican Museums** (9:00 AM): Book tickets in advance
- **Sistine Chapel**: Michelangelo's masterpiece
- **St. Peter's Basilica**: The largest church in the world

### Afternoon
- **Castel Sant'Angelo**: Historic fortress and museum
- **Piazza Navona**: Beautiful Baroque square
- **Pantheon**: Ancient Roman temple

### Evening
- **Trevi Fountain**: Throw a coin for good luck
- **Spanish Steps**: Romantic evening spot

## Day 3: Modern Rome & Hidden Gems

### Morning
- **Borghese Gallery**: Pre-book tickets for this art museum
- **Villa Borghese Gardens**: Relax in the park

### Afternoon
- **Trastevere**: Explore this charming neighborhood
- **Jewish Ghetto**: Historic area with great restaurants
- **Campo de' Fiori**: Vibrant market square

### Evening
- **Aventine Hill**: Secret keyhole view of St. Peter's
- **Farewell dinner**: Fine dining experience

## Practical Tips

### Getting Around
- Rome's metro system is efficient and affordable
- Walking is the best way to explore the historic center
- Consider a Roma Pass for museum discounts

### Where to Stay
- **Historic Center**: Close to major attractions
- **Trastevere**: Charming neighborhood with great food
- **Monti**: Trendy area with boutique hotels

### Best Time to Visit
- **Spring (April-June)**: Pleasant weather, fewer crowds
- **Fall (September-October)**: Mild temperatures, beautiful light
- **Avoid**: July-August (hot and crowded)

### Budget
- **Budget**: €80-120 per day
- **Mid-range**: €150-250 per day
- **Luxury**: €300+ per day

## Must-Try Foods
- **Cacio e Pepe**: Classic Roman pasta
- **Supplì**: Fried rice balls
- **Gelato**: Artisanal Italian ice cream
- **Pizza Romana**: Thin-crust Roman pizza
- **Espresso**: Start your day like a local

This guide ensures you'll experience the authentic Rome while making the most of your time in this incredible city.
        `,
        authorId: guide1.id,
        destinationId: rome.id,
        images: [
          'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
          'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=800',
          'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=800',
        ],
        tags: ['culture', 'history', 'food', 'architecture', 'romance'],
        difficulty: 'easy',
        duration: 3,
        cost: '$150-300 per day',
        isPublished: true,
        isFeatured: true,
        viewCount: 1250,
      },
      {
        title: 'Paris in 4 Days: A Complete Travel Guide',
        description: 'Experience the magic of Paris with this 4-day itinerary covering iconic landmarks, hidden gems, and authentic French culture.',
        content: `
# Paris in 4 Days: A Complete Travel Guide

Paris, the city of light, offers an unparalleled blend of history, art, and romance. This 4-day guide will help you discover both the iconic sights and hidden treasures of the French capital.

## Day 1: Iconic Paris

### Morning
- **Eiffel Tower** (9:00 AM): Start with the symbol of Paris
- **Champs-Élysées**: Walk down the famous avenue
- **Arc de Triomphe**: Climb for panoramic views

### Afternoon
- **Lunch**: Classic French bistro experience
- **Place de la Concorde**: Historic square
- **Tuileries Garden**: Beautiful formal gardens
- **Louvre Museum**: World's largest art museum

### Evening
- **Seine River Cruise**: See Paris from the water
- **Dinner**: Fine dining in the Marais

## Day 2: Art & Culture

### Morning
- **Musée d'Orsay**: Impressionist masterpieces
- **Sainte-Chapelle**: Stunning stained glass
- **Notre-Dame Cathedral**: Gothic architecture

### Afternoon
- **Latin Quarter**: Historic university area
- **Luxembourg Gardens**: Relax in the park
- **Pantheon**: Final resting place of French heroes

### Evening
- **Montmartre**: Bohemian neighborhood
- **Sacré-Cœur**: Sunset views over Paris

## Day 3: Hidden Paris

### Morning
- **Père Lachaise Cemetery**: Famous graves
- **Canal Saint-Martin**: Local favorite
- **Place des Vosges**: Beautiful square

### Afternoon
- **Le Marais**: Trendy neighborhood
- **Centre Pompidou**: Modern art museum
- **Palais Royal**: Hidden gardens

### Evening
- **Bastille**: Local nightlife
- **Dinner**: Modern French cuisine

## Day 4: Day Trip Options

### Option A: Versailles
- **Palace of Versailles**: Royal residence
- **Gardens**: Extensive formal gardens
- **Marie Antoinette's Estate**: Private retreat

### Option B: Giverny
- **Monet's Garden**: Inspiration for his paintings
- **House Museum**: Artist's home
- **Countryside**: Beautiful Normandy

### Option C: Stay in Paris
- **Palais Garnier**: Opera house tour
- **Shopping**: Galeries Lafayette
- **Final dinner**: Michelin-starred restaurant

## Practical Information

### Transportation
- **Metro**: Efficient and affordable
- **Walking**: Best way to explore neighborhoods
- **Vélib'**: Bike sharing system
- **RER**: Train to suburbs

### Accommodation
- **1st-8th Arrondissements**: Central, expensive
- **9th-12th Arrondissements**: Good value, trendy
- **13th-20th Arrondissements**: Local experience, affordable

### Budget
- **Budget**: €100-150 per day
- **Mid-range**: €200-350 per day
- **Luxury**: €400+ per day

### Best Time to Visit
- **Spring (March-May)**: Cherry blossoms, mild weather
- **Fall (September-November)**: Beautiful colors, fewer crowds
- **Avoid**: August (many businesses closed)

## French Culture Tips
- **Greetings**: Always say "Bonjour" when entering shops
- **Dining**: Take your time, meals are social events
- **Tipping**: Service is included, round up for good service
- **Language**: Learn basic French phrases

## Must-Try Foods
- **Croissants**: Fresh from the boulangerie
- **Macarons**: Ladurée or Pierre Hermé
- **Steak Frites**: Classic French bistro dish
- **Wine**: French wine is excellent and affordable
- **Cheese**: Visit a fromagerie for local varieties

This guide will help you experience the authentic Paris while making the most of your time in this magical city.
        `,
        authorId: guide2.id,
        destinationId: paris.id,
        images: [
          'https://images.unsplash.com/photo-1502602898534-47d9c0b0b0b0?w=800',
          'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800',
          'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800',
        ],
        tags: ['culture', 'art', 'romance', 'food', 'architecture'],
        difficulty: 'easy',
        duration: 4,
        cost: '$200-400 per day',
        isPublished: true,
        isFeatured: true,
        viewCount: 980,
      },
      {
        title: 'Tokyo Adventure: 5 Days in Japan\'s Capital',
        description: 'Explore the fascinating blend of tradition and innovation in Tokyo with this comprehensive 5-day travel guide.',
        content: `
# Tokyo Adventure: 5 Days in Japan's Capital

Tokyo is a city where ancient traditions meet cutting-edge technology. This 5-day guide will help you navigate this fascinating metropolis and experience both its historical and modern sides.

## Day 1: Modern Tokyo

### Morning
- **Shibuya Crossing**: Experience the world's busiest intersection
- **Shibuya Sky**: Panoramic views from the rooftop
- **Harajuku**: Youth fashion and culture

### Afternoon
- **Meiji Shrine**: Peaceful shrine in the heart of the city
- **Yoyogi Park**: Relax in the park
- **Takeshita Street**: Teen fashion and street food

### Evening
- **Shibuya nightlife**: Bars and clubs
- **Dinner**: Modern Japanese cuisine

## Day 2: Traditional Tokyo

### Morning
- **Senso-ji Temple**: Tokyo's oldest temple
- **Asakusa**: Traditional neighborhood
- **Tokyo Skytree**: Modern observation tower

### Afternoon
- **Ueno Park**: Museums and cherry blossoms
- **Ameya-Yokocho**: Traditional market
- **Akihabara**: Electronics and anime district

### Evening
- **Sumida River**: Evening cruise
- **Dinner**: Traditional izakaya

## Day 3: Imperial Tokyo

### Morning
- **Imperial Palace**: Home of the Emperor
- **Marunouchi**: Business district
- **Tokyo Station**: Historic architecture

### Afternoon
- **Ginza**: Luxury shopping district
- **Tsukiji Outer Market**: Fresh seafood
- **Hama Rikyu Gardens**: Traditional garden

### Evening
- **Odaiba**: Modern entertainment district
- **Rainbow Bridge**: Illuminated at night

## Day 4: Nature & Culture

### Morning
- **Shinjuku Gyoen**: Beautiful garden
- **Shinjuku**: Skyscrapers and observation decks
- **Golden Gai**: Historic bar district

### Afternoon
- **Roppongi**: Art museums and shopping
- **Tokyo Midtown**: Modern complex
- **Suntory Museum**: Art and culture

### Evening
- **Roppongi Hills**: Night views
- **Dinner**: Fine dining experience

## Day 5: Day Trip Options

### Option A: Nikko
- **Toshogu Shrine**: UNESCO World Heritage site
- **Kegon Falls**: Beautiful waterfall
- **Lake Chuzenji**: Scenic lake

### Option B: Kamakura
- **Great Buddha**: Bronze statue
- **Hase Temple**: Beautiful temple
- **Beach**: Relax by the sea

### Option C: Stay in Tokyo
- **TeamLab Planets**: Digital art museum
- **Ghibli Museum**: Animation museum
- **Final shopping**: Souvenirs and gifts

## Practical Information

### Transportation
- **JR Pass**: For multiple cities
- **Suica/Pasmo**: Rechargeable cards
- **Metro**: Extensive and punctual
- **Walking**: Many attractions are walkable

### Accommodation
- **Shinjuku**: Business district, good transport
- **Shibuya**: Youth culture, nightlife
- **Ginza**: Luxury, shopping
- **Asakusa**: Traditional, budget-friendly

### Budget
- **Budget**: ¥8,000-15,000 per day
- **Mid-range**: ¥20,000-35,000 per day
- **Luxury**: ¥50,000+ per day

### Best Time to Visit
- **Spring (March-May)**: Cherry blossoms
- **Fall (October-November)**: Beautiful autumn colors
- **Avoid**: Golden Week (late April-early May)

## Japanese Culture Tips
- **Bowing**: Traditional greeting
- **Shoes**: Remove in temples and some restaurants
- **Quiet**: Keep voice down on public transport
- **Queue**: Always form orderly lines

## Must-Try Foods
- **Sushi**: Fresh from Tsukiji
- **Ramen**: Various regional styles
- **Tempura**: Lightly battered seafood/vegetables
- **Sake**: Traditional rice wine
- **Matcha**: Green tea in various forms

This guide will help you experience the authentic Tokyo while navigating this complex and fascinating city.
        `,
        authorId: guide1.id,
        destinationId: tokyo.id,
        images: [
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
          'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800',
          'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800',
        ],
        tags: ['culture', 'technology', 'food', 'tradition', 'modern'],
        difficulty: 'moderate',
        duration: 5,
        cost: '$100-250 per day',
        isPublished: true,
        isFeatured: false,
        viewCount: 750,
      },
    ]).returning()

    // Insert reviews
    await db.insert(reviews).values([
      {
        userId: traveler1.id,
        guideId: romeGuide.id,
        rating: 5,
        title: 'Excellent Rome Guide!',
        comment: 'This guide was incredibly helpful for my 3-day trip to Rome. The timing suggestions were perfect and helped us avoid crowds. Highly recommended!',
        isVerified: true,
      },
      {
        userId: traveler2.id,
        guideId: romeGuide.id,
        rating: 4,
        title: 'Great itinerary',
        comment: 'The 3-day plan was well thought out and covered all the major attractions. The restaurant recommendations were spot on.',
        isVerified: true,
      },
      {
        userId: traveler1.id,
        guideId: parisGuide.id,
        rating: 5,
        title: 'Perfect Paris Experience',
        comment: 'This 4-day guide made our Paris trip unforgettable. The mix of iconic sights and hidden gems was perfect.',
        isVerified: true,
      },
      {
        userId: traveler2.id,
        guideId: tokyoGuide.id,
        rating: 4,
        title: 'Comprehensive Tokyo Guide',
        comment: 'Great guide for navigating Tokyo. The cultural tips were especially helpful for a first-time visitor to Japan.',
        isVerified: true,
      },
    ])

    // Insert itineraries
    await db.insert(itineraries).values([
      {
        title: 'Rome 3-Day Classic Itinerary',
        description: 'The perfect 3-day itinerary to experience the best of Rome.',
        guideId: romeGuide.id,
        days: [
          {
            day: 1,
            activities: [
              {
                time: '8:30 AM',
                activity: 'Colosseum',
                location: 'Colosseum',
                description: 'Start early to avoid crowds. Explore the ancient amphitheater.'
              },
              {
                time: '10:30 AM',
                activity: 'Roman Forum',
                location: 'Roman Forum',
                description: 'Walk through the heart of ancient Rome.'
              },
              {
                time: '12:30 PM',
                activity: 'Lunch',
                location: 'Local Trattoria',
                description: 'Traditional Roman pasta and wine.'
              },
              {
                time: '2:30 PM',
                activity: 'Capitoline Museums',
                location: 'Capitoline Hill',
                description: 'World-class art and artifacts.'
              },
              {
                time: '6:00 PM',
                activity: 'Evening Stroll',
                location: 'Tiber River',
                description: 'Relaxing walk along the river.'
              }
            ]
          },
          {
            day: 2,
            activities: [
              {
                time: '9:00 AM',
                activity: 'Vatican Museums',
                location: 'Vatican City',
                description: 'Book tickets in advance. Explore the vast collection.'
              },
              {
                time: '11:30 AM',
                activity: 'Sistine Chapel',
                location: 'Vatican Museums',
                description: 'Michelangelo\'s masterpiece.'
              },
              {
                time: '1:00 PM',
                activity: 'St. Peter\'s Basilica',
                location: 'Vatican City',
                description: 'The largest church in the world.'
              },
              {
                time: '3:30 PM',
                activity: 'Castel Sant\'Angelo',
                location: 'Castel Sant\'Angelo',
                description: 'Historic fortress and museum.'
              },
              {
                time: '6:00 PM',
                activity: 'Trevi Fountain',
                location: 'Trevi Fountain',
                description: 'Throw a coin for good luck.'
              }
            ]
          },
          {
            day: 3,
            activities: [
              {
                time: '9:00 AM',
                activity: 'Borghese Gallery',
                location: 'Villa Borghese',
                description: 'Pre-book tickets for this art museum.'
              },
              {
                time: '11:30 AM',
                activity: 'Villa Borghese Gardens',
                location: 'Villa Borghese',
                description: 'Relax in the beautiful park.'
              },
              {
                time: '2:00 PM',
                activity: 'Trastevere',
                location: 'Trastevere',
                description: 'Explore this charming neighborhood.'
              },
              {
                time: '4:30 PM',
                activity: 'Campo de\' Fiori',
                location: 'Campo de\' Fiori',
                description: 'Vibrant market square.'
              },
              {
                time: '7:00 PM',
                activity: 'Farewell Dinner',
                location: 'Fine Dining Restaurant',
                description: 'Celebrate your Roman adventure.'
              }
            ]
          }
        ],
        totalCost: '450.00',
      },
      {
        title: 'Paris 4-Day Cultural Journey',
        description: 'A comprehensive 4-day itinerary covering Paris\'s most iconic sights.',
        guideId: parisGuide.id,
        days: [
          {
            day: 1,
            activities: [
              {
                time: '9:00 AM',
                activity: 'Eiffel Tower',
                location: 'Champ de Mars',
                description: 'Start with the symbol of Paris.'
              },
              {
                time: '11:00 AM',
                activity: 'Champs-Élysées',
                location: 'Champs-Élysées',
                description: 'Walk down the famous avenue.'
              },
              {
                time: '12:30 PM',
                activity: 'Arc de Triomphe',
                location: 'Place Charles de Gaulle',
                description: 'Climb for panoramic views.'
              },
              {
                time: '2:00 PM',
                activity: 'Lunch',
                location: 'Classic French Bistro',
                description: 'Traditional French cuisine.'
              },
              {
                time: '4:00 PM',
                activity: 'Louvre Museum',
                location: 'Louvre Palace',
                description: 'World\'s largest art museum.'
              }
            ]
          },
          {
            day: 2,
            activities: [
              {
                time: '9:00 AM',
                activity: 'Musée d\'Orsay',
                location: 'Musée d\'Orsay',
                description: 'Impressionist masterpieces.'
              },
              {
                time: '11:30 AM',
                activity: 'Sainte-Chapelle',
                location: 'Île de la Cité',
                description: 'Stunning stained glass.'
              },
              {
                time: '1:00 PM',
                activity: 'Notre-Dame Cathedral',
                location: 'Île de la Cité',
                description: 'Gothic architecture.'
              },
              {
                time: '3:00 PM',
                activity: 'Latin Quarter',
                location: 'Latin Quarter',
                description: 'Historic university area.'
              },
              {
                time: '6:00 PM',
                activity: 'Montmartre',
                location: 'Montmartre',
                description: 'Bohemian neighborhood.'
              }
            ]
          }
        ],
        totalCost: '600.00',
      }
    ])

    console.log('✅ Database seeded successfully!')
    console.log(`📊 Created:`)
    console.log(`   - 5 countries`)
    console.log(`   - 5 destinations`)
    console.log(`   - 5 users`)
    console.log(`   - 3 guides`)
    console.log(`   - 4 reviews`)
    console.log(`   - 2 itineraries`)

  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

// Run the seed function
seed()
  .then(() => {
    console.log('🌱 Seeding completed!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  })
