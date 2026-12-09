import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Destinations",
  description:
    "Browse curated global destinations across Nature, Mountains, Cities, and Coastal escapes with interactive world map zoom and quick-view travel guides.",
  openGraph: {
    title: "Explore Destinations | Triply",
    description:
      "Browse curated global destinations with category filters, interactive map exploration, and instant travel guides.",
  },
};

export default function ExploreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
