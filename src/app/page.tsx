import Link from "next/link"
import Image from "next/image"
import { getFeaturedProjects } from "@/lib/projects"

export const metadata = {
  title: "Home",
  description:
    "A curated portfolio of design work across web, mobile, and print.",
  openGraph: {
    title: "The Lookbook — Home",
    description:
      "A curated portfolio of design work across web, mobile, and print.",
  },
}

export default async function HomePage() {
  const featured = await getFeaturedProjects()

  return (
    <>
      <section className="relative flex min-h-[70vh] items-center justify-center bg-lookbook-950 text-center text-lookbook-50">
        <div className="relative z-10 max-w-2xl px-4">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            The Lookbook
          </h1>
          <p className="mt-4 text-lg text-lookbook-300">
            A curated portfolio of design work across web, mobile, and print.
          </p>
          <Link
            href="/projects"
            className="mt-8 inline-block rounded-full bg-lookbook-50 px-6 py-3 text-sm font-semibold text-lookbook-950 transition-colors hover:bg-lookbook-200"
          >
            View Projects
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="mb-10 text-2xl font-bold tracking-tight text-lookbook-800">
          Featured Work
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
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
                <h3 className="mt-1 text-lg font-semibold text-lookbook-800">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-lookbook-600">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
