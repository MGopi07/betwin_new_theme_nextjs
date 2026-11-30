import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ScrollEffects } from "@/components/layout/ScrollEffects";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08080A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: "Aviator Game Online Namibia | Play Aviator with Betwin",
    template: "%s | BETWIN",
  },
  description:
    "Play Aviator Game Online Namibia with Betwin. Learn how Aviator works, how to play, cash-out options, betting tips and responsible gaming information.",
  keywords: [
    "Aviator Game Namibia",
    "Betwin",
    "Aviator Game in Namibia",
    "Play Aviator Online Namibia",
    "Aviator Game Online Namibia",
    "Bingo Games Namibia",
    "Lucky 6 Game Namibia",
    "Slot Games Namibia",
    "Online Casino Games Namibia",
    "Online Casino Namibia",
    "Casino Games Namibia",
    "Betwin Namibia",
    "Betwin Casino",
    "Betwin Online Casino",
    "Betwin Games",
    "Betwin Login",
    "Betwin Registration",
    "Betwin Contact",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/favicon.svg",
    apple: "/images/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "BETWIN",
    title: "Aviator Game Online Namibia | Play Aviator with Betwin",
    description:
      "Play Aviator Game Online Namibia with Betwin. Learn how Aviator works, how to play, cash-out options, betting tips and responsible gaming information.",
    images: [
      {
        url: "/images/banner/bn2.webp",
        width: 600,
        height: 600,
        alt: "Aviator Game Online Namibia | Play Aviator with Betwin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aviator Game Online Namibia | Play Aviator with Betwin",
    description:
      "Play Aviator Game Online Namibia with Betwin. Learn how Aviator works, how to play, cash-out options, betting tips and responsible gaming information.",
    images: ["/images/banner/bn2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.baseUrl,
    logo: `${SITE.baseUrl}/images/betwin-logo-400.webp`,
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE.email,
      telephone: SITE.phone,
      contactType: "customer support",
      availableLanguage: ["English", "Hindi"],
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="ambient" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <ScrollEffects />
      </body>
    </html>
  );
}
