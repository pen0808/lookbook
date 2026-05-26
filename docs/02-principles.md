# Page Structure Principles — Mapped to Lookbook

## 1. Composition over Duplication

**Definition:** Shared UI (nav, footer, category bar) lives in layouts once, and pages declare only what's unique. Pages never repeat the shell.

| File | Lines | How it follows the principle |
|------|-------|------------------------------|
| `layout.tsx` (root) | 27–36, 64, 66–71 | Header nav and footer are written **once** in the root layout. Every page — home `/`, projects `/projects`, about `/about`, detail `/projects/stellar-bloom` — gets them automatically via `{children}` (line 64). No page file contains a `<header>` or `<footer>` tag. |
| `projects/layout.tsx` | 10–17, 25 | Category filter nav is written **once**. Both the projects list page and every `[slug]` detail page render inside it. The detail page (`[slug]/page.tsx`) doesn't import or duplicate the category bar — it's composed in by the layout. |
| `page.tsx` (home) | 19–73 | Returns only a hero section + featured grid. No nav, no footer, no `<html>`/`<body>`. It's a fragment (`<>`) that slots into the root layout. |
| `projects/page.tsx` | 28–76 | Returns only the heading + project grid. Layout provides the wrapper and category nav. |
| `projects/[slug]/page.tsx` | 39–111 | Returns only the `<article>` with project content. Two layouts wrap it. |

---

## 2. Separation of Concerns between Layout and Content

**Definition:** Layouts own structure and chrome (navigation, wrappers, shell). Pages own data and the unique content for that route. Neither reaches into the other's responsibility.

| File | Lines | How it follows the principle |
|------|-------|------------------------------|
| `layout.tsx` (root) | 19, 25–26, 64 | Layout provides the `<html>`/`<body>` shell (lines 25–26), renders nav and footer (lines 27–36, 66–71), and passes `{children}` to a `<main>` tag (line 64). It never fetches page-specific data. It doesn't know what page is rendering. |
| `projects/layout.tsx` | 5, 17, 25 | Layout provides the category filter bar (lines 10–17) and a max-width wrapper div (line 25). It never fetches project data. It doesn't filter or display projects — that's the page's job. |
| `page.tsx` (home) | 16–17, 43–70 | Page fetches its own data (`getFeaturedProjects`) and renders the hero + grid. It doesn't know about `<html>`, `<body>`, nav, or footer. |
| `projects/page.tsx` | 16–26, 44–70 | Page reads `searchParams`, fetches `getProjects()`, filters, and renders cards. It doesn't duplicate the category nav links — only the filter *logic* (line 23–26). |
| `projects/[slug]/page.tsx` | 16–25, 33–36, 39–111 | Page fetches its own project data, generates its own metadata, and renders the article. It doesn't know it's inside two layouts. |

---

## 3. Semantic HTML

**Definition:** Use HTML elements for their meaning, not just their default styling. Landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<article>`, `<aside>`) describe the document structure for browsers, screen readers, and search engines.

| File | Lines | Element | What it means |
|------|-------|---------|---------------|
| `layout.tsx` (root) | 25 | `<html lang="en">` | Declares the page language for accessibility and SEO. |
| `layout.tsx` (root) | 26 | `<body>` | Document body — content visible to users. |
| `layout.tsx` (root) | 27 | `<header>` | Top banner landmark. Contains the site identity and primary navigation. |
| `layout.tsx` (root) | 28 | `<nav>` | Navigation landmark — screen readers can skip directly to it. |
| `layout.tsx` (root) | 64 | `<main>` | Main content landmark — there should be exactly one per page. Screen readers jump here. |
| `layout.tsx` (root) | 66 | `<footer>` | Footer landmark — contains copyright and meta info. |
| `projects/layout.tsx` | 13 | `<nav>` | Sub-navigation landmark — the category filter bar is semantically navigation. |
| `projects/[slug]/page.tsx` | 40 | `<article>` | Self-contained composition — the project detail is a standalone piece of content that could theoretically be syndicated. |
| `projects/[slug]/page.tsx` | 93 | `<aside>` | Sidebar — tangentially related metadata (client, year, category). Not the main content. |

Supporting patterns:

| File | Lines | Pattern |
|------|-------|---------|
| `projects/[slug]/page.tsx` | 60–66 | `<h1>` is the page's top-level heading (project title). Semantic heading hierarchy: `h1` → `h2` (in card titles on home/list pages). |
| `about/page.tsx` | 15 | `<h1>About</h1>` — the page has a single `h1` describing its content. |

---

## 4. Progressive Enhancement

**Definition:** Core content and navigation work without JavaScript. JS enhances the experience (error recovery, client transitions) but isn't required to read or navigate the site.

| File | Lines | How it follows the principle |
|------|-------|------------------------------|
| All pages | — | All data fetching is done on the **server** in `async` components (e.g. `page.tsx` lines 16–17, `projects/page.tsx` lines 21–22, `[slug]/page.tsx` lines 34–35). The server sends finished HTML — no client-side fetch calls. |
| All `page.tsx` files | — | All navigation uses `<Link>` (an `<a>` tag at runtime). They work with JS disabled — the browser follows the `href` normally. |
| `error.tsx` (root) | 1 | `"use client"` is added **only** where client interactivity is needed (error recovery with `reset()`). The rest of the app remains server-first. |
| `error.tsx` (root) | 14–16 | The "Try again" button is a client-side enhancement. Without JS, the user simply refreshes the page. |
| `projects/error.tsx` | 1, 14–16 | Same pattern — client interactivity is layered on top of a server-rendered base. |
| `layout.tsx` (root) | 35 | Navigation is a `<ul>` of `<Link>`/`<a>` elements. Plain HTML list — screen readers and non-JS browsers understand it. |
| `projects/layout.tsx` | 10–17 | Category links are plain `<a>` elements with query params (`?category=Mobile`). They work as standard HTTP links — full page load if JS is off, client navigation if on. |

---

## 5. Single Responsibility per Page

**Definition:** Each route file does exactly one thing. A layout manages structure. A page manages its route's content. A loading file manages the pending state. An error file manages the error state. A not-found file manages the missing state. None does two jobs.

| File | Lines | Single responsibility |
|------|-------|----------------------|
| `layout.tsx` (root) | 19–74 | **Only** the shell: `<html>`, `<body>`, nav, footer, and `{children}`. |
| `page.tsx` (home) | 16–74 | **Only** the homepage: hero CTA + featured project grid. |
| `loading.tsx` (root) | 1–7 | **Only** a spinner — shown while any page in this segment awaits data. |
| `error.tsx` (root) | 3–21 | **Only** an error message + retry button for crashes in this branch. |
| `not-found.tsx` (root) | 3–17 | **Only** a 404 message + link home for unmatched routes. |
| `projects/layout.tsx` | 5–27 | **Only** the sub-navigation (category filter) + content wrapper. |
| `projects/page.tsx` | 16–76 | **Only** the projects list: reads `searchParams`, fetches data, filters, renders cards. |
| `projects/loading.tsx` | 1–7 | **Only** a spinner for the projects segment. |
| `projects/error.tsx` | 3–21 | **Only** an error message + retry for projects segment crashes. |
| `projects/[slug]/page.tsx` | 11–14, 16–31, 33–111 | **Only** the project detail: `generateStaticParams` (lines 11–14), `generateMetadata` (lines 16–25), and the page component (lines 33–111). Three exports, same file, same concern — the page's content and its static generation. |
| `projects/[slug]/loading.tsx` | 1–7 | **Only** a spinner for the detail page. |
| `projects/[slug]/not-found.tsx` | 3–19 | **Only** a "project not found" message + link back to projects list. |
| `about/page.tsx` | 8–52 | **Only** the about page: static content, no data fetching, no side effects. |

### Single responsibility across the whole page tree:

For the route `/projects/stellar-bloom`, six files collaborate, each owning one concern:

| File | Responsible for |
|------|----------------|
| `layout.tsx` (root) | nav, footer, `<html>`/`<body>` shell |
| `projects/layout.tsx` | category sub-nav, content width wrapper |
| `projects/[slug]/page.tsx` | project data, metadata, article markup |
| `projects/[slug]/loading.tsx` | pending state while data loads |
| `projects/[slug]/not-found.tsx` | missing state when slug doesn't match |
| `projects/error.tsx` | error state for the entire projects branch |

No file does another file's job.
