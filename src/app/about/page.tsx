import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/home/cta-band";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name}, founder and team lead of ${siteConfig.brand}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border">
        <Container className="py-12 sm:py-16">
          <SectionHeading
            as="h1"
            index="02"
            eyebrow="The founder"
            title="About"
            highlight="me"
          />
          <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">
            {siteConfig.bio}
          </p>
        </Container>
      </section>

      <section
        aria-labelledby="startup-heading"
        className="border-b border-border"
      >
        <Container className="grid items-start gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2
              id="startup-heading"
              className="font-display text-2xl font-bold sm:text-3xl"
            >
              {siteConfig.brand}
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              The products on this site are the problem areas {siteConfig.brand}{" "}
              is working to solve, from running a store to managing a community.
            </p>
            <div className="mt-8">
              <ButtonLink href="/products" variant="outline" size="lg">
                See the products
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-6">
            <span
              aria-hidden
              className="grid size-16 shrink-0 place-items-center rounded-xl bg-accent font-mono text-xl font-bold text-accent-fg"
            >
              {"</>"}
            </span>
            <div>
              <p className="font-display text-xl font-semibold">
                {siteConfig.brand}
              </p>
              <p className="text-sm text-muted">
                Founded and led by {siteConfig.name}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
