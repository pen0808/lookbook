import type { Project } from "./types"

const projects: Project[] = [
  {
    slug: "stellar-bloom",
    title: "Stellar Bloom",
    description: "A vibrant e-commerce experience for a boutique florist.",
    longDescription:
      "Stellar Bloom is an end-to-end e-commerce platform built for a high-end floral studio. The design emphasizes large, immersive photography with a seamless cart experience. From same-day delivery scheduling to custom bouquet builders, every interaction is crafted to feel as fresh as the product.",
    category: "Web",
    featured: true,
    year: 2025,
    client: "Stellar Bloom Florals",
    hero: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&q=80", alt: "Floral arrangement on display" },
      { src: "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=800&q=80", alt: "Bouquet close-up" },
      { src: "https://images.unsplash.com/photo-1567696153798-9111f9cd3d1d?w=800&q=80", alt: "Store interior" },
    ],
  },
  {
    slug: "drift-weather",
    title: "Drift Weather",
    description: "Minimalist weather app with hyperlocal forecasts.",
    longDescription:
      "Drift Weather strips away the clutter to deliver hyperlocal forecasts in a glanceable interface. Built for iOS and Android, the app uses location-aware microclimates to surface the data that matters most — when it matters. Subtle animations mirror the weather itself: gentle rain, drifting snow, shifting clouds.",
    category: "Mobile",
    featured: true,
    year: 2025,
    client: "Drift Labs",
    hero: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80", alt: "Weather app on phone" },
      { src: "https://images.unsplash.com/photo-1530908295418-a12e326966ba?w=800&q=80", alt: "Phone showing forecast" },
    ],
  },
  {
    slug: "terra-magazine",
    title: "Terra Magazine",
    description: "Art direction and layout for a print sustainability journal.",
    longDescription:
      "Terra is a biannual print magazine exploring the intersection of design and ecology. Every spread is built on a grid inspired by topographical maps. The typography pairs a sharp sans-serif with an earthy slab, while a restrained palette of ochre, moss, and clay lets the photography breathe.",
    category: "Print",
    featured: true,
    year: 2024,
    client: "Terra Media",
    hero: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80", alt: "Magazine spread" },
      { src: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80", alt: "Open magazine" },
      { src: "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800&q=80", alt: "Print details" },
    ],
  },
  {
    slug: "kodo-kitchen",
    title: "Kodo Kitchen",
    description: "Recipe platform with step-by-step video guidance.",
    longDescription:
      "Kodo Kitchen reimagines online recipes as an interactive cooking companion. Each recipe includes narrated video steps, a smart timer that syncs across ingredients, and a built-in grocery list. The design is warm and approachable, inspired by well-worn cookbooks and bustling home kitchens.",
    category: "Web",
    featured: false,
    year: 2025,
    client: "Kodo Inc.",
    hero: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80", alt: "Recipe on tablet" },
      { src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80", alt: "Cooking ingredients" },
    ],
  },
  {
    slug: "pulse-fit",
    title: "Pulse Fit",
    description: "Workout tracking app with AI-powered form coaching.",
    longDescription:
      "Pulse Fit uses the phone's camera and on-device machine learning to analyse exercise form in real time. Users get gentle audio corrections — 'lift your chest', 'bend your knees' — without ever touching the screen. The visual language is bold, energetic, and built around data-rich dashboards.",
    category: "Mobile",
    featured: false,
    year: 2024,
    client: "Pulse Health",
    hero: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80", alt: "Fitness app in use" },
      { src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80", alt: "Workout tracking" },
    ],
  },
  {
    slug: "monograph-book",
    title: "Monograph",
    description: "Coffee-table book documenting a decade of design work.",
    longDescription:
      "Monograph is a 240-page hardcover retrospective spanning ten years of visual identity work. The book is structured as a visual timeline, with each chapter introduced by a short essay. Printed on uncoated stock with a single spot colour throughout, it balances archival rigour with gallery-like presentation.",
    category: "Print",
    featured: false,
    year: 2024,
    client: "Self-published",
    hero: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80", alt: "Stack of books" },
      { src: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80", alt: "Book interior" },
      { src: "https://images.unsplash.com/photo-1551029506-0807df4e2039?w=800&q=80", alt: "Book spread" },
    ],
  },
  {
    slug: "alto-radio",
    title: "Alto Radio",
    description: "Streaming platform for independent radio stations.",
    longDescription:
      "Alto Radio curates a global directory of independent radio stations, from community AM broadcasters to experimental internet-only streams. The interface is designed for serendipitous discovery: a globe view, genre tags, and live-now indicators. The brand identity draws on classic radio iconography reimagined for the digital age.",
    category: "Web",
    featured: false,
    year: 2024,
    client: "Alto Media",
    hero: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=800&q=80", alt: "Radio app on desktop" },
      { src: "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=800&q=80", alt: "Retro radio" },
    ],
  },
  {
    slug: "solara-skincare",
    title: "Solara Skincare",
    description: "Clean beauty brand identity and packaging system.",
    longDescription:
      "Solara's visual identity is rooted in the idea of 'light layers' — translucent gradients, soft-focus photography, and a warm mineral palette. The packaging system uses a modular label grid that scales across serum bottles, cream jars, and soap wraps. Every touchpoint feels tactile, honest, and considered.",
    category: "Print",
    featured: false,
    year: 2025,
    client: "Solara Beauty",
    hero: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80", alt: "Skincare product lineup" },
      { src: "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=800&q=80", alt: "Packaging details" },
      { src: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80", alt: "Brand collateral" },
    ],
  },
  {
    slug: "wayfare-travel",
    title: "Wayfare Travel",
    description: "Travel app with offline maps and itinerary planning.",
    longDescription:
      "Wayfare is a travel companion built for explorers who wander beyond cell service. It combines offline-first maps, crowd-sourced itineraries, and a trip journal that syncs when you're back online. The visual language is inspired by vintage postcards and National Geographic — rich, warm, and wanderlust-inducing.",
    category: "Mobile",
    featured: false,
    year: 2024,
    client: "Wayfare Inc.",
    hero: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=600&fit=crop",
    images: [
      { src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80", alt: "Travel planning on phone" },
      { src: "https://images.unsplash.com/photo-1502920514313-52581002a659?w=800&q=80", alt: "Map view" },
    ],
  },
]

export async function getProjects(): Promise<Project[]> {
  return projects
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return projects.filter((p) => p.featured)
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return projects.find((p) => p.slug === slug) ?? null
}

export async function getProjectSlugs(): Promise<string[]> {
  return projects.map((p) => p.slug)
}

export async function getProjectCategories(): Promise<string[]> {
  return ["All", "Web", "Mobile", "Print"]
}
