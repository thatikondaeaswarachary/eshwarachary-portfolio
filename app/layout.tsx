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
});

const geistMono = Geist_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();
const isPublicUrl = hasPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Eshwarachary Thatikonda | AI/ML, Full Stack & Android Engineering",
  description:
    "Founder of EHBVS Solutions. Partner with Eshwarachary Thatikonda to ship AI/ML systems, full stack web products, SQL pipelines, and Android apps.",
  applicationName: "Eshwarachary Thatikonda",
  category: "technology",
  keywords: [
    "Eshwarachary Thatikonda",
    "EHBVS Solutions",
    "AI Engineering",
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
      "Eshwarachary Thatikonda | AI/ML, Full Stack & Android Engineering",
    description:
      "Founder of EHBVS Solutions. Build AI/ML workflows, full stack web platforms, and Android applications.",
    siteName: "Eshwarachary Thatikonda",
    images: [
      {
        url: "/assets/me.png",
        width: 512,
        height: 512,
        alt: "Eshwarachary Thatikonda portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eshwarachary Thatikonda | AI/ML & Full Stack Engineering",
    description:
      "Founder of EHBVS Solutions. AI/ML, Python, SQL, and Full Stack Web Engineering.",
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
        streetAddress: "1 22/1, Kalakodima, Tallada",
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
    {
      "@type": "FAQPage",
      "@id": "#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What engineering work does Eshwarachary Thatikonda take on?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Eshwarachary leads EHBVS Solutions and builds AI and machine learning systems, full stack web applications in React, Next.js, and TypeScript, SQL data workflows, and Android apps.",
          },
        },
        {
          "@type": "Question",
          name: "What proven AI and full stack experience backs these projects?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Experience includes founding EHBVS Solutions, publishing on Google Play, completing the Infosys Springboard AI Internship 7.0 on a Smart Hiring Platform, and delivering full stack and front end roles across RabTech Academy, DevConnect, and Next Gen Software Hub.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Eshwarachary based and how does remote collaboration work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Based in Tallada, Khammam, Telangana, India, with experience working remotely across teams in Hyderabad, Pune, Patna, and Visakhapatnam.",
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
