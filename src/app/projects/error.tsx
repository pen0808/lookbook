"use client"

export default function ProjectsError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-2xl font-bold text-lookbook-800">Failed to load projects</h2>
      <p className="text-lookbook-600">{error.message}</p>
      <button
        onClick={reset}
        className="rounded-full bg-lookbook-800 px-6 py-3 text-sm font-semibold text-lookbook-50 transition-colors hover:bg-lookbook-950"
      >
        Try again
      </button>
    </div>
  )
}
