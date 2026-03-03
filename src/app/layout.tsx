import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingCTA } from "@/components/BookingCTA";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Orthoplus Dental Specialists | Pain-Free Dentistry in Lagos",
  description:
    "Trusted dental care in Lagos. General dentistry, orthodontics, implants, teeth whitening & pediatric dentistry. Same-day emergencies. Book online today.",
  keywords: [
    "dentist Lagos",
    "dental clinic Maryland Lagos",
    "orthodontics Lagos",
    "dental implants Nigeria",
    "teeth whitening Lagos",
    "pediatric dentist Lagos",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <BookingCTA />
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
