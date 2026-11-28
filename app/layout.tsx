import type { Metadata, Viewport } from "next";
import { Geist_Mono, Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";
import { getSiteUrl, hasPublicSiteUrl } from "./site";

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

const siteUrl = getSiteUrl();
const isPublicUrl = hasPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Eshwarachary Thatikonda | Founder of EHBVS Solutions",
  description:
    "Portfolio of Eshwarachary Thatikonda, Founder and CEO of EHBVS Solutions in Tallada, Khammam, Telangana, India. Top skills: SQL, Founder, Machine Learning.",
  applicationName: "Eshwarachary Thatikonda",
  category: "technology",
  keywords: [
    "Eshwarachary Thatikonda",
    "EHBVS Solutions",
    "Founder and CEO",
    "SQL",
    "Machine Learning",
    "Python",
    "Full Stack Developer",
    "Android Developer",
    "Tallada",
    "Khammam",
    "Telangana",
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
    title: "Eshwarachary Thatikonda",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/assets/me.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    ...(isPublicUrl ? { url: "/" } : {}),
    title: "Eshwarachary Thatikonda | Founder of EHBVS Solutions",
    description:
      "Founder and CEO of EHBVS Solutions. Learning full stack development at NxtWave CCBP 4.0 and IRC 4.0. SQL, Machine Learning, Python, and Android.",
    siteName: "Eshwarachary Thatikonda",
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
    title: "Eshwarachary Thatikonda | Founder of EHBVS Solutions",
    description:
      "Founder and CEO of EHBVS Solutions. SQL, Machine Learning, Python, Full Stack, and Android.",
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
  themeColor: "#000000",
  colorScheme: "dark",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "#website",
      name: "Eshwarachary Thatikonda",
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
      jobTitle: "Founder and CEO",
      worksFor: {
        "@type": "Organization",
        name: "EHBVS Solutions",
      },
      ...(hasPublicSiteUrl() ? { url: siteUrl } : {}),
      email: "mailto:thatikondaeshwarachary@gmail.com",
      telephone: "9494067204",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1-22/1, Kalakodima, Tallada",
        addressLocality: "Khammam",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      knowsAbout: [
        "SQL",
        "Founder",
        "Machine Learning",
        "Artificial Intelligence (AI)",
        "Python",
        "Full Stack Development",
        "Front End Development",
        "Android Development",
        "React.js",
        "MongoDB",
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
        { "@type": "EducationalOrganization", name: "CV Raman junior College" },
      ],
      sameAs: [
        "https://www.linkedin.com/in/eshwarachary-thatikonda-66468a375",
        "https://www.linkedin.com/in/eshwarachary",
        "https://x.com/EThatikond94248",
        "https://github.com/thatikondaeaswarachary",
        "https://www.facebook.com/share/1CyWoiNGZ5/",
        "https://www.instagram.com/eshwarachary.official/",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What role and organization does Eshwarachary Thatikonda lead?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Eshwarachary Thatikonda is Founder and CEO at EHBVS Solutions alongside AI, Python, and full stack software roles.",
          },
        },
        {
          "@type": "Question",
          name: "What are his core technical skills?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Top profile skills are SQL, Founder, and Machine Learning, supported by Python, Artificial Intelligence, React.js, TypeScript, MongoDB, and Android development.",
          },
        },
        {
          "@type": "Question",
          name: "Where can visitors inspect his repositories and code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ten public repositories are hosted on GitHub under thatikondaeaswarachary, including AI-Recruitment, Offline-Story-Ai, and ehbvs-employee-management.",
          },
        },
        {
          "@type": "Question",
          name: "How can credentials and certifications be verified?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All 64 earned certifications from AWS, Oracle, Google Cloud, MongoDB, Cisco, Microsoft, Infosys Springboard, NxtWave, and HackerRank include searchable IDs and direct verification links.",
          },
        },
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
      <body className={`${poppins.variable} ${geistMono.variable} font-sans antialiased`}>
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
