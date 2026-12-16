import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-anton text-[clamp(6rem,24vw,20rem)] leading-[90%]">404</h1>
        <p className="heading-hero mt-6">Page not found</p>
        <p className="text-mono-xs text-muted mt-3">
          Sorry, we couldn&rsquo;t find the page you&rsquo;re looking for.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="bg-foreground text-background font-anton text-xl uppercase px-8 py-4 hover:opacity-80 active:translate-y-px transition-all"
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="border border-foreground/20 font-anton text-xl uppercase px-8 py-4 hover:border-foreground active:translate-y-px transition-all"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}