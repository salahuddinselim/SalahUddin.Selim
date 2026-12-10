import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="min-h-screen pt-28 pb-24 flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-accent/60 mb-4">404</p>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
          Page not found
        </h1>
        <p className="text-muted font-body mt-4">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="flex items-center justify-center gap-3 mt-8">
          <Link href="/" className="btn-primary text-sm px-4 py-2">
            Go Home
          </Link>
          <Link href="/projects" className="btn-secondary text-sm px-4 py-2">
            View Projects
          </Link>
        </div>
      </div>
    </main>
  )
}
