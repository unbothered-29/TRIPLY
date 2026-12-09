import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastContainer from "@/components/ui/Toast";
import DestinationQuickViewModal from "@/components/DestinationQuickViewModal";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://triply-travel.vercel.app";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Triply — Discover Destinations & Plan Your Next Trip",
    template: "%s | Triply",
  },
  description:
    "Discover curated destinations from around the world, estimate multi-currency travel budgets, build customizable day-by-day itineraries, and track your bucket list.",
  keywords: [
    "travel planner",
    "trip itinerary generator",
    "travel bucket list",
    "travel budget calculator",
    "destination guides",
    "Triply",
  ],
  authors: [{ name: "Triply" }],
  creator: "Triply",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Triply",
    title: "Triply — Discover Destinations & Plan Your Next Trip",
    description:
      "Explore curated destinations, estimate multi-currency trip budgets, generate day-by-day itineraries, and organize your bucket list.",
    images: [
      {
        url: "/images/cta-image.jpg",
        width: 1200,
        height: 630,
        alt: "Triply — Travel Begins with Curiosity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Triply — Discover Destinations & Plan Your Next Trip",
    description:
      "Explore curated destinations, estimate trip budgets, build customizable itineraries, and map your global bucket list.",
    images: ["/images/cta-image.jpg"],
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
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />

        {children}

        <Footer />
        <DestinationQuickViewModal />
        <ToastContainer />
      </body>
    </html>
  );
}
