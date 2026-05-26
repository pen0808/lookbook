import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-4xl font-bold tracking-tight text-lookbook-800">
        404
      </h2>
      <p className="text-lookbook-600">This page could not be found.</p>
      <Link
        href="/"
        className="rounded-full bg-lookbook-800 px-6 py-3 text-sm font-semibold text-lookbook-50 transition-colors hover:bg-lookbook-950"
      >
        Go home
      </Link>
    </div>
  )
}
