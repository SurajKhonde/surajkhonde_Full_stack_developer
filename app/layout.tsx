import type { Metadata, Viewport } from "next";
import { profile, currentlyBuilding } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const title = `${profile.name} · ${profile.role}`;
const description = `${profile.role} · Backend-first. ${profile.yearsExperience} years shipping production Node.js / TypeScript systems. Currently building ${currentlyBuilding.name} — a live WhatsApp bulk-invite platform.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s · ${profile.name}`,
  },
  description,
  applicationName: `${profile.name} — Portfolio`,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    profile.name,
    "Full-Stack Engineer",
    "Backend Engineer",
    "Node.js",
    "TypeScript",
    "Next.js",
    "React",
    "AWS",
    "Docker",
    "PostgreSQL",
    "Redis",
    "BullMQ",
    "పిlooopu",
    "WhatsApp API",
    "Bangalore",
    "India",
    "Hire backend developer India",
  ],
  category: "technology",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: `${profile.name} — Portfolio`,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@surajrkhonde",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  description,
  image: `${SITE_URL}/opengraph-image`,
  sameAs: [profile.github, profile.linkedin, profile.medium],
  knowsAbout: [
    "Node.js",
    "TypeScript",
    "Next.js",
    "PostgreSQL",
    "Redis",
    "BullMQ",
    "AWS",
    "Docker",
    "WebSockets",
    "Distributed Systems",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: currentlyBuilding.name,
    url: currentlyBuilding.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Fonts — loaded at RUNTIME (not build), so the build never depends on
            Google being reachable. If Google is up, you get the fancy fonts.
            If not, the system-font fallbacks in globals.css kick in. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />

        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-mono antialiased">
        <div className="ambient" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
