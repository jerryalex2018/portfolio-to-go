import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

export function AboutTeaser() {
  return (
    <section aria-label="About" className="border-b border-border">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            index="02"
            eyebrow="The founder"
            title="About"
            highlight="me"
          />
          <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">
            {siteConfig.bio}
          </p>
          <div className="mt-8">
            <ButtonLink href="/about" variant="outline" size="lg">
              More about me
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
  );
}
