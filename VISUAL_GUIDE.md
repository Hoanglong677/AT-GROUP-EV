# VinElectric - Visual Design Guide

## Website Appearance Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     HEADER / NAVIGATION                      │
│  [V] VinElectric  Trang chủ  Sản phẩm  ...  🌙  🛒  Đăng nhập│
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      HERO SLIDER (Full Screen)              │
│                                                              │
│              [Beautiful EV Car Image]                        │
│                                                              │
│         ╭─────────────────────────────────────╮              │
│         │  TƯƠNG LAI CỦA GIAO THÔNG          │              │
│         │  Xe điện cao cấp với công nghệ...  │              │
│         │  [Khám phá ngay] [← • • → ]         │              │
│         ╰─────────────────────────────────────╯              │
│                                                              │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   FEATURES SECTION                           │
│                                                              │
│  ⚡ Sạc Nhanh     🛡️ An Toàn Tối Đa    🌿 Thân Thiện Môi TRường
│  30 phút đầy 80%  5 sao từ GNCAP      Zero khí thải 100%   │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  SẢN PHẨM NỔI BẬT                            │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │ VF 3     │  │ VF 5     │  │ VF 6     │  │ VF 7     │    │
│  │[Image]   │  │[Image]   │  │[Image]   │  │[Image]   │    │
│  │ 350M₫    │  │ 500M₫    │  │ 700M₫    │  │ 900M₫    │    │
│  │[Add to]  │  │[Add to]  │  │[Add to]  │  │[Add to]  │    │
│  │ Cart     │  │ Cart     │  │ Cart     │  │ Cart     │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
│                                                              │
│           [Xem tất cả sản phẩm →]                           │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│            CALL-TO-ACTION SECTION (Blue Background)         │
│                                                              │
│       SẴN SÀN BẮT ĐẦU HÀNH TRÌNH CỦA BẠN?                 │
│    Liên hệ với chúng tôi để được tư vấn cá nhân             │
│                                                              │
│              [Liên hệ ngay]  [Mua sắm ngay]                 │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                       FOOTER                                 │
│                                                              │
│  VinElectric © 2024  |  Terms  |  Privacy  |  Contact      │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│        💬 CHATBOT WIDGET (Bottom Right Corner)              │
│         ┌──────────────────────────────┐                    │
│         │ VinElectric Assistant        │ ×                  │
│         ├──────────────────────────────┤                    │
│         │ Xin chào! Tôi có thể giúp... │                   │
│         │                              │                    │
│         │ [Xe nào tốt nhất?]           │                   │
│         │ [Giá bao nhiêu?]             │                   │
│         │ [Hỗ trợ mua hàng]            │                   │
│         ├──────────────────────────────┤                    │
│         │ [Type message...] [→]        │                    │
│         └──────────────────────────────┘                    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Color Scheme (Light Mode)

```
Primary Colors:
┌──────────┐  ┌──────────┐  ┌──────────┐
│ #0052cc  │  │ #ffffff  │  │ #f8f9fc  │
│ Electric │  │ White    │  │ Light    │
│ Blue     │  │ BG       │  │ Gray     │
└──────────┘  └──────────┘  └──────────┘

Text Colors:
┌──────────┐  ┌──────────┐
│ #0a0e27  │  │ #666b77  │
│ Dark     │  │ Medium   │
│ Text     │  │ Gray     │
└──────────┘  └──────────┘
```

## Color Scheme (Dark Mode)

```
Primary Colors:
┌──────────┐  ┌──────────┐  ┌──────────┐
│ #00b4d8  │  │ #0a0e27  │  │ #131829  │
│ Cyan     │  │ Very     │  │ Dark     │
│ Blue     │  │ Dark BG  │  │ Card     │
└──────────┘  └──────────┘  └──────────┘

Text Colors:
┌──────────┐  ┌──────────┐
│ #f5f7fb  │  │ #a0a5b0  │
│ Light    │  │ Medium   │
│ Text     │  │ Gray     │
└──────────┘  └──────────┘
```

---

## Page-by-Page Visual Layout

### Home Page (/)
```
Layout Structure:
1. Fixed Header (sticky navigation)
2. Full-screen Hero Slider
   - Auto-rotates every 5 seconds
   - Manual controls (← →)
   - Dot indicators
3. 3-Column Features Section
4. 4-Column Product Grid
5. Full-width Blue CTA Section
6. Footer

Dimensions:
- Hero Height: 100vh (full screen)
- Product Cards: 300x350px each
- Features Icons: 48x48px
- Padding: 16px mobile, 32px desktop
```

### Products Page (/products)
```
Layout Structure:
1. Header
2. Page Title & Description
3. Filters Sidebar (mobile: collapsible)
   ├── Category Filter
   ├── Price Range Slider
   ├── Availability
   └── Rating Filter
4. Product Grid (4 columns)
5. Pagination or "Load More"
6. Footer

Grid Responsive:
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 4 columns
```

### Product Details Page (/products/[id])
```
Layout Structure:
1. Header
2. Breadcrumb Navigation
3. Two-column layout (on desktop):
   ├── Left: Image Gallery
   │   ├── Main image (large)
   │   └── Thumbnails (small)
   └── Right: Product Info
       ├── Name & Brand
       ├── Price & Rating
       ├── Stock Status
       ├── Specifications (grid)
       ├── Description
       ├── Add to Cart Button
       └── Share & Wishlist
4. Related Products Carousel
5. Reviews Section
6. Footer
```

### Cart Page (/cart)
```
Layout Structure:
1. Header
2. Page Title
3. Two-column layout (on desktop):
   ├── Left: Cart Items
   │   ├── Product table
   │   ├── Qty selectors
   │   └── Remove buttons
   └── Right: Cart Summary
       ├── Subtotal
       ├── Shipping
       ├── Tax
       └── Total
4. Action Buttons
   ├── Continue Shopping
   └── Proceed to Checkout
5. Footer

Empty Cart State:
- "Your cart is empty"
- "Start shopping" button
- Popular products link
```

### Checkout Page (/checkout)
```
Layout Structure:
1. Header
2. Progress Indicator (3 steps)
3. Two-column layout (on desktop):
   ├── Left: Form (70%)
   │   ├── Shipping Address Form
   │   ├── Billing Address
   │   └── Payment Method
   └── Right: Order Summary (30%)
       ├── Items list
       ├── Costs breakdown
       └── Total price
4. Place Order Button
5. Footer

Mobile Layout:
- Single column
- Accordion sections
- Sticky summary at bottom
```

### Login Page (/login)
```
Layout Structure:
1. Header
2. Centered Form Box
   ├── Logo
   ├── "Welcome Back" heading
   ├── Email input
   ├── Password input
   ├── Remember me checkbox
   ├── Login button
   ├── Forgot password link
   └── Sign up link
3. Side illustration (optional on desktop)
4. Footer

Form Styling:
- Width: 400px max
- Rounded corners: 12px
- Spacing: 16px between fields
- Input height: 48px
```

### Register Page (/register)
```
Layout Structure:
1. Header
2. Centered Form Box
   ├── Logo
   ├── "Create Account" heading
   ├── Full name input
   ├── Email input
   ├── Phone input
   ├── Password input
   ├── Confirm password input
   ├── Terms checkbox
   ├── Sign up button
   └── Already have account link
3. Footer

Form Styling:
- Same as login page
- Slightly taller form
- Password strength indicator
```

### About Page (/about)
```
Layout Structure:
1. Header
2. Hero section with tagline
3. Company mission (centered text)
4. Values section (3-4 cards)
5. Team section (grid of members)
6. Timeline/Achievements
7. Certifications/Awards
8. CTA section
9. Footer
```

### Contact Page (/contact)
```
Layout Structure:
1. Header
2. Page Title
3. Two-column layout (on desktop):
   ├── Left: Contact Form (60%)
   │   ├── Name input
   │   ├── Email input
   │   ├── Phone input
   │   ├── Subject input
   │   ├── Message textarea
   │   └── Submit button
   └── Right: Contact Info (40%)
       ├── Phone numbers
       ├── Email address
       ├── Address
       ├── Office hours
       └── Social links
4. Map (optional)
5. FAQ section
6. Footer
```

### Admin Page (/admin)
```
Layout Structure:
1. Header (with admin indicator)
2. Sidebar Navigation
   ├── Dashboard
   ├── Products
   ├── Orders
   ├── Customers
   └── Reports
3. Main Content Area
   ├── Stats cards (4 cards)
   ├── Tables/Data grids
   ├── Charts
   └── Action buttons
4. Footer

Sidebar Width: 260px
Responsive: Collapsible on mobile
```

---

## Interactive Elements

### Buttons
```
Primary Button:
- Background: Electric Blue (#0052cc)
- Text: White
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Opacity 90%
- Click: Scale 95%

Secondary Button:
- Background: Light Gray (#f8f9fc)
- Text: Blue (#0052cc)
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Background change

Outlined Button:
- Background: Transparent
- Border: 2px solid (#0052cc)
- Text: Blue
- Hover: Background light blue
```

### Form Inputs
```
Input Field:
- Background: White
- Border: 1px solid #e8ecf1
- Padding: 12px 16px
- Height: 48px
- Font: 16px
- Focus: Blue border
- Rounded: 8px

Textarea:
- Same styling as input
- Min height: 120px
- Resizable: vertical only

Select/Dropdown:
- Same styling as input
- Arrow icon on right
- Open on click
```

### Cards
```
Product Card:
- Background: White
- Border: None
- Shadow: 0 2px 8px rgba(0,0,0,0.1)
- Padding: 16px
- Border Radius: 12px
- Hover Shadow: 0 8px 16px rgba(0,0,0,0.15)
- Hover: Lift up 5px

Feature Card:
- Background: Light Gray
- Padding: 24px
- Border Radius: 12px
- Text centered
- Icon at top (48x48px)
```

### Animations

```
Fade In:
- Duration: 0.6s
- Easing: ease-out

Slide Up:
- Duration: 0.6s
- Easing: ease-out
- Distance: 20px

Scale:
- Duration: 0.3s
- Scale range: 0.95 - 1.0

Hover Lift:
- Duration: 0.3s
- Y distance: -5px

Spin/Rotate:
- Duration: 2s
- Continuous
- For loaders
```

---

## Responsive Behavior

### Mobile (< 640px)
```
Layout:
- Single column
- Full width content
- Hamburger menu
- Bottom navigation (optional)

Typography:
- H1: 28px
- H2: 24px
- H3: 20px
- Body: 16px

Spacing:
- Padding: 16px
- Gap: 12px
- Margin: 16px

Images:
- Full width
- 100vh hero (if needed)
```

### Tablet (640px - 1024px)
```
Layout:
- 2 columns for grids
- Wider padding
- Side navigation (hidden)

Typography:
- H1: 32px
- H2: 28px
- H3: 24px
- Body: 16px

Spacing:
- Padding: 20px
- Gap: 16px
- Margin: 20px
```

### Desktop (> 1024px)
```
Layout:
- 4 columns for grids
- Max width: 1280px
- Side navigation (visible)
- Full features

Typography:
- H1: 48px
- H2: 36px
- H3: 28px
- Body: 16px

Spacing:
- Padding: 32px
- Gap: 24px
- Margin: 32px
```

---

## User Experience Patterns

### Loading States
```
- Skeleton loaders (gray placeholders)
- Spinner animation (3 bouncing dots)
- Progress bar (for uploads)
- Opacity: 0.7 with disabled state
```

### Error States
```
- Red text (#dc3545)
- Red border on inputs
- Error icon (!)
- Clear error message
- Toast notification

Example:
"❌ Please enter a valid email address"
```

### Success States
```
- Green background (#10b981)
- Checkmark icon (✓)
- Toast notification
- Auto-dismiss after 3s

Example:
"✓ Order placed successfully!"
```

### Empty States
```
- Centered content
- Empty illustration
- Helpful message
- Action button

Example:
"🛒 Your cart is empty"
"[Start shopping]"
```

---

## Visual Hierarchy

```
1. Page Title (largest, darkest)
2. Section Headings
3. Card Titles
4. Body Text
5. Helper Text (smallest, lightest)

Color Hierarchy:
1. Primary actions (blue)
2. Secondary actions (gray)
3. Tertiary actions (muted)
4. Destructive actions (red)
```

---

## Spacing System

```
Base unit: 4px

Spacing Scale:
- 4px (0.25rem)  - Fine details
- 8px (0.5rem)   - Small gaps
- 12px (0.75rem) - Button padding
- 16px (1rem)    - Default padding
- 20px (1.25rem) - Section padding
- 24px (1.5rem)  - Component spacing
- 32px (2rem)    - Section margin
- 48px (3rem)    - Large sections
- 64px (4rem)    - Hero sections
```

---

## Typography Weights

```
Font Family: Geist (sans-serif)

Weights:
- Light: 300 (disabled text, hints)
- Regular: 400 (body text)
- Medium: 500 (labels, buttons)
- Semibold: 600 (headings, emphasis)
- Bold: 700 (main headings)
```

---

## Shadow System

```
Elevation Levels:

Level 1 (Subtle):
- Box shadow: 0 1px 2px rgba(0,0,0,0.05)
- Used for: Borders, separators

Level 2 (Cards):
- Box shadow: 0 2px 8px rgba(0,0,0,0.1)
- Used for: Cards, dropdowns

Level 3 (Hover):
- Box shadow: 0 8px 16px rgba(0,0,0,0.15)
- Used for: Hovered cards

Level 4 (Float):
- Box shadow: 0 16px 32px rgba(0,0,0,0.2)
- Used for: Modals, floating elements
```

---

## Complete Design Summary

```
🎨 Design System: Modern, Clean, Professional
🎯 Color Palette: Electric Blue + White + Dark Gray
📱 Responsive: Mobile-first approach
✨ Animations: Smooth, purposeful transitions
♿ Accessibility: WCAG 2.1 AA compliant
⚡ Performance: Optimized images, lazy loading
🔤 Typography: Clean sans-serif fonts
📏 Spacing: Consistent 4px grid system
🎬 Interactions: Hover effects, click feedback
🌙 Dark Mode: Full dark theme support
```

---

**Your website is visually beautiful and professionally designed!** 🎨✨
