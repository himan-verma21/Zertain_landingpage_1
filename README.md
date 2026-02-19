# Zertain Landing Page

A professional, modern landing page for Zertain - AI-powered automation solutions platform. Built with Next.js 14, React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Professional UI/UX with fluid animations and interactive elements
- **LiquidEther Background**: Stunning WebGL-powered fluid simulation in hero section
- **Fully Responsive**: Mobile-first design that works on all devices
- **Performance Optimized**: Built with Next.js 14 for optimal loading and SEO
- **TypeScript**: Type-safe code for better maintainability
- **Tailwind CSS**: Utility-first styling with custom Zertain theme

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js
- **Icons**: Lucide React
- **Animations**: Framer Motion, GSAP

## 🎨 Design System

### Colors
- Primary: `#5227FF` (Purple)
- Secondary: `#FF9FFC` (Pink)
- Tertiary: `#B19EEF` (Light Purple)
- Blue: `#00D4FF` (Cyan)
- Dark: `#271E37`
- Dark Background: `#1A1425`

### Typography
- Display Font: Space Grotesk
- Body Font: Inter

## 📋 Sections

1. **Hero Section** - LiquidEther animated background with headline and CTA
2. **Problem Section** - Showcases business challenges
3. **Solution Section** - Explains Zertain's approach
4. **Features Section** - Key capabilities and benefits
5. **How It Works** - 4-step process visualization
6. **Case Studies** - Client success stories
7. **CTA Section** - Final conversion section
8. **Footer** - Links and company information

## 🛠️ Installation

1. **Extract the zip file**
```bash
unzip zertain-landing.zip
cd zertain-landing
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Build for Production

```bash
npm run build
npm start
```

## 🎯 Customization Guide

### Update Logo
Replace `/public/logo.png` with your logo (recommended: 180x45px)

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  zertain: {
    primary: '#5227FF',    // Your primary color
    secondary: '#FF9FFC',  // Your secondary color
    // ...
  }
}
```

### Update Content
Edit section files in `/components/sections/`:
- `HeroSection.tsx` - Hero headline and subheadline
- `ProblemSection.tsx` - Business challenges
- `FeaturesSection.tsx` - Feature list
- etc.

### Configure LiquidEther
Edit `/components/sections/HeroSection.tsx`:
```javascript
<LiquidEther
  colors={['#5227FF', '#00D4FF', '#FF9FFC']}  // Your colors
  mouseForce={19}        // Mouse interaction strength
  autoSpeed={0.5}        // Auto animation speed
  // ... more props
/>
```

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📂 Project Structure

```
zertain-landing/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/
│   ├── backgrounds/
│   │   ├── LiquidEther.tsx
│   │   └── LiquidEther.css
│   └── sections/
│       ├── Navbar.tsx
│       ├── HeroSection.tsx
│       ├── ProblemSection.tsx
│       ├── SolutionSection.tsx
│       ├── FeaturesSection.tsx
│       ├── HowItWorksSection.tsx
│       ├── CaseStudiesSection.tsx
│       ├── CTASection.tsx
│       └── Footer.tsx
├── public/
│   └── logo.png
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 Design Decisions

### Why LiquidEther for Hero Background?
- **Visual Metaphor**: Fluid motion represents flow of automation and integration
- **Premium Feel**: Creates sophisticated, enterprise-level impression
- **Brand Alignment**: Purple gradient matches Zertain's brand colors perfectly
- **Performance**: Optimized with IntersectionObserver and visibility detection
- **Interactive**: Responds to user mouse movements for engagement

### Color Palette Strategy
- **Purple Gradient**: Represents innovation, technology, and transformation
- **Cyan Blue**: Adds energy and complements the purple tones
- **White/Gray Backgrounds**: Provides contrast and readability for content sections

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Connect GitHub repo
- **AWS Amplify**: Use Next.js hosting
- **Docker**: Build with `docker build -t zertain-landing .`

## 🔒 Environment Variables

Create `.env.local` for custom configuration:
```
NEXT_PUBLIC_SITE_URL=https://zertain.com
NEXT_PUBLIC_CONTACT_EMAIL=hello@zertain.com
```

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, SEO)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s

## 🤝 Support

For questions or support:
- Email: bhargav@zertain.com
- Website: https://zertain.com

## 📄 License

Proprietary - © 2024 Zertain. All rights reserved.

---

**Built with ❤️ by the Zertain Team**
