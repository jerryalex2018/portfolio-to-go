import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { FeaturedProducts } from "@/components/home/featured-products";
import { AboutTeaser } from "@/components/home/about-teaser";
import { CtaBand } from "@/components/home/cta-band";
import { StatsStrip } from "@/components/home/stats-strip";
import { UserStories } from "@/components/home/user-stories";
import { stats } from "@/content/stats";
import { userStories } from "@/content/stories";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const statItems = [
    ...(stats.projectsCompleted !== null
      ? [{ value: stats.projectsCompleted, label: "Projects completed" }]
      : []),
    ...(userStories.length > 0
      ? [{ value: userStories.length, label: "Client stories shared" }]
      : []),
  ];

  return (
    <>
      <Hero />
      <StatsStrip items={statItems} />
      <FeaturedProducts />
      <UserStories stories={userStories} />
      <AboutTeaser />
      <CtaBand />
    </>
  );
}
