import type { Metadata, Viewport } from "next";
import { Poppins, Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";
import { getSiteUrl, hasPublicSiteUrl } from "./site";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const syne = Syne({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const siteUrl = getSiteUrl();
const isPublicUrl = hasPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Eshwarachary Thatikonda - Founder of EHBVS Solutions | AI/ML & Full Stack Developer",
  description:
    "Founder & CEO of EHBVS Solutions. Full Stack, AI/ML, Python, SQL, and Android Developer based in Tallada, Khammam, Telangana, India.",
  applicationName: "Eshwarachary Thatikonda Portfolio",
  category: "technology",
  keywords: [
    "Eshwarachary Thatikonda",
    "EHBVS Solutions",
    "Founder & CEO",
    "AI/ML",
    "Machine Learning",
    "SQL",
    "Python",
    "Full Stack Developer",
    "Android Developer",
    "Portfolio",
  ],
  authors: [{ name: "Eshwarachary Thatikonda" }],
  creator: "Eshwarachary Thatikonda",
  publisher: "Eshwarachary Thatikonda",
  ...(isPublicUrl ? { alternates: { canonical: "/" } } : {}),
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Eshwarachary",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/assets/me.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    ...(isPublicUrl ? { url: "/" } : {}),
    title:
      "Eshwarachary Thatikonda - Founder of EHBVS Solutions | AI/ML & Full Stack Developer",
    description:
      "Founder & CEO of EHBVS Solutions. Learning full stack development with 4.0 technologies, AI/ML, Python, and SQL.",
    siteName: "Eshwarachary Thatikonda Portfolio",
    images: [
      {
        url: "/assets/me.png",
        width: 512,
        height: 512,
        alt: "Eshwarachary Thatikonda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eshwarachary Thatikonda - Founder of EHBVS Solutions",
    description:
      "Founder & CEO of EHBVS Solutions. AI/ML, Python, SQL & Full Stack Developer.",
    images: ["/assets/me.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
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
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#090710",
  colorScheme: "dark",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "#website",
      name: "Eshwarachary Thatikonda Portfolio",
      ...(hasPublicSiteUrl() ? { url: siteUrl } : {}),
    },
    {
      "@type": "ProfilePage",
      "@id": "#profilepage",
      mainEntity: { "@id": "#person" },
    },
    {
      "@type": "Person",
      "@id": "#person",
      name: "Eshwarachary Thatikonda",
      jobTitle: "Founder & CEO",
      worksFor: {
        "@type": "Organization",
        name: "EHBVS Solutions",
      },
      ...(hasPublicSiteUrl() ? { url: siteUrl } : {}),
      email: "mailto:thatikondaeshwarachary@gmail.com",
      telephone: "+91-9494067204",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1-22/1, Kalakodima, Tallada",
        addressLocality: "Khammam",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      knowsAbout: [
        "SQL",
        "Machine Learning",
        "Artificial Intelligence",
        "Python",
        "Full Stack Development",
        "Android Development",
        "React.js",
        "Next.js",
        "TypeScript",
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Woolf" },
        {
          "@type": "CollegeOrUniversity",
          name: "Mother Teresa Institute of Science and Technology",
        },
        {
          "@type": "EducationalOrganization",
          name: "NxtWave of Innovation in Advanced Technologies",
        },
        { "@type": "EducationalOrganization", name: "NxtWave" },
        { "@type": "EducationalOrganization", name: "CV Raman Junior College" },
      ],
      sameAs: [
        "https://www.linkedin.com/in/eshwarachary-thatikonda-66468a375",
        "https://x.com/EThatikond94248",
        "https://github.com/thatikondaeaswarachary",
        "https://www.facebook.com/share/1CyWoiNGZ5/",
        "https://www.instagram.com/eshwarachary.official/",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${syne.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
