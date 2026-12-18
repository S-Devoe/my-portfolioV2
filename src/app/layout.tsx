import type { Metadata, Viewport } from "next";
import "./globals.css";
import { telegraf } from "./fonts/font";
import JsonLd from "@/components/json-ld";
import { profile, stack, work } from "@/data/profile";

const title = `${profile.name} (${profile.alias}) | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  keywords: [
    profile.name,
    profile.alias,
    "full-stack software engineer",
    "backend engineer",
    "software engineer Lagos",
    "software engineer Nigeria",
    "Go developer",
    "NestJS developer",
    "Next.js developer",
    "TypeScript",
    "microservices",
    "AWS deployment",
    "DevOps and CI/CD",
    "realtime systems",
  ],
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: profile.url,
    siteName: `${profile.name} (${profile.alias})`,
    title,
    description: profile.description,
    locale: "en_NG",
    firstName: "Lateef",
    lastName: "Lagbalu",
    username: profile.alias,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
    creator: profile.xHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
};

const personId = `${profile.url}/#person`;

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    alternateName: profile.alias,
    jobTitle: profile.role,
    description: profile.description,
    url: profile.url,
    email: profile.email,
    address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
    sameAs: [profile.links.linkedin, profile.links.github, profile.links.x].filter(Boolean),
    worksFor: { "@type": "Organization", name: "DeeVoe", url: profile.links.agency },
    knowsAbout: stack.flatMap((group) => group.items),
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: profile.url,
    name: title,
    mainEntity: { "@id": personId },
    hasPart: work.map((item) => ({
      "@type": "CreativeWork",
      name: item.name,
      description: item.summary,
      url: item.caseStudy,
    })),
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${telegraf.variable} font-sans antialiased`}>
        <JsonLd data={structuredData} />
        {children}
      </body>
    </html>
  );
}
