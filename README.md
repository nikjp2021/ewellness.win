# eWellness.win — Nexus Wellness Platform

Multi-vertical holistic wellness operating system replacing scattered tools with one branded platform.

## 🚀 Quick Start

```bash
cd /Users/nikhil/ewellness-win
npm install
npm run dev
```

The development server will be available at `http://localhost:3000`.

## 📁 Project Structure

```
ewellness-win/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main landing page
│   └── rss.xml/route.ts    # RSS feed endpoint
├── components/             # Reusable UI components
│   ├── navbar.tsx          # Sticky navigation
│   ├── hero.tsx            # Hero section with visual
│   ├── vertical-selector.tsx  # 7-edition selector
│   ├── interactive-deck.tsx   # 6-step walkthrough
│   ├── features.tsx        # Feature grid
│   ├── feature-card.tsx    # Individual feature card
│   ├── stack-comparison.tsx | Comparison table
│   ├── faq.tsx             | FAQ accordion
│   ├── final-cta.tsx       | Final conversion banner
│   └── footer.tsx          | Site footer
├── data/                   | Data structures
│   └── verticals.ts        | Verticals, features, comparison data
├── public/                 | Static assets
│   ├── sitemap.xml         | SEO sitemap
│   ├── robots.txt          # Crawler directives
│   └── llms.txt            # LLM discovery endpoint
└── styles/                 | CSS and styling
    ├── globals.css         | Global styles
    ├── tailwind.config.js  | Tailwind configuration
    └── postcss.config.js   | PostCSS plugins
```

## 🎯 Platform Editions

| Edition | Domain | Focus |
|---------|--------|-------|
| General Holistic Wellness | `ewellness.win` | General health, habit plans & online follow-ups |
| Behavioral Care | `mind.ewellness.win` | Reflective care, calm mind toolkits & support retainers |
| Life Coaching | `coach.ewellness.win` | Goal milestones, strategy sessions & playbooks |
| Fitness | `fit.ewellness.win` | Readiness, form-check video, gear & recovery retainers |
| Yoga Studio | `studio.ewellness.win` | Studio props, breathwork workshops & mat memberships |
| Nutrition | `fuel.ewellness.win` | Meal tracking, prep tools & nutrition retainers |
| Ayurveda | `roots.ewellness.win` | Constitutional assessments, herbal kits & care retainers |

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **TypeScript**: Strict mode enabled
- **Icons**: Lucide React
- **Animations**: Framer Motion (ready to integrate)

## 📊 SEO & AEO Features

### Structured Data
- JSON-LD Organization, WebSite, WebApplication schemas
- FAQPage structured data for rich snippets
- HealthAndBeautyBusiness local SEO for US/CA

### Discovery Endpoints
- `/robots.txt` - Crawler directives
- `/sitemap.xml` - Search engine sitemap
- `/llms.txt` - LLM discovery endpoint
- `/rss.xml` - Content feed

### Metadata
- OpenGraph and Twitter Card optimized
- Multi-language hreflang (en-US, en-CA)
- SEO-compliant title and description

## 🎨 Design System

### Colors
- Primary: `#0F766E` (Teal)
- Accent: `#E2C693` (Gold)
- Background: `#FFFFFF`
- Surface: `#F8FAFC`

### Typography
- Font: Plus Jakarta Sans
- Weights: 400, 500, 600, 700, 800

### Spacing
- Base radius: 12px
- Shadows: sm, md, lg

## 📈 Conversion Funnel

1. **Hook** - Hero section with outcome-focused promise
2. **Qualify** - Vertical selector matching industry edition
3. **Prove** - Interactive 6-step product walkthrough
4. **Trust** - Feature cards & stack comparison
5. **Convert** - CTA buttons & final banner

## 🔧 Configuration

### Environment Variables
```bash
# Required
NEXT_PUBLIC_SITE_URL=https://ewellness.win
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# Optional
GOOGLE_MEET_API_KEY=
GOOGLE_GENAI_API_KEY=
```

### Deployment

```bash
npm run build
npm run start
```

For Vercel deployment:
1. Connect repository to Vercel
2. Set framework preset to "Next.js"
3. Configure environment variables

## 📜 Legal & Compliance

All content on eWellness.win is strictly educational holistic wellness guidance in compliance with FDA wellness guidelines. Not intended to diagnose, treat, cure, or prevent any disease.

### Terminology
- **Client** (not patient)
- **Wellness Consultant** (not doctor)
- **Holistic Wellness Record (HWR)** (not prescription)

## 📞 Contact

hello@ewellness.win

---

© 2026 eWellness.win. All rights reserved.