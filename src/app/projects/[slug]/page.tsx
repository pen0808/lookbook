import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) return {}

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | The Lookbook`,
      description: project.description,
      images: [{ url: project.hero }],
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) notFound()

  return (
    <article>
      <Link
        href="/projects"
        className="mb-8 inline-flex text-sm font-medium text-lookbook-500 hover:text-lookbook-800"
      >
        &larr; Back to Projects
      </Link>

      <div className="relative mb-10 aspect-[2/1] overflow-hidden rounded-xl">
        <Image
          src={project.hero}
          alt={project.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      <header className="mb-12">
        <span className="text-xs font-semibold uppercase tracking-wider text-lookbook-400">
          {project.category}
        </span>
        <h1 className="mt-1 text-4xl font-bold tracking-tight text-lookbook-800">
          {project.title}
        </h1>
        <p className="mt-2 text-lg text-lookbook-600">{project.description}</p>
      </header>

      <div className="grid gap-8 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <p className="text-lookbook-600 leading-relaxed">
            {project.longDescription}
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {project.images.map((img, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] overflow-hidden rounded-lg"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4 rounded-xl border border-lookbook-200 bg-white p-6 text-sm">
          <div>
            <span className="block font-semibold text-lookbook-800">Client</span>
            <span className="text-lookbook-600">{project.client}</span>
          </div>
          <div>
            <span className="block font-semibold text-lookbook-800">Year</span>
            <span className="text-lookbook-600">{project.year}</span>
          </div>
          <div>
            <span className="block font-semibold text-lookbook-800">
              Category
            </span>
            <span className="text-lookbook-600">{project.category}</span>
          </div>
        </aside>
      </div>
    </article>
  )
}
