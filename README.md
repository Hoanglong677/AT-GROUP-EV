<<<<<<< HEAD
# VinElectric - Premium EV Car Sales Website

A comprehensive full-stack e-commerce platform for electric vehicles with modern UI/UX, real-time features, and complete admin dashboard.

## Features

### Frontend Features
- **Responsive Design**: Mobile-first approach with perfect responsiveness across all devices
- **Modern UI**: Premium design with smooth animations using Framer Motion
- **Dark Mode**: Complete theme switching with persistent storage
- **Product Showcase**: Hero slider, product cards with animations and detailed product pages
- **Shopping Cart**: Real-time cart management with Zustand store
- **Checkout Flow**: Multi-step checkout with address and payment options
- **User Authentication**: Login/Register pages with form validation
- **Search & Filter**: Advanced product search with category filtering and sorting
- **Admin Dashboard**: Complete admin panel for managing products and orders
- **Toast Notifications**: Real-time feedback using Sonner

### Technical Stack

#### Frontend
- **Framework**: Next.js 15 (App Router)
- **UI Library**: shadcn/ui components
- **Styling**: Tailwind CSS with custom theme
- **State Management**: Zustand for cart and authentication
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Notifications**: Sonner
- **HTTP Client**: Axios (ready for API integration)

#### Backend Ready
- **Runtime**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with bcrypt password hashing
- **File Upload**: Multer for image uploads
- **CORS**: Enabled for cross-origin requests

## Project Structure

```
├── app/
│   ├── page.tsx              # Home page with hero slider
│   ├── products/
│   │   ├── page.tsx          # Products listing with filters
│   │   └── [id]/page.tsx     # Product details page
│   ├── cart/page.tsx         # Shopping cart
│   ├── checkout/page.tsx     # Checkout page
│   ├── login/page.tsx        # Login page
│   ├── register/page.tsx     # Registration page
│   ├── about/page.tsx        # About page
│   ├── contact/page.tsx      # Contact page
│   ├── admin/page.tsx        # Admin dashboard
│   ├── layout.tsx            # Root layout with theme support
│   └── globals.css           # Global styles and theme variables
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer component
│   ├── HeroSlider.tsx        # Hero carousel slider
│   └── ProductCard.tsx       # Reusable product card
├── lib/
│   ├── store.ts              # Zustand stores (cart, auth, theme, search)
│   └── utils.ts              # Utility functions
├── types/
│   └── index.ts              # TypeScript interfaces and types
├── public/
│   ├── hero-*.jpg            # Hero section images
│   └── car-*.jpg             # Product images
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

1. **Clone and Install Dependencies**
```bash
cd /vercel/share/v0-project
pnpm install
```

2. **Environment Setup**
```bash
# Create .env.local file (already created)
# Update values as needed
NEXT_PUBLIC_API_URL=http://localhost:3001
MONGODB_URI=mongodb://localhost:27017/ev-cars
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

3. **Start Development Server**
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## Pages Overview

### Public Pages
- **Home (/)**: Hero slider, featured products, feature showcase
- **Products (/products)**: Product listing with search, filter, and sort
- **Product Details (/products/[id])**: Detailed product information with images and specs
- **Cart (/cart)**: Shopping cart with quantity management
- **Checkout (/checkout)**: Multi-step checkout with address and payment info
- **Login (/login)**: User authentication
- **Register (/register)**: New user registration
- **About (/about)**: Company information and team
- **Contact (/contact)**: Contact form and information

### Protected Pages
- **Admin Dashboard (/admin)**: Product and order management

## Features Details

### Theme System
- Light/Dark mode toggle in header
- Persistent theme selection
- Blue and white premium color scheme
- CSS variables for easy customization

### Cart Management
- Add/remove items
- Quantity adjustment
- Price calculation with tax and shipping
- Persistent cart storage

### Product Management
- Product listings with images
- Advanced filtering by category
- Search functionality
- Star ratings and reviews
- Discount badges
- Stock status indication

### Admin Features
- Dashboard with statistics
- Product management (CRUD)
- Recent orders display
- Quick action buttons

## Color Scheme

- **Primary**: #0052cc (Electric Blue)
- **Primary Hover**: #00b4d8 (Cyan Blue)
- **Background**: #ffffff (Light) / #0a0e27 (Dark)
- **Secondary**: #f0f4ff / #1a2847
- **Foreground**: #0a0e27 / #f5f7fb

## Next Steps - Backend Integration

To complete the full-stack application:

1. **Setup MongoDB**
   ```bash
   # Install MongoDB locally or use MongoDB Atlas
   ```

2. **Create Backend API**
   - User authentication endpoints
   - Product CRUD operations
   - Order management
   - Image upload handling
   - Contact form processing

3. **Database Models**
   - User model with hashing
   - Product model with specifications
   - Order model with tracking
   - Contact model

4. **API Endpoints**
   - POST /api/auth/register
   - POST /api/auth/login
   - GET /api/products
   - GET /api/products/:id
   - POST /api/orders
   - POST /api/contacts
   - Admin endpoints for management

## Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- CSS-in-JS for minimal bundle size
- Zustand for lightweight state management
- Intersection Observer for lazy animations

## Responsive Breakpoints

- Mobile: 0px - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px+

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Payment gateway integration (Stripe, Momo)
- User profiles and order history
- Advanced search with AI recommendations
- Real-time chat support
- Review and rating system
- Wishlist functionality
- Email notifications
- Multi-language support (English, Vietnamese)
- Social media integration
- Analytics dashboard

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for commercial purposes.

## Support

For support, email info@vinelectric.com or create an issue in the repository.

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
=======
# AT-GROUP-EV
>>>>>>> 8efc28d94195cbd9122d8289f4de37ffbc9b33cc
