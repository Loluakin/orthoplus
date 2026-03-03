import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | Orthoplus Dental Specialists",
  description:
    "Comprehensive dental services including general dentistry, orthodontics, teeth whitening, dental implants, pediatric dentistry, and preventive care in Lagos.",
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
