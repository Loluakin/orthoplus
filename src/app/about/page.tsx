import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Orthoplus Dental Specialists",
  description:
    "Meet our experienced team of dental specialists with 10+ years of expertise. Learn about our mission, values, and commitment to pain-free dentistry in Lagos.",
};

const values = [
  {
    title: "Pain-Free Promise",
    description:
      "We use advanced anaesthesia techniques and gentle methods so every visit is as comfortable as possible.",
  },
  {
    title: "Patient First",
    description:
      "Every decision we make starts with one question: what is best for our patient? We listen, we explain, we care.",
  },
  {
    title: "Honest & Transparent",
    description:
      "No hidden fees, no unnecessary treatments. We give you all the information to make confident decisions about your care.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="mx-auto max-w-7xl">
          <p className="section-label mb-6">About Orthoplus</p>
          <h1 className="heading-display text-5xl md:text-6xl lg:text-7xl mb-6">
            We Build Smiles,
            <br />
            Together We Transform Them
          </h1>
          <p className="text-neutral-600 text-lg max-w-2xl leading-relaxed">
            Founded with a mission to make quality dental care accessible, comfortable,
            and anxiety-free for every family in Lagos and beyond.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-divider py-20 px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <div className="rounded-2xl overflow-hidden">
            <Image
              src="/3.jpeg"
              alt="Orthoplus Dental Clinic Interior"
              width={800}
              height={600}
              className="w-full h-auto object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={100}
              unoptimized
            />
          </div>
          <div>
            <p className="section-label mb-4">Our Story</p>
            <h2 className="heading-editorial text-3xl md:text-4xl mb-6">
              From a small practice to Lagos&apos;s most trusted dental clinic
            </h2>
            <p className="text-neutral-600 leading-relaxed mb-4">
              Orthoplus Dental Specialists was founded by Dr. Kike Adegbite
              with a simple belief: that everyone deserves to smile with confidence,
              without fear or financial worry.
            </p>
            <p className="text-neutral-600 leading-relaxed mb-4">
              Located at Oasis Place on Mobolaji Bank Anthony Way in Maryland, Lagos,
              we&apos;ve grown into a full-service dental centre
              serving over 15,000 patients across Lagos and Nigeria.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Our team of specialists and general dentists brings together an extensive
              years of combined experience, and we continue to invest in the latest technology
              and training to deliver world-class care right here in Lagos.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-divider py-20 px-6 bg-neutral-50">
        <div className="mx-auto max-w-7xl">
          <p className="section-label mb-4">Our Values</p>
          <h2 className="heading-display text-4xl md:text-5xl mb-12">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-8 border border-neutral-200"
              >
                <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Certifications */}
      <section className="section-divider py-16 px-6 bg-neutral-50">
        <div className="mx-auto max-w-7xl text-center">
          <p className="section-label mb-4">Trusted & Certified</p>
          <p className="text-neutral-500 text-sm max-w-lg mx-auto mb-8">
            All our dentists are registered with the Medical and Dental Council
            of Nigeria (MDCN) and maintain current certifications in their specialties.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {["MDCN Registered", "ISO 9001 Certified", "ADA Protocols", "WHO Standards"].map(
              (cert) => (
                <div
                  key={cert}
                  className="bg-white border border-neutral-200 rounded-full px-6 py-3 text-sm text-neutral-600"
                >
                  {cert}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Join us CTA */}
      <section className="section-divider py-16 px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="heading-editorial text-2xl mb-2">
              Ready to experience the Orthoplus difference?
            </h3>
            <p className="text-neutral-500 text-sm">
              Book your first consultation today.
            </p>
          </div>
          <Link href="/booking" className="btn-primary">
            Book Consultation <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}
