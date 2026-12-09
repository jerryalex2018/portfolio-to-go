import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { FeaturedProducts } from "@/components/home/featured-products";
import { AboutTeaser } from "@/components/home/about-teaser";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <AboutTeaser />
      <CtaBand />
    </>
  );
}
