"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/2.jpeg", alt: "Orthoplus dental clinic treatment room" },
  { src: "/3.jpeg", alt: "Orthoplus dental team at work" },
  { src: "/6.jpg", alt: "Orthoplus modern dental facility" },
];

export function HeroSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0f172a]">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-contain object-center"
            priority={i === 0}
            sizes="100vw"
            quality={100}
          />
        </div>
      ))}
      {/* Minimal overlay — only on the left where text sits */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/60 via-[#0f172a]/25 to-transparent" />
    </div>
  );
}
