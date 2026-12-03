import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Providers } from "@/components/ui/Providers";
import { site } from "@/data/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Shining Star School, Sarvaniya – Kalavad, Jamnagar | GSEB English & Gujarati Medium",
    template: "%s | Shining Star School, Kalavad",
  },
  description: site.description,
  keywords: [
    "Shining Star School",
    "Shining Star School Sarvaniya",
    "school in Kalavad",
    "school in Jamnagar",
    "GSEB school Kalavad",
    "English medium school Kalavad",
    "Gujarati medium school Jamnagar",
    "Kalavad Shitla school",
  ],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Shining Star School – Every great journey begins with a dream",
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#0d1b4b",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["School", "EducationalOrganization"],
  "@id": `${site.url}/#school`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo/logo.png`,
  image: `${site.url}/images/school/building-front.webp`,
  description: site.description,
  foundingDate: String(site.established),
  email: site.contact.email,
  telephone: site.contact.phones.map((p) => p.display.replace(/\s/g, "")),
  address: {
    "@type": "PostalAddress",
    streetAddress: "At. Sarvaniya",
    addressLocality: "Kalavad (Shitla)",
    addressRegion: "Gujarat",
    postalCode: site.contact.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: ["Sarvaniya", "Kalavad", "Jamnagar"],
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jakarta.variable} ${bricolage.variable} ${instrument.variable}`}>
      <body className="min-h-screen overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
