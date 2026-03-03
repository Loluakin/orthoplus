import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-32 pb-20 px-6 text-center">
      <div className="mx-auto max-w-lg">
        <h1 className="heading-display text-7xl md:text-9xl text-primary mb-4">
          404
        </h1>
        <h2 className="heading-editorial text-2xl md:text-3xl mb-4">
          Page Not Found
        </h2>
        <p className="text-neutral-600 mb-8">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
          have been moved or doesn&apos;t exist.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">
            Go Home <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
