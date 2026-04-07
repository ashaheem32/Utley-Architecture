# Utley Architecture

A premium, responsive website for **Utley Architecture** — a boutique architecture firm specializing in residential and commercial design.

**Live Site:** [https://utley-architecture-wxvv.b12sites.com/](https://utley-architecture-wxvv.b12sites.com/)

---

## Overview

Built with Astro 5, React 19, and Tailwind CSS v4, the site showcases the firm's services, featured projects, upcoming projects, and philosophy, with a clean and timeless aesthetic that reflects the quality of the firm's work.

---

## ✨ Features

- **Fully Responsive** — Mobile-first design that looks great on all screen sizes
- **Static-First Performance** — Astro generates static HTML for maximum speed
- **Premium Aesthetic** — Warm charcoal/stone palette with elegant serif typography
- **Interactive React Components** — Dynamic elements hydrated only where needed (`client:load`)
- **3D Animated Hero** — Dynamic architecture background using Three.js / React Three Fiber
- **Stacking Scroll Effect** — Upcoming projects section with sticky stacking cards and IntersectionObserver animations
- **Contact Inquiry Form** — Project inquiry form with SMTP email delivery, validation, and success/error states
- **Google Analytics** — Site-wide tracking with Google Tag Manager
- **Project Showcase** — Featured project cards with images and descriptions
- **SEO Optimized** — Semantic HTML, proper heading hierarchy, canonical URLs, and sitemap
- **Icon System** — Lucide icons via a serialization-safe string-lookup `IconWrapper`

---

## 🛠 Technology Stack

| Layer | Technology |
|---|---|
| Framework | [Astro 5](https://astro.build/) |
| UI Library | [React 19](https://react.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| 3D Graphics | [Three.js](https://threejs.org/) / [React Three Fiber](https://r3f.docs.pmnd.rs/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Build Tool | [Vite](https://vitejs.dev/) (via Astro) |

---

## 📁 Project Structure

```
Utley/
├── public/
│   ├── favicon.svg
│   ├── about_team.png               # Team photo for the About section
│   ├── floor_plan_bg.png            # Background for Featured Projects
│   ├── modern_tropical_house.png    # Hero section image
│   ├── project_skyline_tower.png    # Upcoming project images
│   ├── project_eco_pavilion.png
│   ├── project_waterfront_villa.png
│   ├── project_cultural_center.png
│   └── project_mountain_retreat.png
├── src/
│   ├── b12Context.json              # Site metadata (URL, client UID, etc.)
│   ├── component/
│   │   ├── Header.tsx               # Sticky navigation header (React)
│   │   ├── Footer.astro             # Footer with contact info
│   │   ├── ServiceCard.astro        # Service cards with icons
│   │   ├── FeaturedProjectCard.astro # Featured project display
│   │   ├── IconWrapper.tsx          # String-keyed Lucide icon renderer
│   │   ├── ArchitectureBackground.tsx # 3D animated hero background
│   │   ├── RequiredB12HeadScripts.astro # Canonical, client UID, preview bridge
│   │   ├── RequiredB12FooterScript.astro # Footer scripts & reCAPTCHA
│   │   └── recaptcha/               # reCAPTCHA v2/v3 components
│   ├── lib/
│   │   ├── forms.ts                 # Form submission helpers
│   │   └── recaptcha.ts             # reCAPTCHA utilities
│   ├── pages/
│   │   ├── index.astro              # Main landing page (single-page site)
│   │   ├── api/contact.ts           # Contact form API endpoint (SMTP)
│   │   └── robots.txt.ts            # Dynamic robots.txt
│   ├── plugins/
│   │   └── source-info-integration.mjs  # Build-time source info injection
│   └── styles/
│       └── global.css               # Global design tokens and base styles
├── astro.config.mjs                 # Astro + Vite configuration
├── tsconfig.json                    # TypeScript + path aliases
└── package.json
```

---

## 🎨 Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--background` | `#fafaf5` | Page background (warm white) |
| `--foreground` | `#332d2a` | Primary text (deep charcoal) |
| `--accent` | `#9e8a78` | Accents, underlines, icons |
| `--muted-foreground` | `#7a736e` | Secondary text |
| `--border` | `#e0d8d0` | Borders and dividers |

### Typography

- **Headlines** — Serif font (Georgia fallback) for an architectural, timeless feel
- **Body** — System sans-serif stack for legibility
- **Navigation** — Uppercase letter-spacing tracking

### Layout

- Single-column on mobile, multi-column grid on tablet/desktop
- Max content width: `1280px` (`max-w-7xl`)
- Consistent section padding: `py-12 md:py-16 lg:py-24`

---

## 📄 Page Sections

1. **Hero** — Bold headline, subtext, and two CTAs with a hero image and 3D animated background
2. **Services** — Three service cards (Residential, Commercial, Renovations) with icons
3. **Featured Projects** — Three project cards with images and descriptions over a floor-plan background
4. **Upcoming Projects** — Five future project cards with a sticky stacking scroll effect, featuring status badges, locations, and descriptions
5. **Philosophy** — Firm values with team image
6. **Studio & Philosophy** — Detailed studio approach with interior image
7. **Contact CTA** — Primary dark-background conversion section
8. **Contact Form** — Full inquiry form (name, email, phone, project type, vision)
9. **Closing CTA** — Final engagement section
10. **Footer** — Contact details, links, and copyright

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** (or pnpm)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root with your SMTP credentials for the contact form:

```env
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
SMTP_TO=recipient@example.com
```

### Development

```bash
npm run dev
```

Visit `http://localhost:4321` in your browser.

### Production Build

```bash
# Standard build
npm run build

# Build with source info (B12 dev mode)
npm run build-dev

# Preview the production build locally
npm run preview
```

---

## 🔧 Path Aliases

Configured in both `tsconfig.json` and `astro.config.mjs`:

| Alias | Resolves to |
|---|---|
| `@/*` | `src/*` |
| `@/components/*` | `src/component/*` |
| `@/lib/*` | `src/lib/*` |

> **Note:** The component folder is named `component` (singular). All aliases account for this.

---

## 🌐 Browser Support

- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest 2 versions)
- iOS Safari (latest 2 versions)
- Chrome Mobile

---

## 📝 License

Proprietary. All rights reserved © 2026 Utley Architecture.
