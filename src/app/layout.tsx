import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LenisProvider } from "@/components/lenis-provider";
import { PageTransition } from "@/components/page-transition";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { ScrollProgress } from "@/components/scroll-progress";

const anton = localFont({
  variable: "--font-anton",
  src: "./fonts/anton.woff2",
  weight: "400",
  display: "swap",
});

const bebas = localFont({
  variable: "--font-bebas",
  src: "./fonts/bebas-neue.woff2",
  weight: "400",
  display: "swap",
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  src: "./fonts/geist-mono.woff2",
  display: "swap",
});

// NOTE: no root canonical — it would be inherited by every page and tell
// search engines they all duplicate "/". Each page sets its own canonical.

export const metadata: Metadata = {
  metadataBase: new URL("https://batuprocure.com"),
  title: {
    default: "BatuProcure | Procurement & Supply Chain Solutions",
    template: "%s | BatuProcure",
  },
  robots: { index: true, follow: true },
  description:
    "BatuProcure is a Zambian-owned procurement and supply chain business based in Lusaka, helping organisations worldwide source suppliers, agree contracts and follow up on deliveries through a clear five-step cycle.",
  keywords: [
    "BatuProcure",
    "procurement",
    "supply chain",
    "worldwide procurement",
    "global sourcing",
    "supplier sourcing",
    "contract management",
    "logistics",
    "Lusaka",
    "Zambia",
  ],
  openGraph: {
    title: "BatuProcure | Procurement & Supply Chain Solutions",
    description:
      "Procurement and supply chain support for businesses worldwide. Zambian-owned and based in Lusaka.",
    type: "website",
    locale: "en_US",
    url: "https://batuprocure.com",
    siteName: "BatuProcure",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "BatuProcure — Procurement & Supply Chain, Lusaka · Working Worldwide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BatuProcure | Procurement & Supply Chain Solutions",
    description:
      "Procurement and supply chain support for businesses worldwide. Zambian-owned and based in Lusaka.",
    images: ["/images/og.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BatuProcure",
  url: "https://batuprocure.com",
  logo: "https://batuprocure.com/images/logo/batu-mark.webp",
  email: "info@batuprocure.com",
  telephone: "+260977443382",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lusaka",
    addressCountry: "ZM",
  },
  description:
    "Zambian-owned procurement and supply chain business based in Lusaka, helping organisations worldwide source suppliers, agree contracts and follow up on deliveries.",
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${bebas.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LenisProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-foreground focus:text-background focus:px-4 focus:py-2 focus:font-bebas"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <PageTransition />
          <WhatsAppFloat />
        </LenisProvider>
      </body>
    </html>
  );
}