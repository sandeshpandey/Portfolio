import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-accent">
        404
      </p>
      <h1 className="mt-4 font-display text-[length:var(--text-display)] font-medium leading-[0.95] tracking-[var(--tracking-display)] text-foreground">
        Page not found
      </h1>
      <p className="mt-6 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn-primary mt-10">
        Back to home
      </Link>
    </section>
  );
}
