# Lookbook — Accessibility & Performance Audit

## 1. Image Alt Text

**Status: PASS** — All images include appropriate `alt` attributes.

| Page | File | Alt Source | Notes |
|---|---|---|---|
| Home (featured cards) | `src/app/page.tsx:53` | `project.title` | Descriptive, tied to project name |
| Projects listing | `src/app/projects/page.tsx:54` | `project.title` | Same approach as home |
| Project detail (hero) | `src/app/projects/[slug]/page.tsx:52` | `project.title` | Uses `priority` for LCP |
| Project detail (gallery) | `src/app/projects/[slug]/page.tsx:84` | `ProjectImage.alt` (per-image) | Stored alongside each image in `src/lib/types.ts:4` |

No image is rendered without an `alt` attribute. The `types.ts` schema enforces `alt: string` on `ProjectImage`.

## 2. Semantic HTML Correctness

**Status: PASS (minor issues)**

| Element | Location | Correct? |
|---|---|---|
| `<header>` (site-wide) | `src/app/layout.tsx:27` | Yes |
| `<nav>` (main) | `src/app/layout.tsx:28` | Yes — contains `<ul><li><Link>` |
| `<main>` | `src/app/layout.tsx:64` | Yes — wraps all page content |
| `<footer>` | `src/app/layout.tsx:66` | Yes |
| `<section>` (hero, featured) | `src/app/page.tsx:21,38` | Yes — top-level land- mark regions |
| `<h1>` | Home `/` and About `/about` | Yes — one per page |
| `<h2>` (section heads) | `src/app/page.tsx:39` | Yes |
| `<h3>` (card titles) | `src/app/page.tsx:62` | Correct under `<h2>` |
| `<article>` | `src/app/projects/[slug]/page.tsx:40` | Yes |
| `<header>` (inside article) | `src/app/projects/[slug]/page.tsx:59` | Yes |
| `<aside>` (meta sidebar) | `src/app/projects/[slug]/page.tsx:93` | Yes |
| Projects listing (`<h2>` for cards) | `src/app/projects/page.tsx:64` | Minor — `<h2>` inside a `<Link>` card; structurally fine for a grid of listings |

**Issue:** The projects listing page (`projects/page.tsx`) wraps full cards in `<Link>` which includes `<h2>`. While legal, this can surface as an interactive region containing a heading which is acceptable per HTML spec.

## 3. Navigation Accessibility (Keyboard & Screen Reader)

**Status: WARN — several improvements needed**

### Main Site Nav (`src/app/layout.tsx:28`)

| Check | Result |
|---|---|
| Landmark `<nav>` present | ✅ |
| List structure (`<ul><li>`) | ✅ |
| `aria-label` on `<nav>` | ❌ Missing — no way to distinguish this nav from the category nav |
| `aria-current="page"` on active link | ❌ Not implemented |
| Skip-to-content link | ❌ Not present |
| Focus styles | ⚠️ Relies on browser defaults; no custom `:focus-visible` outline |
| Logical tab order | ✅ |

### Category Filter Nav (`src/app/projects/layout.tsx:13`)

| Check | Result |
|---|---|
| Landmark `<nav>` present | ✅ |
| `aria-label` on `<nav>` | ❌ Missing — e.g. `aria-label="Project categories"` |
| Current-filter indicator for SR | ❌ No `aria-current="page"` or `aria-pressed` on selected category |
| Keyboard scroll | ⚠️ `overflow-x-auto` may hide focusable items; needs `scroll-padding` or focus management |

### Recommendations
- Add `aria-label="Main"` and `aria-label="Project categories"` to the two `<nav>` elements
- Implement active-link detection with `aria-current="page"`
- Add a skip-to-main-content link as the first focusable element in `<body>`
- Ensure visible focus indicators beyond browser defaults (Tailwind `focus-visible:ring`)

## 4. SEO Metadata Completeness

**Status: PASS (with gaps)**

### Present metadata

| Property | Layout | Home | About | Projects | Project Detail |
|---|---|---|---|---|---|
| `title` | ✅ (template) | ✅ | ✅ | ✅ | ✅ (dynamic) |
| `description` | ✅ | ✅ | ✅ | ✅ | ✅ (dynamic) |
| `openGraph:title` | — | ✅ | ✅ | ✅ | ✅ |
| `openGraph:description` | — | ✅ | ✅ | ✅ | ✅ |
| `openGraph:type` | ✅ (`website`) | — | — | — | — |
| `openGraph:locale` | ✅ (`en_US`) | — | — | — | — |
| `openGraph:siteName` | ✅ | — | — | — | — |
| `openGraph:images` | — | — | — | — | ✅ (project hero) |

### Missing metadata

| Property | Impact |
|---|---|
| `twitter:card` | No Twitter preview control |
| `robots` | No index/follow directives (Next.js defaults may suffice) |
| `canonical` URL | No duplicate-content signal |
| `og:url` | Reduces cross-domain share accuracy |
| `og:image` on list pages | Social shares of `/projects` will show no preview image |

### Recommendations
- Add `twitter:card: "summary_large_image"` in root layout
- Add `metadataBase` to root layout for canonical URL generation
- Add `og:image` (a brand logo or default hero) on list/template pages
- Consider adding `alternate` or `robots` metadata if needed

## 5. Page Speed — Image Strategy

**Status: GOOD — well-optimized**

| Aspect | Assessment |
|---|---|
| Framework | `next/image` with `fill` + `sizes` |
| Responsive sizes | ✅ Correct per breakpoint on cards (`33vw`/`50vw`/`100vw`) |
| External images | ✅ Unsplash URLs with width and quality params (`w=1200&q=80`) |
| LCP priority | ✅ Hero image on project detail uses `priority` flag |
| Card images (listing) | ⚠️ No `priority` — acceptable since below-fold |
| Lazy loading | ✅ Default `loading="lazy"` on non-priority images |
| `sizes` correctness | ✅ Card grid: `(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw` |
| Format | ⚠️ Unsplash serves WebP by default; no explicit `imageFormats` in `next.config` |

No `next.config.js`/`.mjs` found — consider adding:
```ts
images: { formats: ["image/avif", "image/webp"] }
```

## 6. Cumulative Layout Shift (CLS) — Hero Section

**Status: GOOD**

### Home page hero (`src/app/page.tsx:21-36`)

| Factor | Result |
|---|---|
| Image in hero | ❌ None — pure CSS background (`bg-lookbook-950`) |
| Text content | ✅ Static, no reflow |
| Dimensions | ✅ `min-h-[70vh]` reserves space immediately |
| CLS risk | Negligible — no layout shifts expected |

### Project detail hero (`src/app/projects/[slug]/page.tsx:48-57`)

| Factor | Result |
|---|---|
| Container | ✅ `aspect-[2/1]` reserves intrinsic ratio |
| Next.js Image | ✅ `fill` + `priority` with explicit ratio parent |
| CLS risk | Low — aspect-ratio container prevents reflow on image load |
| Improvement | Could add `width`/`height` as a fallback when external URL image dimensions are unknown |

### Card images

| Factor | Result |
|---|---|
| Container | ✅ `aspect-[16/10]` reserves space |
| CLS risk | Very low — aspect-ratio box holds layout |

## Summary

| Area | Verdict | Priority |
|---|---|---|
| Alt text | ✅ Pass | — |
| Semantic HTML | ✅ Pass (minor) | Low |
| Nav accessibility | ⚠️ Needs work | **High** |
| SEO metadata | ⚠️ Gaps remain | Medium |
| Image strategy | ✅ Good | — |
| Hero CLS | ✅ Good | — |

### Top-priority fixes

1. Add `aria-label` to both `<nav>` landmarks and `aria-current` for active links
2. Add skip-to-content link
3. Add Twitter Card and `metadataBase` to root layout metadata
4. Add custom focus-visible styles
