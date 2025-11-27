# CharmingVoice.ai - Next.js Version

Premium AI voice training service for women, built with Next.js and ready for Vercel deployment.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm installed
- Git (for version control)
- Vercel account (for deployment)

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

The website will be available at `http://localhost:3000`

## 📁 Project Structure

```
app/
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── ProductOverview.tsx # Product features
│   ├── VoiceScan.tsx       # VoiceScan™ interactive section
│   ├── Training.tsx        # Daily training cards
│   ├── AICoach.tsx         # Vivienne AI coach section
│   ├── BeforeAfter.tsx     # Before/after samples
│   ├── Pricing.tsx         # Pricing tiers
│   ├── FinalCTA.tsx        # Final call-to-action
│   └── Footer.tsx          # Footer
├── globals.css             # Global styles
├── layout.tsx              # Root layout
└── page.tsx                # Home page

public/                      # Static assets
```

## 🎨 Design System

**Color Palette:**
- Pearl White: `#fafaf8`
- Blush Beige: `#f5ede3`
- Champagne Gold: `#d4af8e`
- Soft Charcoal: `#4a4a48`

**Typography:**
- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)

## ✨ Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Interactive VoiceScan™ score animation
- ✅ Smooth scroll navigation
- ✅ Optimized for performance
- ✅ SEO-friendly metadata
- ✅ Client-side interactivity with React hooks

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 📦 Build & Deployment

### Build locally:
```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

## 🌐 Vercel Deployment

### Method 1: GitHub Integration (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/charming-voice.git
git push -u origin main
```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your site is live! 🎉

### Method 2: Vercel CLI

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
vercel
```

3. **Follow the prompts** to link your project and deploy

### Method 3: Direct Upload

```bash
npm run build
vercel deploy --prod
```

## 🔒 Environment Variables

Currently, no environment variables are required. The site is fully static.

If you add backend features, create a `.env.local` file:
```
NEXT_PUBLIC_API_URL=your_api_url
```

## 📊 Performance Optimizations

- Next.js Image Optimization enabled (with unoptimized export for static hosting)
- CSS is minified and optimized
- Components use React memo for performance
- No external dependencies beyond React and Next.js

## 🎯 Features Implemented

### Interactive Components:
- **VoiceScan Animation:** Animated score display with progress bars
- **Smooth Navigation:** Scroll-to-section functionality
- **Button Interactions:** Hover effects and click handlers
- **Responsive Grid:** Auto-adjusting layouts for all screen sizes

### Sections:
1. **Navigation Bar** - Sticky navbar with smooth scrolling
2. **Hero Section** - Eye-catching headline with CTA
3. **Product Overview** - 3-card feature grid
4. **VoiceScan™** - Interactive score display and analysis features
5. **Daily Training** - 4 training modules (Tone, Vocabulary, Charm, Breathwork)
6. **AI Coach** - Vivienne persona introduction
7. **Before/After** - 3 customer testimonials with audio buttons
8. **Pricing** - 3 subscription tiers with features
9. **Final CTA** - Conversion-focused call-to-action
10. **Footer** - Links and copyright

## 🚀 Next Steps

1. Add actual audio samples in the Before/After section
2. Integrate with backend API for real VoiceScan analysis
3. Add user authentication for login/signup
4. Implement payment processing
5. Add blog section for content marketing

## 📝 License

© 2025 CharmingVoice.ai. All rights reserved.

## 💬 Support

For issues or questions, contact: support@charmingvoice.ai

---

**Deployed on Vercel** - [Visit Site](https://charming-voice.vercel.app)
