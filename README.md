<p align="center">
  <img src="public/logo.svg" width="72" height="72" alt="Cologne logo" />
</p>

<h1 align="center">Cologne</h1>

<p align="center">
  A landing page template for iOS apps, built with Next.js, Tailwind CSS and shadcn/ui,<br />
  and shipped as a <strong>shadcn registry</strong> so every section can be installed on its own.
</p>

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmesbahismail%2FCologne)

---

## Overview

Cologne is a marketing site for a fictional travel app. It's a complete, responsive landing page you can rebrand in minutes, and every section is a shadcn registry block you can drop into an existing project with `npx shadcn add`.

- **iOS-only by design.** One store, one platform: a single App Store call to action, iPhone mockups and iOS copy throughout.
- **Built on shadcn/ui.** Sections are composed from stock shadcn/ui components (Button, Card, Accordion, Sheet, Carousel, Avatar, Input…) plus a thin brand layer.
- **Real 3D iPhones that move like a book.** Mockups are a real iPhone 17 Pro model (three.js) with your screenshots on the screen, in black or white. They swing open like book pages when they first appear and keep turning on their spine as you scroll.
- **Real screens, with a coded fallback.** Mockups show your app's own screenshots from `public/screens`. Any screen without a screenshot falls back to a version built in code, and image slots fall back to SVG illustrations.
- **Light and dark mode.** Opens in light mode, with a toggle in the header, next to Download, to switch to dark. The choice is remembered.
- **One file to rebrand.** Name, links, App Store URL, contact details and socials live in [`src/lib/site.ts`](src/lib/site.ts).
- **Accessible and responsive.** Semantic landmarks, labelled controls, visible focus rings, reduced-motion support, and layouts from 360 px phones to wide desktops.

## Pages

| Route | Contents |
| --- | --- |
| `/` | Hero, two feature splits, how it works (`#how-it-works`), promo video, feature showcase, logo cloud, screen gallery, testimonials, CTA, press (`#press`), FAQ & Support (`#faq`), newsletter |
| `/press` | All press / blog posts |
| `/press/[slug]` | Article page with related posts (statically generated) |
| `/contact` | Contact form |
| `/privacy`, `/terms` | Legal page layout with placeholder copy |

## Quick start

Requirements: **Node.js 20.9 or later** and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint with ESLint |
| `npm run registry:build` | Rebuild the shadcn registry into `public/r` |

## Project structure

```
├── components.json            shadcn/ui config
├── registry.json              shadcn registry definition (source of truth for public/r)
├── registry/screenshots.ts    empty screenshot map shipped to registry installs
├── public/
│   ├── images/hero.jpg        hero and page-hero photo
│   ├── images/press/          press cover photos (one per post slug)
│   ├── images/people/         testimonial portraits
│   ├── screens/               app screenshots shown in the phone mockups
│   ├── models/                iPhone 3D model (GLB) for the mockups
│   ├── logo.svg               the Cologne mark
│   └── r/                     built registry items (generated, served at /r/*.json)
└── src/
    ├── app/                   routes (one folder per page), layout, theme
    │   ├── globals.css        Tailwind + brand tokens
    │   ├── icon.svg           favicon
    │   └── apple-icon.png     home-screen icon
    ├── components/
    │   ├── ui/                stock shadcn/ui components
    │   ├── theme-provider.tsx next-themes wrapper (light / dark / system)
    │   └── cologne/           the template's blocks and components
    └── lib/
        ├── site.ts            site configuration
        ├── press.ts           press / blog content
        ├── screenshots.ts     which screenshot each mockup screen uses
        └── utils.ts           cn() helper
```

## Customization

### 1. Site details

Edit [`src/lib/site.ts`](src/lib/site.ts):

```ts
export const siteConfig = {
  name: "Cologne",
  tagline: "Fast. Easy. Simple.",
  url: "https://example.com",
  appStoreUrl: "https://apps.apple.com/",   // ← your App Store listing
  platform: "iPhone",
  minimumOs: "iOS 17",
  // nav, legal, contact, socials …
}
```

Nav links written as `/#section` (How it works, The Press, FAQ & Support) scroll to that section of the landing page from any page, and the header underlines the section you're reading. Plain paths such as `/contact` open their own page. The old `/how-it-works` and `/faq` URLs redirect to their sections (see [`next.config.ts`](next.config.ts)).

To show Safari's Smart App Banner, uncomment `itunes.appId` in [`src/app/layout.tsx`](src/app/layout.tsx).

### 2. Brand colors

All colors are CSS variables in [`src/app/globals.css`](src/app/globals.css). The brand pair comes from the logo:

| Token | Value | Used for |
| --- | --- | --- |
| `--brand` | `#67D6C2` | Outlines, accents, rules, icons on dark |
| `--brand-deep` | `#348576` | Darker accent |
| `--primary` | `#2F7A6C` | Text-safe teal: eyebrows, links, solid buttons (meets WCAG AA on white) |
| `--ink` | `#232726` | Footer, logo strip, dark surfaces |
| `--background` | `#F3F4F4` | Page canvas |

Use them in Tailwind as `bg-brand`, `text-primary`, `bg-ink`, `border-brand` and so on. `shadow-soft` and `shadow-float` are custom utilities for the card and device shadows.

### 3. Logo and icons

- The mark is inlined in [`src/components/cologne/logo.tsx`](src/components/cologne/logo.tsx) (`<LogoMark />`, `<Logo />`, `<AppIcon />`).
- Replace `src/app/icon.svg` (favicon) and `src/app/apple-icon.png` (180 × 180) with your own.

### 4. Typography

The template uses **Montserrat** through `next/font` in [`src/app/layout.tsx`](src/app/layout.tsx). Swap the import to change the typeface everywhere. The coded app screens use **DM Sans** (`--font-app`), matching the app UI; screens fall back to the site font if you remove it.

### 5. Content

Each block exposes its copy as props with sensible defaults, so pages stay short:

```tsx
<FeatureShowcase
  eyebrow="Honest reviews"
  title="Reviews from real guests."
  screen="reviews"
  features={[{ icon: ShieldCheck, title: "Verified stays", description: "…" }]}
/>
```

Press posts live in [`src/lib/press.ts`](src/lib/press.ts). Replace the array with your CMS or MDX source; the shape stays the same.

### 6. Screens and images

- **App screens:** `<AppPhone screen="browse" />` shows one of seven screens: `welcome`, `browse`, `search`, `filters`, `hotel`, `details` and `reviews`. Each one uses the screenshot mapped in [`src/lib/screenshots.ts`](src/lib/screenshots.ts):

  ```ts
  export const screenshots = {
    welcome: "/screens/welcome.png",
    browse: "/screens/browse.png",
    // …
  }
  ```

  Export full-screen PNGs from your design file (393 × 852 works; @2x or @3x looks sharper on retina) into [`public/screens`](public/screens), including the status bar and Dynamic Island. The mockup then hides its own. Remove an entry to show the coded version of that screen from [`app-screens.tsx`](src/components/cologne/app-screens.tsx). For a one-off image, pass `src`: `<AppPhone screen="hotel" src="/screens/hotel-dark.png" />`.

- **3D model:** a phone with a screenshot renders the iPhone model at [`public/models/iphone-17-pro.glb`](public/models/iphone-17-pro.glb) with the screenshot mapped onto its screen ([`phone-3d.tsx`](src/components/cologne/phone-3d.tsx)). Every phone on a page draws into one shared WebGL canvas, so a page full of phones still uses a single GPU context. Phones without a screenshot, and browsers without WebGL, get the CSS clay phone instead.

  The model is about 6 MB. To make it lighter, compress it with [glTF Transform](https://gltf-transform.dev/) (meshopt is already enabled in the loader):

  ```bash
  npx @gltf-transform/cli optimize public/models/iphone-17-pro.glb public/models/iphone-17-pro.glb --compress meshopt --texture-compress webp
  ```

  To use another phone model, update `PHONE_MODEL_URL`, `PHONE_ASPECT` and the screen mesh name `SCREEN_MESH` in `phone-3d.tsx`.

- **Mockup finish and motion:** every phone accepts these props:

  | Prop | Default | Description |
  | --- | --- | --- |
  | `frame` | `"black"` | Finish: `"black"`, `"white"`, `"graphite"` or `"mint"` |
  | `tilt` | `0` | Resting 3D angle in degrees (rotation around the vertical axis) |
  | `tiltX` | `0` | Resting lean in degrees around the horizontal axis (positive leans back) |
  | `roll` | `0` | Resting rotation in degrees around the axis facing you (positive turns clockwise) |
  | `hinge` | `"left"` | Edge the phone turns around, like a book's spine |
  | `delay` | `0` | Milliseconds before the open animation, for staggering |
  | `animate` | `true` | Set to `false` to turn off the open and scroll animations |

  To pose two phones as the pages of an open book, use `frame="white" hinge="right" tilt={22} tiltX={8}` for the left one and `hinge="left" tilt={-22} tiltX={8}` for the right one. The template pairs a black and a white phone throughout.

  Pose phones with these props rather than CSS transforms on a parent: the 3D phones render in their own layer and only follow the position of their box, so `<AppPhone tiltX={46} roll={-52} />` lays a phone flat on its back.

  On load, the open animation runs when a phone first enters the viewport, and the page-turn follows its position on screen as you scroll. Both are disabled when the visitor prefers reduced motion. The clay fallback does the scroll page-turn with CSS scroll-driven animations (Chrome, Edge, Safari 26+), which track the nearest scroll container, so wrap phones in `overflow-clip` rather than `overflow-hidden`.

- **Photos:** `<Hero image="/images/hero.jpg" />`, `<HowItWorks image="/images/how-it-works.jpg" />`, `<Cta image="/images/cta.jpg" />` and `<PageHero image="…" />` take a photo; omit `image` to fall back to the illustration. Press posts take an `image` (and `imageAlt`) in `src/lib/press.ts`, and testimonials take an `avatar`; without them, press cards fall back to their `scene` illustration and avatars to initials. The sample press and portrait photos are from [Unsplash](https://unsplash.com/license) — swap them for your own before launch, since the portraits are stock models, not real users. Banners use `<Scenery variant="alpine" />`, and the coded app screens use `<ResortScene variant="deck" />` for hotel photos; replace either with `next/image`.

### 7. Forms

The newsletter and contact forms are UI-only by default and show their success state on submit. Connect them by passing an async handler, for example a Server Action:

```tsx
// src/app/contact/actions.ts
"use server"
export async function sendMessage(message: ContactMessage) {
  // send via your email provider or save to your database
}

// src/app/contact/page.tsx
<ContactForm onSend={sendMessage} />
```

`<Newsletter onSubscribe={…} />` works the same way.

### 8. App Store badge

`<AppStoreButton />` and the header's Download pill show the Apple logo before their label. Apple's marketing guidelines restrict use of the Apple logo and of home-made App Store badges, so before launch, swap in the official "Download on the App Store" badge from [Apple Marketing Tools](https://tools.applemarketingtools.com/) inside [`app-store-button.tsx`](src/components/cologne/app-store-button.tsx).

### 9. Dark mode

Dark colors live under `.dark` in [`globals.css`](src/app/globals.css). [`next-themes`](https://github.com/pacocoursey/next-themes) adds that class to `<html>`, set up in [`layout.tsx`](src/app/layout.tsx):

```tsx
<ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
  {children}
  <ScrollToTop />
</ThemeProvider>
```

- The site opens in light mode for everyone until they use the toggle, then remembers their choice.
- To follow the visitor's system setting instead, set `defaultTheme="system"` and add `enableSystem`. To drop dark mode entirely, remove `<ThemeToggle />` from [`site-header.tsx`](src/components/cologne/site-header.tsx) and set `forcedTheme="light"`.
- [`<ThemeToggle />`](src/components/cologne/theme-toggle.tsx) is a 36 px round button in the header, just before the Download pill. It turns white over the dark hero, like the rest of the header.
- [`<ScrollToTop />`](src/components/cologne/scroll-to-top.tsx) is a 36 px round back-to-top button fixed 16 px (24 px from `sm`) from the bottom-right corner. It fades in once the page has scrolled 400 px (change it with `threshold`) and scrolls smoothly unless the visitor prefers reduced motion. Pass `className` to move it, for example to the bottom-left: `className="right-auto left-4 sm:right-auto sm:left-6"`.

## Using the shadcn registry

Every section is published as a registry item, so you can install Cologne blocks into any project that uses shadcn/ui.

Registry items carry code only. Copy binary assets yourself: the iPhone model (`public/models/iphone-17-pro.glb`) and your screenshots (`public/screens`, mapped in `lib/screenshots.ts`). Until both are there, phones fall back to the clay mockup with the coded screens.

### Host the registry

The registry is served from `public/r`. Once the site is deployed, items are available at:

```
https://your-domain.com/r/{name}.json
```

Run `npm run registry:build` after you change a block or `registry.json`.

### Install blocks in another project

Add the namespace to that project's `components.json`:

```json
{
  "registries": {
    "@cologne": "https://your-domain.com/r/{name}.json"
  }
}
```

Then install the theme and any blocks:

```bash
npx shadcn@latest add @cologne/cologne-theme
```

```bash
npx shadcn@latest add @cologne/hero @cologne/feature-showcase @cologne/faq
```

Or install the whole site, including every page:

```bash
npx shadcn@latest add @cologne/cologne
```

Dependencies (shadcn/ui primitives, the site config, other Cologne components) are resolved for you. Files are written to `components/cologne/`, `lib/site.ts` and `lib/press.ts` (under `src/` if the project uses one).

Your own `app/layout.tsx` isn't overwritten, so for dark mode wrap the body in `<ThemeProvider>` (it comes with `@cologne/theme-toggle`, which `site-header` installs) and add `suppressHydrationWarning` to `<html>`. For the back-to-top button, add `@cologne/scroll-to-top` and render `<ScrollToTop />` inside the provider, as shown in [Dark mode](#9-dark-mode).

### Registry items

| Item | Type | Description |
| --- | --- | --- |
| `cologne` | block | The complete site: theme, every block and all pages |
| `cologne-theme` | theme | Brand tokens and shadow utilities |
| `site-config` | lib | Name, navigation, App Store link, contact, socials |
| `press-data` | lib | Sample press posts and date helpers |
| `screenshots` | lib | Screenshot map for the mockups (ships empty) |
| `site-header` | block | Overlay and solid header with mobile menu |
| `site-footer` | block | Four-column dark footer |
| `hero` | block | Full-height hero with phones and App Store CTA |
| `feature-split` | block | Copy beside device composition (`TiltedPhones`, `PhonePair`) |
| `feature-showcase` | block | Phone with four features around it |
| `video-banner` | block | Promo video banner |
| `logo-cloud` | block | "As featured in" strip |
| `screen-gallery` | block | Carousel of app screens |
| `testimonials` | block | Three quote cards |
| `cta` | block | Download banner over a photo or the night-sky scenery |
| `press-grid` | block | Press / blog cards |
| `newsletter` | block | Email sign-up |
| `faq` | block | Accordion FAQ |
| `contact-form` | block | Contact form |
| `how-it-works` | block | Four numbered steps, optionally over a photo |
| `page-hero` | block | Banner for inner pages |
| `legal-page` | block | Layout for privacy and terms |
| `logo` | component | Mark, wordmark, app icon |
| `pill-button` | component | Brand pill button on top of shadcn/ui `Button` |
| `app-store-button` | component | iOS download button |
| `theme-toggle` | component | Header light/dark switch and the next-themes `ThemeProvider` |
| `scroll-to-top` | component | Floating back-to-top button |
| `section-heading` | component | Eyebrow, title, rule, description |
| `phone-mockup` | component | iPhone mockup with book-style motion: 3D model with a screenshot, clay phone otherwise |
| `phone-3d` | component | Real iPhone model (three.js) sharing one WebGL canvas |
| `app-screens` | component | Seven app screens (screenshot or coded) and `<AppPhone>` |
| `scenery` | component | SVG landscape and resort placeholders |
| `social-icons` | component | X, Instagram, Facebook glyphs |

## Deployment

Cologne is a standard Next.js app and deploys to any Node host or to Vercel without configuration. Set `siteConfig.url` to your production URL so metadata and Open Graph tags are correct.

## Notes

- **Tailwind is pinned to 4.3.3.** Tailwind 4.3.4 and later need Node.js 22.12+ (they `require()` an ES-module dependency). If you're on Node 22.12+ or 24, you can upgrade with `npm i -D tailwindcss@latest @tailwindcss/postcss@latest`.
- **Placeholder content.** Testimonials, press posts, publication names, contact details and legal pages are samples. Replace them with real, attributed content before you launch.

## Credits

- Design based on the Cologne app landing page UI kit from Royalz Store.
- Components from [shadcn/ui](https://ui.shadcn.com), icons from [Lucide](https://lucide.dev).
