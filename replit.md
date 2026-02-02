# OMNI SYSTEMS Website

## Overview
A modern, professional, and futuristic website for OMNI SYSTEMS - a tech consulting company that designs and builds intelligent systems. The site showcases their engineering-first approach with the tagline "Intelligent systems built to scale."

## Brand Values
- Engineering-first
- Reliable
- Scalable
- Clean
- "We build things that don't break"

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Express.js
- **UI Components**: shadcn/ui
- **Routing**: Wouter
- **State Management**: TanStack Query

## Project Structure

```
client/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Navigation.tsx       # Sticky header with navigation
│   │   ├── HeroSection.tsx      # Landing hero with tagline
│   │   ├── ServicesSection.tsx  # Four service tiers
│   │   ├── SolutionsSection.tsx # Pain points solved
│   │   ├── AboutSection.tsx     # Company philosophy
│   │   ├── CaseStudiesSection.tsx # Portfolio examples
│   │   ├── ContactSection.tsx   # Contact form
│   │   └── Footer.tsx           # Site footer
│   ├── pages/
│   │   └── Home.tsx            # Main landing page
│   ├── lib/
│   │   └── queryClient.ts      # TanStack Query setup
│   └── index.css              # Theme configuration
server/
├── routes.ts                  # API endpoints
└── storage.ts                 # In-memory data storage
shared/
└── schema.ts                  # Data models and validation schemas
```

## Color Theme
- Dark futuristic theme with cyan/blue accents
- Primary color: Cyan (185 80% 50%)
- Background: Deep blue-black (220 20% 4%)
- Font: Space Grotesk (sans), JetBrains Mono (mono)

## Features
1. **Navigation**: Sticky header with smooth scroll to sections
2. **Hero**: Animated hero with stats, CTA buttons
3. **Services**: Four service tiers (Audit, Development, Retainer, Productized)
4. **Solutions**: Six pain points addressed with icons
5. **About**: Company philosophy and differentiators
6. **Case Studies**: Three example projects with metrics
7. **Contact Form**: Validated form with API submission
8. **Footer**: Site navigation and branding

## API Endpoints
- `POST /api/contact` - Submit contact inquiry (validated with Zod)

## Running the Project
```bash
npm run dev
```
The application runs on port 5000.
