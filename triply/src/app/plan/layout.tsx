import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trip & Itinerary Planner",
  description:
    "Create a tailored day-by-day travel itinerary based on your destination, dates, and interests, complete with budget estimation and smart packing lists.",
  openGraph: {
    title: "Trip & Itinerary Planner | Triply",
    description:
      "Build custom day-by-day travel schedules tailored to your dates, travel style, and interests.",
  },
};

export default function PlanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
