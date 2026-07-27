# AETERNA — *Crafted for Generations.*

A portfolio-grade, single-brand luxury watch commerce experience for the fictional Geneva maison **AETERNA**. Built to feel like a real haute-horlogerie house — Awwwards / Dribbble presentation quality, not a template.

![Next.js](https://img.shields.io/badge/Next.js-14-000) ![JavaScript](https://img.shields.io/badge/JavaScript-ESNext-f7df1e) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ff0080)

---

## Highlights

- **No image assets required.** Every one of the 24 watches is rendered by a bespoke procedural SVG engine (`WatchVisual`) driven by each product's `caseMetal` / `dial` / `complication` / `style` — so the site is fully self-contained and always presentation-quality. There is also a `MovementVisual` that renders an animated exhibition caseback (rotor, Côtes de Genève, ruby jewels, oscillating balance).
- **Original dark-luxe design language** — near-black canvas, restrained gold, elegant serif display (Cormorant Garamond) over a clean sans (Inter), fine hairlines, grain, soft glows, massive whitespace.
- **Framer Motion throughout** — luxury page reveals, blur/fade, parallax, mouse-tilt hero, floating product cards, magnetic buttons, text reveals, animated counters, scroll progress, sticky elements, marquees, and micro-interactions.
- **Mobile-first, re-composed per breakpoint** — the mobile layouts are redesigned, not shrunk.
- **Fully wired commerce state** — cart, wishlist, compare, and recently-viewed persist to `localStorage`.

## Tech stack

Next.js 14 (App Router) · JavaScript (no TypeScript) · Tailwind CSS · Framer Motion · Lucide icons.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (57 static routes)
npm start
```

## Pages (all built)

| Area | Routes |
| --- | --- |
| Home | `/` — hero, manifesto, collections, best-sellers, featured, limited edition, craftsmanship, lifestyle, testimonials, Instagram, appointment CTA |
| Browse | `/watches` (filter · sort · pagination), `/collections`, `/collections/[id]` |
| Product | `/watches/[slug]` — gallery (zoom · 360 · movement), variant/dial/strap selectors, specs, timeline, story, reviews, FAQs, related, recently viewed, sticky purchase panel |
| Editorial | `/about`, `/craftsmanship`, `/journal`, `/journal/[slug]` |
| Commerce flow | `/wishlist`, `/cart`, `/checkout` (multi-step), `/order-success`, `/track-order` |
| Account | `/account`, `/account/orders`, `/account/addresses`, `/account/profile` |
| Auth | `/login`, `/register`, `/forgot-password` |
| System | `not-found` (404), `loading` |

Interactive features: mega menu, command-style search overlay, cart drawer, quick view, product compare bar + modal, newsletter, coupons, ratings & reviews, order timelines, notifications, saved cards & addresses.

## Project structure

```
src/
├─ app/                     # App Router routes + layout + globals.css
├─ components/
│  ├─ product/WatchVisual.js       # procedural watch SVG (the visual core)
│  ├─ product/detail/MovementVisual.js  # exhibition-caseback movement
│  ├─ product/…             # ProductCard, ProductRail, WatchesBrowser, PDP parts
│  ├─ home/                 # homepage sections
│  ├─ layout/               # Navbar, MegaMenu, Footer, PageHeader, SiteChrome
│  ├─ commerce/             # CartDrawer, SearchOverlay, QuickView, Compare, Toast
│  ├─ account/ · auth/ · pages/    # account shell, auth shell, page bodies
│  ├─ motion/               # Reveal, TextReveal, Counter
│  └─ ui/                   # Stars, Badge, Accordion, MagneticButton, SectionHeading
├─ context/StoreContext.js  # cart / wishlist / compare / recently-viewed + UI state
├─ data/                    # products (24), collections, journal, reviews, site, account
└─ lib/utils.js
```

## Design tokens

Defined in `tailwind.config.js` + `globals.css`.

| Token | Value |
| --- | --- |
| Background `ink` | `#0D0D0D` |
| Surface | `#171717` |
| Gold accent | `#B88A44` (full 50–900 scale) |
| Text `cream` | `#F7F7F7` |
| Muted | `#A0A0A0` |
| Display | Cormorant Garamond (serif) |
| Body / UI | Inter (sans) |

> All content — products, stories, reviews, journal, policies, awards — is bespoke editorial copy. No lorem ipsum.
