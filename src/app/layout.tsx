import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PEAKLOOP_CONTACT.domain),
  title: {
    default: "PeakLoop Agency | Growth Through Content",
    template: "%s | PeakLoop Agency",
  },
  description:
    "We turn attention into compounding growth using data-driven content systems, cinematic video production, and end-to-end organic growth architectures.",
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
      "Performance-driven content strategy, scripting, production direction, cinematic editing, and organic scaling systems.",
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
      "We turn attention into compounding growth using data-driven content systems.",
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
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} bg-[#0E0E10] text-zinc-100`}
    >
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

