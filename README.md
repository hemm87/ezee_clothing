# EzeeClothing - Premium Men's Fashion E-Commerce

A modern, high-end men's fashion e-commerce website built with Next.js 14, React, TypeScript, Tailwind CSS, and Framer Motion.

## 🎨 Design Philosophy

EzeeClothing embodies "Quiet Luxury" with an industrial minimalist aesthetic inspired by premium fashion brands like Zara, SSENSE, and Massimo Dutti.

### Visual Identity
- **Brand**: EzeeClothing
- **Theme**: Dark Mode (Matte Charcoal/Black)
- **Color Palette**:
  - Background: Deep Matte Charcoal (#0a0a0a)
  - Primary Text: Off-White/Bone (#f5f5f5)
  - Accents: Slate Grey (#333333), Muted Olive (#4a4e4d)
- **Typography**:
  - Headings: Inter Tight (Bold, tall sans-serif)
  - Prices/Labels: Roboto Mono (Clean monospace)

## ✨ Key Features

### 1. Glass Navbar
- Sticky, semi-transparent backdrop blur navigation
- Animated hamburger menu with full-screen overlay
- Minimalist stroke icons (Search, User, Cart)
- Centered bold logo "EZEECLOTHING"

### 2. Hero Section
- Full-screen viewport video background
- Dark overlay with centered text
- "NEW SEASON / 2025" headline
- CTA button with hover-fill effect
- Smooth fade-in animations

### 3. Bento Grid Categories
- Asymmetrical masonry grid layout
- Categories: Streetwear, Formal, Accessories, Winter Editions, Denim
- Hover effects with scale transitions
- Category badges and explore arrows

### 4. Featured Products
- Grid layout with product cards
- Quick add button on hover
- Category badges
- Price display with monospace font

### 5. Footer
- Multi-column layout (Brand, Shop, Support, Newsletter)
- Newsletter subscription form
- Social media links
- Responsive design

## 🚀 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Custom SVG stroke icons
- **Images**: Unsplash (placeholder images)

## 📱 Responsive Design

Mobile-first approach with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🛠️ Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📦 Project Structure

```
clothing/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx          # Glass navigation bar
│   │   ├── HeroSection.tsx     # Video hero section
│   │   ├── BentoGrid.tsx       # Category grid
│   │   ├── FeaturedProducts.tsx # Product showcase
│   │   └── Footer.tsx          # Footer component
│   ├── globals.css             # Global styles & theme
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── public/                     # Static assets
├── next.config.ts              # Next.js configuration
└── tsconfig.json               # TypeScript configuration
```

## 🎯 Key Components

### Navbar
- Animated hamburger menu with state management
- Full-screen menu overlay with staggered animations
- Icon buttons with hover effects

### HeroSection
- Video background with dark overlay
- Animated text with staggered reveals
- Custom CTA button with fill animation
- Scroll indicator with pulse effect

### BentoGrid
- Asymmetric grid layout using CSS Grid
- Individual card animations on scroll
- Hover effects with image scale
- Category-based navigation

### FeaturedProducts
- Product cards with aspect ratio preservation
- Quick add functionality on hover
- Price display with monospace typography

## 🎨 Animation Patterns

- **Scroll Animations**: Elements fade in and slide up when entering viewport
- **Hover Effects**: Scale transformations and color transitions
- **Button Effects**: Fill animations and magnetic interactions
- **Menu Transitions**: Slide-in/out with staggered item reveals

## 🔧 Customization

### Colors
Edit `app/globals.css` to modify the color scheme

### Typography
Font imports in `app/globals.css`:
- Inter Tight for headings
- Roboto Mono for prices/labels

### Images
Replace Unsplash URLs in components with your product images.

## 🚧 Future Enhancements

- [ ] Firebase integration for backend
- [ ] User authentication
- [ ] Shopping cart functionality
- [ ] Product detail pages
- [ ] Checkout process
- [ ] Admin dashboard
- [ ] Search functionality
- [ ] Wishlist feature

---

**Built with ❤️ for EzeeClothing**

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
