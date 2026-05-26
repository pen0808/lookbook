# Next.js App Router — ELI7 Line-by-Line (Lookbook)

## Folder tree (what matters)

```
src/app/
├── layout.tsx              # root layout — every page goes inside this
├── page.tsx                # homepage at "/"
├── loading.tsx             # shown while homepage data loads
├── error.tsx               # shown if homepage (or siblings) crash
├── not-found.tsx           # shown for any unknown route ("/oops")
├── globals.css             # Tailwind import
│
├── projects/
│   ├── layout.tsx          # nested layout — wraps all /projects/* pages
│   ├── page.tsx            # "/projects" — list of all projects
│   ├── loading.tsx         # shown while projects list loads
│   ├── error.tsx           # shown if projects page crashes
│   └── [slug]/
│       ├── page.tsx        # "/projects/stellar-bloom" — one project detail
│       ├── loading.tsx     # shown while detail page loads
│       └── not-found.tsx   # shown if slug doesn't match any project
│
└── about/
    └── page.tsx            # "/about" — static info page
```

---

## `src/app/layout.tsx` — Root Layout (wraps _every_ page)

```tsx
1  import type { Metadata } from "next"
2  import Link from "next/link"
3  import "./globals.css"
```

**1–3.** Import types and components. `globals.css` is imported once here so Tailwind classes work everywhere.

```tsx
5  export const metadata: Metadata = {
6    title: {
7      default: "The Lookbook",
8      template: "%s | The Lookbook",
9    },
10   description:
11     "A curated portfolio of design work across web, mobile, and print.",
12   openGraph: {
13     siteName: "The Lookbook",
14     type: "website",
15     locale: "en_US",
16   },
17 }
```

**5–17.** `metadata` is a Next.js convention. The export tells Next to set `<title>` and `<meta>` tags for SEO/social sharing. `template: "%s | The Lookbook"` means child pages only need to set `title: "Projects"` and the full title becomes `"Projects | The Lookbook"`.

```tsx
19 export default function RootLayout({
20   children,
21 }: {
22   children: React.ReactNode
23 }) {
```

**19–23.** Every layout receives `children` — the page (or nested layout) that lives one level deeper in the route tree.

```tsx
24   return (
25     <html lang="en" className="bg-lookbook-50 text-lookbook-950 antialiased">
26       <body className="flex min-h-screen flex-col">
27         <header className="sticky top-0 z-50 border-b border-lookbook-200 bg-lookbook-50/90 backdrop-blur-sm">
28           <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
29             <Link href="/" className="...">The Lookbook</Link>
30             <ul className="flex gap-6 text-sm font-medium text-lookbook-600">
31               <li><Link href="/">Home</Link></li>
32               <li><Link href="/projects">Projects</Link></li>
33               <li><Link href="/about">About</Link></li>
34             </ul>
35           </nav>
36         </header>
37         <main className="flex-1">{children}</main>
38         <footer>…</footer>
39       </body>
40     </html>
41   )
42 }
```

**25–26.** `<html>` and `<body>` **must** be in the root layout — no other layout can use them.

**27–36.** Sticky nav bar with links to `/`, `/projects`, `/about`.

**37.** **`{children}`** is where the page content renders. For `/projects`, the projects layout then the projects page both render here, one inside the other.

**38–41.** Footer is shared across every route.

---

## `src/app/page.tsx` — Homepage (`/`)

```tsx
1  import Link from "next/link"
2  import Image from "next/image"
3  import { getFeaturedProjects } from "@/lib/projects"
```

**1–3.** Standard imports. `@/lib/projects` is an alias for `src/lib/projects`.

```tsx
5  export const metadata = {
6    title: "Home",
7    description: "A curated portfolio of design work across web, mobile, and print.",
8  }
```

**5–8.** Sets the page title. Because the root layout has `template: "%s | The Lookbook"`, the actual `<title>` becomes `"Home | The Lookbook"`.

```tsx
16 export default async function HomePage() {
17   const featured = await getFeaturedProjects()
```

**16–17.** **Async component.** Next.js can `await` data directly in the component — no `useEffect`, no `useState`. While it awaits, the nearest `loading.tsx` shows instead.

```tsx
19   return (
20     <>
21       <section className="…">…hero section with "View Projects" button…</section>
38       <section className="…">
39         <h2>Featured Work</h2>
43         {featured.map((project) => (
44           <Link key={project.slug} href={`/projects/${project.slug}`}>
49             <Image src={project.hero} alt={project.title} fill … />
             …title, description, category…
70         ))}
71       </section>
72     </>
73   )
74 }
```

**43–70.** Maps over `featured` projects, each linking to `/projects/${project.slug}` — that's the dynamic `[slug]` route.

---

## `src/app/loading.tsx` — Root loading fallback

```tsx
1  export default function RootLoading() {
2    return (
3      <div className="flex min-h-[70vh] items-center justify-center">
4        <div className="h-8 w-8 animate-spin rounded-full border-4 border-lookbook-200 border-t-lookbook-600" />
5      </div>
6    )
7  }
```

**1–7.** This shows **while any page in the root segment** (or deeper, unless a deeper loading.tsx exists) is fetching async data. It's a Tailwind spinner — instant feedback while the server loads.

> **How it slots in:** The root layout stays mounted (nav, footer remain visible); only the `<main>{children}</main>` part is swapped for this spinner.

---

## `src/app/error.tsx` — Root error boundary

```tsx
1  "use client"
```

**1.** **`"use client"` is required** — error boundaries must be client components because they handle runtime errors in the browser.

```tsx
3  export default function RootError({
4    error,
5    reset,
6  }: {
7    error: Error & { digest?: string }
8    reset: () => void
9  }) {
```

**3–9.** Receives two props: `error` (the thrown error object) and `reset` (a function to re-render the segment — "Try again").

```tsx
10   return (
11     <div className="…">
12       <h2>Something went wrong</h2>
13       <p>{error.message}</p>
14       <button onClick={reset} className="…">Try again</button>
15     </div>
16   )
17 }
```

**14.** `reset()` re-tries rendering the same segment. It does **not** reload the page — just that segment's component tree.

> **How it slots in:** The error boundary wraps the root layout's children. If any page in the app crashes (and no closer `error.tsx` catches it), this shows **instead** of the page, but still **inside** the root layout's nav/footer.

---

## `src/app/not-found.tsx` — 404 fallback

```tsx
1  import Link from "next/link"
2
3  export default function NotFound() {
4    return (
5      <div className="…">
6        <h2 className="text-4xl">404</h2>
9        <p>This page could not be found.</p>
10       <Link href="/">Go home</Link>
11     </div>
12   )
13 }
```

**3–13.** Shows for any URL that doesn't match a route (e.g. `/xyz`). Also shows when `notFound()` is called in a page.

> **How it slots in:** Renders **inside** the root layout's `{children}` — nav and footer stay visible.

---

## `src/app/projects/layout.tsx` — Nested layout for `/projects/*`

```tsx
1  import Link from "next/link"
2
3  const categories = ["All", "Web", "Mobile", "Print"] as const
4
5  export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
6    return (
7      <>
8        <div className="sticky top-16 z-40 …">
9          <nav className="…">
10           {categories.map((cat) => (
11             <Link key={cat} href={cat === "All" ? "/projects" : `/projects?category=${cat}`}>
12               {cat}
13             </Link>
14           ))}
15         </nav>
16        </div>
17        <div className="mx-auto max-w-6xl px-4 py-12">{children}</div>
18      </>
19    )
20  }
```

**3.** Category filter links — hardcoded (could also come from `getProjectCategories()`).

**5.** **Nested layout.** This does **not** use `<html>` or `<body>` — only fragments (`<>…</>`). It receives `children` from its own child segment.

**11.** `?category=Mobile` is a **search param** — read by the projects page via `searchParams`.

> **How layouts compose:** For `/projects/stellar-bloom`, the render tree is:
> ```
> RootLayout
>   └─ ProjectsLayout (cat nav + wrapper)
>       └─ [slug]/page.tsx (project detail)
> ```
> Both layouts stay mounted across navigations within `/projects/*`. The nav and footer stay. So does the category sub-nav.

---

## `src/app/projects/page.tsx` — Projects list (`/projects`)

```tsx
1  import type { Metadata } from "next"
2  import Link from "next/link"
3  import Image from "next/image"
4  import { getProjects } from "@/lib/projects"
5  import type { Category } from "@/lib/types"
6
7  export const metadata: Metadata = {
8    title: "Projects",
9    description: "Browse all projects — web, mobile, and print.",
10   openGraph: { title: "Projects | The Lookbook", … },
11 }
```

**7–11.** `title: "Projects"` → full title is `"Projects | The Lookbook"` (root layout's template).

```tsx
16 export default async function ProjectsPage({
17   searchParams,
18 }: {
19   searchParams: Promise<{ category?: string }>
20 }) {
21   const { category } = await searchParams
22   const all = await getProjects()
23   const filtered = category && category !== "All" ? all.filter((p) => p.category === category) : all
```

**16–26.** **Async component** that reads `searchParams` (the URL query string). `searchParams` is a `Promise` in Next.js 15+ — you `await` it.

**23–26.** Client-side filtering by category. If no filter, show all.

```tsx
28   return (
29     <>
30       <h1>Projects</h1>
33       <p>{category && category !== "All" ? `Showing ${category} projects` : "All projects"}</p>
39       {filtered.length === 0 ? (
40         <p>No projects found in this category.</p>
41       ) : (
44         <div className="grid …">
45           {filtered.map((project) => (
46             <Link key={project.slug} href={`/projects/${project.slug}`}>
                 …detail card…
70           ))}
71         </div>
72       )}
73     </>
74   )
75 }
```

**44–70.** Each card links to `/projects/${project.slug}` — entering the `[slug]` dynamic segment.

---

## `src/app/projects/loading.tsx` — Projects loading

```tsx
1  export default function ProjectsLoading() {
2    return (
3      <div className="flex min-h-[50vh] items-center justify-center">
4        <div className="h-8 w-8 animate-spin …" />
5      </div>
6    )
7  }
```

Same spinner, but replaces **only** the projects segment's `{children}`. The root layout's nav/footer and the projects layout's category sub-nav **stay visible** while the list loads.

> **Closer loading wins:** This `loading.tsx` is nested inside `/projects/`, so it takes precedence over the root `loading.tsx` when navigating to `/projects`.

---

## `src/app/projects/error.tsx` — Projects error boundary

```tsx
1  "use client"
3  export default function ProjectsError({ error, reset }: { … }) {
4    return (
5      <div className="…">
6        <h2>Failed to load projects</h2>
13       <button onClick={reset}>Try again</button>
14     </div>
15   )
16 }
```

Catches errors thrown inside the projects segment (list or detail pages). Renders **inside** both the root layout **and** the projects layout — category nav and wrapper still show.

> **Closer error wins:** If an error happens in a project detail page, this catches it before the root `error.tsx` would.

---

## `src/app/projects/[slug]/page.tsx` — Dynamic project detail

`[slug]` is a **dynamic segment** — the brackets tell Next.js: "match any value here and give it to me as `params.slug`".

```tsx
1  import type { Metadata } from "next"
2  import Image from "next/image"
3  import Link from "next/link"
4  import { notFound } from "next/navigation"
5  import { getProjectBySlug, getProjectSlugs } from "@/lib/projects"
6
7  interface Props {
8    params: Promise<{ slug: string }>
9  }
```

**7–9.** The `params` object is a `Promise` containing the dynamic segment values. For `/projects/stellar-bloom`, `params.slug` is `"stellar-bloom"`.

```tsx
11 export async function generateStaticParams() {
12   const slugs = await getProjectSlugs()
13   return slugs.map((slug) => ({ slug }))
14 }
```

**11–14.** **`generateStaticParams`** tells Next.js: "pre-render these pages at build time." It returns an array of param objects. Each object becomes a static HTML page.

- `getProjectSlugs()` returns `["stellar-bloom", "drift-weather", "terra-magazine", …]`
- `generateStaticParams` maps those to `[{ slug: "stellar-bloom" }, { slug: "drift-weather" }, …]`
- At `next build`, Next.js generates `/projects/stellar-bloom.html`, `/projects/drift-weather.html`, etc.
- No server needed — these are plain HTML files served by any CDN.

> **How it turns dynamic routes static:** Without this function, `[slug]` would be a server-rendered route. With it, all known slugs are baked into static files at build time. If a visitor hits an unknown slug, `notFound()` is called and the `not-found.tsx` (or the segment's specific one) shows.

```tsx
16 export async function generateMetadata({ params }: Props): Promise<Metadata> {
17   const { slug } = await params
18   const project = await getProjectBySlug(slug)
19   if (!project) return {}
20   return {
21     title: project.title,
22     description: project.description,
23     openGraph: { title: `${project.title} | The Lookbook`, images: [{ url: project.hero }] },
24   }
25 }
```

**16–25.** Dynamic metadata — fetches the project and sets its title/description/OG image per page. If the project doesn't exist, returns empty `{}` and Next.js falls back to defaults.

```tsx
33 export default async function ProjectPage({ params }: Props) {
34   const { slug } = await params
35   const project = await getProjectBySlug(slug)
36   if (!project) notFound()
```

**33–36.** Async component awaits `params` (Next.js 15 style), fetches the project, and calls `notFound()` if there's no match.

**36.** `notFound()` is a Next.js function that **throws** — it stops rendering this page and shows the nearest `not-found.tsx`.

```tsx
39   return (
40     <article>
41       <Link href="/projects">&larr; Back to Projects</Link>
48       <div className="relative mb-10 aspect-[2/1] …">
49         <Image src={project.hero} alt={project.title} fill priority sizes="100vw" />
57       </div>
59       <header>
60         <span>{project.category}</span>
63         <h1>{project.title}</h1>
66         <p>{project.description}</p>
67       </header>
69       <div className="grid … sm:col-span-2">
71         <p>{project.longDescription}</p>
75         <div className="grid …">
76           {project.images.map((img, i) => (
77             <Image key={i} src={img.src} alt={img.alt} fill … />
           ))}
90         </div>
93         <aside className="…">
94           <div><span>Client</span><span>{project.client}</span></div>
98           <div><span>Year</span><span>{project.year}</span></div>
102          <div><span>Category</span><span>{project.category}</span></div>
108        </aside>
109      </div>
110    </article>
111   )
112 }
```

**39–111.** Full project detail — hero image, title/description, long description, image gallery, sidebar with metadata.

---

## `src/app/projects/[slug]/loading.tsx` — Detail loading

```tsx
1  export default function ProjectLoading() {
2    return (
3      <div className="flex min-h-[50vh] items-center justify-center">
4        <div className="h-8 w-8 animate-spin …" />
5      </div>
6    )
7  }
```

Replaces **only** the `[slug]` segment while `ProjectPage` awaits its data. The root layout and projects layout **both** stay mounted and visible.

> **Closest loading wins:** for `/projects/stellar-bloom`, this `loading.tsx` takes priority over `/projects/loading.tsx` and the root `loading.tsx`.

---

## `src/app/projects/[slug]/not-found.tsx` — Project not found

```tsx
1  import Link from "next/link"
2
3  export default function ProjectNotFound() {
4    return (
5      <div className="…">
6        <h2>Project not found</h7>
9        <p>The project you're looking for doesn't exist.</p>
12       <Link href="/projects">All projects</Link>
13     </div>
14   )
15 }
```

Shows when `notFound()` is called in the `[slug]` page (line 36). Because this `not-found.tsx` is in the same segment as the page, it **replaces** the root `not-found.tsx` for project slugs.

> **Closer not-found wins:** same slotting logic as loading and error.

---

## `src/app/about/page.tsx` — Static about page

```tsx
1  import type { Metadata } from "next"
2
3  export const metadata: Metadata = {
4    title: "About",
5    description: "The story behind The Lookbook and the creator who built it.",
6  }
7
8  export default function AboutPage() {
9    return (…static JSX…)
10 }
```

No async data, no loading state needed. This is a fully static page, generated at build time with no server work.

---

## `src/lib/types.ts` — Shared types

```tsx
1  export type Category = "All" | "Web" | "Mobile" | "Print"
2
3  export interface ProjectImage { src: string; alt: string }
4
5  export interface Project {
6    slug: string
7    title: string
8    description: string
9    longDescription: string
10   category: Exclude<Category, "All">    // "Web" | "Mobile" | "Print"
11   featured: boolean
12   year: number
13   client: string
14   hero: string
15   images: ProjectImage[]
16 }
```

**10.** `Exclude<Category, "All">` — a TypeScript utility that removes `"All"` from the union, since a project can't have category `"All"`.

---

## `src/lib/projects.ts` — Data layer (simulated)

```tsx
154 export async function getProjects(): Promise<Project[]> {
155   return projects
156 }
158 export async function getFeaturedProjects(): Promise<Project[]> {
159   return projects.filter((p) => p.featured)
160 }
162 export async function getProjectBySlug(slug: string): Promise<Project | null> {
163   return projects.find((p) => p.slug === slug) ?? null
164 }
166 export async function getProjectSlugs(): Promise<string[]> {
167   return projects.map((p) => p.slug)
168 }
170 export async function getProjectCategories(): Promise<string[]> {
171   return ["All", "Web", "Mobile", "Print"]
172 }
```

All functions are `async` — in a real app they'd fetch from a database or CMS. Here they return hardcoded data. `getProjectSlugs()` is the key function that powers `generateStaticParams`.

---

## How everything slots together — visual tree

```
Request: /projects/stellar-bloom

RootLayout (<html>, nav, footer)
├─ loading.tsx              ← shown while any deeper async is pending
├─ error.tsx                ← catches crashes from anything in this branch
├─ not-found.tsx            ← shown if no route matches at root level
│
└─ ProjectsLayout (category nav + wrapper)
   ├─ loading.tsx           ← shown while projects list loads (overrides root loading for this branch)
   ├─ error.tsx             ← catches crashes in projects/* (overrides root error for this branch)
   │
   └─ [slug]/page.tsx
      ├─ loading.tsx        ← shown while detail page loads (overrides both parent loadings)
      └─ not-found.tsx      ← shown when notFound() is called in [slug]/page.tsx
```

### Key rules:

| File | Slots in as |
|------|-------------|
| `layout.tsx` | Persistent wrapper — stays mounted across navigations within its segment |
| `page.tsx` | The actual content at that route |
| `loading.tsx` | Fallback UI while async data loads **at that segment level** |
| `error.tsx` | Error boundary for that segment (must be `"use client"`) |
| `not-found.tsx` | Shown when `notFound()` is called or no route matches |
| `generateStaticParams` | Tells Next.js which dynamic paths to pre-render as static HTML at build time |

### Layout composition rule:
Files at the same level in the tree are **not siblings** in rendering — layouts wrap pages. `projects/layout.tsx` wraps `projects/page.tsx` for `/projects`, and it wraps `[slug]/page.tsx` for `/projects/stellar-bloom`.

### Loading/error/not-found proximity rule:
Each `loading.tsx`, `error.tsx`, and `not-found.tsx` catches **only** its own segment and deeper segments. A `loading.tsx` inside `[slug]/` takes priority over one in `projects/` when navigating to a specific project. The **closest** one up the tree wins.
