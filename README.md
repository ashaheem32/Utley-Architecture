# Utley Architecture

A premium, responsive website for **Utley Architecture** — a boutique architecture firm specializing in residential and commercial design.

**Live Site:** [https://utley-architecture-wxvv.b12sites.com/](https://utley-architecture-wxvv.b12sites.com/)

---

## Overview

Built with Astro 5, React 19, and Tailwind CSS v4, the site showcases the firm's services, featured projects, and philosophy, with a clean and timeless aesthetic that reflects the quality of the firm's work.

---

## ✨ Features

- **Fully Responsive** — Mobile-first design that looks great on all screen sizes
- **Static-First Performance** — Astro generates static HTML for maximum speed
- **Premium Aesthetic** — Warm charcoal/stone palette with elegant serif typography
- **Interactive React Components** — Dynamic elements hydrated only where needed (`client:load`)
- **Contact Inquiry Form** — Project inquiry form with validation and success/error states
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
| Component Primitives | [Radix UI](https://www.radix-ui.com/) via [shadcn/ui](https://ui.shadcn.com/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Build Tool | [Vite](https://vitejs.dev/) (via Astro) |
| Carousel | [Embla Carousel](https://www.embla-carousel.com/) |
| Charts | [Recharts](https://recharts.org/) |
| Notifications | [Sonner](https://sonner.emilkowal.ski/) |

---

## 📁 Project Structure

```
Utley/
├── public/
│   └── favicon.svg
├── src/
│   ├── b12Context.json            # Site metadata (URL, client UID, etc.)
│   ├── component/
│   │   ├── Header.tsx             # Sticky navigation header (React)
│   │   ├── Footer.astro           # Footer with contact info
│   │   ├── ServiceCard.astro      # Service cards with icons
│   │   ├── ProjectCard.astro      # Project showcase cards
│   │   ├── FeaturedProjectCard.astro  # Featured project display
│   │   ├── IconWrapper.tsx        # String-keyed lucide icon renderer
│   │   ├── B12Link.astro          # Smart link component
│   │   ├── Button.astro           # Standalone button component
│   │   ├── RequiredB12HeadScripts.astro  # Canonical, client UID, preview bridge
│   │   ├── RequiredB12FooterScript.astro  # Footer scripts
│   │   └── ui/                    # shadcn/ui component library (45+ components)
│   ├── hooks/
│   │   └── use-mobile.ts          # Mobile breakpoint hook
│   ├── lib/
│   │   ├── utils.ts               # cn() utility (clsx + tailwind-merge)
│   │   ├── forms.ts               # B12 form submission helpers
│   │   └── recaptcha.ts           # reCAPTCHA v2/v3 utilities
│   ├── pages/
│   │   ├── index.astro            # Main landing page
│   │   └── robots.txt.ts          # Dynamic robots.txt
│   ├── plugins/
│   │   └── source-info-integration.mjs  # Build-time source info injection
│   └── styles/
│       └── global.css             # Global design tokens and base styles
├── astro.config.mjs               # Astro + Vite configuration
├── components.json                # shadcn/ui configuration
├── tsconfig.json                  # TypeScript + path aliases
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

1. **Hero** — Bold headline, subtext, and two CTAs with a hero image
2. **Services** — Three service cards (Residential, Commercial, Renovations) with icons
3. **Featured Projects** — Three project cards with images and descriptions
4. **Philosophy** — Firm values with team image
5. **Studio & Philosophy** — Detailed studio approach with interior image
6. **Contact CTA** — Primary dark-background conversion section
7. **Contact Form** — Full inquiry form (name, email, phone, project type, vision)
8. **Closing CTA** — Final engagement section
9. **Footer** — Contact details, links, and copyright

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** (or pnpm)

### Installation

```bash
npm install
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
| `@/hooks/*` | `src/hooks/*` |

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
