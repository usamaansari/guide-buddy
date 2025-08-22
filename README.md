# Guide Buddy - Travel Planning Website

A comprehensive travel planning platform that connects travelers with local guides and curated itineraries. Built with Next.js 15, TypeScript, and modern web technologies.

## 🚀 Features

### For Travelers
- **Destination Discovery**: Browse countries and destinations with detailed information
- **Travel Guides**: Access curated travel guides created by local experts
- **Itinerary Planning**: Create and customize travel itineraries
- **Booking System**: Reserve guides and services with secure payments
- **Reviews & Ratings**: Read authentic reviews from fellow travelers
- **Media Galleries**: Explore destinations through high-quality images and videos

### For Guides
- **Profile Management**: Create and manage professional profiles
- **Guide Creation**: Build comprehensive travel guides with rich media
- **Booking Management**: Handle reservations and client communications
- **Earnings Tracking**: Monitor income and performance metrics

### For Admins
- **User Management**: Oversee travelers, guides, and system users
- **Content Moderation**: Review and approve travel guides and media
- **Analytics Dashboard**: Track platform performance and user engagement
- **Booking Oversight**: Monitor and manage all reservations

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - Modern component library
- **Uploadthing** - File upload and media management

### Backend
- **Next.js API Routes** - Server-side API endpoints
- **Drizzle ORM** - Type-safe database operations
- **PostgreSQL** - Relational database
- **NextAuth.js v5** - Authentication and authorization

### Authentication
- **Google OAuth** - Social login
- **GitHub OAuth** - Developer-friendly login
- **Email/Password** - Traditional authentication
- **Role-based Access Control** - Admin, guide, and traveler roles

### Additional Tools
- **ESLint & Prettier** - Code quality and formatting
- **Uploadthing** - File upload and storage
- **Resend** - Email services (planned)
- **Stripe** - Payment processing (planned)
- **Recharts** - Data visualization (planned)
- **Zustand** - State management (planned)

## 📁 Project Structure

```
guide-buddy/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # User dashboard
│   ├── (marketing)/       # Marketing pages
│   ├── admin/             # Admin interface
│   ├── api/               # API routes
│   ├── countries/         # Country pages
│   ├── destinations/      # Destination pages
│   ├── guides/            # Travel guide pages
│   └── bookings/          # Booking pages
├── components/            # Reusable UI components
│   ├── admin/             # Admin-specific components
│   ├── forms/             # Form components
│   ├── layout/            # Layout components
│   ├── media/             # Media handling components
│   └── ui/                # Shadcn UI components
├── lib/                   # Utility libraries
│   ├── actions/           # Server actions
│   ├── auth/              # Authentication utilities
│   ├── db/                # Database configuration
│   └── utils/             # Helper functions
├── hooks/                 # Custom React hooks
├── stores/                # State management
└── types/                 # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/guide-buddy.git
   cd guide-buddy
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure the following variables:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/guide_buddy"
   
   # Authentication
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   
   # OAuth Providers
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   GITHUB_CLIENT_ID="your-github-client-id"
   GITHUB_CLIENT_SECRET="your-github-client-secret"
   
   # Uploadthing
   UPLOADTHING_SECRET="your-uploadthing-secret"
   UPLOADTHING_APP_ID="your-uploadthing-app-id"
   ```

4. **Set up the database**
   ```bash
   # Run migrations
   npm run db:migrate
   
   # Seed the database
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Database Schema

The application uses PostgreSQL with the following main entities:

- **Users**: Admin, guides, and travelers
- **Countries**: Country information and metadata
- **Destinations**: Specific travel destinations
- **Guides**: Travel guide content and metadata
- **Itineraries**: Travel plans and schedules
- **Bookings**: Reservations and appointments
- **Reviews**: User feedback and ratings
- **Media**: Images, videos, and other files

## 🔐 Authentication

Guide Buddy uses NextAuth.js v5 with multiple authentication providers:

- **Google OAuth**: For easy social login
- **GitHub OAuth**: For developer users
- **Email/Password**: Traditional authentication
- **Role-based Access**: Different permissions for admins, guides, and travelers

## 📱 Features in Development

### Phase 6: Admin Dashboard
- [ ] Design admin dashboard layout
- [ ] Create user management interface
- [ ] Build content management system
- [ ] Implement analytics and reporting
- [ ] Create booking management tools
- [ ] Set up admin notifications

### Upcoming Phases
- Payment integration with Stripe
- Email services with Resend
- Data visualization with Recharts
- State management with Zustand
- Advanced analytics and reporting
- Mobile app development

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run e2e tests
npm run test:e2e
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Manual Deployment
1. Build the application: `npm run build`
2. Start the production server: `npm start`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [Wiki](https://github.com/yourusername/guide-buddy/wiki)
- **Issues**: [GitHub Issues](https://github.com/yourusername/guide-buddy/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/guide-buddy/discussions)

## 🙏 Acknowledgments

- Inspired by modern travel platforms like Stippl.io
- Built with Next.js and the amazing open-source community
- Special thanks to all contributors and beta testers

---

**Guide Buddy** - Making travel planning easier, one destination at a time! 🌍✈️
