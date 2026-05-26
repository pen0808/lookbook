import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description: "The story behind The Lookbook and the creator who built it.",
  openGraph: {
    title: "About | The Lookbook",
    description: "The story behind The Lookbook and the creator who built it.",
  },
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="text-4xl font-bold tracking-tight text-lookbook-800">
        About
      </h1>

      <div className="mt-10 space-y-6 text-lookbook-600 leading-relaxed">
        <p>
          The Lookbook is a living archive of design work spanning web
          interfaces, mobile applications, and print publications. Every project
          here tells a story about craft, intent, and the people it was made for.
        </p>

        <p>
          I&apos;m a designer and developer who believes the best work happens at
          the intersection of code and creativity. Over the past decade I&apos;ve
          had the privilege of working with startups, agencies, and independent
          publishers — helping each one find a visual voice that resonates with
          their audience.
        </p>

        <p>
          This space is part portfolio, part process journal. Some projects are
          shipped and live; others were explorations that never saw the light of
          day. All of them taught me something worth remembering.
        </p>

        <p>
          When I&apos;m not designing or coding, you&apos;ll find me shooting film
          photography, hiking trails, or reading design history. I believe
          inspiration comes from looking sideways — at architecture, music, nature
          — as much as from the design feed.
        </p>

        <p className="text-lookbook-400 italic">
          Thanks for stopping by. Feel free to reach out.
        </p>
      </div>
    </div>
  )
}
