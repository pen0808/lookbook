import Link from "next/link"

const categories = ["All", "Web", "Mobile", "Print"] as const

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className="sticky top-16 z-40 border-b border-lookbook-200 bg-lookbook-50/90 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 py-3 text-sm font-medium">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={cat === "All" ? "/projects" : `/projects?category=${cat}`}
              className="shrink-0 text-lookbook-500 transition-colors hover:text-lookbook-900"
            >
              {cat}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-12">{children}</div>
    </>
  )
}
