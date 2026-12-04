import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Raleway } from "next/font/google";
import { site } from "@/config/site";
import { StructuredData } from "@/components/seo/StructuredData";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.seo.title} | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.name,
  category: "Beauty",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: `${site.seo.title} | ${site.name}`,
    description: site.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.seo.title} | ${site.name}`,
    description: site.seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  other: {
    "geo.region": `${site.location.country}-${site.location.region}`,
    "geo.placename": site.location.city,
  },
};

export const viewport: Viewport = {
  themeColor: "#888e7b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${bodoni.variable} font-sans antialiased`}>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
