# KSMC Group Website

A modern, professional website for KSMC Group - an integrated property ecosystem operating across Nigeria and South Africa.

## 🌟 Overview

KSMC Group is built on one belief: real impact happens when everything connects. This website showcases our comprehensive ecosystem spanning:

- **Real Estate** - Accelerated sales and expert management
- **Marketing & Media** - Tech-enabled strategy and creativity
- **Financial Services** - Long-term wealth building strategies
- **Asset & Property Management** - Tech-powered, people-first solutions
- **Property Development** - From concept to completion
- **Advisory Services** - Expert legal and strategic advisory

## 🚀 Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.3
- **Deployment:** Vercel
- **Font:** Inter (Google Fonts)

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx             # Homepage
│   │   ├── globals.css          # Global styles & animations
│   │   ├── terms-and-conditions/
│   │   └── privacy-policy/
│   └── components/
│       ├── Navbar.tsx           # Fixed navigation bar
│       ├── Hero.tsx             # Hero section with video background
│       ├── Features.tsx         # Ecosystem services grid
│       ├── HowItWorks.tsx       # Statistics & metrics
│       ├── CTA.tsx              # Contact form
│       └── Footer.tsx           # Footer with links
├── public/
│   ├── K-SMC-main-logo-no-bg.png
│   ├── K-SMC-alternate-no-bg.png
│   └── favicon files
└── configuration files
```

## 🎨 Brand Colors

- **Navy:** #0C1A31 (Primary brand color)
- **Gold:** #C9A44B (Accent color)

## ⚡ Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Fixed navigation with rounded pill-style buttons
- ✅ Video background hero section
- ✅ Interactive service cards with hover effects
- ✅ Animated statistics section
- ✅ Contact form
- ✅ Terms & Conditions page
- ✅ Privacy Policy page
- ✅ SEO optimized
- ✅ Custom scrollbar styling

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/COILS-Tech/ksmc-main.git
cd ksmc-main
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Contact Form SMTP

The contact form sends mail through SMTP using environment variables. Copy `.env.example` to `.env.local` for local testing, then set the same values in Vercel for production.

Required variables:

```bash
SMTP_HOST=smtpout.secureserver.net
SMTP_PORT=465
SMTP_USER=info@ksmc-group.com
SMTP_PASS=your-email-password-or-app-password
SMTP_FROM=info@ksmc-group.com
```

If your GoDaddy mailbox is Microsoft 365 instead of Professional Email/Titan, use:

```bash
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=info@ksmc-group.com
SMTP_PASS=your-password-or-app-password
SMTP_FROM=info@ksmc-group.com
```

Captcha variables:

```bash
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-cloudflare-turnstile-site-key
TURNSTILE_SECRET_KEY=your-cloudflare-turnstile-secret-key
```

For this project, production email secrets should be stored in Vercel, not GitHub, because the running site reads them at runtime. Use GitHub secrets only if you later add GitHub Actions that also need SMTP access.

### Build for Production

```bash
npm run build
npm run start
```

## 📝 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

The website is deployed on Vercel with automatic deployments on every push to the `main` branch.

**Live URL:** [https://ksmc-main.vercel.app](https://ksmc-main.vercel.app)

## 📄 Pages

- **/** - Homepage with hero, ecosystem, impact, and contact sections
- **/terms-and-conditions** - Legal terms and conditions
- **/privacy-policy** - Privacy policy and data protection information

## 🎭 Animations

The website features smooth, professional animations including:
- Fade-in effects on page load
- Staggered animations for grid items
- Hover scale effects on cards and stats
- Slide-in animations for headings
- Smooth color transitions

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔗 Links

- **Repository:** [https://github.com/COILS-Tech/ksmc-main](https://github.com/COILS-Tech/ksmc-main)
- **Design Inspiration:** [Revo.co.za](https://www.revo.co.za)

## 👥 Contact

For inquiries about KSMC Group:
- **Email:** contact@ksmcgroup.com
- **Phone (Nigeria):** +234 XXX XXX XXXX
- **Phone (South Africa):** +27 XX XXX XXXX

## 📜 License

© 2026 KSMC Group. All rights reserved.

---

**Built with ❤️ for KSMC Group**
