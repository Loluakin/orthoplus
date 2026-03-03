import Link from "next/link";

export function BookingCTA() {
  return (
    <section className="bg-primary text-white py-20 px-6">
      <div className="mx-auto max-w-7xl text-center">
        <p className="section-label text-white/60 mb-4">Ready to smile?</p>
        <h2 className="heading-display text-4xl md:text-6xl lg:text-7xl mb-6">
          Your Best Smile
          <br />
          Starts Here
        </h2>
        <p className="text-white/80 max-w-lg mx-auto mb-10 text-lg">
          Book your appointment today. Same-day emergency slots available.
          Pain-free dentistry guaranteed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/booking"
            className="bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-neutral-100 transition-colors inline-flex items-center justify-center gap-2"
          >
            Book Appointment
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <a
            href="https://wa.me/2348099238888"
            className="border border-white/30 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
