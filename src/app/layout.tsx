import type { Metadata } from "next"
import Link from "next/link"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "The Lookbook",
    template: "%s | The Lookbook",
  },
  description:
    "A curated portfolio of design work across web, mobile, and print.",
  openGraph: {
    siteName: "The Lookbook",
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-lookbook-50 text-lookbook-950 antialiased">
      <body className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-50 border-b border-lookbook-200 bg-lookbook-50/90 backdrop-blur-sm">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-lookbook-800"
            >
              The Lookbook
            </Link>
            <ul className="flex gap-6 text-sm font-medium text-lookbook-600">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-lookbook-900"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="transition-colors hover:text-lookbook-900"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-lookbook-900"
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-lookbook-200 bg-lookbook-100">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-8 text-sm text-lookbook-600">
            <p>&copy; {new Date().getFullYear()} The Lookbook.</p>
            <p>Built with Next.js</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
