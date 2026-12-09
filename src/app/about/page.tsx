import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the founder behind GigCodeAfrica, a Kenyan software startup building practical products for African businesses.",
};

export default function AboutPage() {
  return (
    <main id="main" className="py-16 sm:py-24">
      <Container>
        <p className="font-mono text-sm uppercase tracking-widest text-accent-text">
          01 · About
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-fg sm:text-5xl">
          Building software for real problems
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          I am the founder of GigCodeAfrica, a Kenyan software startup. We build
          products that aim to solve everyday problems for businesses and
          communities across Africa.
        </p>

        <section aria-labelledby="story-heading" className="mt-16 max-w-2xl">
          <h2
            id="story-heading"
            className="font-display text-2xl font-bold text-fg"
          >
            My story
          </h2>
          <p className="mt-4 text-muted">
            Placeholder: a few paragraphs about how the work started, what
            drives it, and what you have learned so far.
          </p>
        </section>

        <section aria-labelledby="startup-heading" className="mt-12 max-w-2xl">
          <h2
            id="startup-heading"
            className="font-display text-2xl font-bold text-fg"
          >
            GigCodeAfrica
          </h2>
          <p className="mt-4 text-muted">
            Placeholder: what the company does, who it serves, and where it is
            headed. The products you see on the Products page are the problem
            areas we are working on.
          </p>
        </section>

        <div className="mt-16">
          <ButtonLink href="/contact">Get in touch</ButtonLink>
        </div>
      </Container>
    </main>
  );
}
