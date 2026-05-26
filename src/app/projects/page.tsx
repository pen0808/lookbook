import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { getProjects } from "@/lib/projects"
import type { Category } from "@/lib/types"

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse all projects — web, mobile, and print.",
  openGraph: {
    title: "Projects | The Lookbook",
    description: "Browse all projects — web, mobile, and print.",
  },
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const all = await getProjects()
  const filtered =
    category && category !== "All"
      ? all.filter((p) => p.category === category)
      : all

  return (
    <>
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-lookbook-800">
        Projects
      </h1>
      <p className="mb-10 text-lookbook-600">
        {category && category !== "All"
          ? `Showing ${category} projects`
          : "All projects"}
      </p>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-lookbook-400">
          No projects found in this category.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block overflow-hidden rounded-xl border border-lookbook-200 bg-white transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.hero}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-lookbook-400">
                  {project.category}
                </span>
                <h2 className="mt-1 text-lg font-semibold text-lookbook-800">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-lookbook-600">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
