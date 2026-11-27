import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"

import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eshwarachary Thatikonda - Founder of EHBVS Solutions | AI/ML & Full Stack Developer",
  description:
    "Founder & CEO of EHBVS Solutions. Full Stack, AI/ML, Python, SQL, and Android Developer based in Tallada, Khammam, Telangana, India.",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Eshwarachary Thatikonda - Founder of EHBVS Solutions | AI/ML & Full Stack Developer",
    description:
      "Founder & CEO of EHBVS Solutions. Learning full stack development with 4.0 technologies, AI/ML, Python, and SQL.",
    siteName: "Eshwarachary Thatikonda Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eshwarachary Thatikonda - Founder of EHBVS Solutions",
    description:
      "Founder & CEO of EHBVS Solutions. AI/ML, Python, SQL & Full Stack Developer.",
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
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
