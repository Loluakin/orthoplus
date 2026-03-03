import Link from "next/link";
import Image from "next/image";

const footerSections = [
  {
    title: "Services",
    links: [
      { href: "/services#general", label: "General Dentistry" },
      { href: "/services#orthodontics", label: "Orthodontics" },
      { href: "/services#whitening", label: "Teeth Whitening" },
      { href: "/services#implants", label: "Dental Implants" },
      { href: "/services#pediatric", label: "Pediatric Dentistry" },
      { href: "/services#preventive", label: "Preventive Care" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/booking", label: "Book Appointment" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "https://wa.me/2348099238888", label: "+234 809 923 8888" },
      { href: "mailto:orthoplusdentists@gmail.com", label: "orthoplusdentists@gmail.com" },
      { href: "https://wa.me/2348099238888", label: "WhatsApp Us" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="px-6 md:px-12 lg:px-20 py-16">
        {/* Top section with large brand name like the reference */}
        <div className="mb-16">
          <h2 className="heading-display text-5xl md:text-7xl lg:text-8xl text-white/10">
            Orthoplus
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <div className="mb-4">
              <Image
                src="/logo.png"
                alt="Orthoplus Dental Specialists"
                width={220}
                height={66}
                className="h-16 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              Oasis Place, 10 Mobolaji Bank Anthony Way, Maryland, Lagos, Nigeria
            </p>
            <p className="text-neutral-500 text-xs">
              Mon - Fri: 8:00 AM - 5:00 PM
              <br />
              Sat: 9:00 AM - 3:00 PM
            </p>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="section-label text-neutral-400 mb-4">{section.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-xs">
            &copy; {new Date().getFullYear()} Orthoplus Dental Specialists. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
