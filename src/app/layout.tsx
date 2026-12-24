import type { Metadata } from "next";
import "./satoshi.css";
import "./globals.css";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";

export const metadata: Metadata = {
  metadataBase: new URL(PEAKLOOP_CONTACT.domain),
  title: {
    default: "PeakLoop Agency | Growth Through Content",
    template: "%s | PeakLoop Agency",
  },
  description:
    "We script, shoot and edit short-form content for local businesses, D2C brands and founders, built around retention so views turn into enquiries.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: PEAKLOOP_CONTACT.domain,
    title: "PeakLoop Agency | Growth Through Content",
    description:
      "Short-form content agency for local businesses, D2C brands and founders, built for retention and sustainable organic growth.",
    siteName: "PeakLoop Agency",
    images: [
      {
        url: "/LOGO_main.jpeg",
        width: 1200,
        height: 416,
        alt: "PeakLoop Agency Official Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PeakLoop Agency | Growth Through Content",
    description:
      "We turn attention into compounding brand growth using retention-first short-form content.",
    images: ["/LOGO_main.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: PEAKLOOP_CONTACT.brand,
    url: PEAKLOOP_CONTACT.domain,
    email: PEAKLOOP_CONTACT.email,
    telephone: PEAKLOOP_CONTACT.phone,
    logo: `${PEAKLOOP_CONTACT.domain}/LOGO_main.jpeg`,
  };

  return (
    <html lang="en" className="bg-[#0E0E10] text-zinc-100">
      <body className="font-sans bg-[#0E0E10] text-zinc-100 antialiased selection:bg-zinc-200 selection:text-zinc-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        {children}
      </body>
    </html>
  );
}
