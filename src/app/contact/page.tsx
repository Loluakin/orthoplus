import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Orthoplus Dental Specialists",
  description:
    "Get in touch with Orthoplus Dental Specialists in Maryland, Lagos. Call, WhatsApp, email, or visit us. We're here to help with all your dental needs.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="mx-auto max-w-7xl">
          <p className="section-label mb-6">Contact Us</p>
          <h1 className="heading-display text-5xl md:text-6xl lg:text-7xl mb-6">
            Get In Touch
          </h1>
          <p className="text-neutral-600 text-lg max-w-xl leading-relaxed">
            Have a question, need directions, or want to book? Reach out through
            any channel below — we typically respond within 30 minutes during
            business hours.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="section-divider py-20 px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="font-semibold text-xl mb-8">Contact Information</h2>

            <div className="space-y-8">
              <div>
                <h3 className="section-label mb-2">Address</h3>
                <p className="text-neutral-600">
                  Oasis Place, 10 Mobolaji Bank Anthony Way,
                  <br />
                  Maryland, Lagos, Nigeria
                </p>
              </div>

              <div>
                <h3 className="section-label mb-2">Phone / WhatsApp</h3>
                <a
                  href="https://wa.me/2348099238888"
                  className="text-neutral-600 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +234 809 923 8888
                </a>
              </div>

              <div>
                <h3 className="section-label mb-2">Email</h3>
                <a
                  href="mailto:orthoplusdentists@gmail.com"
                  className="text-neutral-600 hover:text-primary transition-colors"
                >
                  orthoplusdentists@gmail.com
                </a>
              </div>

              <div>
                <h3 className="section-label mb-2">Opening Hours</h3>
                <div className="text-neutral-600 text-sm space-y-1">
                  <p>Monday — Friday: 8:00 AM — 5:00 PM</p>
                  <p>Saturday: 9:00 AM — 3:00 PM</p>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <ContactForm />
        </div>
      </section>

      {/* Clinic Photo */}
      <section className="section-divider">
        <div className="relative">
          <Image
            src="/6.jpg"
            alt="Orthoplus Dental Clinic, Maryland, Lagos"
            width={1600}
            height={900}
            className="w-full h-auto object-contain"
            sizes="100vw"
            quality={100}
            unoptimized
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <p className="text-white text-sm font-medium">
              Oasis Place, 10 Mobolaji Bank Anthony Way, Maryland, Lagos
            </p>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="section-divider">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.952764248!2d3.3615!3d6.5568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sOasis+Place+Mobolaji+Bank+Anthony+Way+Maryland+Lagos!5e0!3m2!1sen!2sng!4v1709000000000"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Orthoplus Dental Clinic Location"
          className="w-full"
        />
      </section>
    </>
  );
}
