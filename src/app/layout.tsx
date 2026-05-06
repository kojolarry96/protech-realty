import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ProTech Realty — The Future of Real Estate in Africa",
    template: "%s | ProTech Realty",
  },
  description:
    "Ghana's premier AI-powered property technology platform. Buy, sell, rent, and manage real estate with verified listings, smart pricing, and secure payments.",
  keywords: [
    "Ghana real estate",
    "Accra property",
    "buy house Ghana",
    "rent apartment Accra",
    "PropTech Africa",
    "ProTech Realty",
  ],
  authors: [{ name: "ProTech Realty" }],
  creator: "ProTech Realty",
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: "https://protechrealty.gh",
    siteName: "ProTech Realty",
    title: "ProTech Realty — The Future of Real Estate in Africa",
    description:
      "Ghana's premier AI-powered property technology platform.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ProTech Realty",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProTech Realty — The Future of Real Estate in Africa",
    description: "Ghana's premier AI-powered property technology platform.",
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
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-navy-950 text-slate-100 font-outfit antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#0f2860",
              color: "#f1f5f9",
              border: "1px solid rgba(245,166,35,0.3)",
            },
            success: {
              iconTheme: { primary: "#00C896", secondary: "#0f2860" },
            },
            error: {
              iconTheme: { primary: "#ef4444", secondary: "#0f2860" },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
