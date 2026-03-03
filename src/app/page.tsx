import Link from "next/link";
import Image from "next/image";
import { HeroSlideshow } from "@/components/HeroSlideshow";

const services = [
  {
    title: "General Dentistry",
    description: "Comprehensive check-ups, cleanings, fillings, and routine dental care for the whole family.",
    href: "/services#general",
  },
  {
    title: "Orthodontics",
    description: "Braces and Invisalign to straighten teeth and perfect your bite, for teens and adults.",
    href: "/services#orthodontics",
  },
  {
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brighter, more confident smile in just one visit.",
    href: "/services#whitening",
  },
  {
    title: "Dental Implants",
    description: "Permanent tooth replacement that looks, feels, and functions like your natural teeth.",
    href: "/services#implants",
  },
  {
    title: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care in a fun environment designed to put kids at ease.",
    href: "/services#pediatric",
  },
  {
    title: "Preventive Care",
    description: "Sealants, fluoride treatments, and oral health education to keep your teeth healthy for life.",
    href: "/services#preventive",
  },
];

const stats = [
  { number: "10+", label: "Years of Experience" },
  { number: "15K+", label: "Happy Patients" },
  { number: "6", label: "Specialist Dentists" },
  { number: "98%", label: "Patient Satisfaction" },
];

const testimonials = [
  {
    quote: "I was terrified of dentists for years. The team at Orthoplus made me feel completely at ease. Truly pain-free!",
    name: "Adaeze O.",
    role: "Patient since 2022",
  },
  {
    quote: "My kids actually look forward to their dental visits now. The pediatric team is incredible with children.",
    name: "Babajide K.",
    role: "Father of 3",
  },
  {
    quote: "Got my Invisalign here and the results exceeded my expectations. Professional service from start to finish.",
    name: "Ngozi M.",
    role: "Orthodontics Patient",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Slideshow */}
      <section className="relative h-screen flex items-center">
        <HeroSlideshow />
        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 py-32">
          <div className="max-w-2xl">
            <div className="mb-6" aria-label="Orthoplus Dental Specialists">
              <p className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
                <svg className="inline-block h-[1em] w-auto mr-1 -mt-1 align-baseline" viewBox="0 0 50 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M25 2C18 2 12 8 12 16C12 24 16 35 20 45C22 50 24 55 25 58C26 55 28 50 30 45C34 35 38 24 38 16C38 8 32 2 25 2Z" fill="#4ade80" stroke="#22c55e" strokeWidth="1.5"/>
                  <path d="M25 2C22 2 19 4 18 7C17 10 18 14 20 14C22 14 23 11 25 11C27 11 28 14 30 14C32 14 33 10 32 7C31 4 28 2 25 2Z" fill="white" opacity="0.9"/>
                </svg>
                <span className="text-[#5b7ec2]">rtho</span><span className="text-[#4ade80]">plus</span>
              </p>
              <p className="text-sm md:text-base lg:text-lg font-semibold tracking-[0.25em] uppercase text-[#5b7ec2] mt-1">
                Orthoplus Dental Specialists
              </p>
            </div>
            <h1 className="heading-display text-5xl md:text-6xl lg:text-7xl mb-6 text-white">
              A Dental Clinic
              <br />
              <span className="text-blue-300">You Can Trust</span>
            </h1>
            <p className="text-neutral-300 text-lg max-w-md mb-8 leading-relaxed">
              Pain-free dentistry for the whole family. Same-day emergencies,
              experienced dentists with 10+ years, and a child-friendly environment
              in the heart of Lagos.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/booking" className="btn-primary">
                Book Appointment <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/services"
                className="btn-outline !border-white/30 !text-white hover:!bg-white hover:!text-foreground"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="section-divider py-12 px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="heading-display text-3xl md:text-4xl text-primary mb-1">
                {stat.number}
              </p>
              <p className="text-neutral-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="section-divider py-20 px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="section-label mb-6">About Us</p>
            <h2 className="heading-display text-4xl md:text-5xl mb-8">
              We Help You Smile
              <br />
              <span className="text-primary">Without Fear</span>
            </h2>
            <p className="text-neutral-600 leading-relaxed mb-6">
              We are a modern dental clinic built to redefine your experience.
              Our approach combines cutting-edge technology with genuine warmth
              and compassion to help every patient feel safe, comfortable, and cared for.
            </p>
            <div className="space-y-3 mb-8">
              <p className="text-sm text-neutral-500">
                <span className="font-medium text-foreground">Pain-Free Promise</span> &mdash; Advanced anaesthesia & gentle techniques
              </p>
              <p className="text-sm text-neutral-500">
                <span className="font-medium text-foreground">Same-Day Emergencies</span> &mdash; Walk in anytime for urgent care
              </p>
              <p className="text-sm text-neutral-500">
                <span className="font-medium text-foreground">Affordable Plans</span> &mdash; Flexible payment options for all budgets
              </p>
            </div>
            <Link href="/about" className="btn-outline">
              Learn More <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden">
            <Image
              src="/smile1.jpg"
              alt="Our dental team"
              width={800}
              height={600}
              className="w-full h-auto object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-divider py-20 px-6 md:px-12 lg:px-20">
        <div className="mb-12">
          <p className="section-label mb-4">Our Services</p>
          <h2 className="heading-display text-4xl md:text-5xl">
            You Need Care,
            <br />
            <span className="text-primary">We Deliver Excellence</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group border border-neutral-200 rounded-2xl p-8 hover:border-primary/30 hover:bg-accent/40 transition-all"
            >
              <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-neutral-500 text-sm leading-relaxed">
                {service.description}
              </p>
              <span className="inline-block mt-4 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-divider py-20 px-6 md:px-12 lg:px-20 bg-neutral-50">
        <div className="mb-12">
          <p className="section-label mb-4">Testimonials</p>
          <h2 className="heading-display text-4xl md:text-5xl">
            What Our Patients
            <br />
            <span className="text-primary">Say About Us</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white rounded-2xl p-8 border border-neutral-200"
            >
              <p className="text-neutral-600 leading-relaxed mb-6 text-sm">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div>
                <p className="font-medium text-sm">{testimonial.name}</p>
                <p className="text-neutral-400 text-xs">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-divider py-20 px-6 md:px-12 lg:px-20">
        <div className="mb-12">
          <p className="section-label mb-4">FAQs</p>
          <h2 className="heading-display text-4xl md:text-5xl">
            Common
            <br />
            <span className="text-primary">Questions</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
          {[
            {
              q: "Is the treatment really pain-free?",
              a: "Yes! We use advanced anaesthesia techniques and gentle methods to ensure every procedure is as comfortable as possible. Most patients are surprised at how painless their visit is.",
            },
            {
              q: "How much do your services cost?",
              a: "Costs vary depending on the treatment. We offer flexible payment plans and transparent pricing — no hidden fees. Contact us for a personalised quote.",
            },
            {
              q: "Do you accept insurance?",
              a: "Yes, we work with major insurance providers. Contact us with your insurance details and we'll confirm your coverage before your visit.",
            },
            {
              q: "Can I book a same-day appointment?",
              a: "We reserve slots for urgent and emergency cases daily. Call or WhatsApp us and we'll do our best to see you the same day.",
            },
            {
              q: "Is the clinic child-friendly?",
              a: "Absolutely! Our pediatric team is specially trained to work with children. We have a welcoming environment designed to make kids feel at ease.",
            },
            {
              q: "What should I bring to my first visit?",
              a: "Just bring a valid ID and any previous dental records if available. If you have insurance, bring your insurance card as well.",
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="border border-neutral-200 rounded-2xl p-6"
            >
              <h3 className="font-semibold text-sm mb-2">{faq.q}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp / Emergency strip */}
      <section className="section-divider py-12 px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-medium">Need immediate help?</p>
            <p className="text-neutral-500 text-sm">
              Our emergency line is open 24/7 for urgent dental needs.
            </p>
          </div>
          <div className="flex gap-4">
            <a
              href="https://wa.me/2348099238888"
              className="btn-primary bg-secondary hover:bg-secondary-dark"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
            <a href="https://wa.me/2348099238888" className="btn-outline" target="_blank" rel="noopener noreferrer">
              +234 809 923 8888
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
