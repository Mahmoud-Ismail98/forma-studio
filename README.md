# FORMA Studio — Scroll-Animated Landing Page

A premium single-page landing website for **FORMA Studio**, a fictional product design agency. Built with **React 19**, **TypeScript**, and **Framer Motion**, the page delivers a fluid scrolling experience with parallax effects, masked text reveals, and scroll-triggered animations — inspired by the motion quality of [graffico.it](https://graffico.it/) using original design, content, and layout.

> **Assignment:** Build a single-page React landing page focusing on scroll-based animations and parallax effects.
> **Note:** Animation techniques are inspired by graffico.it. All design, layout, and content are original.

---

## ✨ Animation Highlights

| Technique | Implementation |
|---|---|
| **Inertial Smooth Scroll** | `lenis/react` wraps the full page for momentum scrolling |
| **Masked Text Reveal** | Words wipe up from `overflow: hidden` with cubic-bezier easing |
| **Scroll Parallax** | `useScroll` + `useTransform` links images/shapes to scroll position |
| **Animated Counters** | `useInView` triggers JS counter from 0 to target value on entry |
| **Staggered Entrance** | `whileInView` + `delay` creates sequenced card reveals |
| **Morphing Shape** | CSS `border-radius` animated continuously in Hero section |
| **Infinite Marquee** | Pure CSS `@keyframes` looping skillset ticker |
| **Accordion Expand** | `AnimatePresence` animates height from 0 to auto and back |
| **Hover Parallax** | Portfolio cards reveal overlay on hover with image scale |

---

## 🧱 Page Sections

1. **Navbar** — Left-aligned brand, right nav links, scroll-aware blur background
2. **Hero** — Split 2-column layout: animated wipe text reveal left, morphing shape + app mockup right
3. **Marquee** — Auto-scrolling pauses on hover, lists design capabilities
4. **Process** — Numbered step-by-step workflow with left slide-in animation
5. **Stats** — Full-width teal strip with animated number counters
6. **Work (Portfolio)** — 12-column masonry CSS grid with scroll-linked image parallax and hover overlays
7. **Testimonials** — 3 client quote cards with staggered entrance
8. **Services** — Horizontal row list with slide-in from left, teal hover effect
9. **Contact** — Split 2-column: info on left, contact form on right

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 19 + TypeScript | UI framework and type safety |
| Vite | Development server and production bundler |
| Framer Motion | All scroll and entrance animations |
| Lenis (`lenis/react`) | Inertial smooth scroll |
| Lucide React | Icon library |
| Plus Jakarta Sans | Primary sans-serif font |
| Playfair Display | Italic serif accent font |

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
```

Output goes to `dist/` — ready for Vercel, Netlify, or any static host.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx        # Scroll-aware top navigation bar
│   ├── Hero.tsx          # Split hero with wipe reveal + morphing shape
│   ├── Marquee.tsx       # Auto-scrolling capabilities ticker
│   ├── Process.tsx       # Numbered workflow steps
│   ├── Stats.tsx         # Animated counter strip
│   ├── Work.tsx          # Masonry portfolio grid
│   ├── Testimonials.tsx  # Client quote cards
│   ├── Services.tsx      # Horizontal service row list
│   └── Contact.tsx       # Split contact form + footer
├── App.tsx               # Root — Lenis wrapper + scroll progress bar
├── App.css               # Legacy component overrides
└── index.css             # Global design system and all component styles
```

---

