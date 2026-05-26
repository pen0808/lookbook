# Tinker: Loading States with & without `loading.tsx`

## Setup

1. **Deleted** `src/app/projects/loading.tsx` — the file that provided a fallback UI for the projects listing route.
2. **Added** a 3-second artificial delay inside the `ProjectsPage` server component (`src/app/projects/page.tsx`):

```ts
async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// inside ProjectsPage:
await delay(3000)
```

## Prediction (before testing)

> Without `loading.tsx`, when a user clicks into the Projects route, the browser will navigate immediately but the page will appear **blank** for roughly 3 seconds. No spinner, no skeleton, no partial content — just a white page. After the delay, the full project grid will appear at once.

The reason: `loading.tsx` is Next.js's streaming fallback boundary. Without it, there is nothing to stream while the server component awaits. The `<Suspense>` boundary that `loading.tsx` implicitly creates is gone, so the entire response is buffered server-side until `ProjectsPage` finishes rendering.

## Confirmation

Two requests were made to `localhost:3456/projects` — one before restoring `loading.tsx`, one after.

### Without `loading.tsx`

| Metric | Value |
|---|---|
| Response time | ~3.7 s |
| Spinner in HTML | **No** |
| Content delivered | Full HTML after delay |
| User sees | Blank page → full grid (hard cut) |

The response used `Transfer-Encoding: chunked` but Next.js had no shell to flush early, so the first chunk only arrived after the full render completed.

### With `loading.tsx` (restored)

| Metric | Value |
|---|---|
| Response time | ~4.3 s |
| Spinner in HTML | **Yes** (`animate-spin`) |
| Content delivered | Immediate shell, then full content via streaming |
| User sees | Spinner → grid (smooth transition) |

The `loading.tsx` creates an implicit `<Suspense>` boundary. Next.js flushes the spinner markup as the initial chunk while the server component runs; the real content replaces it once `delay(3000)` resolves.

## Key Insight

| Scenario | UX |
|---|---|
| **With** `loading.tsx` | Feedback in <1 s, content at ~3 s → feels fast |
| **Without** `loading.tsx` | No feedback for ~3 s → feels broken or hung |

A missing `loading.tsx` on a slow route doesn't just lose a nice animation — it removes the streaming contract entirely, making the app feel unresponsive. The performance cost is identical (still a 3 s server wait), but the *perceived* performance gap is enormous.

## Cleanup

- Removed the `delay()` function from `src/app/projects/page.tsx`
- Restored `src/app/projects/loading.tsx` to its original state
