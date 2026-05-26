import Link from "next/link"

export default function ProjectNotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-4xl font-bold tracking-tight text-lookbook-800">
        Project not found
      </h2>
      <p className="text-lookbook-600">
        The project you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/projects"
        className="rounded-full bg-lookbook-800 px-6 py-3 text-sm font-semibold text-lookbook-50 transition-colors hover:bg-lookbook-950"
      >
        All projects
      </Link>
    </div>
  )
}
