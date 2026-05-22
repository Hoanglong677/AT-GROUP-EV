# VinElectric - Download & Run Guide

## Quick Start (3 Steps)

### Step 1: Download the Project
**Option A: Download ZIP from v0**
- Click the three dots (...) in the top right of v0
- Select "Download ZIP"
- Extract the file

**Option B: Clone from GitHub (if connected)**
```bash
git clone [your-repo-url]
cd vinelectric
```

### Step 2: Install Dependencies
```bash
cd /path/to/project
pnpm install
```

If you don't have pnpm installed:
```bash
npm install -g pnpm
```

### Step 3: Run the Development Server
```bash
pnpm dev
```

Open http://localhost:3000 in your browser!

---

## Project Structure

```
vinelectric/
├── app/
│   ├── page.tsx              # Home page with hero slider
│   ├── products/             # Products listing page
│   ├── products/[id]/        # Product details page
│   ├── cart/                 # Shopping cart page
│   ├── checkout/             # Checkout & payment page
│   ├── login/                # Login page
│   ├── register/             # Registration page
│   ├── about/                # About company
│   ├── contact/              # Contact form
│   ├── admin/                # Admin dashboard
│   ├── layout.tsx            # Root layout with ChatbotWidget
│   └── globals.css           # Global styles with design tokens
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer component
│   ├── HeroSlider.tsx        # Hero image carousel
│   ├── ProductCard.tsx       # Product card component
│   ├── ChatbotWidget.tsx     # AI chatbot widget
│   ├── LoadingSpinner.tsx    # Loading animation
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── store.ts              # Zustand state management
│   └── utils.ts              # Utility functions
├── types/
│   └── index.ts              # TypeScript types
├── public/
│   ├── hero-1.jpg            # Hero slider images
│   ├── hero-2.jpg
│   ├── hero-3.jpg
│   ├── car-vf3.jpg           # Product images
│   ├── car-vf5.jpg
│   ├── car-vf6.jpg
│   ├── car-vf7.jpg
│   ├── car-evan.jpg
│   └── car-ebus.jpg
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.ts        # Tailwind CSS config
├── next.config.mjs           # Next.js config
└── README.md                 # Project documentation

```

---

## What's Included

### Pages (10 Total)
- **Home** (/) - Hero slider, featured products, features section, CTA
- **Products** (/products) - Product listing with search, filter, sorting
- **Product Details** (/products/[id]) - Full product info, specifications, reviews
- **Shopping Cart** (/cart) - Add/remove/update items, total calculation
- **Checkout** (/checkout) - Shipping form, payment methods, order summary
- **Login** (/login) - User authentication form
- **Register** (/register) - User registration form
- **About** (/about) - Company information, values, mission
- **Contact** (/contact) - Contact form with validation
- **Admin** (/admin) - Product & order management dashboard

### Components
- **Header** - Responsive navigation with theme toggle, cart badge, user menu
- **Footer** - Links, social media, contact info
- **HeroSlider** - Auto-rotating image carousel with navigation controls
- **ProductCard** - Product display with image, specs, rating, price, add to cart
- **ChatbotWidget** - AI assistant with quick replies and message handling
- **LoadingSpinner** - Animated loading indicator

### Features
✅ **Responsive Design** - Mobile-first, works on all devices
✅ **Dark Mode** - Full light/dark theme with toggle
✅ **Shopping Cart** - Add/remove items, persistent storage
✅ **Product Search** - Search functionality across products
✅ **Animations** - Smooth Framer Motion transitions
✅ **Toast Notifications** - Sonner notifications for actions
✅ **Form Validation** - React Hook Form + Zod validation
✅ **TypeScript** - Full type safety
✅ **Tailwind CSS** - Utility-first styling

### Images Included
- 3 hero slider images (high-quality EV car photos)
- 6 product images (different car models)
- All optimized for web performance

---

## Technology Stack

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **shadcn/ui** - UI components
- **Framer Motion** - Animations
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Sonner** - Toast notifications
- **Lucide React** - Icons

### Styling
- **Color Scheme**: Electric Blue (#0052cc) + White + Dark Blue
- **Design System**: Premium, modern, professional
- **Responsive**: Mobile-first approach

---

## Available Scripts

```bash
# Development server
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint

# Format code
pnpm format
```

---

## Configuration Files

### Environment Variables (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Tailwind Configuration
- Customized color scheme in `globals.css`
- Dark mode enabled
- Responsive design with breakpoints

### Next.js Configuration
- Image optimization enabled
- TypeScript support
- Custom webpack configuration

---

## Customization Guide

### Change Colors
Edit `/app/globals.css` and modify the color tokens:
```css
:root {
  --primary: #0052cc;  /* Change this */
  --primary-foreground: #ffffff;
  /* ... other colors ... */
}
```

### Change Company Name
Search and replace "VinElectric" with your company name:
- `components/Header.tsx`
- `app/page.tsx`
- `app/layout.tsx`

### Add Products
Edit the product data in `app/page.tsx` and `app/products/page.tsx`:
```typescript
const products = [
  {
    _id: '1',
    name: 'Product Name',
    price: 5000000,
    image: '/product-image.jpg',
    // ... more properties
  }
]
```

### Update Company Info
- Footer links: `/components/Footer.tsx`
- About page: `/app/about/page.tsx`
- Contact page: `/app/contact/page.tsx`

---

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy**
   - Visit [Vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Click Deploy
   - Your site is live!

### Environment Variables for Production
Set these in Vercel project settings:
- `NEXT_PUBLIC_API_URL` = Your API endpoint

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Use a different port
pnpm dev -- -p 3001
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
pnpm install
```

### Dark Mode Not Working
Clear browser cache and reload:
- Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
- Select "All time"
- Clear cache

### Images Not Loading
- Check image paths in `/public` folder
- Ensure image names match the paths in code
- Images should be in `/public/` not `/src/public/`

---

## Next Steps

### To Add Backend API
1. Create a Node.js/Express server
2. Connect MongoDB for data storage
3. Update `.env.local` with API URL
4. Modify the store and pages to use API endpoints

See `API_DOCUMENTATION.md` for detailed API specifications.

### To Add Payment Gateway
1. Integrate Stripe or Momo payment
2. Update checkout page with payment form
3. Create payment API routes

### To Deploy
1. Push code to GitHub
2. Deploy to Vercel
3. Set environment variables
4. Enable HTTPS

---

## Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com
- **Shadcn/ui**: https://ui.shadcn.com
- **Framer Motion**: https://www.framer.com/motion/

---

## License

This project is open source and available for personal and commercial use.

---

**Happy coding! 🚗⚡**
