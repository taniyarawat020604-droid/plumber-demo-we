import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/content";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://www.flowcraftplumbing.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${business.name} | Residential Plumbing in ${business.city}`,
  description:
    "Reliable plumbing solutions, expert workmanship, and honest pricing. 24/7 emergency plumbing, drain cleaning, leak detection, water heaters, and bathroom installs.",
  openGraph: {
    title: `${business.name} | Residential Plumbing in ${business.city}`,
    description:
      "Reliable plumbing solutions, expert workmanship, and honest pricing. Available 24/7 for plumbing emergencies.",
    url: siteUrl,
    siteName: business.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: business.name,
    telephone: business.phoneHref.replace("tel:", ""),
    email: business.email,
    areaServed: business.city,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.region,
      addressCountry: "US",
    },
    url: siteUrl,
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ivory">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
