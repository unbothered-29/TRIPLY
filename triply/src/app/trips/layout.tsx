import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Trips & Bucket List",
  description:
    "Organize your saved destinations, visualize multi-stop flight paths across the world map, track custom trip notes, and calculate your total bucket list budget.",
  openGraph: {
    title: "My Trips & Bucket List | Triply",
    description:
      "Manage saved travel destinations, map global flight paths, and calculate combined travel budgets.",
  },
};

export default function TripsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
