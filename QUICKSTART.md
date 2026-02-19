# 🚀 Quick Start Guide - Zertain Landing Page

## Installation (5 minutes)

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Steps

1. **Extract the zip file**
   ```bash
   unzip zertain-landing.zip
   cd zertain-landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This will take 2-3 minutes.

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Go to: http://localhost:3000

   You should see the Zertain landing page with:
   - Animated LiquidEther background in hero
   - All 9 sections loaded
   - Fully responsive design

## First Customizations

### 1. Update Contact Information

Edit `components/sections/CTASection.tsx`:
```javascript
// Line 40
href="mailto:YOUR_EMAIL@zertain.com"

// Line 48  
href="tel:YOUR_PHONE_NUMBER"
```

### 2. Update Footer Links

Edit `components/sections/Footer.tsx`:
```javascript
// Update social media links (lines 20-23)
{ icon: Linkedin, href: 'YOUR_LINKEDIN_URL', label: 'LinkedIn' },
{ icon: Twitter, href: 'YOUR_TWITTER_URL', label: 'Twitter' },
// etc.
```

### 3. Customize Hero Text

Edit `components/sections/HeroSection.tsx`:
```javascript
// Line 44 - Main headline
<h1>Your Custom Headline</h1>

// Line 49 - Subheadline
<p>Your custom description...</p>
```

## Build for Production

```bash
npm run build
npm start
```

Your site will be available at http://localhost:3000

## Deploy to Vercel (Fastest)

1. Push to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your site will be live in ~2 minutes.

## Common Issues

**Issue**: npm install fails
**Solution**: Delete node_modules and package-lock.json, then run npm install again

**Issue**: Port 3000 is already in use
**Solution**: Run `npm run dev -- -p 3001` to use port 3001

**Issue**: Images not loading
**Solution**: Make sure logo.png is in the /public folder

## Need Help?

Read the full README.md for detailed documentation.

---

**Enjoy building with Zertain! 🎉**
