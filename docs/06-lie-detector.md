# Lie Detector: App Router Structure

Five statements about how Next.js App Router structures this site. Four are true. One is a lie.

---

## The Statements

**A.** The site uses nested layouts — the root layout (`layout.tsx`) provides site-wide chrome (header, nav, footer), and the projects route injects a sticky category filter bar between them.

**B.** The project detail page at `projects/[slug]` uses `generateStaticParams` to pre-build all project pages at build time.

**C.** Every route segment has a corresponding `loading.tsx` that shows a spinner while the server component fetches data.

**D.** The projects listing page filters projects by category using URL search params and shows an empty-state message when no projects match.

**E.** The root layout's metadata export includes a `twitter:card: "summary_large_image"` property for social media previews.

---

## Investigation

| Stmt | File | Code | Verdict |
|---|---|---|---|
| **A** | `src/app/layout.tsx:27-71` + `src/app/projects/layout.tsx:12-24` | Root: `<header>` + `<main>{children}</main>` + `<footer>`. Projects layout: sticky `<nav>` above `{children}`. | ✅ TRUE |
| **B** | `src/app/projects/[slug]/page.tsx:11-14` | `generateStaticParams()` iterates `getProjectSlugs()` and returns `{ slug }` for each. | ✅ TRUE |
| **C** | `src/app/loading.tsx` + `src/app/projects/loading.tsx` + `src/app/projects/[slug]/loading.tsx` | Each exports a spinner component. Every segment has one. | ✅ TRUE |
| **D** | `src/app/projects/page.tsx:21-42` | Filters `getProjects()` by `searchParams.category`; renders "No projects found in this category." when empty. | ✅ TRUE |
| **E** | `src/app/layout.tsx:5-17` | Only exports `title`, `description`, and `openGraph`. **No `twitter` key anywhere.** | ❌ **FALSE** |

## Proof

Layout metadata as written:

```ts
export const metadata: Metadata = {
  title: { default: "The Lookbook", template: "%s | The Lookbook" },
  description: "A curated portfolio of design work across web, mobile, and print.",
  openGraph: {
    siteName: "The Lookbook",
    type: "website",
    locale: "en_US",
  },
}
```

No `twitter` property exists. The `next.config` (if one existed) doesn't set it either. The OG audit in `docs/03-audit.md` flagged this exact gap.

## Answer

**Statement E is the lie.** The root layout has no Twitter Card metadata whatsoever.
