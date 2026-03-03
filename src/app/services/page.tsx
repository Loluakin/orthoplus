"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const serviceImages = ["/2.jpeg", "/braces1.jpg", "/white (1).png", "/implant.png", "/pediatric.png", "/6.jpg"];

const services = [
  {
    id: "general",
    title: "General Dentistry",
    tagline: "Comprehensive care for your everyday dental needs",
    description:
      "From routine check-ups and professional cleanings to fillings and root canals, our general dentistry services keep your oral health in top shape. We use the latest diagnostic tools to catch issues early and treat them gently.",
    features: [
      "Comprehensive oral examinations",
      "Professional teeth cleaning & scaling",
      "Tooth-coloured fillings",
      "Root canal treatment",
      "Tooth extractions",
      "Gum disease treatment",
    ],
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    tagline: "Straighter teeth, perfect bite, confident smile",
    description:
      "Whether you prefer traditional braces or the discreet convenience of Invisalign, our orthodontic specialists create customized treatment plans for teens and adults. See results that transform your smile and your confidence.",
    features: [
      "Traditional metal braces",
      "Ceramic (clear) braces",
      "Invisalign clear aligners",
      "Retainers & maintenance",
      "Bite correction",
      "Professional orthodontic consultation",
    ],
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    tagline: "A brighter smile in just one visit",
    description:
      "Our professional whitening treatments safely remove years of staining to reveal a dramatically brighter smile. Choose from in-office treatments for instant results or take-home kits for gradual whitening at your convenience.",
    features: [
      "In-office power whitening",
      "Custom take-home whitening kits",
      "Stain assessment & colour matching",
      "Sensitivity-free formulas",
      "Long-lasting results",
      "Aftercare guidance",
    ],
  },
  {
    id: "implants",
    title: "Dental Implants",
    tagline: "Permanent tooth replacement that feels natural",
    description:
      "Dental implants are the gold standard for replacing missing teeth. Our implant specialists use 3D imaging and precision placement to give you teeth that look, feel, and function exactly like natural ones — built to last a lifetime.",
    features: [
      "Single tooth implants",
      "Multiple tooth implants",
      "All-on-4 full arch solutions",
      "3D CT scan planning",
      "Bone grafting if needed",
      "Implant-supported dentures",
    ],
  },
  {
    id: "pediatric",
    title: "Pediatric Dentistry",
    tagline: "Making dental visits fun for your little ones",
    description:
      "Our child-friendly clinic is designed to make every visit a positive experience. From colourful waiting areas to gentle, patient dentists who speak the language of kids — we build lifelong healthy dental habits from the very first tooth.",
    features: [
      "First dental visit guidance",
      "Gentle cleanings & check-ups",
      "Fluoride treatments",
      "Dental sealants",
      "Space maintainers",
      "Emergency paediatric care",
    ],
  },
  {
    id: "preventive",
    title: "Preventive Care",
    tagline: "Prevention is always better than treatment",
    description:
      "Our preventive care program is designed to stop dental problems before they start. Regular check-ups, professional cleanings, and personalised oral health plans help you maintain a healthy smile for life — saving you time, pain, and cost.",
    features: [
      "Bi-annual check-ups",
      "Professional cleaning & polishing",
      "Oral cancer screening",
      "Gum health assessment",
      "Personalised hygiene coaching",
      "Digital X-rays & diagnostics",
    ],
  },
];

export default function ServicesPage() {
  const [selected, setSelected] = useState<Record<string, Set<string>>>({});

  function toggleFeature(serviceId: string, feature: string) {
    setSelected((prev) => {
      const current = new Set(prev[serviceId] || []);
      if (current.has(feature)) {
        current.delete(feature);
      } else {
        current.add(feature);
      }
      return { ...prev, [serviceId]: current };
    });
  }

  function getWhatsAppLink(serviceTitle: string, serviceId: string) {
    const selectedFeatures = Array.from(selected[serviceId] || []);
    if (selectedFeatures.length === 0) {
      return `https://wa.me/2348099238888?text=${encodeURIComponent(
        `Hello, I would like to book an appointment for ${serviceTitle}.`
      )}`;
    }
    const featuresList = selectedFeatures.join(", ");
    return `https://wa.me/2348099238888?text=${encodeURIComponent(
      `Hello, I would like to book an appointment for ${serviceTitle}. I am interested in: ${featuresList}.`
    )}`;
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="mx-auto max-w-7xl">
          <p className="section-label mb-6">Our Services</p>
          <h1 className="heading-display text-5xl md:text-6xl lg:text-7xl mb-6">
            Complete Dental
            <br />
            Care Under One Roof
          </h1>
          <p className="text-neutral-600 text-lg max-w-2xl leading-relaxed">
            From your child&apos;s first tooth to advanced implant surgery, we provide
            the full spectrum of dental care with warmth, expertise, and a conducive environment.
          </p>
        </div>
      </section>

      {/* Services List */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className="section-divider py-20 px-6"
        >
          <div className="mx-auto max-w-7xl">
            <div className={`grid lg:grid-cols-2 gap-16 items-start ${index % 2 !== 0 ? "lg:direction-rtl" : ""}`}>
              <div className={index % 2 !== 0 ? "lg:order-2" : ""}>
                <p className="section-label mb-4">{service.tagline}</p>
                <h2 className="heading-display text-3xl md:text-4xl lg:text-5xl mb-6">
                  {service.title}
                </h2>
                <p className="text-neutral-600 leading-relaxed mb-8">
                  {service.description}
                </p>
                <p className="text-sm text-neutral-500 mb-3">Select the services you need:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => {
                    const isSelected = selected[service.id]?.has(feature) || false;
                    return (
                      <li
                        key={feature}
                        onClick={() => toggleFeature(service.id, feature)}
                        className={`flex items-start gap-2 text-sm cursor-pointer rounded-lg px-3 py-2 transition-all border ${
                          isSelected
                            ? "bg-primary/10 border-primary text-primary font-medium"
                            : "border-transparent text-neutral-600 hover:bg-neutral-100"
                        }`}
                      >
                        <span className={`mt-0.5 flex-shrink-0 ${isSelected ? "text-primary" : "text-neutral-300"}`}>
                          {isSelected ? "\u2713" : "\u25CB"}
                        </span>
                        {feature}
                      </li>
                    );
                  })}
                </ul>
                <a
                  href={getWhatsAppLink(service.title, service.id)}
                  className="btn-primary inline-flex items-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book for {service.title} <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
              <div className={`rounded-2xl overflow-hidden ${index % 2 !== 0 ? "lg:order-1" : ""}`}>
                <Image
                  src={serviceImages[index]}
                  alt={service.title}
                  width={800}
                  height={600}
                  className="w-full h-auto object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Insurance / Pricing note */}
      <section className="section-divider py-16 px-6 bg-accent/30">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="heading-editorial text-2xl md:text-3xl mb-4">
            Affordable Dental Care for Everyone
          </h2>
          <p className="text-neutral-600 max-w-xl mx-auto mb-8">
            We believe cost should never be a barrier to great dental health.
            We offer flexible payment plans and work with major insurance providers.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/2348099238888?text=I%20will%20like%20to%20ask%20about%20payment%20plans%20for%20..."
              className="btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask About Payment Plans
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
