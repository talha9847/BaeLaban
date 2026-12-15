# Bae Laban — website (Next.js)

Animated homepage for Bae Laban in the **Cobalt Rush** colours: cobalt, navy, gold and milk-white.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Deploy

The site is fully static, so the easiest host is **Vercel** (made by the Next.js team). Push this folder to a GitHub repository, import it at vercel.com, and it deploys with no settings. Vercel also converts the product PNGs to WebP/AVIF automatically.

Set `NEXT_PUBLIC_SITE_URL` to the live domain so social previews use the right address.

## Where things live

| Path | What it is |
|---|---|
| `app/layout.js` | Fonts (self-hosted through `next/font`), page metadata |
| `app/page.js` | The page, section by section |
| `app/globals.css` | All styling; the Cobalt Rush palette is in `:root` at the top |
| `components/` | One React component per section (Hero, Statement, Lineup, Bento, Store, Franchise, Footer) plus Nav, Loader, Cursor and SmoothScroll |
| `data/menu.js` | Menu items, prices, outlets, franchise numbers and contact details. Edit these to change the content. |
| `lib/halo.js` | The glowing arch, a custom WebGL shader |
| `lib/particles.js` | The floating pistachio, Lotus, chocolate and milk toppings |
| `lib/site.js` | GSAP setup, the shared Lenis instance and the loader's "ready" signal |
| `public/img/` | Product cut-outs, logo and storefront render |

## Stack

Next.js 16 (App Router), React 19, GSAP 3 with ScrollTrigger and `@gsap/react`, Lenis smooth scroll, raw WebGL, Canvas 2D.

## Still placeholder

Order, menu-tile, "Find your nearest outlet" and "Request the franchise kit" buttons link to `#`. Point them at the real ordering and enquiry pages.
