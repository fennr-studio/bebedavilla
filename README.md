# VillaVista — Premium Resort Beach

A pixel-faithful Next.js 14 (App Router) + Tailwind CSS landing page based on the VillaVista design.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production

```bash
npm run build
npm start
```

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS 3
- next/font (Fraunces display serif + DM Sans body)
- next/image with Unsplash placeholder images (swap for your own photos in each component)

## Structure

```
app/
  layout.tsx      # fonts + metadata
  page.tsx        # assembles all sections
  globals.css     # palette variables, shared button/link classes
components/
  Header.tsx      # logo, reservations, phone, hamburger
  Hero.tsx        # split hero: sage panel + resort image
  About.tsx       # "Inspired by the vast beauty of north Texas"
  Rooms.tsx       # interactive room list (hover/click swaps image)
  Dining.tsx      # sage split section
  Spa.tsx         # spa & wellness
  Showcase.tsx    # full-width 1/9 image carousel
  Events.tsx      # weddings + meetings cards
  Connect.tsx     # Instagram-style grid
  Newsletter.tsx  # sign-up banner
  Footer.tsx      # nav columns, contacts, socials
  OurHotels.tsx   # sister-brand strip
```

## Customizing

- Colors: `tailwind.config.ts` (`sage`, `cream`, `ink`, `coral`)
- Images: replace the Unsplash URLs in each component, or drop files into `/public` and use local paths
- Copy: all text lives directly in the components
