export type Category = "All" | "Web" | "Mobile" | "Print"

export interface ProjectImage {
  src: string
  alt: string
}

export interface Project {
  slug: string
  title: string
  description: string
  longDescription: string
  category: Exclude<Category, "All">
  featured: boolean
  year: number
  client: string
  hero: string
  images: ProjectImage[]
}
