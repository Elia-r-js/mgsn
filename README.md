# معین گستران نیرو سازه (MGNS) — Next.js Website

Moein Gostaran Niroo Sazeh — Engineering, Procurement, Construction &
Energy Solutions.

A full Next.js (App Router) + TypeScript + Tailwind CSS port of the company
website. Persian (RTL), with the same content as the single-file HTML version
(v2 + black homepage hero): 8-item menu, 4 commercial pillars
(POWER / RENEWABLE / CIVIL / MECHANICAL & MEP), solar and 20 kV substation
emphasis, slogan «از اندیشه تا انرژی، از طراحی تا سازندگی», brand colours
`#142B45` / `#1685C7` / `#AEB8C2`, Tehran and Saveh offices, transformer
calculator, project filters, and a project-request form that opens a prefilled
email (mailto).

## Requirements

- Node.js 18.18 or newer
- Yarn 1.x (`npm install -g yarn` if needed)

## Run

```bash
yarn install
yarn dev        # development server at http://localhost:3000
```

## Build & start (production)

```bash
yarn build
yarn start      # serves the production build at http://localhost:3000
```

## Lint

```bash
yarn lint
```

## Project structure

```
app/
  layout.tsx      # lang="fa" dir="rtl", SEO metadata + Open Graph
  page.tsx        # homepage composition
  globals.css     # Tailwind + hero/ticker styles
components/
  Header.tsx      # sticky nav (server component)
  MobileMenu.tsx  # client-side mobile menu toggle
  Hero.tsx        # black hero: triangular pylon, solar panels, sheds
  Pillars.tsx     # 4 pillars + solar / 20 kV feature boxes
  Expertise.tsx   # 5 expertise areas (solar, electrical, civil, mechanical, MEP)
  Services.tsx    # engineering services, maintenance, manpower, support
  Projects.tsx    # project records + project grid (server component)
  ProjectsExplorer.tsx # client-side category filters + cards
  About.tsx       # company introduction, vision, values
  Capabilities.tsx# certificates and capabilities
  Knowledge.tsx   # knowledge cards + process steps (server component)
  TransformerCalculator.tsx # client-side transformer calculator
  Contact.tsx     # offices, messengers (server component)
  ProjectRequestForm.tsx # client-side project-request form (mailto)
  Footer.tsx
lib/
  data.ts         # all site content (Persian + English)
public/images/    # photos extracted from the HTML version (real files, no base64)
```

## Notes

- All photos are the real images from the HTML version, stored as files under
  `public/images/` — nothing is inlined as base64 in the code.
- Fonts: the site uses the local **Vazirmatn** variable font via
  `next/font/local`, loaded from `app/fonts/` and applied through the
  `--font-vazirmatn` variable, with Tahoma/system fallbacks. Base font size is
  `17px` (set on `html`) for slightly larger, more readable text.
- Theme: the site uses a black background with light text and dark elevated
  cards (`slate-900`), with the brand blue kept as the accent colour.
- Telegram / Rubika / Eitaa have no supplied handles, so they are shown as
  reachable at the company phone number (09102050108), exactly as in the HTML
  version. WhatsApp uses the standard `wa.me/989102050108` link.
- The contact form does not send mail by itself: it opens the visitor's email
  app with a prefilled message to `mohammadlou.m69@gmail.com`, same as the
  HTML version.
# mgsn
