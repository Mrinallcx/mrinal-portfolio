import type { Metadata } from "next";
import { Instrument_Serif, Barlow } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";
import { getSiteUrl } from "@/lib/site";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Mrinal Chakraborty — Sr. Product Engineer",
  description:
    "Design, build, and ship AI products from 0 to 100 that get real users and revenue. AI products, agent experiences, crypto and Web3, product design.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Mrinal Chakraborty",
    title: "Mrinal Chakraborty — Sr. Product Engineer",
    description:
      "Design, build, and ship AI products from 0 to 100 that get real users and revenue.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1024,
        height: 576,
        alt: "Mrinal Chakraborty — Design, build, and ship AI products from 0 to 100",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mrinal Chakraborty — Sr. Product Engineer",
    description:
      "Design, build, and ship AI products from 0 to 100 that get real users and revenue.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "_IfbCW61jz2-0bRSe3c0aHVpYHFBhzTYawvGVgYrd0M",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${barlow.variable} antialiased`}
    >
      <body className="min-h-screen pb-28">
        {children}
        <Navbar />
      </body>
    </html>
  );
}
